export type SkillGroup = {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  { title: 'Backend', items: ['PHP', 'Laravel', 'Hyperf', 'Symfony', 'Swoole', 'Golang', 'NestJS'] },
  { title: 'Frontend e mobile', items: ['JavaScript', 'React', 'React Native', 'Next.js', 'Vue.js', 'jQuery'] },
  { title: 'Dados', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { title: 'Cloud e infra', items: ['Docker', 'AWS', 'Google Cloud', 'Terraform', 'CI/CD', 'RabbitMQ'] },
  { title: 'Arquitetura', items: ['Monólito Modular', 'Microsserviços', 'APIs REST', 'DDD', 'MVC'] },
  {
    title: 'Padrões e boas práticas',
    items: ['SOLID', 'Design patterns', 'Factory Pattern', 'Strategy Pattern', 'Observer Pattern', 'TDD'],
  },
]
