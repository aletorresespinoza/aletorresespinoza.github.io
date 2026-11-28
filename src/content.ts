export type Lang = 'es' | 'en'

type T = { es: string; en: string }

export const ui = {
  role: { es: 'Full Stack Developer', en: 'Full Stack Developer' },
  tagline: {
    es: 'Construyo plataformas corporativas de punta a punta: base de datos, backend, frontend, automatización, seguridad y despliegue.',
    en: 'I build enterprise platforms end to end: database, backend, frontend, automation, security and deployment.',
  },
  location: { es: 'Lima, Perú · Remoto o híbrido', en: 'Lima, Peru · Remote or hybrid' },
  projects: { es: 'Proyectos', en: 'Projects' },
  experience: { es: 'Experiencia', en: 'Experience' },
  stack: { es: 'Stack', en: 'Stack' },
  contact: { es: 'Hablemos', en: "Let's talk" },
  contactText: {
    es: '¿Tienes un producto que necesita alguien que lo lleve de la idea a producción? Escríbeme por LinkedIn.',
    en: 'Got a product that needs someone to take it from idea to production? Reach me on LinkedIn.',
  },
  confidential: {
    es: 'Sistemas internos de la empresa: se muestran logros y arquitectura, sin código ni datos.',
    en: 'Internal company systems: achievements and architecture shown, no code or data.',
  },
  awards: { es: 'Reconocimientos', en: 'Recognition' },
} satisfies Record<string, T>

export const metrics: { value: string; label: T }[] = [
  { value: '50+', label: { es: 'módulos en producción', en: 'modules in production' } },
  { value: '2,000+', label: { es: 'endpoints de API', en: 'API endpoints' } },
  { value: '~30', label: { es: 'bots RPA sobre el core', en: 'RPA bots on the core system' } },
  { value: '3', label: { es: 'plataformas corporativas', en: 'enterprise platforms' } },
]

export type Project = {
  name: string
  kind: T
  summary: T
  points: { es: string[]; en: string[] }
  tech: string[]
  link?: string
}

export const projects: Project[] = [
  {
    name: 'Q Net',
    kind: { es: 'Intranet corporativa · aseguradora', en: 'Corporate intranet · insurer' },
    summary: {
      es: 'La plataforma donde trabaja toda la compañía: finanzas, contabilidad, RR. HH., comercial, legal, siniestros y regulatorio en un solo lugar.',
      en: 'The platform the whole company works in: finance, accounting, HR, sales, legal, claims and regulatory in one place.',
    },
    points: {
      es: [
        'Más de 50 módulos y 2,000 endpoints: conciliaciones bancarias, rendiciones, compras, vacaciones, comisiones, facturas de proveedores, pólizas digitales…',
        'Integración con el core asegurador: lecturas, asientos contables y procesos masivos.',
        'Mapa 3D de funcionalidades, voz sintética y asistentes con IA.',
        'Perfiles y permisos por módulo, cierre de hallazgos de Kiuwan y bitácora de cambios.',
      ],
      en: [
        '50+ modules and 2,000+ endpoints: bank reconciliation, expense reports, purchasing, vacations, commissions, supplier invoices, digital policies…',
        'Integration with the core insurance system: reads, accounting entries and bulk processes.',
        '3D feature map, synthetic voice and AI assistants.',
        'Per-module roles and permissions, Kiuwan static-analysis remediation and change log.',
      ],
    },
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'SQL Server', 'React', 'TypeScript', 'Tailwind', 'Three.js', 'Windows Server'],
  },
  {
    name: 'Bots RPA',
    kind: { es: 'Automatización sobre el core', en: 'Core-system automation' },
    summary: {
      es: 'Unos 30 bots que hacen en minutos lo que tomaba días: aprobación masiva de órdenes de pago, carátulas, asientos y consultas regulatorias.',
      en: '~30 bots that do in minutes what used to take days: bulk payment-order approval, cover sheets, accounting entries and regulatory lookups.',
    },
    points: {
      es: [
        'Cola de ejecución con reintentos, horarios y monitoreo desde la intranet.',
        'Bots sobre terminal y sobre web (Playwright, Chromium sin GPU en WSL).',
        'Lote de 100 órdenes de pago aprobadas en una sola corrida.',
      ],
      en: [
        'Execution queue with retries, schedules and monitoring from the intranet.',
        'Terminal-based and web bots (Playwright, headless Chromium on WSL).',
        '100 payment orders approved in a single run.',
      ],
    },
    tech: ['Python', 'Playwright', 'Chromium', 'WSL', 'SQL Server'],
  },
  {
    name: 'Q Access',
    kind: { es: 'Extranet de corredores y clientes', en: 'Broker & customer extranet' },
    summary: {
      es: 'El portal externo de la aseguradora. Lo migré completo a la nube Oracle: base de datos, servidor de aplicaciones y caché.',
      en: "The insurer's external portal. I migrated it fully to Oracle's stack: database, application server and cache.",
    },
    points: {
      es: [
        'SQL Server → Oracle 19c: 62 entidades JPA y 23 consultas nativas traducidas.',
        'Despliegue en WebLogic 15 (Java 21) vía REST, con validación por log.',
        'Maestro de corredores al instante: aviso con reintentos, ETag/304 y Redis.',
        'Comisiones autogestionadas y seguimiento de grúas en tiempo real.',
      ],
      en: [
        'SQL Server → Oracle 19c: 62 JPA entities and 23 native queries translated.',
        'Deployed on WebLogic 15 (Java 21) via REST, validated through logs.',
        'Real-time broker master data: retried notifications, ETag/304 and Redis.',
        'Self-service commissions and real-time tow-truck tracking.',
      ],
    },
    tech: ['Java 21', 'Spring Boot', 'JPA', 'Oracle 19c', 'WebLogic', 'Redis', 'React'],
  },
  {
    name: 'PISQ',
    kind: { es: 'Plataforma Integral de Siniestros · equipo internacional', en: 'Claims platform · international team' },
    summary: {
      es: 'Plataforma de gestión de siniestros construida con un equipo de México y Perú.',
      en: 'Claims-management platform built with a team across Mexico and Peru.',
    },
    points: {
      es: [
        'Alta de proveedores con avance por tareas e integración con el core.',
        'Afiliación de corredores con firma de contratos y adjuntos.',
        'Solicitudes de corredores, ejecutivo integral y correos por estado.',
      ],
      en: [
        'Supplier onboarding with task-based progress and core-system integration.',
        'Broker affiliation with contract signing and attachments.',
        'Broker requests, account-executive view and status emails.',
      ],
    },
    tech: ['Vue', 'Bootstrap 5', 'Java', 'Spring Boot', 'JPA'],
  },
  {
    name: 'IA aplicada',
    kind: { es: 'Modelos propios y LLM', en: 'Own models & LLMs' },
    summary: {
      es: 'IA donde ahorra trabajo de verdad: inspecciones vehiculares, voz y asistentes.',
      en: 'AI where it really saves work: vehicle inspections, voice and assistants.',
    },
    points: {
      es: [
        'Detección de daños en autoinspecciones de vehículos.',
        'Voz sintética propia para la intranet.',
        'Búsqueda por voz y asistentes con LLM en los procesos.',
      ],
      en: [
        'Damage detection in vehicle self-inspections.',
        'Custom synthetic voice for the intranet.',
        'Voice search and LLM assistants inside workflows.',
      ],
    },
    tech: ['Python', 'Computer Vision', 'TTS', 'LLM APIs'],
  },
]

