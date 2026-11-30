import type { Project } from '../types';

export const ALL_PROJECTS_URL = 'https://joshuasierra.vercel.app/projects';

export const projects: Project[] = [
  {
    id: 'civentral',
    title: 'Civentral — Health & Sanitation Portal + Mobile App',
    tag: 'Gov · Live',
    role: 'Capstone Lead (Joshua) · Mobile Co-Dev (Raffy)',
    summary:
      'Live government health and sanitation platform deployed for Caloocan City, digitizing paper filings and status tracking for 1,000+ residents.',
    imageUrl: '/projects/civentral.webp',
    stack: ['PHP', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'React Native', 'Expo'],
    liveUrl: 'https://healthsanitation.civentral.tech/',
    repoLinks: [
      { label: 'Web Repo', url: 'https://github.com/Watot12345/Civentral_HealthSanitation--Web' },
      { label: 'Mobile Repo', url: 'https://github.com/Raffy-3350/CitizenApp-HealthSanitation' },
    ],
    star: {
      situation:
        'Health and sanitation requests in South Caloocan City relied on manual paper filings, making tracking slow for both citizens and staff.',
      task:
        'Build a production web portal and companion mobile app so residents can submit service requests and receive live status updates.',
      action:
        'Architected the PostgreSQL/Supabase schema with real-time sync, built the PHP/Tailwind web portal, and shipped the React Native (Expo) citizen app.',
      result:
        'Deployed live at healthsanitation.civentral.tech, actively serving 1,000+ citizens and reducing manual paperwork for staff.',
    },
  },
  {
    id: 'sjdm-archive',
    title: 'SJDM Legislative Research & Ordinance Archive',
    tag: 'Gov · Live',
    role: 'Lead Full-Stack Developer',
    summary:
      'Municipal legislative records, city ordinance search engine, and council resolution archive built for fast public lookup.',
    imageUrl: '/projects/sjdm-archive.webp',
    stack: ['PHP', 'MySQL', 'Full-Text Search'],
    liveUrl: 'https://lrpaies.sjdm-legislative.com',
    repoLinks: [
      { label: 'Code', url: 'https://github.com/Watot12345/sjdm-legislative-research' },
    ],
    star: {
      situation:
        'City ordinances and council resolutions needed a searchable digital archive instead of scattered documents.',
      task:
        'Design and ship a reliable municipal research portal with fast full-text lookup across legislative records.',
      action:
        'Built a structured PHP and MySQL archive with indexed full-text search and clean document browsing.',
      result:
        'Live in production at lrpaies.sjdm-legislative.com for legislative research and ordinance access.',
    },
  },
  {
    id: 'roppets',
    title: 'Roppets Edutainment — CRM & Booking Portal',
    tag: 'Client · Live',
    role: 'Full-Stack Web Developer',
    summary:
      'Client operations platform for Roppets Puppet Theater with integrated CRM, real-time event booking, and automated booking tracking.',
    imageUrl: '/projects/roppets.webp',
    stack: ['PHP', 'JavaScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://roppets.vercel.app',
    repoLinks: [
      { label: 'Code', url: 'https://github.com/Watot12345/roppet' },
    ],
    star: {
      situation:
        'Roppets needed a unified web presence and booking workflow to manage show inquiries, client records, and production schedules.',
      task:
        'Deliver a responsive public storefront backed by a CRM, event booking flow, and status tracking.',
      action:
        'Implemented full-stack web features, REST APIs, and refactored data-fetching patterns for faster component load times.',
      result:
        'Live at roppets.vercel.app and actively used by real end users to inquire and book events.',
    },
  },
  {
    id: 'tenera',
    title: 'Tenera Property Manager',
    tag: 'Mobile · Android',
    role: 'Mobile Developer & Architect',
    summary:
      'Offline-first Flutter app for independent landlords and boarding house operators with SQLite storage, Firebase sync, and rent ledgers.',
    imageUrl: '/projects/tenera.webp',
    stack: ['Flutter', 'Dart', 'SQLite', 'Firebase'],
    liveUrl: 'https://watot12345.github.io/Tenera/',
    repoLinks: [
      { label: 'Code', url: 'https://github.com/Watot12345/Tenera' },
    ],
    star: {
      situation:
        'Independent landlords and boarding house operators often manage rooms, tenants, and cash rent receipts in notebooks without reliable connectivity.',
      task:
        'Create an offline-first Android app that handles rent ledgers and cash payment proofs reliably even offline.',
      action:
        'Built a Flutter app using SQLite as the single source of truth with Firebase synchronization and structured payment ledgers.',
      result:
        'Shipped with a dedicated product landing page and open-source codebase on GitHub.',
    },
  },
  {
    id: 'sarisari',
    title: 'SariSari App — Retail POS & Inventory',
    tag: 'Mobile · Offline-First',
    role: 'Creator & Mobile Developer',
    summary:
      'Mobile-first inventory and point-of-sale platform tailored for Philippine neighborhood sari-sari stores with offline sales and credit tracking.',
    imageUrl: '/projects/sarisari.webp',
    stack: ['Flutter', 'Dart', 'SQLite'],
    liveUrl: 'https://watot12345.github.io/sarisariApp/',
    repoLinks: [
      { label: 'Code', url: 'https://github.com/Watot12345/sarisariApp' },
    ],
    star: {
      situation:
        'Neighborhood sari-sari stores track daily sales, stock levels, and customer credit (utang) manually, often without steady internet.',
      task:
        'Design a fast, offline-first POS and inventory mobile app built around how small retail stores actually operate.',
      action:
        'Developed a Flutter + SQLite Android app covering stock management, quick checkout, and customer credit ledgers.',
      result:
        'Published showcase site and source repository for neighborhood retail store workflows.',
    },
  },
  {
    id: 'soleverse',
    title: 'SoleVerse — Footwear & Sneaker Commerce',
    tag: 'Web · E-Commerce',
    role: 'Full-Stack Developer',
    summary:
      'Modern footwear commerce platform engineered for speed with animated transitions, product filtering, and responsive cart checkout.',
    imageUrl: '/projects/soleverse.webp',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://sole-verse-chronos-main.vercel.app/',
    repoLinks: [
      { label: 'Code', url: 'https://github.com/Watot12345/sole-verse-chronos-main' },
    ],
    star: {
      situation:
        'Needed a fast, responsive e-commerce storefront showcasing sneakers with smooth filtering and checkout UX.',
      task:
        'Build a TypeScript React storefront with interactive product showcases, filtering, and cart state.',
      action:
        'Implemented component-driven product filtering, animated transitions, and responsive cart checkout deployed on Vercel.',
      result:
        'Deployed live at sole-verse-chronos-main.vercel.app with fast page loads across desktop and mobile.',
    },
  },
];
