export interface SkillGroup {
  id: 'languages' | 'backend' | 'frontend' | 'data' | 'engineering'
  title: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Java', 'Rust', 'TypeScript', 'JavaScript', 'SQL', 'Python', 'C++'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'Spring Modulith',
      'Spring Cloud',
      'REST APIs',
      'Node.js',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend and desktop',
    items: ['React', 'Next.js', 'Angular', 'Redux Toolkit', 'Three.js', 'Tauri', 'Tailwind CSS'],
  },
  {
    id: 'data',
    title: 'Data',
    items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Hibernate', 'Prisma', 'Flyway', 'ODBC'],
  },
  {
    id: 'engineering',
    title: 'Engineering and tooling',
    items: [
      'OOP',
      'SOLID',
      'Design patterns',
      'Computational geometry',
      'CAD/CAM',
      'Multithreading',
      'Git',
      'Azure DevOps',
      'Docker',
      'Maven',
      'GitHub Actions',
      'Terraform',
      'JUnit',
      'Testcontainers',
      'Vitest',
      'Playwright',
    ],
  },
]
