// ─── Shared portfolio data ──────────────────────────────────────────────────
// Single source of truth for the home page (network map, companies,
// credentials), the /resume page, and the generated résumé PDF.

import type { YearMonth } from '../lib/dates'

export type LineId = 'cdx' | 'empite' | 'klexd' | 'codexeed' | 'gamexeed' | 'fiverr' | 'melsta' | 'foss' | 'uni'
export type RoleKind = 'job' | 'intern' | 'founder' | 'freelance' | 'video' | 'volunteer'

export interface Role {
  /** Stop / card id on the map. */
  id: string
  title: string
  kind: RoleKind
  /** Short text under the map stop; null = no label. */
  stopLabel: string | null
  start: YearMonth
  /** null = present. */
  end: YearMonth | null
  /** Also draw a stop at the role's end. */
  endStop?: boolean
  /** Map card bullets (1 to 5). */
  highlights: string[]
  /** Résumé / PDF bullets. */
  responsibilities: string[]
  tech: string[]
}

export interface Company {
  line: LineId
  company: string
  color: string
  url?: string
  /** Client-facing blurb for "Companies I run". */
  pitch?: string
  branchesFrom?: LineId
  roles: Role[]
}

export interface Education {
  id: string
  degree: string
  institution: string
  grade: string
  location: string
  start: YearMonth
  end: YearMonth
  stopLabel: string
  highlights: string[]
}

export const profile = {
  name: 'Leo Felcianas',
  title: 'Co-founder | Solution Architect',
  location: 'Colombo, Western Province, Sri Lanka',
  email: 'leogavin123@outlook.com',
  linkedin: 'https://www.linkedin.com/in/leogavin/',
  linkedinHandle: 'linkedin.com/in/leogavin',
  github: 'https://github.com/DFanso',
  githubHandle: 'github.com/DFanso',
  portfolio: 'https://itsme.dfanso.dev/',
  portfolioHandle: 'itsme.dfanso.dev',
  lede: 'Solution architect and co-founder in Colombo. I design, build and run cloud platforms. Below is the network so far: each line is a company, each stop a role.',
  summary:
    'Solution architect and co-founder in Colombo. I design, build and run cloud platforms: Senior Software Engineer at CD Extreme OPC, DevOps Engineer at Empite, and co-founder of CodeXeed, KlexD and GameXeed. First class honours in Software Engineering from the University of Plymouth.',
}

export const LINE_ORDER: LineId[] = ['cdx', 'empite', 'klexd', 'codexeed', 'gamexeed', 'fiverr', 'melsta', 'foss', 'uni']

export const UNI_LINE = { line: 'uni', name: 'University', color: '#8a8d8f' } as const

