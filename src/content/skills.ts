export type SkillGroup = {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  { title: 'Backend', items: ['PHP', 'Laravel', 'Hyperf', 'Symfony', 'Swoole', 'Golang', 'Node.js', 'NestJS'] },
  { title: 'Frontend e mobile', items: ['JavaScript', 'React', 'React Native', 'Next.js', 'Vue.js', 'jQuery'] },
  { title: 'Dados', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { title: 'Cloud e infra', items: ['Docker', 'AWS', 'Google Cloud', 'Terraform', 'CI/CD', 'RabbitMQ'] },
  { title: 'Arquitetura', items: ['Microsserviços', 'Monólito modular', 'SOLID', 'Design patterns', 'DDD', 'TDD', 'MVC'] },
]