export const jobs: { title: T; dates: T; text: T }[] = [
  {
    title: { es: 'Desarrollador Semi Senior', en: 'Semi Senior Developer' },
    dates: { es: 'nov. 2026 – hoy', en: 'Nov 2026 – now' },
    text: {
      es: 'Q Access en Oracle + WebLogic + Redis, responsable de Q Net, bots, seguridad e IA.',
      en: 'Q Access on Oracle + WebLogic + Redis; owner of Q Net, bots, security and AI.',
    },
  },
  {
    title: { es: 'Analista de programación', en: 'Programmer Analyst' },
    dates: { es: 'may. 2026 – oct. 2026', en: 'May 2026 – Oct 2026' },
    text: {
      es: 'Arquitectura, APIs, code reviews y más de 20 módulos de Q Net; desarrollo en PISQ.',
      en: 'Architecture, APIs, code reviews and 20+ Q Net modules; PISQ development.',
    },
  },
  {
    title: { es: 'Programador Junior', en: 'Junior Developer' },
    dates: { es: 'feb. 2025 – may. 2026', en: 'Feb 2025 – May 2026' },
    text: {
      es: 'APIs, flujos de aprobación, bases de datos y la primera versión de Q Net.',
      en: 'APIs, approval workflows, databases and the first version of Q Net.',
    },
  },
  {
    title: { es: 'Asistente y practicante de TI', en: 'IT Assistant & Intern' },
    dates: { es: 'ene. 2024 – feb. 2025', en: 'Jan 2024 – Feb 2025' },
    text: {
      es: 'Soporte, redes LAN/VPN y coordinación con la central de sistemas en México.',
      en: 'Support, LAN/VPN networking and coordination with the systems HQ in Mexico.',
    },
  },
]

export const stack: { group: T; items: string[] }[] = [
  { group: { es: 'Backend', en: 'Backend' }, items: ['Python', 'FastAPI', 'Django', 'Flask', 'Java 21', 'Spring Boot', 'JPA', 'Node.js', 'NestJS', 'Express', 'C# / .NET', 'PHP', 'Laravel', 'REST', 'WebSockets'] },
  { group: { es: 'Frontend y móvil', en: 'Frontend & mobile' }, items: ['React', 'TypeScript', 'Angular', 'Vue', 'Tailwind', 'Three.js', 'React Native', 'Flutter', 'Kotlin', 'Swift'] },
  { group: { es: 'Datos', en: 'Data' }, items: ['SQL Server', 'Oracle 19c', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Power BI'] },
  { group: { es: 'Infra, nube y seguridad', en: 'Infra, cloud & security' }, items: ['Azure', 'AWS', 'Docker', 'Linux / Bash', 'CI/CD', 'WebLogic', 'Windows Server', 'Nginx', 'Kiuwan', 'Git'] },
  { group: { es: 'Automatización e IA', en: 'Automation & AI' }, items: ['Playwright', 'RPA', 'Computer Vision', 'LLMs', 'TTS'] },
  { group: { es: 'Otros', en: 'Other' }, items: ['C', 'C++', 'Rust', 'Dart', 'Scrum', 'Jira'] },
]

export const awards: T[] = [
  { es: 'Premio Brokman a la innovación — Quálitas (2024)', en: 'Brokman Innovation Award — Quálitas (2024)' },
  { es: 'Beca Pronabec por excelencia académica (2022)', en: 'Pronabec scholarship for academic excellence (2022)' },
  { es: 'Ing. de Sistemas, UNMSM — tercio superior', en: 'B.S. Systems Engineering, UNMSM — top third' },
]

export const links = {
  linkedin: 'https://www.linkedin.com/in/alejandro-torres-espinoza/',
  github: 'https://github.com/aletorresespinoza',
}
