import heroStudioDesk from '../assets/images/hero_studio_desk_1797838993865.jpg';
import workCommerceSpecimen from '../assets/images/work_commerce_specimen_1797838995152.jpg';
import workSaasSpecimen from '../assets/images/work_saas_specimen_1797838994259.jpg';
import workEditorialSpecimen from '../assets/images/work_editorial_specimen_1797838994602.jpg';
import projectAttendanceMobile from '../assets/images/project_attendance_mobile_1797841257300.jpg';
import projectAiAnalytics from '../assets/images/project_ai_analytics_1797841257420.jpg';
import projectChurnAnalytics from '../assets/images/project_churn_analytics_1797841257567.jpg';

export type ServiceId =
  | 'website-development'
  | 'software-development'
  | 'mobile-development'
  | 'ai-ml'
  | 'ai-automation'
  | 'digital-transformation'
  | 'data-bi'
  | 'backend-cloud'
  | 'ui-ux-design';

export interface ServiceCategory {
  id: ServiceId;
  code: string;
  index: string;
  shortTitle: string;
  title: string;
  whatItIs: string;
  problemSolved: string;
  capabilities: string[];
  deliverables: string[];
  whoNeedsIt: string;
}

export interface BusinessSolution {
  id: string;
  index: string;
  audience: string;
  summary: string;
  systems: string[];
  recommendedServices: ServiceId[];
}

export type ProjectCategory =
  | 'All'
  | 'Websites'
  | 'Web Applications'
  | 'Android Applications'
  | 'AI & ML'
  | 'Automation Systems'
  | 'Business Dashboards';

export type ProjectStatus =
  | 'Completed'
  | 'In Development'
  | 'Prototype'
  | 'Technical Study'
  | 'Internal Concept';

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: ProjectStatus;
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  serviceId: ServiceId;
  stack: string[];
  deliverables: string[];
  notes: string[];
  featured?: boolean;
  liveUrl?: string;
}

export interface TechGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
  usageNote: string;
}

