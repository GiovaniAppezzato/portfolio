import coinzz from '@/assets/images/projects/coinzz.webp'
import letsDeliver from '@/assets/images/projects/lets-deliver.webp'
import logzz from '@/assets/images/projects/logzz.webp'
import lovekarAutomotive from '@/assets/images/projects/lovekar-automotive.webp'
import saic from '@/assets/images/projects/saic.webp'
import tipMvno5g from '@/assets/images/projects/tip-mvno-5g.webp'
import writeflow from '@/assets/images/projects/writeflow.webp'

export type Project = {
  slug: string
  name: string
  tag: string
  summary: string
  description: string
  role: string
  image: string
  imageWidth: number
  imageHeight: number
  imageAlt: string
}

export const projects: Project[] = [
  {
    slug: 'logzz',
    name: 'Logzz',
    tag: 'Logística',
    summary:
      'Primeira plataforma brasileira de afiliação para produtos físicos no modelo de pagamento na entrega, com operação nos 27 estados.',
    description: 'Plataforma de afiliados para produtos físicos com pagamento na entrega.',
    role: 'Atuei no desenvolvimento e na evolução da plataforma principal, com foco na gestão de estoque e na logística com os entregadores, módulos que sustentavam toda a operação. Participei das decisões técnicas e propus melhorias de performance e escalabilidade. Também estive na reconstrução dos apps de usuários, entregadores e gestores de armazém, com uma interface moderna e uma identidade visual única entre os produtos.',
    image: logzz,
    imageWidth: 596,
    imageHeight: 598,
    imageAlt: 'Tela da plataforma Logzz',
  },
  {
    slug: 'coinzz',
    name: 'Coinzz',
    tag: 'Marketplace',
    summary: 'Plataforma de vendas online com ferramentas para produtores e afiliados escalarem seus negócios digitais.',
    description: 'Plataforma completa de vendas online para produtores e afiliados expandirem seus negócios digitais.',
    role: 'A Coinzz fazia parte do ecossistema da Logzz. Atuei no desenvolvimento e na manutenção da plataforma e cuidei da integração entre ela e os outros produtos da empresa para que tudo funcionasse como uma operação só.',
    image: coinzz,
    imageWidth: 713,
    imageHeight: 892,
    imageAlt: 'Tela da plataforma Coinzz',
  },
  {
    slug: 'tip-mvno-5g',
    name: 'TIP MVNO 5G',
    tag: 'Telecom',
    summary:
      'Plataforma de operadora móvel virtual 5G da TIP Brasil, com telefonia fixa e móvel para provedores e empresas.',
    description:
      'Operadora móvel virtual que permite a provedores de internet oferecer 5G com marca própria sobre a rede das grandes operadoras.',
    role: 'Atuei na evolução e manutenção da plataforma MVNO 5G e fui responsável pela qualidade do código e pela publicação dos softwares. Desenvolvi e mantive as integrações com operadoras como Surf, Telecall, Unifique e Arqia. Também participei do onboarding de novos desenvolvedores e ajudei o time a se adaptar aos processos da empresa.',
    image: tipMvno5g,
    imageWidth: 672,
    imageHeight: 894,
    imageAlt: 'Tela da plataforma TIP MVNO 5G',
  },
  {
    slug: 'lets-deliver',
    name: "Let's Deliver",
    tag: 'Mobile · Logística',
    summary: 'Plataforma de entregas que liga farmácias e lojas a motoboys da região, hoje conhecida como MandaJá.',
    description:
      'Conecta entregadores e motoristas a quem precisa de entregas locais, com pontos no mapa e aceite de corridas. App na Google Play.',
    role: 'Estive à frente da reconstrução do app dos entregadores, do zero. Conduzi o projeto de ponta a ponta, desde o protótipo e as decisões de interface até a implementação e a integração com a API. O resultado foi um app moderno e com a cara da marca, pensado pra deixar o dia a dia dos entregadores mais simples. Depois da entrega, passei a cuidar também da manutenção da plataforma web.',
    image: letsDeliver,
    imageWidth: 427,
    imageHeight: 761,
    imageAlt: "Tela do app Let's Deliver",
  },
  {
    slug: 'writeflow',
    name: 'Writeflow',
    tag: 'BPMN',
    summary: 'Plataforma low-code para empresas modelarem e automatizarem seus fluxos de trabalho com BPMN.',
    description: 'Sistema low-code de fluxos em BPMN: desenho do processo, execução e relatórios.',
    role: 'Na Writeflow participei do ecossistema inteiro da plataforma voltada ao mundo corporativo. Trabalhei no app mobile, no site institucional, no sistema de gestão e na plataforma de cursos. A ideia era deixar as empresas modelarem seus processos com BPMN, rodarem tudo de forma automática e acompanharem os resultados em relatórios.',
    image: writeflow,
    imageWidth: 900,
    imageHeight: 900,
    imageAlt: 'Tela do sistema Writeflow',
  },
  {
    slug: 'saic',
    name: 'SAIC',
    tag: 'Gestão pública',
    summary: 'Plataforma de gestão pública que automatiza o atendimento do 156 e os processos internos das prefeituras.',
    description: 'Gestão do serviço 156 de prefeituras, com um modelador BPMN para automatizar processos da cidade sem programar.',
    role: 'O SAIC nasceu em paralelo à Writeflow e foi pensado só para a gestão pública. Com ele as cidades em que a gente prestava o serviço do 156 gerenciavam os processos internos e os atendimentos. Trabalhei na integração com o modelador BPMN que deixa criar e automatizar esses fluxos sem precisar programar.',
    image: saic,
    imageWidth: 1200,
    imageHeight: 567,
    imageAlt: 'Tela do sistema SAIC',
  },
  {
    slug: 'lovekar-automotive',
    name: 'Lovekar Automotive',
    tag: 'Mobile · Automotivo',
    summary: 'Plataforma que conecta clientes, oficinas e fornecedores de autopeças do orçamento até o serviço pronto.',
    description: 'Agendamentos que conectam donos de veículos, lojas de autopeças e oficinas.',
    role: 'Foi meu primeiro projeto numa software house e participei de todas as etapas do planejamento ao deploy. Desenvolvemos a API em Laravel e o app em React Native que liga o cliente à oficina e a oficina aos fornecedores de peças.',
    image: lovekarAutomotive,
    imageWidth: 900,
    imageHeight: 429,
    imageAlt: 'Tela da plataforma Lovekar Automotive',
  },
]
