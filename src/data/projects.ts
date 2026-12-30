export type ProjectCategory = 'Web' | 'Desktop' | 'Backend' | 'Research'
export type DiagramId = 'eventos' | 'microservices' | 'fracture'

export type ProjectVisual =
  | { type: 'image'; name: string; alt: string; note?: string }
  | { type: 'diagram'; id: DiagramId; alt: string; note: string }

export interface Project {
  id: string
  title: string
  kind: string
  year: string
  status?: string
  categories: ProjectCategory[]
  summary: string
  problem: string
  built: string[]
  role: string
  stack: string[]
  visuals: [ProjectVisual, ...ProjectVisual[]]
  links: { label: string; href: string }[]
  /** Shown instead of links when there is no public source. */
  sourceNote?: string
}

export const projectFilters = ['All', 'Web', 'Desktop', 'Backend', 'Research'] as const
export type ProjectFilter = (typeof projectFilters)[number]

export const projects: Project[] = [
  {
    id: 'eventos',
    title: 'EventOS',
    kind: 'Multi-tenant event management platform',
    year: '2026',
    status: 'Pre-production',
    categories: ['Web', 'Backend'],
    summary:
      'Planning, ticketing, workforce, procurement and finance in one modular monolith, with each tenant isolated in the database itself.',
    problem:
      'Running an event spans many disciplines, and each organizer’s data has to stay separate from every other’s. EventOS keeps the modules in one deployable application while enforcing the boundaries between them.',
    built: [
      '45+ modules with automated architecture-boundary checks.',
      'Tenant isolation through PostgreSQL row-level security and role-based access control.',
      'Session authentication with passkeys and TOTP.',
      'Atomic ticket inventory updates and offline gate check-in using signed snapshots.',
      'Integrations between applications over OAuth2 and HMAC-signed webhooks.',
      'Unit, integration, contract and browser tests, with GitHub Actions pipelines and AWS Terraform infrastructure prepared.',
    ],
    role: 'Personal project: architecture, backend and frontend',
    stack: ['Java 21', 'Spring Boot', 'Spring Modulith', 'PostgreSQL', 'Next.js', 'React', 'TypeScript'],
    visuals: [
      {
        type: 'diagram',
        id: 'eventos',
        alt: 'Architecture diagram: Next.js applications and an offline gate check-in client call a Spring Boot modular monolith containing planning, ticketing, workforce, procurement and finance modules. It stores data in PostgreSQL with row-level security and exchanges signed webhooks with other applications.',
        note: 'Architecture diagram, simplified',
      },
    ],
    links: [],
    sourceNote: 'The source is private while the platform is in pre-production.',
  },
  {
    id: 'vvrue',
    title: 'VVRUE',
    kind: 'E-commerce storefront and administration',
    year: '2026',
    status: 'Pre-production',
    categories: ['Web'],
    summary:
      'A streetwear store and its back office in one Next.js application, built so stock and payments stay correct when things go wrong.',
    problem:
      'Two shoppers can want the last item, and payment providers can deliver the same event twice. VVRUE reserves stock atomically and treats every payment webhook as something that may repeat.',
    built: [
      'Storefront and administration for checkout, inventory, fulfilment, products and reporting.',
      'Atomic stock reservations during checkout.',
      'Stripe and PayPal integrations with verified, idempotent webhooks.',
      'A transactional email outbox that retries failed sends.',
      'Administration security with role checks, Argon2id hashing, revocable sessions and audit logging.',
      'Vitest and Playwright test suites.',
    ],
    role: 'Personal project: storefront, administration and data model',
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Stripe', 'PayPal'],
    visuals: [
      {
        type: 'image',
        name: 'vvrue-home',
        alt: 'VVRUE storefront home page with the headline Worn Different over illustrated hoodies',
        note: 'Running locally with demo catalogue data',
      },
      {
        type: 'image',
        name: 'vvrue-shop',
        alt: 'VVRUE shop page with category and size filters beside a product grid',
        note: 'Shop with filters, demo data',
      },
      {
        type: 'image',
        name: 'vvrue-product',
        alt: 'VVRUE product page for a pullover hoodie with colour and size options',
        note: 'Product page, demo data',
      },
    ],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/VihangaTD/VVRUE' }],
  },
  {
    id: 'fracture',
    title: 'Computational Modelling of Rubber Fracture Mechanics',
    kind: 'University research',
    year: '2024 – 2025',
    categories: ['Research'],
    summary:
      'Custom rubber material models for the Peridigm peridynamics code, run in parallel with MPI to simulate how cracks grow.',
    problem:
      'Rubber stretches a long way before it tears, which is hard to describe with conventional mesh-based models. Peridynamics represents the material as interacting points, so cracks can form wherever bonds break.',
    built: [
      'Hyperelastic and viscoelastic material models added to Peridigm in C++.',
      'MPI-based parallel computation for the fracture simulations.',
      'Python automation for simulation setup, post-processing and analysis with NumPy and Pandas.',
      'Crack propagation and stress fields visualized in ParaView.',
    ],
    role: 'University research project: material models, automation and analysis',
    stack: ['C++', 'MPI', 'Peridigm', 'Python', 'MATLAB', 'ParaView'],
    visuals: [
      {
        type: 'diagram',
        id: 'fracture',
        alt: 'Illustration of a material drawn as a lattice of points joined by bonds, with the bonds along a crack broken.',
        note: 'Conceptual illustration, not simulation output',
      },
    ],
    links: [],
    sourceNote: 'University research. There is no public repository.',
  },
  {
    id: 'employee-management',
    title: 'Employee Management System',
    kind: 'Microservices backend',
    year: '2025',
    categories: ['Backend'],
    summary:
      'Employee and department services behind an API gateway, with service discovery and shared configuration.',
    problem:
      'Splitting a system into services creates new questions: how they find each other, how they share configuration and how a change reaches all of them. This project works through each one with Spring Cloud.',
    built: [
      'Separate employee and department services, each with its own MySQL persistence.',
      'A Eureka service registry and a single API gateway entry point.',
      'Centralized configuration through a config server, with updates sent over RabbitMQ.',
      'Service-to-service calls with OpenFeign.',
    ],
    role: 'Personal project: service design and implementation',
    stack: ['Java', 'Spring Boot', 'Spring Cloud', 'MySQL', 'RabbitMQ', 'Docker'],
    visuals: [
      {
        type: 'diagram',
        id: 'microservices',
        alt: 'Architecture diagram: clients reach an API gateway, which routes to the employee and department services. Both use a service registry, a config server and RabbitMQ, and the employee service calls the department service through OpenFeign.',
        note: 'Architecture diagram, from the public source',
      },
    ],
    links: [
      {
        label: 'Source on GitHub',
        href: 'https://github.com/VihangaTD/employee-management-microservices',
      },
    ],
  },
  {
    id: 'all-day-cinema',
    title: 'All Day Cinema',
    kind: 'Video streaming application',
    year: '2025',
    categories: ['Web'],
    summary: 'A streaming application with accounts, profiles and watchlists.',
    problem:
      'A streaming service needs more than a video player: verified accounts, different permissions for viewers and administrators, and a way to come back to titles later.',
    built: [
      'A Spring Boot REST API with MySQL and an Angular client.',
      'JWT authentication with email verification.',
      'Role-based access for users and administrators.',
      'User profiles and watchlists.',
    ],
    role: 'Personal project: API and client',
    stack: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'JWT'],
    visuals: [
      {
        type: 'image',
        name: 'all-day-cinema',
        alt: 'All Day Cinema landing page with a red curtain backdrop and an email sign-up form',
        note: 'Landing page, running locally',
      },
    ],
    links: [
      { label: 'Backend on GitHub', href: 'https://github.com/VihangaTD/All-day-cinema' },
      { label: 'Frontend on GitHub', href: 'https://github.com/VihangaTD/All-day-cinema_Frontend' },
    ],
  },
  {
    id: 'budget-analytics',
    title: 'Budget Analytics System',
    kind: 'Personal budgeting application',
    year: '2025',
    categories: ['Web'],
    summary: 'Income and expense tracking with charts and Excel import and export.',
    problem:
      'Budget data usually starts in a spreadsheet and often needs to end in one. This application adds categories, dashboards and filters without locking the data in.',
    built: [
      'Income, expense and category tracking on Spring Boot and MySQL.',
      'JWT authentication for user accounts.',
      'Dashboards built with Recharts.',
      'Excel import and export with Apache POI.',
    ],
    role: 'Personal project: API and client',
    stack: ['Java', 'Spring Boot', 'React', 'MySQL', 'Recharts', 'Apache POI'],
    visuals: [
      {
        type: 'image',
        name: 'budget-analytics',
        alt: 'Budget Analytics dashboard showing balance, income and expense totals, recent transactions and a donut chart',
        note: 'Dashboard with sample data',
      },
    ],
    links: [
      { label: 'Backend on GitHub', href: 'https://github.com/VihangaTD/Budget-analytics-backend' },
      { label: 'Frontend on GitHub', href: 'https://github.com/VihangaTD/Budget-analytics-frontend' },
    ],
  },
  {
    id: 'cad-shape-designer',
    title: 'CAD Shape Designer',
    kind: 'Desktop shape design tool',
    year: '2026',
    categories: ['Desktop'],
    summary: 'Parametric shapes with live dimensions, exported as PNG or DXF.',
    problem:
      'Drawing a simple dimensioned part in a full CAD package is slow. Here you type the measurements, check the preview and export a DXF file.',
    built: [
      'A Rust geometry engine for shapes, transforms, bounds and dimensions.',
      'A custom ASCII DXF writer, plus plain and dimensioned PNG export.',
      'A React and Canvas preview with grid, zoom and pan.',
      'Five parametric shapes with rotation and flipping.',
    ],
    role: 'Personal project: geometry engine and interface',
    stack: ['Rust', 'Tauri', 'React', 'TypeScript', 'Canvas'],
    visuals: [
      {
        type: 'image',
        name: 'cad-shape-designer',
        alt: 'CAD Shape Designer showing an L-shaped part with dimension lines of 1200, 1000, 500 and 400 millimetres',
        note: 'Application interface with an L-shaped part',
      },
    ],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/VihangaTD/Cad-shape-designer' }],
  },
]