export const companies: Company[] = [
  {
    line: 'cdx',
    company: 'CD Extreme OPC',
    color: '#e4002b',
    roles: [
      {
        id: 'cdx',
        title: 'Senior Software Engineer',
        kind: 'job',
        stopLabel: 'Senior engineer',
        start: '2026-03',
        end: null,
        highlights: [
          'Built the KYC platform for 747Live: document checks and face matching',
          'Trained and tuned Python models for identity checks and fraud detection',
          'Load-balanced, auto-scaling infrastructure across Cloudflare and Azure',
          'Azure DevOps pipelines for the platform and for shipping the ML models',
          '.NET Core with Clean Architecture, CQRS and EF Core on PostgreSQL',
        ],
        responsibilities: [
          'Developing and maintaining high-performance applications using .NET Core and Clean Architecture principles',
          'Integrating Azure DevOps pipelines for CI/CD and leveraging Azure Web Services for cloud deployments',
          'Applying architectural patterns including Mediator, CQRS, and Domain-Driven Design (DDD)',
          'Working with Entity Framework Core and PostgreSQL for robust, scalable data access layers',
          'Delivering innovative software solutions and game-related applications for a global audience',
          'Built a KYC (Know Your Customer) verification platform for 747Live, covering document and facial-similarity verification workflows',
          'Trained and fine-tuned custom Python ML models for automated identity verification and fraud detection',
          'Designed load-balanced, auto-scaling infrastructure across Cloudflare and Azure to handle high-throughput verification traffic',
          'Set up Azure DevOps (ADO) pipelines for CI/CD of the KYC platform and automated ML model deployment',
        ],
        tech: ['.NET Core', 'C#', 'Azure DevOps', 'Azure', 'EF Core', 'PostgreSQL', 'Clean Architecture', 'Mediator', 'Python', 'PyTorch', 'Cloudflare', 'Docker', 'Redis'],
      },
    ],
  },
  {
    line: 'empite',
    company: 'Empite',
    color: '#f2a900',
    roles: [
      {
        id: 'intern',
        title: 'Software Engineer Intern',
        kind: 'intern',
        stopLabel: 'Intern',
        start: '2024-07',
        end: '2024-10',
        highlights: [
          'NestJS microservices with Next.js frontends',
          'Refactored core services to cut latency',
          'Helped containerise services and improve CI/CD before launch',
        ],
        responsibilities: [
          'Developed NestJS microservices backends and integrated Next.js frontends',
          'Optimized code performance by refactoring core services, reducing latency',
          'Contributed to microservices-based architecture, enhancing modularity',
          'Assisted in CI/CD pipeline improvements and containerization of services',
        ],
        tech: ['AWS', 'React', 'Nest.js', 'Node.js', 'Linux', 'Git'],
      },
      {
        id: 'assoc',
        title: 'Associate DevOps Engineer',
        kind: 'job',
        stopLabel: 'Associate',
        start: '2024-11',
        end: '2025-07',
        highlights: [
          'Moved a 13-year-old app onto Docker and ECS; infrastructure cost fell 3×',
          'Azure infrastructure as code with Terraform and Bash; provisioning 60% faster',
          'Rescued a project the previous DevOps team dropped and shipped it to production',
          'Containerised every service with the developers and handled end-of-life upgrades',
        ],
        responsibilities: [
          'Migrated legacy project to modern Docker/ECS, reducing costs by 3x and enhancing maintainability',
          'Built Azure IaC with Terraform, reducing provisioning time by 60% and standardizing deployments',
          'Recovered an abandoned project, designing the infrastructure charter and deploying to production',
          'Refactored legacy Terraform scripts to integrate with modern services for easier scaling',
          'Designed and executed artillery-based load testing and auto-scaling improvements',
        ],
        tech: ['AWS', 'Nest.js', 'Go', 'Linux', 'TypeScript', 'Azure DevOps', 'Terraform', 'Artillery'],
      },
      {
        id: 'devops',
        title: 'DevOps Engineer',
        kind: 'job',
        stopLabel: 'DevOps engineer',
        start: '2025-08',
        end: null,
        highlights: [
          'Moved a compliance-heavy app from Azure to AWS in one week',
          'Auto-scaling that cut cost 20% without losing availability',
          'Load tests with Artillery found Terraform limits; infra now scales 70% further',
          'Disaster recovery and a move to immutable infrastructure with Terraform',
          'Faster CI/CD and containerised services',
        ],
        responsibilities: [
          'Implemented auto-scaling solutions, achieving a 20% cost reduction while maintaining high availability',
          'Executed disaster recovery plans and led migrations to immutable infrastructure using Terraform',
          'Conducted load testing using Artillery, improving infrastructure scalability by 70%',
          'Collaborated with developers to optimize codebases, ensuring systems handled increased traffic',
          'Enhanced CI/CD pipelines and containerized services, accelerating deployments',
        ],
        tech: ['AWS', 'Azure', 'Linux', 'Terraform', 'Packer', 'Go', 'Kubernetes', 'Docker', 'Artillery', 'Rapid7'],
      },
    ],
  },
  {
    line: 'klexd',
    company: 'KlexD',
    color: '#00965e',
    url: 'https://klexd.com',
    pitch:
      'Custom software, mobile apps and AI automation for startups. Assistants that take repetitive work off your team, and APIs that connect the tools you already use.',
    roles: [
      {
        id: 'klexd',
        title: 'Co-founder & CTO',
        kind: 'founder',
        stopLabel: 'Co-founder, CTO',
        start: '2024-10',
        end: null,
        highlights: [
          'AI assistants and workflow automation with Python, OpenAI and LangChain',
          'Mobile and web apps with React Native and Next.js',
          'REST, GraphQL and ETL pipelines that connect business tools',
          'Set the team standard: QA, Docker and continuous deployment',
        ],
        responsibilities: [
          'Architecting intelligent systems and smart assistants using Python, OpenAI, and LangChain',
          'Steering development of mobile and web platforms using React Native and Next.js',
          'Building robust REST/GraphQL API pipelines and ETL processes to connect business tools',
          'Establishing high-quality code culture through QA testing, Docker, and CI/CD pipelines',
        ],
        tech: ['Python', 'OpenAI', 'LangChain', 'React Native', 'Next.js', 'Docker'],
      },
    ],
  },
  {
    line: 'codexeed',
    company: 'CodeXeed',
    color: '#0057b8',
    url: 'https://codexeed.com',
    pitch:
      'Web platforms and security for businesses. We take projects from first workshop to production, and rebuild old Angular and PHP systems as modern services.',
    roles: [
      {
        id: 'codexeed',
        title: 'Co-founder & CTO',
        kind: 'founder',
        stopLabel: 'Co-founder, CTO',
        start: '2025-06',
        end: null,
        highlights: [
          'Sets the stack and architecture for client projects, discovery to deployment',
          'Next.js, NestJS and PostgreSQL apps built for 99.9% uptime',
          'Rebuilds old Angular and PHP systems as modern services',
          'SEO-ready builds with security designed in',
        ],
        responsibilities: [
          'Defining the tech stack and architectural patterns for client projects, from discovery to deployment',
          'Driving development of enterprise-grade web applications using Next.js, NestJS, and PostgreSQL',
          'Implementing high-performance SEO-optimized structures and robust security measures',
          'Leading legacy system revamps, migrating Angular/PHP monoliths to Next.js microservices',
        ],
        tech: ['Next.js', 'Nest.js', 'PostgreSQL', 'Docker', 'AWS', 'Terraform'],
      },
    ],
  },
  {
    line: 'gamexeed',
    company: 'GameXeed',
    color: '#c6007e',
    url: 'https://gamexeed.com',
    branchesFrom: 'codexeed',
    pitch:
      "Original Steam games and PSN cards for Sri Lankan gamers, delivered as official gifts with pay-later options. Built and run on CodeXeed's engineering.",
    roles: [
      {
        id: 'gamexeed',
        title: 'Co-founder',
        kind: 'founder',
        stopLabel: null,
        start: '2026-02',
        end: null,
        highlights: [
          'A marketplace for original Steam games and PSN cards in Sri Lanka',
          'Games arrive as official Steam gifts, so nobody hands over a password',
          'Pay in instalments with Koko or Payzy',
          'Runs on CodeXeed engineering; featured by Startup Sri Lanka',
        ],
        responsibilities: [
          'A marketplace for original Steam games and PSN cards in Sri Lanka',
          'Games arrive as official Steam gifts, so nobody hands over a password',
          'Pay in instalments with Koko or Payzy',
          'Runs on CodeXeed engineering; featured by Startup Sri Lanka',
        ],
        tech: ['Next.js', 'NestJS', 'PostgreSQL'],
      },
    ],
  },
  {
    line: 'fiverr',
    company: 'Fiverr',
    color: '#6f2c91',
    roles: [
      {
        id: 'fiverr-video',
        title: 'Video Editor',
        kind: 'video',
        stopLabel: 'Video editor',
        start: '2020-01',
        end: '2021-05',
        highlights: ['Edited video for international clients, from raw footage to delivery', 'Premiere Pro and After Effects'],
        responsibilities: [
          'Produced and edited professional video content for international clients',
          'Managed end-to-end video production workflow from raw footage to final delivery',
        ],
        tech: ['Premiere Pro', 'After Effects'],
      },
      {
        id: 'fiverr-swe',
        title: 'Software Engineer',
        kind: 'freelance',
        stopLabel: 'Software engineer',
        start: '2023-05',
        end: '2025-05',
        endStop: true,
        highlights: ['Web and mobile apps for clients, requirements to deployment', 'Go and Node.js backends, Next.js frontends, on AWS'],
        responsibilities: [
          'Delivering custom web and mobile solutions for diverse client requirements',
          'Implementing secure, scalable full-stack architectures with Go and Node.js',
          'Managing end-to-end project lifecycle from requirements to deployment',
        ],
        tech: ['AWS', 'Next.js', 'Nest.js', 'Go', 'Linux', 'Prisma', 'Tailwind', 'Firebase'],
      },
    ],
  },
  {
    line: 'melsta',
    company: 'Melstasoft',
    color: '#a45a2a',
    roles: [
      {
        id: 'melsta',
        title: 'Software Engineer Intern',
        kind: 'intern',
        stopLabel: 'Intern',
        start: '2022-06',
        end: '2022-08',
        highlights: ['ASP.NET applications in C#', 'Queries and data models on MSSQL', 'Shipped production features with the senior engineers'],
        responsibilities: [
          'Developed and maintained enterprise applications using ASP.NET and the .NET framework',
          'Worked with MSSQL databases, writing queries and managing data models',
          'Collaborated with senior engineers to deliver production-ready features',
        ],
        tech: ['.NET', 'ASP.NET', 'MSSQL', 'C#', 'Git'],
      },
    ],
  },
  {
    line: 'foss',
    company: 'FOSS Community NSBM',
    color: '#00a3ad',
    roles: [
      {
        id: 'foss-vol',
        title: 'Volunteer',
        kind: 'volunteer',
        stopLabel: 'Volunteer',
        start: '2020-06',
        end: '2021-06',
        highlights: ['Helped run community events and open-source initiatives'],
        responsibilities: ['Volunteered in community activities, supporting FOSS events and initiatives'],
        tech: ['Open Source'],
      },
      {
        id: 'foss-council',
        title: 'Council Member',
        kind: 'volunteer',
        stopLabel: 'Council',
        start: '2021-06',
        end: '2023-03',
        highlights: ['Drove open-source initiatives and grew the community', 'Organised workshops, events and hackathons'],
        responsibilities: [
          'Served as an active council member, driving open-source initiatives and community growth',
          'Organized and participated in FOSS events, workshops, and hackathons',
        ],
        tech: ['Open Source', 'Linux'],
      },
      {
        id: 'foss-mkt',
        title: 'Digital Marketing Team Lead',
        kind: 'volunteer',
        stopLabel: 'Marketing lead',
        start: '2022-02',
        end: '2023-03',
        highlights: ['Led the digital marketing team: campaigns and outreach', "Lined up marketing with the council's events"],
        responsibilities: [
          'Led the digital marketing team, managing campaigns and community outreach',
          'Coordinated with council members to align marketing with community events',
        ],
        tech: ['Social Media', 'Design'],
      },
    ],
  },
]

