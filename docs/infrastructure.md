# Infraestrutura

O site é um conjunto de arquivos estáticos num bucket do Cloud Storage. A Cloudflare responde pelo domínio e um Worker busca os arquivos no bucket.

Identificadores de projetos, contas e buckets ficam fora deste documento. Os valores em uso estão no Terraform e nas variáveis do repositório.

```mermaid
flowchart LR
    visitante([Visitante]) --> cloudflare[Cloudflare<br/>DNS, HTTPS e cache]
    cloudflare --> worker[Worker]
    worker --> bucket[(Bucket do site)]
    github[GitHub Actions] -->|deploy| bucket
```

## Deploy

Os workflows rodam no push para a `main` e se autenticam na GCP pelo Workload Identity Federation, sem chaves no repositório.

| Workflow | Quando roda | O que faz |
|---|---|---|
| `deploy` | mudanças no app | lint, testes, build e envio da `dist/` ao bucket |
| `infra` | mudanças em `infra/terraform` | `plan` e `apply` do Terraform |

No pull request, os dois só verificam, sem publicar. Os dois também podem ser disparados manualmente.

O deploy envia primeiro os assets com hash, com cache de um ano, depois o restante (`index.html`, ícones, `robots.txt`) sem cache, e por fim remove os arquivos de builds anteriores. Assim, o `index.html` novo nunca aponta para assets que ainda não chegaram.

Variáveis do repositório no GitHub:

| Variável | Uso |
|---|---|
| `GCP_WORKLOAD_IDENTITY_PROVIDER` | provedor do Workload Identity |
| `GCP_TERRAFORM_SERVICE_ACCOUNT` | service account do workflow `infra` |
| `GCP_PORTFOLIO_BUCKET` | bucket do site |
| `GCP_PORTFOLIO_DEPLOY_SERVICE_ACCOUNT` | service account do workflow `deploy` |
| `SITE_URL` | URL do site, passada ao build como `VITE_SITE_URL` |

## GCP

O Terraform fica em `infra/terraform/environments/prd` e gerencia o projeto de produção do portfólio:

| Recurso | Configuração |
|---|---|
| APIs | Cloud Resource Manager, IAM e Cloud Storage |
| Bucket do site | acesso uniforme, leitura pública dos arquivos, sem listagem |
| Service account de deploy | lê, grava e apaga arquivos só no bucket; assumida pelo repositório via Workload Identity |

O estado fica num bucket do projeto de bootstrap, num prefixo só deste projeto.

Ficam fora do repositório, feitos uma única vez com `gcloud`:

- o projeto de bootstrap, com o bucket de estado e o Workload Identity do GitHub, compartilhado com outros projetos;
- a service account do Terraform, que só este repositório assume, com acesso só ao prefixo do projeto no bucket de estado e papel de Owner no projeto.

Assim, um pull request não consegue ampliar o poder do próprio pipeline.

## Cloudflare

O domínio é registrado no Registro.br, com os servidores DNS apontando para a Cloudflare (plano Free). A configuração foi feita pelo painel:

| Configuração | Valor |
|---|---|
| SSL/TLS | Completo (estrito), TLS 1.2 mínimo, sempre usar HTTPS |
| Domínio raiz | Worker do site, como domínio personalizado |
| `www` | registro AAAA `100::` com proxy e regra de redirecionamento 301 para o domínio raiz |
| E-mail | MX nulo, SPF `-all` e DMARC `reject`: o domínio não envia nem recebe e-mail |
| Cache do navegador | respeitar os cabeçalhos existentes |
| DNSSEC | desligado |
| `workers.dev` e URLs de pré-visualização | desligados |

## Worker

O Worker atende só `GET` e `HEAD` e busca os arquivos no bucket. Caminhos que não existem mostram a página com status 404, e arquivos inexistentes devolvem um 404 simples.

O código fica só no painel da Cloudflare. Esta é a versão em uso, com o nome do bucket omitido:

```js
const BUCKET_URL = "https://storage.googleapis.com/<bucket-do-site>";
const INDEX_PATH = "/index.html";

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
    }

    const { pathname } = new URL(request.url);
    const path = pathname === "/" ? INDEX_PATH : pathname;
    const response = await fetch(BUCKET_URL + path, { method: request.method });

    if (response.status !== 404) {
      return response;
    }

    if (isFile(path)) {
      return new Response("Not Found", { status: 404 });
    }

    const index = await fetch(BUCKET_URL + INDEX_PATH, { method: request.method });
    return new Response(index.body, { status: 404, headers: index.headers });
  },
};

function isFile(path) {
  return path.split("/").pop().includes(".");
}
```

Ao alterar o Worker no painel, atualize este trecho também.
