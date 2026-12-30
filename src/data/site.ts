export const site = {
  name: 'Vihanga Tharuka',
  fullName: 'Vihanga Tharuka Dharmawardhana',
  roles: ['Associate Software Engineer', 'Full-Stack Developer'],
  statement:
    'Building reliable software, intelligent optimization systems and intuitive digital experiences.',
  location: 'Sri Lanka',
  email: 'vihangatd99@gmail.com',
  github: 'https://github.com/VihangaTD',
  repositories: 'https://github.com/VihangaTD?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/vihanga-tharuka/',
  cv: '/Vihanga-Tharuka-CV.pdf',
} as const

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

export const sectionIds: readonly string[] = navigation.map((item) => item.id)