export interface ProcessStage {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const SITE_INFO = {
  brand: 'WebCrftr',
  founder: 'Prince Rana',
  designation: 'Founder & Digital Solutions Developer',
  positioning:
    'Web Development · Software Solutions · AI Automation · Digital Transformation',
  phoneDisplay: '+91 9518398413',
  phoneTel: '+919518398413',
  whatsappNumber: '919518398413',
  email: 'webcrftr@gmail.com',
  websiteUrl: 'https://webcrftr.vercel.app/',
  websiteHost: 'webcrftr.vercel.app',
  copyrightYear: 2026,
  heroImage: heroStudioDesk,
  heroImageAlt:
    'Minimalist WebCrftr technology studio workspace featuring a laptop, layout notebook, and natural daylight across pale stone.',
  aboutImage: workEditorialSpecimen,
  aboutImageAlt:
    'Tablet and smartphone displaying a clean responsive digital layout on a pale grey architectural surface.',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMessage =
    'Hello Prince, I would like to discuss a project with WebCrftr.';
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    message ?? defaultMessage,
  )}`;
}

export const CORE_PROBLEMS_SOLVED = [
  {
    index: '01',
    title: 'Scattered manual records and spreadsheets',
    detail:
      'Replace fragmented paper logs, WhatsApp updates, and repetitive Excel sheets with structured web portals, attendance apps, and centralized databases.',
  },
  {
    index: '02',
    title: 'Outdated or unclear online presence',
    detail:
      'Build fast, responsive websites structured around clear service communication, mobile usability, search visibility, and straightforward inquiry flows.',
  },
  {
    index: '03',
    title: 'Time lost on repetitive operational tasks',
    detail:
      'Streamline lead handling, reporting, document processing, and customer support using practical API workflows and targeted AI automation.',
  },
  {
    index: '04',
    title: 'Lack of clear business visibility',
    detail:
      'Turn raw operational data into organized dashboards and analytical prototypes that help teams review trends, anomalies, and daily performance.',
  },
];

export const WHY_CHOOSE_WEBCRFTR = [
  {
    index: '01',
    title: 'Direct Founder Collaboration',
    detail:
      'Every project is discussed, scoped, and engineered directly with Prince Rana—avoiding handoff friction between sales teams and developers.',
  },
  {
    index: '02',
    title: 'Built Around Real Workflows',
    detail:
      'Software and interfaces are shaped around how your team actually operates rather than forcing generic, bloated templates.',
  },
  {
    index: '03',
    title: 'Maintainable Engineering',
    detail:
      'Clean component structure, strict TypeScript where applicable, documented deliverables, and deployment setups built for long-term updates.',
  },
  {
    index: '04',
    title: 'Transparent Scope & Claims',
    detail:
      'Clear distinction between completed work, active builds, prototypes, and concept blueprints—with honest timelines and no inflated promises.',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'website-development',
    code: 'A',
    index: '01',
    shortTitle: 'Website Development',
    title: 'Website Development',
    whatItIs:
      'Responsive, search-friendly websites and landing pages engineered with modern web standards, clean typography, and reliable hosting setups.',
    problemSolved:
      'Businesses lose inquiries when their site loads slowly, looks dated on mobile phones, or fails to explain services clearly.',
    capabilities: [
      'Business websites',
      'Corporate websites',
      'Portfolio websites',
      'Landing pages',
      'E-commerce websites',
      'Custom React and Next.js websites',
      'Responsive website development',
      'Website redesign',
      'UI/UX development',
      'SEO-friendly websites',
      'Website maintenance',
    ],
    deliverables: [
      'Mobile-first responsive front-end codebase',
      'On-page SEO metadata, sitemap, robots.txt, and structured data',
      'Validated inquiry flows with email and WhatsApp integration',
      'Production deployment configuration (Vercel or preferred host)',
    ],
    whoNeedsIt:
      'Startups, independent professionals, service firms, retailers, and growing businesses establishing or upgrading their web presence.',
  },
  {
    id: 'software-development',
    code: 'B',
    index: '02',
    shortTitle: 'Software Development',
    title: 'Software Development',
    whatItIs:
      'Tailored web-based business software built to manage customers, operations, inventory, invoicing, staff records, and internal approvals.',
    problemSolved:
      'Off-the-shelf tools often leave teams stitching together disconnected spreadsheets and paying for unused features.',
    capabilities: [
      'Custom business software',
      'CRM systems',
      'ERP systems',
      'HRMS systems',
      'Inventory management',
      'Billing and invoicing software',
      'Employee management systems',
      'Attendance management systems',
      'Admin dashboards',
      'Reporting systems',
      'Workflow management applications',
      'Custom web applications',
    ],
    deliverables: [
      'Role-structured web application interfaces',
      'Database schema planning and CRUD workflow modules',
      'Printable or exportable reporting views where required',
      'Clear codebase documentation for ongoing maintenance',
    ],
    whoNeedsIt:
      'Small and medium businesses, operational managers, construction and interior teams, and growing companies outgrowing spreadsheets.',
  },
  {
    id: 'mobile-development',
    code: 'C',
    index: '03',
    shortTitle: 'Mobile Applications',
    title: 'Mobile Application Development',
    whatItIs:
      'Practical Android and cloud-connected business applications designed for field staff, supervisors, customers, and daily operational check-ins.',
    problemSolved:
      'Field teams and employees away from desks struggle with desktop-only tools, leading to delayed attendance logs and manual entry errors.',
    capabilities: [
      'Android applications',
      'Business applications',
      'Employee applications',
      'Attendance applications',
      'Customer applications',
      'Admin and supervisor applications',
      'API integrations',
      'Authentication systems',
      'Push notifications',
      'Cloud-connected applications',
    ],
    deliverables: [
      'Structured mobile UI screens and navigation flows',
      'Secure authentication and backend API integration',
      'Cloud-synced data records with admin oversight views',
      'Release-ready build instructions and testing checklist',
    ],
    whoNeedsIt:
      'Organizations managing distributed teams, site staff, attendance workflows, delivery operations, or mobile-first customer access.',
  },
  {
    id: 'ai-ml',
    code: 'D',
    index: '04',
    shortTitle: 'AI & Machine Learning',
    title: 'AI & Machine Learning',
    whatItIs:
      'Applied machine learning pipelines, predictive models, graph-based analysis prototypes, and generative AI integrations wired into usable interfaces.',
    problemSolved:
      'Manual analysis cannot easily spot subtle transaction anomalies, churn risk patterns, or unstructured information at scale.',
    capabilities: [
      'AI-powered applications',
      'Machine learning solutions',
      'Predictive analytics',
      'Customer churn prediction',
      'Fraud detection systems',
      'Graph-based fraud detection',
      'Intelligent recommendation systems',
      'Data science solutions',
      'AI-integrated dashboards',
      'Generative AI applications',
      'LLM API integrations',
    ],
    deliverables: [
      'Data preprocessing and exploratory analysis pipeline',
      'Model prototyping with transparent evaluation summaries',
      'API wrapper or interactive dashboard interface',
      'Clear notes on assumptions, limits, and next-step hardening',
    ],
    whoNeedsIt:
      'Teams exploring data-driven prototypes, risk analysis, customer retention modeling, or practical LLM-assisted application features.',
  },
  {
    id: 'ai-automation',
    code: 'E',
    index: '05',
    shortTitle: 'AI & Automation',
    title: 'AI & Business Automation',
    whatItIs:
      'Automated digital workflows that connect forms, documents, spreadsheets, APIs, and AI assistants to reduce repetitive manual effort.',
    problemSolved:
      'Staff spend hours copying lead details, cleaning recurring Excel exports, formatting routine reports, and answering repetitive inquiries.',
    capabilities: [
      'AI chatbots',
      'Automated customer support',
      'Lead management automation',
      'Business workflow automation',
      'Automated report generation',
      'Document processing',
      'Excel automation',
      'Data processing automation',
      'AI-powered business assistants',
      'Repetitive task automation',
      'API-based integrations',
    ],
    deliverables: [
      'Mapped automation workflow and trigger specifications',
      'Connected API scripts, webhook handlers, or assistant flows',
      'Excel or structured document processing templates',
      'Validation rules and human-review fallback checkpoints',
    ],
    whoNeedsIt:
      'Service providers, operations teams, and business owners looking to cut repetitive administrative work responsibly.',
  },
  {
    id: 'digital-transformation',
    code: 'F',
    index: '06',
    shortTitle: 'Digital Transformation',
    title: 'Digital Transformation',
    whatItIs:
      'Step-by-step migration from paper registers and ad-hoc manual tracking to centralized, structured, paperless digital workflows.',
    problemSolved:
      'Paper files, disconnected chat threads, and manual handoffs slow approvals, obscure accountability, and complicate record retrieval.',
    capabilities: [
      'Business digitalisation',
      'Manual-to-digital workflow conversion',
      'Paperless business systems',
      'Employee management digitisation',
      'Business process optimisation',
      'Data centralisation',
      'Operational dashboards',
      'Custom business portals',
      'Digital record management',
    ],
    deliverables: [
      'Current-workflow audit and digital roadmap',
      'Phased portal or record-management system implementation',
      'Centralized data structure with role-aware access planning',
      'Team onboarding guide and transition checklist',
    ],
    whoNeedsIt:
      'Established traditional businesses, interior and construction firms, educational institutes, and operational offices going paperless.',
  },
  {
    id: 'data-bi',
    code: 'G',
    index: '07',
    shortTitle: 'Data & BI',
    title: 'Data & Business Intelligence',
    whatItIs:
      'Structured data cleaning, database organization, KPI tracking, and clear interactive reporting dashboards across Excel and web BI tools.',
    problemSolved:
      'Raw tables across multiple files make it hard for decision-makers to monitor performance, spot bottlenecks, or compare trends quickly.',
    capabilities: [
      'Excel dashboards',
      'Power BI-style dashboards',
      'Data analytics',
      'Data visualisation',
      'Business intelligence',
      'KPI tracking',
      'Performance reports',
      'Predictive reporting',
      'Database management',
      'Data cleaning and processing',
    ],
    deliverables: [
      'Cleaned and structured datasets or relational schemas',
      'Interactive KPI and trend reporting views',
      'Automated refresh or repeatable summary templates',
      'Metric definitions sheet for consistent interpretation',
    ],
    whoNeedsIt:
      'Founders, finance and operations managers, and analytical teams needing clear recurring visibility into their numbers.',
  },
  {
    id: 'backend-cloud',
    code: 'H',
    index: '08',
    shortTitle: 'Backend & Cloud',
    title: 'Backend & Cloud Engineering',
    whatItIs:
      'Reliable server-side APIs, relational and document database architecture, authentication flows, cloud storage hooks, and clean deployment pipelines.',
    problemSolved:
      'Front-end apps and mobile tools become brittle without properly modeled databases, validated endpoints, and reproducible deployments.',
    capabilities: [
      'REST API development',
      'Backend development',
      'Database architecture',
      'Authentication and authorisation',
      'Cloud storage integration',
      'Supabase integration',
      'PostgreSQL and MongoDB',
      'Deployment and hosting',
      'GitHub integration',
      'Vercel deployment',
      'Application maintenance',
    ],
    deliverables: [
      'Typed REST API endpoints with input validation and error handling',
      'Structured database schemas and migration setup',
      'Environment configuration templates without hardcoded secrets',
      'GitHub and Vercel deployment configuration and build verification',
    ],
    whoNeedsIt:
      'Product builders and businesses needing dependable APIs, secure user access, or production deployment fixes for existing apps.',
  },
  {
    id: 'ui-ux-design',
    code: 'I',
    index: '09',
    shortTitle: 'UI/UX & Design',
    title: 'UI/UX & Digital Design',
    whatItIs:
      'Thoughtful, restrained interface design, design systems, responsive layouts, dashboards, and digital identity assets built for real usability.',
    problemSolved:
      'Cluttered screens, inconsistent styling, and weak typographic hierarchy confuse users and undermine credibility.',
    capabilities: [
      'Website UI/UX',
      'Application UI/UX',
      'Dashboard design',
      'Brand identity',
      'Digital business cards',
      'Design systems',
      'Responsive design systems',
      'Interface prototyping',
    ],
    deliverables: [
      'Structured component and typography token system',
      'Responsive screen layouts across mobile, tablet, and desktop',
      'Interactive browser prototypes for quick stakeholder review',
      'Digital business card layouts and lightweight brand guidelines',
    ],
    whoNeedsIt:
      'Founders, product teams, and existing software owners seeking calm, consistent, accessible visual polish.',
  },
];

export const BUSINESS_SOLUTIONS: BusinessSolution[] = [
  {
    id: 'startups',
    index: '01',
    audience: 'Startups & Entrepreneurs',
    summary:
      'Launch credible websites, interactive MVPs, and clear customer inquiry pipelines without heavy upfront agency overhead.',
    systems: [
      'Product landing pages and pitch websites',
      'Early-stage web application MVPs',
      'Lead capture and WhatsApp inquiry flows',
      'Prototype UI systems for validation',
    ],
    recommendedServices: ['website-development', 'ui-ux-design', 'backend-cloud'],
  },
  {
    id: 'smb',
    index: '02',
    audience: 'Small & Medium Businesses',
    summary:
      'Replace fragmented registers and spreadsheets with focused tools covering customers, billing, staff, and daily operations.',
    systems: [
      'CRM and inquiry follow-up trackers',
      'Billing, invoicing, and receipt systems',
      'Inventory and supplier record portals',
      'Recurring Excel and KPI summaries',
    ],
    recommendedServices: ['software-development', 'data-bi', 'ai-automation'],
  },
  {
    id: 'corporate',
    index: '03',
    audience: 'Corporate Businesses',
    summary:
      'Modernize internal portals, reporting workflows, multi-role web applications, and clean corporate web properties.',
    systems: [
      'Corporate websites with technical SEO',
      'Departmental reporting dashboards',
      'Document processing and workflow automation',
      'AI-assisted internal tools and APIs',
    ],
    recommendedServices: ['digital-transformation', 'backend-cloud', 'ai-ml'],
  },
  {
    id: 'interior-construction',
    index: '04',
    audience: 'Interior & Construction Businesses',
    summary:
      'Keep site teams, daily attendance, project stages, vendor billing, and client approvals organized in one reliable place.',
    systems: [
      'Employee and site workforce attendance apps',
      'Project progress and milestone trackers',
      'Material inventory and purchase logs',
      'Portfolio websites showcasing finished spaces',
    ],
    recommendedServices: ['mobile-development', 'software-development', 'website-development'],
  },
  {
    id: 'service-providers',
    index: '05',
    audience: 'Service Providers',
    summary:
      'Present services clearly online, streamline appointment or project inquiries, and automate routine client communication.',
    systems: [
      'Service showcase and booking/inquiry sites',
      'Structured client intake forms and briefs',
      'Digital business cards with QR sharing',
      'Automated follow-up and report generation',
    ],
    recommendedServices: ['website-development', 'ai-automation', 'ui-ux-design'],
  },
  {
    id: 'retail-ecommerce',
    index: '06',
    audience: 'Retail & E-Commerce',
    summary:
      'Build clean storefronts paired with practical stock tracking, billing clarity, and retention-focused analytics.',
    systems: [
      'Responsive e-commerce and catalogue sites',
      'Stock and inventory management dashboards',
      'Order and customer record centralization',
      'Customer churn analysis prototypes',
    ],
    recommendedServices: ['website-development', 'software-development', 'ai-ml'],
  },
  {
    id: 'education',
    index: '07',
    audience: 'Educational Organisations',
    summary:
      'Digitize attendance, student or staff records, internal announcements, and administrative reporting smoothly.',
    systems: [
      'Attendance and timetable portals',
      'Digital record and document management',
      'Informational websites with accessible navigation',
      'Automated administrative summaries',
    ],
    recommendedServices: ['digital-transformation', 'mobile-development', 'website-development'],
  },
  {
    id: 'operational-teams',
    index: '08',
    audience: 'Operational Teams',
    summary:
      'Eliminate repetitive manual entry with unified web dashboards, mobile supervisor apps, and automated data workflows.',
    systems: [
      'Field check-in and supervisor mobile apps',
      'Centralized task and approval workflows',
      'Automated Excel cleanup and reporting pipelines',
      'Real-time operational status views',
    ],
    recommendedServices: ['ai-automation', 'data-bi', 'mobile-development'],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Websites',
  'Web Applications',
  'Android Applications',
  'AI & ML',
  'Automation Systems',
  'Business Dashboards',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'webcrftr-studio',
    index: '01',
    title: 'WebCrftr Studio',
    category: 'Websites',
    status: 'Completed',
    summary:
      'The official digital services website for WebCrftr—presenting services A–I, business solutions, portfolio transparency, interactive inquiry workflows, and SEO architecture.',
    overview:
      'Designed and built by Prince Rana as an independent minimalist technology studio website. Engineered as a multi-route React + TypeScript + Tailwind CSS application with clean History API routing, per-route SEO metadata, scannable QR card, WhatsApp handoff, and Vercel production configuration.',
    image: heroStudioDesk,
    imageAlt:
      'WebCrftr studio workspace representing the official digital services platform built by Prince Rana.',
    serviceId: 'website-development',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    deliverables: [
      'Nine dedicated routes with SPA refresh fallback',
      'Structured services catalogue (A–I) and solution mapping',
      'Validated project inquiry form with email, WhatsApp, and copy brief',
      'SEO meta tags, sitemap.xml, robots.txt, manifest, and JSON-LD',
    ],
    notes: [
      'Strict TypeScript compilation and clean npm lockfile resolution verified.',
      'Pale blue-grey editorial aesthetic keeping typography and whitespace primary.',
      'Zero fabricated testimonials, client logos, or invented performance statistics.',
    ],
    featured: true,
    liveUrl: 'https://webcrftr.vercel.app/',
  },
  {
    id: 'om-shree-attendance',
    index: '02',
    title: 'Om Shree Attendance',
    category: 'Android Applications',
    status: 'In Development',
    summary:
      'Workforce and attendance management mobile application focused on streamlined daily check-ins, supervisor visibility, and organized staff records.',
    overview:
      'An application build aimed at replacing manual paper registers with structured mobile attendance tracking and cloud-connected reporting for site and operational teams. Emphasizes simple field usability, reliable record synchronization, and clear admin oversight.',
    image: projectAttendanceMobile,
    imageAlt:
      'Android smartphone displaying a clean workforce attendance check-in interface on a pale blue-grey stone surface.',
    serviceId: 'mobile-development',
    stack: ['Android', 'Flutter', 'Dart', 'REST APIs', 'Cloud Database'],
    deliverables: [
      'Employee attendance check-in and shift history screens',
      'Supervisor and admin review workflows',
      'Authentication and structured workforce record storage',
      'Export-ready attendance summaries for payroll preparation',
    ],
    notes: [
      'Status transparently labeled In Development—no inflated usage metrics published.',
      'Designed around clear tap targets suitable for on-site mobile usage.',
      'Structured for phased rollout from attendance tracking to broader staff workflows.',
    ],
    featured: true,
  },
  {
    id: 'banking-fraud-detection',
    index: '03',
    title: 'Banking Fraud Detection',
    category: 'AI & ML',
    status: 'Prototype',
    summary:
      'Machine learning fraud-detection prototype exploring classification pipelines, anomaly flagging, and interpretable review workflows for financial transactions.',
    overview:
      'A technical AI/ML prototype built to study how tabular transaction features, class-imbalance handling, and supervised learning workflows assist analysts in flagging suspicious banking activity for manual inspection.',
    image: workSaasSpecimen,
    imageAlt:
      'Desktop monitor displaying a structured analytical workspace interface representing the Banking Fraud Detection prototype.',
    serviceId: 'ai-ml',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    deliverables: [
      'Data cleaning and feature engineering notebook pipeline',
      'Baseline classification workflow handling imbalanced classes',
      'Structured anomaly scoring output for analyst review',
      'Documentation outlining assumptions and production requirements',
    ],
    notes: [
      'Clearly marked as a Prototype / technical project—not a deployed bank contract.',
      'No unverified accuracy percentages or financial loss claims listed.',
      'Intended as a reproducible foundation for supervised risk analysis systems.',
    ],
    featured: true,
  },
  {
    id: 'customer-churn-prediction',
    index: '04',
    title: 'Customer Churn Prediction',
    category: 'AI & ML',
    status: 'Prototype',
    summary:
      'Predictive analytics prototype modeling customer retention patterns and identifying behavioral factors linked to service churn.',
    overview:
      'Built to demonstrate end-to-end predictive modeling—from exploratory cohort analysis and feature preparation to risk-segment outputs presented cleanly inside a business dashboard concept.',
    image: projectChurnAnalytics,
    imageAlt:
      'Minimalist desktop display showing clean retention trend curves and tabular data panels representing Customer Churn Prediction.',
    serviceId: 'ai-ml',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Data Visualization'],
    deliverables: [
      'Customer behavior preprocessing and feature pipeline',
      'Predictive risk scoring and segment breakdown views',
      'Comparative baseline evaluation methodology',
      'Dashboard layout translating scores into plain operational language',
    ],
    notes: [
      'Clearly marked as a Prototype with no fabricated client retention claims.',
      'Focuses on interpretable signals teams can act on rather than black-box scores.',
      'Adaptable to SaaS, subscription, or retail datasets provided under NDA.',
    ],
  },
  {
    id: 'fraud-ring-detection',
    index: '05',
    title: 'Fraud Ring Detection',
    category: 'AI & ML',
    status: 'Technical Study',
    summary:
      'Graph-based banking network analysis study modeling account relationships, shared attributes, and multi-hop transfer clusters.',
    overview:
      'An analytical study demonstrating how graph modeling reveals coordinated patterns—such as circular transfers or shared entity links—that isolated row-by-row transaction checks frequently miss.',
    image: projectAiAnalytics,
    imageAlt:
      'Silver laptop showing a minimalist node-and-edge financial transaction network graph representing Fraud Ring Detection.',
    serviceId: 'ai-ml',
    stack: ['Python', 'Graph Modeling', 'Data Analysis', 'Visualization'],
    deliverables: [
      'Entity-relationship graph schema connecting accounts and transfers',
      'Cluster inspection workflow highlighting suspicious subgraphs',
      'Minimalist visual graph concept for investigative review',
      'Technical summary of data preparation and scalability considerations',
    ],
    notes: [
      'Presented transparently as a Technical Study using synthetic or study concepts.',
      'No claims of proprietary bank partnerships or real-world deployment outcomes.',
      'Pairs naturally with anomaly scoring workflows for deeper risk investigation.',
    ],
  },
  {
    id: 'operations-billing-specimen',
    index: '06',
    title: 'Editorial Business & Billing Portal Concept',
    category: 'Business Dashboards',
    status: 'Internal Concept',
    summary:
      'Reference web portal layout organizing invoices, client records, project statuses, and recurring operational KPIs inside a calm minimalist interface.',
    overview:
      'Created as an internal WebCrftr UI concept demonstrating how SMB operational software and BI reporting can feel uncluttered, legible, and fast across desktop and tablet screens.',
    image: workCommerceSpecimen,
    imageAlt:
      'Silver laptop displaying a calm minimalist web interface representing a business portal and editorial layout concept.',
    serviceId: 'data-bi',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL Schema'],
    deliverables: [
      'Unified layout shell for clients, invoices, and summary reports',
      'Responsive tabular alignment with tabular numerals',
      'Role-aware navigation blueprint for admins and staff',
      'Reusable UI tokens adaptable to Supabase or REST API backends',
    ],
    notes: [
      'Transparently labeled as an Internal Concept rather than a paid engagement.',
      'Illustrates WebCrftr design direction for custom software and BI builds.',
      'Available to tailor around your exact accounting or operational workflow.',
    ],
  },
  {
    id: 'workflow-automation-blueprint',
    index: '07',
    title: 'Lead & Reporting Automation Blueprint',
    category: 'Automation Systems',
    status: 'Internal Concept',
    summary:
      'Reference architecture mapping how web inquiries, spreadsheet exports, document parsing, and email/WhatsApp notifications connect into one smooth pipeline.',
    overview:
      'An internal WebCrftr systems blueprint showing practical automation patterns for service teams—eliminating repetitive copy-paste work while keeping human approval checkpoints for client-facing output.',
    image: workEditorialSpecimen,
    imageAlt:
      'Tablet and smartphone on pale concrete showing synchronized responsive digital workflow interfaces.',
    serviceId: 'ai-automation',
    stack: ['Node.js', 'Python', 'REST APIs', 'LLM APIs', 'Excel Automation'],
    deliverables: [
      'Structured trigger-to-action workflow specification',
      'Input validation and spam-protection gate design',
      'Automated spreadsheet normalization and summary script blueprint',
      'Fallback notification routes via email and WhatsApp',
    ],
    notes: [
      'Labeled as an Internal Concept to avoid claiming unverified third-party metrics.',
      'Emphasizes maintainable API integrations over fragile brittle hacks.',
      'Ready to implement against CRM, Google Sheets, or Supabase backends.',
    ],
  },
];

export const TECHNOLOGY_GROUPS: TechGroup[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    description:
      'Interfaces crafted for crisp typography, responsive layout integrity, accessibility, and fast browser performance.',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
    usageNote:
      'Core WebCrftr stack: React, TypeScript, Tailwind CSS, HTML, CSS, and JavaScript. Next.js selected when SSR/SSG fits the brief.',
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend',
    description:
      'Structured APIs, business logic, authentication layers, and automation scripts connecting web and mobile clients.',
    items: ['Node.js', 'Express', 'Python', 'FastAPI', 'Flask'],
    usageNote:
      'Node.js/Express and Python services selected according to application needs, API complexity, and data processing workloads.',
  },
  {
    id: 'mobile',
    index: '03',
    title: 'Mobile',
    description:
      'Practical cross-platform and Android applications built for workforce attendance, field ops, and connected customer workflows.',
    items: ['Flutter', 'Dart', 'Android'],
    usageNote:
      'Applied to operational mobile builds such as attendance and supervisor apps paired with cloud APIs.',
  },
  {
    id: 'database',
    index: '04',
    title: 'Database',
    description:
      'Reliable relational and document storage modeled around clean schemas, consistency, and maintainable queries.',
    items: ['PostgreSQL', 'Supabase', 'MongoDB', 'SQLite'],
    usageNote:
      'PostgreSQL/Supabase chosen for relational business apps; SQLite and MongoDB used when lightweight local or document storage fits best.',
  },
  {
    id: 'ai-data',
    index: '05',
    title: 'AI & Data',
    description:
      'Data analysis, predictive modeling, graph-based studies, and practical generative AI / LLM API integrations.',
    items: [
      'Python',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'TensorFlow',
      'PyTorch',
      'Generative AI & LLM APIs',
    ],
    usageNote:
      'NumPy, Pandas, and Scikit-learn anchor current analytical prototypes; TensorFlow, PyTorch, and LLM APIs are applied where project scope requires.',
  },
  {
    id: 'tools-deployment',
    index: '06',
    title: 'Tools & Deployment',
    description:
      'Version control, reproducible dependency locking, clean production builds, and modern cloud hosting workflows.',
    items: ['Git', 'GitHub', 'Vercel', 'Hostinger', 'Cloud Services'],
    usageNote:
      'GitHub and Vercel anchor current SPA/web deployments with clean build pipelines, security headers, and domain setup.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    title: 'Discovery & Requirements',
    summary:
      'Understand your business model, manual bottlenecks, target users, required pages or modules, and practical constraints.',
    deliverables: [
      'Written project brief and goal summary',
      'Core feature list and priority scope',
      'Honest distinction between launch essentials and phase-two ideas',
    ],
  },
  {
    index: '02',
    title: 'Planning & Architecture',
    summary:
      'Define navigation routes, data structures, technology choices, API contracts, and deployment strategy before heavy coding begins.',
    deliverables: [
      'Information architecture and route map',
      'Technology stack and database schema outline',
      'Milestone plan with transparent expectations',
    ],
  },
  {
    index: '03',
    title: 'UI/UX & Prototyping',
    summary:
      'Shape calm, legible interfaces, typography hierarchy, responsive layouts, and interactive flows reviewed early in the browser.',
    deliverables: [
      'Color, typography, and component token system',
      'Responsive desktop, tablet, and mobile screen layouts',
      'Interactive flow review before full integration',
    ],
  },
  {
    index: '04',
    title: 'Development & Integration',
    summary:
      'Engineer clean, modular frontend, backend, mobile, or automation code with strict type checking and proper error handling.',
    deliverables: [
      'Structured Git-ready source code',
      'Connected APIs, forms, WhatsApp/email workflows, or data layers',
      'Environment variable templates with zero hardcoded secrets',
    ],
  },
  {
    index: '05',
    title: 'Testing & Quality Assurance',
    summary:
      'Inspect every route, button, form validation path, filter, modal, responsive breakpoint, SEO tag, and production bundle.',
    deliverables: [
      'Strict TypeScript and clean build verification',
      'Cross-device mobile-to-desktop overflow and usability audit',
      'Broken-link, image fallback, and accessibility review',
    ],
  },
  {
    index: '06',
    title: 'Deployment & Launch',
    summary:
      'Publish the verified production build to Vercel or your chosen hosting environment with clean routing rewrites and metadata.',
    deliverables: [
      'Clean dependency lockfile and verified CI install',
      'Hosting config (SPA rewrites, security headers, caching)',
      'Post-deploy check on live domain and key routes',
    ],
  },
  {
    index: '07',
    title: 'Maintenance & Support',
    summary:
      'Ongoing updates, bug fixes, dependency upkeep, content additions, and incremental feature extensions as your business evolves.',
    deliverables: [
      'Straightforward handoff documentation',
      'Optional retainer or on-demand support scope',
      'Security, dependency, and layout maintenance',
    ],
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'who-behind-webcrftr',
    question: 'Who is behind WebCrftr and how do we communicate?',
    answer:
      'WebCrftr is an independent digital technology studio founded and led by Prince Rana (Founder & Digital Solutions Developer). You communicate directly via email (webcrftr@gmail.com), phone, or WhatsApp (+91 9518398413) with no middle-layer account managers.',
  },
  {
    id: 'what-services',
    question: 'Can I hire WebCrftr for a small landing page or a larger software build?',
    answer:
      'Yes. Work ranges from focused responsive business websites and landing pages to custom operational software (CRM, ERP, attendance, billing, inventory), Android apps, data dashboards, automation workflows, and AI/ML prototypes.',
  },
  {
    id: 'project-status-honesty',
    question: 'How do you distinguish completed projects from prototypes and concepts?',
    answer:
      'Every item on the Work page carries a plain status label—Completed, In Development, Prototype, Technical Study, or Internal Concept. WebCrftr does not invent client logos, fake testimonials, or unverified outcome statistics.',
  },
  {
    id: 'code-ownership',
    question: 'Do I own the source code and deployment setup?',
    answer:
      'Yes. Upon agreed completion, deliverables include your structured source repository, environment templates, and deployment configuration (such as Vercel) so you maintain full ownership and flexibility.',
  },
  {
    id: 'inquiry-form-delivery',
    question: 'How does the project inquiry form send my message?',
    answer:
      'Because this website is deployed as a fast static front-end with zero hidden database tracking, submitting the form validates your details in the browser and creates a structured project brief you can launch directly in your email client (to webcrftr@gmail.com), send straight over WhatsApp (+91 9518398413), or copy to clipboard.',
  },
  {
    id: 'tech-stack-selection',
    question: 'How do you decide which technology stack to use?',
    answer:
      'The stack follows the problem—not trends. Websites typically use React, TypeScript, Tailwind CSS, and Vite (or Next.js when server rendering is required). Backends and AI/data prototypes pair Node.js/Express or Python with PostgreSQL, Supabase, MongoDB, or SQLite depending on scale and maintainability.',
  },
  {
    id: 'existing-website-fix',
    question: 'Can you redesign, audit, or fix an existing website or Vercel deployment?',
    answer:
      'Yes. WebCrftr regularly handles dependency resolution errors, lockfile conflicts, TypeScript errors, responsive layout flaws, SEO metadata upgrades, and full redesigns for existing sites and web apps.',
  },
  {
    id: 'pricing-approach',
    question: 'How are timelines and budgets estimated?',
    answer:
      'Every project is scoped transparently in writing after discovery based on pages, integrations, data complexity, and support needs. Use the budget and timeline selectors on the Contact page to share your rough range up front.',
  },
];

export const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'No Invasive Tracking',
        body: 'WebCrftr does not deploy third-party advertising pixels, behavioral profiling scripts, or unnecessary marketing cookies on this website.',
      },
      {
        heading: 'Project Inquiry Form Handling',
        body: 'Information you enter in the inquiry form is validated locally inside your browser to compose a structured brief. Nothing is silently saved to a remote database—you explicitly choose to send the brief via email (webcrftr@gmail.com), WhatsApp (+91 9518398413), or manual copy.',
      },
      {
        heading: 'Direct Communication',
        body: 'Messages sent to webcrftr@gmail.com or +91 9518398413 are used strictly to reply to your inquiry and discuss potential project scope.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'Portfolio & Project Transparency',
        body: 'Projects showcased on this site represent WebCrftr work, active builds, prototypes, technical studies, and internal concepts. Status labels reflect each item honestly and do not imply undisclosed third-party endorsements.',
      },
      {
        heading: 'Project Agreements',
        body: 'Website information is provided for general overview. Exact deliverables, schedules, fees, intellectual property ownership, and support terms for any client engagement are finalized separately in writing.',
      },
      {
        heading: 'Third-Party Links & Services',
        body: 'External links (such as WhatsApp, mail clients, Google Fonts, and Vercel hosting infrastructure) operate under their respective terms and privacy policies.',
      },
    ],
  },
} as const;

export const BUDGET_OPTIONS = [
  'Not sure yet / Need scoping',
  'Under ₹15,000 / Small landing page',
  '₹15,000 – ₹50,000 / Website or MVP',
  '₹50,000 – ₹1,50,000 / Custom software or app',
  '₹1,50,000+ / End-to-end digital system',
  'International / Custom quote (USD)',
] as const;

export const TIMELINE_OPTIONS = [
  'Flexible / Exploratory',
  'Within 2 weeks',
  'Within 1 month',
  'Within 2–3 months',
  'Urgent fix or deployment audit',
] as const;
