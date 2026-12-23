# Portfólio

![Giovani Appezzato, Software Engineer](public/og-image.png)

Site pessoal de Giovani Appezzato, publicado em [giovaniappezzato.com.br](https://giovaniappezzato.com.br).

É uma página única em React com as seções de apresentação, sobre, competências, projetos e contato. O HTML sai pronto do build (prerender), fica num bucket do Cloud Storage e é entregue pela Cloudflare.

## Tecnologias

| Item | Escolha |
|---|---|
| Build | Vite 8, com prerender do React no build |
| Interface | React 19 e Tailwind CSS 4, com os tokens do design system em CSS |
| Testes | Vitest e Testing Library |
| Hospedagem | Bucket do Cloud Storage, atrás de um Worker da Cloudflare |
| Infraestrutura | Terraform e GitHub Actions |

## Estrutura

```text
├── .github/workflows/
│   ├── deploy.yml            # lint, testes, build e publicação no bucket
│   └── infra.yml             # plan e apply do Terraform
├── docs/                     # documentação técnica
├── infra/terraform/
│   └── environments/prd/     # bucket, service account de deploy e APIs
├── public/                   # arquivos com nome fixo: favicons, imagem de compartilhamento e currículo
├── scripts/
│   └── prerender.ts          # injeta o HTML no build e gera robots.txt e sitemap.xml
├── src/
│   ├── assets/images/        # foto e capturas dos projetos, em WebP
│   ├── components/
│   │   ├── network/          # padrão de nós animado do hero
│   │   ├── projects/         # card e painel de detalhe dos projetos
│   │   ├── sections/         # seções da página, uma por arquivo
│   │   └── ui/               # componentes reutilizáveis: botões, títulos, tags
│   ├── content/
│   │   ├── profile.ts        # textos do hero e do sobre, contatos e links
│   │   ├── projects.ts       # projetos: textos, imagens e ordem
│   │   └── skills.ts         # grupos de competências
│   ├── styles/
│   │   ├── tokens.css        # cores, fontes, espaçamentos e tamanhos
│   │   └── globals.css       # tema do Tailwind e estilos globais
│   ├── entry-server.tsx      # renderização usada pelo prerender
│   └── main.tsx              # entrada no navegador
├── index.html                # meta tags de SEO, Open Graph e dados estruturados
└── docker-compose.yml        # ambiente local
```

## Rodar localmente

Com Docker:

```bash
docker compose up --build
```

Sem Docker (Node.js 24):

```bash
cp .env.example .env.local
npm ci
npm run dev
```

O site abre em http://localhost:5173.

Verificações:

```bash
npm run lint
npm test
npm run build
```

O build precisa da variável `VITE_SITE_URL`, usada no canonical, nas tags de Open Graph e no sitemap. Localmente ela vem do `.env.local`; sem ela, o build falha de propósito.

## Documentação

- [Infraestrutura](docs/infrastructure.md): deploy, GCP, Cloudflare e o Worker.
