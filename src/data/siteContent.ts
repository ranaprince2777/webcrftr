import heroStudioDesk from '../assets/images/hero_studio_desk_1797838993865.jpg';
import workCommerceSpecimen from '../assets/images/work_commerce_specimen_1797838995152.jpg';
import workSaasSpecimen from '../assets/images/work_saas_specimen_1797838994259.jpg';
import workEditorialSpecimen from '../assets/images/work_editorial_specimen_1797838994602.jpg';

export type ServiceId =
  | 'web-design'
  | 'landing-pages'
  | 'web-apps'
  | 'audits';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  featured?: boolean;
}

export type WorkCategory = 'All' | 'Landing Pages' | 'Web Apps' | 'Responsive Systems';

export interface WorkSpecimen {
  id: string;
  index: string;
  title: string;
  category: Exclude<WorkCategory, 'All'>;
  kindLabel: string;
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  serviceId: ServiceId;
  stack: string[];
  deliverables: string[];
  engineeringNotes: string[];
  layoutSpan: 'wide' | 'standard';
}

export interface EngineeringStandard {
  index: string;
  title: string;
  detail: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  durationLabel: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_INFO = {
  brand: 'WebCrftr',
  founder: 'Prince Rana',
  role: 'Founder & Web Engineer',
  email: 'princerana95183@gmail.com',
  copyrightYear: 2026,
  heroImage: heroStudioDesk,
  heroImageAlt: 'Minimalist WebCrftr workspace desk with an open laptop, grid notebook, and daylight streaming across pale limestone.',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
] as const;

export const ENGINEERING_STANDARDS: EngineeringStandard[] = [
  {
    index: '01',
    title: 'Strict TypeScript',
    detail: 'Typed components and validated states so builds catch errors before deployment.',
  },
  {
    index: '02',
    title: 'Mobile to Desktop',
    detail: 'Layouts tested from compact phones through wide monitors with zero horizontal overflow.',
  },
  {
    index: '03',
    title: 'Accessible Markup',
    detail: 'Semantic HTML, keyboard navigation, visible focus states, and strong text contrast.',
  },
  {
    index: '04',
    title: 'Vercel-Ready Builds',
    detail: 'Clean Vite production bundles, SPA routing rewrites, and security headers included.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design',
    index: '01',
    title: 'Web Design & Front-End Engineering',
    summary:
      'Custom responsive websites built with React, TypeScript, and Tailwind CSS—focused on clear typography, fast load times, and maintainable code you own outright.',
    deliverables: [
      'Responsive UI system and component architecture',
      'Semantic HTML structure and WCAG contrast review',
      'Production-ready Vite repository configured for Vercel',
    ],
    idealFor: 'Founders, independent studios, and growing businesses launching or replacing a site.',
    featured: true,
  },
  {
    id: 'landing-pages',
    index: '02',
    title: 'Landing Pages & Product Sites',
    summary:
      'Focused single-page and multi-section marketing sites structured to explain your offer plainly, guide visitors toward one clear inquiry action, and rank cleanly in search.',
    deliverables: [
      'Clear section hierarchy and conversion flow',
      'On-page SEO meta tags, OpenGraph, and JSON-LD schema',
      'Validated inquiry form with accessible feedback states',
    ],
    idealFor: 'Service launches, consultants, and early-stage products needing a crisp web presence.',
  },
  {
    id: 'web-apps',
    index: '03',
    title: 'Full-Stack Web Applications',
    summary:
      'Structured client interfaces paired with clean API integrations, interactive filtering, client-side state, and reliable error handling for real everyday workflows.',
    deliverables: [
      'Modular React component library and state flows',
      'Interactive views, modals, forms, and filter controls',
      'Explicit loading, empty, and error states across screens',
    ],
    idealFor: 'Teams turning spreadsheets, briefs, or service workflows into practical web tools.',
  },
  {
    id: 'audits',
    index: '04',
    title: 'Production Readiness & Code Audits',
    summary:
      'Hands-on fixes for existing websites and AI-drafted front-ends: resolving TypeScript errors, broken links, missing assets, mobile layout flaws, and deployment config gaps.',
    deliverables: [
      'Full inspection of routes, controls, forms, and breakpoints',
      'Direct bug fixes in code rather than a PDF checklist alone',
      'Verified production build with deployment configuration',
    ],
    idealFor: 'Existing sites that need reliable polish before going live on Vercel or a custom domain.',
    featured: true,
  },
];

export const WORK_CATEGORIES: WorkCategory[] = [
  'All',
  'Landing Pages',
  'Web Apps',
  'Responsive Systems',
];

export const WORK_SPECIMENS: WorkSpecimen[] = [
  {
    id: 'editorial-brand-site',
    index: '01',
    title: 'Editorial Studio Website Specimen',
    category: 'Landing Pages',
    kindLabel: 'WebCrftr Concept Build',
    summary:
      'An architectural multi-section site layout exploring calm editorial typography, restrained navigation, and balanced photography framing.',
    overview:
      'Built as an internal WebCrftr reference specimen rather than a client engagement. It demonstrates how clear typographic hierarchy, measured whitespace, and single-column reading prose keep content effortless to scan on desktop and mobile.',
    image: workCommerceSpecimen,
    imageAlt: 'Silver laptop on pale stone displaying an editorial website layout with minimalist typography and architectural imagery.',
    serviceId: 'landing-pages',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    deliverables: [
      'Three-zone navigation header with mobile menu drawer',
      'Balanced split-column hero and structured content grid',
      'Optimized image containers with graceful fallback states',
    ],
    engineeringNotes: [
      'All display headlines constrained with text-wrap balance to prevent awkward orphan lines.',
      'Consistent hairline borders replace nested box shadows for calmer visual hierarchy.',
      'Configured with static OpenGraph and Schema.org metadata for clean link previews.',
    ],
    layoutSpan: 'wide',
  },
  {
    id: 'workspace-ui-architecture',
    index: '02',
    title: 'Modular Workspace Interface Specimen',
    category: 'Web Apps',
    kindLabel: 'WebCrftr Concept Build',
    summary:
      'A calm, structured application layout organizing overview panels, team directories, and task queues into clear visual zones.',
    overview:
      'Created as an internal UI architecture study at WebCrftr to show how complex operational views stay readable without loud gradients or cluttered badges. Prioritizes keyboard accessibility, tabular numeral alignment, and predictable component patterns.',
    image: workSaasSpecimen,
    imageAlt: 'Ultra-slim monitor on a pale ash desk displaying a clean slate-toned web application interface with structured grid columns.',
    serviceId: 'web-apps',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
    deliverables: [
      'Modular grid shell adapting smoothly across viewports',
      'Typed interactive state for filters, detail modals, and forms',
      'Accessible focus indicators and semantic button roles',
    ],
    engineeringNotes: [
      'Uses strict TypeScript props to eliminate undefined state branches.',
      'Limits accent color strictly to primary actions and active selection states.',
      'Built around reusable layout primitives for straightforward future expansion.',
    ],
    layoutSpan: 'standard',
  },
  {
    id: 'responsive-grid-system',
    index: '03',
    title: 'Cross-Device Responsive Layout Specimen',
    category: 'Responsive Systems',
    kindLabel: 'WebCrftr Concept Build',
    summary:
      'A tablet-and-mobile layout system demonstrating disciplined grid reflow, comfortable tap targets, and consistent editorial pacing.',
    overview:
      'Produced as an internal responsiveness study for WebCrftr. The specimen focuses on preserving brand clarity and readable prose across narrow phone screens, portrait tablets, and full 1440px desktop monitors without clipping or awkward wraps.',
    image: workEditorialSpecimen,
    imageAlt: 'Tablet and smartphone side by side on pale gray concrete displaying a crisp responsive editorial layout.',
    serviceId: 'web-design',
    stack: ['HTML5', 'Tailwind CSS', 'CSS Grid', 'TypeScript'],
    deliverables: [
      'Fluid type scale using clamp() and balanced line heights',
      'Touch-friendly 44px+ controls for mobile navigation',
      'Zero horizontal overflow verification across breakpoints',
    ],
    engineeringNotes: [
      'Single sticky header kept compact to preserve mobile screen space.',
      'Honors prefers-reduced-motion across smooth scrolling and transitions.',
      'Media containers preserve intrinsic aspect ratios to prevent layout shift.',
    ],
    layoutSpan: 'standard',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Discovery & Scope',
    durationLabel: 'Clear alignment first',
    description:
      'You share your goals, target audience, existing content, and constraints. We agree on pages, features, and exact deliverables before code begins.',
  },
  {
    index: '02',
    title: 'Structure & Interface',
    durationLabel: 'Typography and layout',
    description:
      'Information hierarchy, responsive layout grids, color contrast, and interactive states are shaped directly into clean, realistic browser components.',
  },
  {
    index: '03',
    title: 'Engineering & Audit',
    durationLabel: 'Build and inspection',
    description:
      'Every link, button, form validation path, modal, and mobile breakpoint is checked alongside strict TypeScript compilation and a clean production build.',
  },
  {
    index: '04',
    title: 'Vercel Deployment & Handoff',
    durationLabel: 'Ready to launch',
    description:
      'Your site is delivered as a clean Git-ready repository with Vercel configuration, SEO metadata, security headers, and straightforward notes for future edits.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-builds',
    question: 'Who will I be working with directly?',
    answer:
      'You work directly with Prince Rana, the founder and engineer behind WebCrftr. There are no account managers or handoffs between discovery and the code shipped to production.',
  },
  {
    id: 'concepts-vs-clients',
    question: 'Are the showcase projects client case studies?',
    answer:
      'No—the items in the Work section are transparently labeled WebCrftr concept builds and internal architecture specimens. WebCrftr does not publish fabricated client names, testimonials, or invented project metrics.',
  },
  {
    id: 'code-ownership',
    question: 'Do I receive the source code and Vercel setup?',
    answer:
      'Yes. Deliverables include the clean React, TypeScript, and Tailwind CSS source files along with a production-verified Vite build and Vercel configuration ready for your domain.',
  },
  {
    id: 'existing-site-audit',
    question: 'Can you audit and fix an existing website instead of starting from scratch?',
    answer:
      'Yes. Through the Production Readiness & Code Audit service, WebCrftr fixes TypeScript errors, broken links, missing assets, mobile layout flaws, and deployment config directly in your codebase.',
  },
  {
    id: 'how-to-start',
    question: 'How does the project inquiry form work?',
    answer:
      'The form validates your details right in the browser and formats a structured project brief. Because this site is deployed statically with zero server-side tracking, it gives you one-click options to open your email client pre-addressed to princerana95183@gmail.com or copy the brief directly.',
  },
];

export const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'No Hidden Tracking or Cookies',
        body: 'This WebCrftr website does not run third-party advertising trackers, behavioral analytics scripts, or invasive marketing cookies.',
      },
      {
        heading: 'Inquiry Form Handling',
        body: 'Details you enter in the project inquiry form remain solely in your browser session to validate your inputs and compose a structured email brief. Submitting the form does not silently store your data in a remote database—you choose when to send it via your email app or copy it manually.',
      },
      {
        heading: 'Direct Email Communication',
        body: 'If you email princerana95183@gmail.com directly, your message and contact information are used exclusively to respond to your inquiry and discuss potential project scope.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'Website Content & Specimens',
        body: 'All written copy, code examples, and showcase entries on this site represent WebCrftr and Prince Rana. Showcase specimens are explicitly marked as internal concept builds and should not be construed as claims of past third-party client endorsements.',
      },
      {
        heading: 'Project Scope & Agreements',
        body: 'Information presented on this website is for general introduction. Specific deliverables, timelines, pricing, and intellectual property terms for any engagement are agreed upon separately in writing before work begins.',
      },
      {
        heading: 'External Fonts & Infrastructure',
        body: 'This site loads display and body typefaces from Google Fonts and is configured for static hosting on Vercel. Your use of those underlying networks is governed by their respective service policies.',
      },
    ],
  },
} as const;
