import type { LandingContent } from './types';
import { PRODUCT_VERSION } from './version';

export const en: LandingContent = {
  lang: { href: '/', label: 'PT', title: 'Versão em português' },
  nav: { project: 'The project', problem: 'The problem', flow: 'Workflow', features: 'Features', differentials: 'Capabilities', access: 'Access', tech: 'Technology', docs: 'Documentation', profile: 'Author' },
  hero: {
    version: `v${PRODUCT_VERSION}`,
    title: 'a system in use at a state school',
    stats: [
      { value: '195', label: 'devices tracked' },
      { value: '309+', label: 'tickets handled' },
      { value: '2,107+', label: 'devices lent' }
    ],
    primary: 'Open the system',
    secondary: 'View code on GitHub',
    note: 'Opens in Guest Mode: read-only, no sign-up.'
  },
  flow: {
    title: 'From loan to return in four steps',
    lead: 'Each step updates stock immediately, so available stock is always the real one.',
    steps: [
      { title: 'Register', text: 'Enter the requester, the person responsible, date and time, and items with quantities.' },
      { title: 'Validate stock', text: 'If available stock is not enough, the record is blocked.' },
      { title: 'Return', text: 'From the open loans list, confirm the return with date and time. Items go back to stock.' },
      { title: 'Check the history', text: 'Every loan stays on record with Open or Returned status.' },
    ],
  },
  features: {
    title: 'Each panel has one job',
    rows: [
      {
        
        title: 'Loans and returns',
        text: 'Register loans with several items and process returns from the list of open loans.',
        points: [
          'Items can be edited before the return',
          'Race-condition-safe, atomic stock updates',
          'Optional note on every loan',
        ],
        shot: { key: 'emprestimos', label: 'Returns panel screenshot', alt: 'eduAssets Returns screen showing open loans, pending equipment and a panel to confirm a return.', caption: 'Returns: open loans and details for the selected record.', hint: 'Open loans list and details panel' },
      },
      {
        
        title: 'Stock dashboard and history',
        text: 'Total, available, on loan, in maintenance and broken items in summary cards. Stock is listed by category and the history shows every loan.',
        points: [
          'Search by category, requester, person responsible or number',
          'Detailed summary per category',
          'Export of stock and history',
        ],
        shot: { key: 'dashboard', label: 'Stock dashboard screenshot', alt: 'eduAssets Dashboard screen on the Stock tab, with equipment summary indicators and a category table showing total, available and broken quantities.', caption: 'Stock dashboard: summary indicators and equipment availability by category.', hint: 'Summary cards and Stock tab' },
      },
      {
        
        title: 'Issue tracking',
        text: 'Record observations, maintenance and broken equipment. When you resolve a record, describe the fix and the item goes back to stock.',
        points: [
          'Observations do not change stock',
          'Maintenance and breakage remove the item from available stock',
          'History of resolved records, with the measures taken',
        ],
        shot: { key: 'controle', label: 'Issue tracking panel screenshot', alt: 'eduAssets Control screen with summary indicators for observations, maintenance and broken equipment, followed by an issue list.', caption: 'Control: indicators and records for observations, maintenance and breakage.', hint: 'Open and resolved records' },
      },
    ],
    effects: {
      title: 'Where each item goes',
      lead: 'Stock changes with every action, with no manual editing.',
      items: [
        { tone: 'neutral', action: 'Loan', effect: 'Available → On loan' },
        { tone: 'success', action: 'Return', effect: 'On loan → Available' },
        { tone: 'warning', action: 'Maintenance', effect: 'Available → In maintenance' },
        { tone: 'error', action: 'Breakage', effect: 'Available → Broken' },
        { tone: 'success', action: 'Resolve record', effect: 'Maintenance or broken → Available' },
      ],
    },
  },
  differentials: {
    title: 'Project features',
    lead: 'Beyond the panels, what the system offers in daily use.',
    items: [
      { title: 'Guest Mode', text: 'Anyone can explore the system in read-only mode, with no sign-up.' },
      { title: 'Backend permissions', text: 'Access levels do not rely on the interface alone: every write route validates the token.' },
      { title: 'Consistent stock', text: 'Atomic, transaction-scoped updates and a blocked record when stock is short.' },
      { title: 'Optional RFID', text: 'Card login with a Raspberry Pi or Arduino Nano. Password login stays available.' },
      { title: 'Export', text: 'Loan history and inventory as CSV, Excel or PDF.' },
      { title: 'Portuguese and English', text: 'Interface in both languages, with light, dark or system theme.' },
    ],
  },
  access: {
    title: 'Three access levels',
    lead: 'Restrictions exist in the interface and are enforced by the backend too.',
    levels: [
      { name: 'Guest', can: 'Enters without login. Views Dashboard, history and stock. Cannot create, edit or delete.' },
      { name: 'Editor', can: 'Registers loans, processes returns and creates or edits Control records.' },
      { name: 'Administrator', can: 'Full access: Registers, record deletion, password change and RFID cards.' },
    ],
    securityTitle: 'Protections',
    security: [
      'JWT authentication and bcrypt password hashing',
      'Security headers (helmet) and login rate limiting',
      'Every write request validated with Zod',
      'Administrator sessions expire after 30 minutes of inactivity',
    ],
  },
  rfid: {
    title: 'RFID card login',
    lead: 'Users tap their card on the reader and sign in without typing a password.',
    video: { key: 'rfid-login', label: 'RFID reader demonstration', alt: 'Silent video showing a hand bringing an RFID tag and card close to a sensor wired to a small computer.', caption: 'RFID reader test: tags are brought close to a sensor connected to the computer.', hint: 'RFID tag and card brought close to the sensor' },
    photos: [
    { alt: 'RFID reader board wired to a Raspberry Pi on a workbench.', caption: 'RFID hardware: reader, wiring and small computer.' },
    { alt: 'Computer lab bench with eduAssets open on a monitor and the RFID reader setup on the desk.', caption: 'Test bench with eduAssets and the RFID reader setup.' },
  ],
    steps: [
      { title: 'Card provisioning', text: 'The administrator generates a token under Registers → Users and writes it to the card. The server stores only the hash.' },
      { title: 'Reading', text: 'A Python service on a Raspberry Pi or Arduino Nano reads the card and sends the token to the backend.' },
      { title: 'Login', text: 'The backend validates the token and notifies open tabs over WebSocket. The session starts by itself.' },
    ],
    note: 'The reader plays distinct tones for card detected, success and error. RFID is never required.',
  },
  project: {
    title: 'From operational challenge to full-stack implementation',
    lead: 'A full-stack web system for managing school equipment inventory, loans, returns and incidents.',
    challenge: { title: 'The challenge', text: 'Schools often manage laptops, tablets and accessories on handwritten paper sheets or scattered spreadsheets, making it difficult to know what is available, borrowed, under maintenance or broken.', photo: { alt: 'Two clipboards with handwritten checkout and return sheets, full of corrections and incomplete rows, next to an equipment report printed from the system. Names are blurred.', caption: 'Before the system: paper sheets with corrections, quantities added up by hand and returns with no time recorded. On the right, the report generated by eduAssets.' }, questionsTitle: 'The dashboard answers, no spreadsheets needed:', questions: [
      'How many items exist and how many are available?',
      'What is on loan, and to whom?',
      'What is in maintenance?',
      'What is broken?',
      'What was lent and returned recently?'
    ] },
    solution: { title: 'The solution', text: 'eduAssets centralizes inventory, loans, returns, incidents, permissions and report exports in a web application.', photo: { alt: 'Monitor showing eduAssets on the loan counter of a school library, with bookshelves behind it.', caption: 'eduAssets in use at a state school library.' } },
    scopeTitle: 'What was built',
    scope: [
      { title: 'Frontend', text: 'TypeScript, Vite and feature-first architecture.' },
      { title: 'REST API', text: 'Node.js, Express 5, Prisma and Zod.' },
      { title: 'Database', text: 'Managed PostgreSQL on Neon.' },
      { title: 'Access and permissions', text: 'JWT, session control and responsibility-based access levels.' },
      { title: 'Optional RFID', text: 'Integration with Raspberry Pi or Arduino Nano.' },
      { title: 'Delivery', text: 'CI/CD, application and API deployment, and operational documentation.' }
    ],
    decisionsTitle: 'Architecture decisions',
    decisions: [
      { title: 'Why is the database on Neon?', text: 'The Oracle VM has only 1 GB of RAM. Keeping PostgreSQL managed reduces memory usage, simplifies backups and separates database availability from the API machine.' },
      { title: 'Why separate the frontend from the API?', text: 'The static frontend can be served globally by Cloudflare Pages, while the API remains on a VM with independent operational control.' },
      { title: 'Why include Guest Mode?', text: 'To allow immediate evaluation and interaction without creating accounts or exposing administrator credentials.' },
      { title: 'Why is RFID optional?', text: 'The system remains useful with conventional login and can receive hardware when hosted locally or when operations justify the investment.' }
    ]
  },
  tech: {
    title: 'Stack',
    groups: [
      { area: 'Frontend', items: [
        { name: 'TypeScript', brand: 'typescript' }, { name: 'Vite', brand: 'vite' },
        { name: 'CSS custom properties', brand: 'css' }, { name: 'Feature-first architecture', icon: 'code' },
      ] },
      { area: 'Backend and API', items: [
        { name: 'Node.js', brand: 'nodedotjs' }, { name: 'Express 5', brand: 'express' },
        { name: 'Prisma', brand: 'prisma' }, { name: 'Zod', brand: 'zod' },
      ] },
      { area: 'Database', items: [
        { name: 'PostgreSQL', brand: 'postgresql' }, { name: 'Neon', brand: 'neon' },
      ] },
      { area: 'Optional hardware', items: [
        { name: 'Python', brand: 'python' }, { name: 'Raspberry Pi', brand: 'raspberrypi' },
        { name: 'Arduino Nano', brand: 'arduino' }, { name: 'RFID reader', icon: 'contactless' },
      ] },
      { area: 'Hosting and infrastructure', items: [
        { name: 'Cloudflare Pages', brand: 'cloudflarepages' }, { name: 'Oracle Cloud', icon: 'cloud' },
        { name: 'Docker', brand: 'docker' }, { name: 'Nginx', brand: 'nginx' },
      ] },
    ],
  },
  docs: {
    title: 'Project guides',
    lead: 'Browse the user, architecture, API, development, deployment, hosting and operations guides.',
    groups: [
      { title: 'Project overview', items: [
        { icon: 'description', title: 'README', file: 'README.md' },
        { icon: 'menu_book', title: 'User manual', file: 'USER_MANUAL.md' },
      ] },
      { title: 'Architecture and data', items: [
        { icon: 'architecture', title: 'Architecture', file: 'ARCHITECTURE.md' },
        { icon: 'database', title: 'Data model', file: 'DATA_MODEL.md' },
        { icon: 'description', title: 'API reference', file: 'API_REFERENCE.md' },
      ] },
      { title: 'Development and deployment', items: [
        { icon: 'code', title: 'Development guide', file: 'DEVELOPMENT.md' },
        { icon: 'cloud', title: 'Deployment guide', file: 'DEPLOYMENT.md' },
        { icon: 'menu_book', title: 'Hosting and operations', file: 'Hosting.md' },
      ] },
      { title: 'Operations and evolution', items: [
        { icon: 'history', title: 'Operations and recovery', file: 'OPERATIONS_AND_RECOVERY.md' },
        { icon: 'history', title: 'Changelog', file: 'CHANGELOG_EN.md' },
        { icon: 'route', title: 'Roadmap', file: 'ROADMAP_EN.md' },
      ] },
    ],
  },
  cta: {
    title: 'Explore the system',
    text: 'Open eduAssets in Guest Mode and browse every panel, no sign-up.',
    primary: 'Open the system',
    secondary: 'View code on GitHub',
  },
  profile: {
    lead: "I'm a developer, IT technician and Computer Engineering student.",
    name: 'Thiago da Silva',
    location: 'São Paulo, Brazil',
    photoAlt: 'Portrait of Thiago da Silva wearing glasses, a dark blue shirt and a light jacket.',
    github: 'https://github.com/dasilva-thiago'
  },
  footer: { status: `Official version ${PRODUCT_VERSION}`, contact: 'thiagosilva785@gmail.com' },
};
