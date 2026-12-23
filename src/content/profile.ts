import photo from '@/assets/images/profile.webp'

export const profile = {
  name: 'Giovani Appezzato',
  role: 'Software Engineer',
  location: 'São Paulo, Brasil',
  photo,
  headline: {
    lead: 'Arquitetando sistemas',
    highlight: 'que escalam.',
  },
  summary:
    'Desenvolvo aplicações web e mobile sempre de olho na arquitetura: como as partes se conectam, como o sistema aguenta carga e como continua simples de manter.',
  about: {
    title: 'Gosto de construir sistemas que aguentam crescer.',
    paragraphs: [
      'Há mais de 4 anos e meio desenvolvo e evoluo aplicações sempre de olho na arquitetura: como as partes se conectam, como o sistema se comporta sob carga e como ele continua simples de manter. Design patterns e boas práticas são as ferramentas que uso para chegar lá.',
      'Na prática, isso significou trabalhar em plataformas com mais de 600 mil usuários ativos, resolvendo desafios de alta concorrência, processamento assíncrono e performance, em segmentos como marketplaces com logística de entregas, telefonia e gestão pública.',
    ],
  },
  resume: {
    url: '/curriculo-giovani-appezzato.pdf',
    fileName: 'Currículo Giovani Appezzato.pdf',
  },
  contact: {
    email: 'giovani.appezzato@gmail.com',
    linkedin: 'https://www.linkedin.com/in/giovani-appezzato',
    github: 'https://github.com/GiovaniAppezzato',
    whatsapp: 'https://wa.me/5519994947867',
  },
} as const
