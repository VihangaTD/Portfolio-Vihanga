export interface Credential {
  title: string
  issuer: string
  date: string
  detail?: string
  kind: 'degree' | 'certificate' | 'award'
}

export const credentials: Credential[] = [
  {
    kind: 'degree',
    title: 'BSc Engineering (Honours)',
    issuer: 'University of Moratuwa',
    date: '2021 – 2025',
  },
  {
    kind: 'certificate',
    title: 'Certificate in Software Development',
    issuer: 'Institute of Computer Engineering (ICET)',
    date: '2025',
    detail: 'Java SE and EE, Servlets, JavaFX, OOP, design patterns, Hibernate, React and Angular.',
  },
  {
    kind: 'award',
    title: 'Best Employee of the Month',
    issuer: 'SPIL Labs',
    date: 'August 2026',
  },
]