export const education: Education[] = [
  {
    id: 'nsbm',
    degree: "Foundation Programme for Bachelor's Degree",
    institution: 'NSBM Green University',
    grade: '',
    location: 'Sri Lanka',
    start: '2020-03',
    end: '2021-04',
    stopLabel: 'Foundation, NSBM',
    highlights: ["Foundation year leading into the bachelor's degree"],
  },
  {
    id: 'uni',
    degree: 'BSc in Computer Software Engineering',
    institution: 'University of Plymouth',
    grade: 'First Class Honours',
    location: 'Plymouth, United Kingdom',
    start: '2021-06',
    end: '2024-12',
    stopLabel: 'BSc, Plymouth',
    highlights: [
      'Creative director at the Music Club',
      'Co-assistant editor at the Media Club',
      'Digital marketing lead at the FOSS Community',
    ],
  },
]

export const graduation = {
  id: 'grad',
  date: '2024-12',
  stopLabel: 'First class honours',
  title: 'First class honours',
  institution: 'University of Plymouth',
  highlights: ['Graduated with first class honours in Computer Software Engineering'],
} as const

export const certifications = [
  {
    name: 'Multicloud Network Associate',
    issuer: 'Aviatrix',
    date: 'Issued Sep 2025',
    expiry: 'Expires Sep 2028',
    id: 'Credential ID 2025-27675',
  },
  {
    name: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Issued May 2025',
    expiry: '',
    id: '',
  },
]

