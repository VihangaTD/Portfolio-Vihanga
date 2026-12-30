export interface Experience {
  company: string
  dates: string
  roles: { title: string; dates: string }[]
  summary: string
  outcomes: { area: string; detail: string }[]
  stack: string[]
}

export const experience: [spilLabs: Experience, cloudyWare: Experience] = [
  {
    company: 'Spil Labs',
    dates: 'Mar 2026 – Present',
    roles: [
      { title: 'Associate Software Engineer', dates: 'Aug 2026 – Present' },
      { title: 'Software Engineer Intern', dates: 'Mar – Aug 2026' },
    ],
    summary:
      'Industrial software for cutting and machining: the Opti and Opti TV Windows desktop applications, CNC machine integrations and CAD/CAM services.',
    outcomes: [
      {
        area: 'Cutting optimization',
        detail:
          '2D cutting engines in Rust using guillotine cutting, knapsack and heuristic search, with machine constraints and stock-priority rules.',
      },
      {
        area: 'CNC and DXF',
        detail:
          'Machine file generators, including G-code, and fixes for DXF geometry involving arcs, ellipses, rotation and overlapping cut lines.',
      },
      {
        area: 'Layout editing',
        detail:
          'An interactive React and Three.js editor with drag and drop, rotation, undo/redo and automatic checks on cutting sequences and machine rules.',
      },
      {
        area: 'Services and data',
        detail:
          'Spring Boot endpoints for shape-order duplication and multi-format export, plus transactional SQL Server inventory and offcut features in Rust.',
      },
      {
        area: 'Shop-floor reliability',
        detail:
          'Configurable labels, batch traceability, safe multi-instance startup on Windows and resilient database lookups.',
      },
      {
        area: 'Testing',
        detail:
          'Unit tests in Rust, Java and JavaScript, defect fixes, shared-module refactoring and documented algorithms.',
      },
    ],
    stack: ['Rust', 'Tauri', 'React', 'Three.js', 'Java', 'Spring Boot', 'SQL Server'],
  },
  {
    company: 'CloudyWare',
    dates: 'May – Dec 2025',
    roles: [{ title: 'Software Engineer Intern', dates: 'May – Dec 2025' }],
    summary:
      'Full-stack web applications, from requirements analysis through testing and deployment.',
    outcomes: [
      {
        area: 'Full-stack delivery',
        detail: 'REST APIs, responsive interfaces and MySQL persistence with Spring Boot and React.',
      },
      {
        area: 'Authentication',
        detail: 'JWT authentication and email verification for user accounts.',
      },
      {
        area: 'Backend logic',
        detail: 'Business logic and database interactions across the development life cycle.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'React', 'MySQL'],
  },
]

/** One documented benchmark job from the CV. Not a general performance claim. */
export const benchmark = { beforeSeconds: 592, afterSeconds: 328, reduction: 'About 45%' } as const
