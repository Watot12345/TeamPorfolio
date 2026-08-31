import type { CaseStudy } from '../types';

export const caseStudies: CaseStudy[] = [
  {
    id: 'cs-1',
    tag: 'E-Commerce',
    title: 'Revamping a Struggling Online Store',
    situation:
      'A regional retail client had a conversion rate below 0.8% on their legacy e-commerce platform. Page load times exceeded 6 seconds on mobile, cart abandonment was at 91%, and the checkout flow required 9 steps.',
    task: 'Rebuild the entire storefront as a performant, mobile-first React app with a streamlined 3-step checkout, without disrupting ongoing sales.',
    action:
      'We migrated to Next.js with image optimization, implemented incremental static regeneration for product pages, rewrote the cart and checkout as a client-side SPA with optimistic UI, and deployed on Vercel with a global CDN.',
    result:
      'Delivered in 8 weeks. The new store launched with zero downtime via a feature-flag cutover strategy.',
    metrics: [
      { value: '3.2%', label: 'New conversion rate (+300%)' },
      { value: '1.1s', label: 'Mobile LCP (was 6.4s)' },
      { value: '61%', label: 'Cart abandonment (was 91%)' },
    ],
  },
  {
    id: 'cs-2',
    tag: 'SaaS Dashboard',
    title: 'Real-Time Analytics Dashboard at Scale',
    situation:
      'A fintech startup needed a real-time transaction monitoring dashboard capable of handling 50,000+ events per minute. Their existing solution crashed weekly under load and had a 45-second data refresh delay.',
    task: 'Build a sub-second real-time dashboard with role-based access, alert thresholds, and a time-series visualization layer that held up under production load.',
    action:
      'Implemented WebSocket event streaming with Redis pub/sub for fan-out, a React dashboard with virtualized data tables (react-virtual), and Recharts for time-series graphs. Load testing via k6 before launch.',
    result:
      'System went live handling peak traffic from day one. Zero production incidents in the first 6 months.',
    metrics: [
      { value: '<800ms', label: 'Data latency (was 45s)' },
      { value: '50k+', label: 'Events/min sustained' },
      { value: '99.98%', label: 'Uptime (6-month average)' },
    ],
  },
  {
    id: 'cs-3',
    tag: 'Mobile App',
    title: 'Cross-Platform Delivery App from Zero',
    situation:
      'A local logistics company wanted to replace their paper-based dispatch process with a mobile app for drivers and a web admin panel for dispatchers — with a 12-week deadline and a startup budget.',
    task: 'Ship a cross-platform driver app (iOS + Android), a web dispatch dashboard, and a backend API — all within budget and timeline.',
    action:
      'Used React Native for the mobile client (single codebase), Next.js for the dispatch portal, and a Laravel REST API. Implemented real-time GPS tracking with socket.io and automated push notifications via FCM.',
    result:
      'Delivered on day 83 of the 84-day window. Onboarded 40 drivers in the first week.',
    metrics: [
      { value: '83 days', label: 'Delivery (12-week deadline)' },
      { value: '40', label: 'Drivers onboarded in week 1' },
      { value: '4.7★', label: 'Driver app store rating' },
    ],
  },
];