export const skillGroups = [
  { name: 'Cloud', skills: ['AWS', 'GCP', 'Azure', 'Cloudflare'] },
  { name: 'Containers', skills: ['Docker', 'Kubernetes', 'K3s', 'ECS', 'ELK'] },
  { name: 'IaC & CI/CD', skills: ['Terraform', 'Packer', 'Ansible', 'Jenkins', 'GitHub Actions', 'ArgoCD', 'Artillery'] },
  { name: 'Languages', skills: ['Go', 'Rust', 'Python', 'TypeScript', 'JavaScript', 'Node.js', 'C#'] },
  { name: 'Frameworks', skills: ['Next.js', 'Nest.js', 'FastAPI', 'Fiber', 'HTMX', 'GraphQL', 'React Native', '.NET Core', 'EF Core'] },
  { name: 'AI', skills: ['OpenAI', 'LangChain', 'AI Automation'] },
  { name: 'Databases', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase', 'Prisma', 'GORM', 'MSSQL'] },
  { name: 'Architecture', skills: ['Microservices', 'System Design', 'Clean Architecture', 'CQRS / Mediator', 'REST / GraphQL APIs', 'Technical Product Management'] },
  { name: 'Monitoring', skills: ['Prometheus', 'Grafana', 'Loki', 'Tempo', 'ELK Stack', 'Rapid7'] },
]

export const projects = [
  {
    name: 'kv',
    blurb: 'Keeps API keys away from AI coding agents. Rust, works with any MCP client.',
    url: 'https://github.com/DFanso/key-vault-for-llm',
  },
  {
    name: 'GameXeed',
    blurb: 'Steam games and PSN cards for Sri Lankan gamers, with pay-later.',
    url: 'https://gamexeed.com',
  },
  {
    name: 'commit-msg',
    blurb: 'Writes your git commit messages from the diff, in the terminal.',
    url: 'https://github.com/DFanso/commit-msg',
  },
  {
    name: 'QuickQuest',
    blurb: 'Finds nearby workers for a job and lets you chat with them live.',
    url: 'https://quick-quest.dfanso.dev',
  },
]
