import { useCallback, useEffect, useState } from 'react';

export type RoutePath =
  | '/'
  | '/services'
  | '/solutions'
  | '/work'
  | '/technologies'
  | '/process'
  | '/about'
  | '/faq'
  | '/contact';

export interface RouteMeta {
  path: RoutePath;
  label: string;
  title: string;
  description: string;
}

export const SITE_URL = 'https://webcrftr.vercel.app';

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    title: 'WebCrftr — Web Development, Software, AI Automation & Digital Transformation',
    description:
      'WebCrftr is an independent digital technology studio founded by Prince Rana, building modern websites, custom software, mobile apps, AI solutions, and business automation.',
  },
  {
    path: '/services',
    label: 'Services',
    title: 'Services — WebCrftr | Websites, Software, Mobile, AI & Automation',
    description:
      'Explore all nine WebCrftr digital technology service areas covering web development, custom software, Android apps, AI/ML, automation, digital transformation, BI dashboards, backend engineering, and UI/UX.',
  },
  {
    path: '/solutions',
    label: 'Solutions',
    title: 'Business Solutions — WebCrftr | Tailored Systems by Industry',
    description:
      'Digital systems designed around real operational requirements for startups, SMBs, corporate teams, interior and construction firms, retail, education, and service providers.',
  },
  {
    path: '/work',
    label: 'Work',
    title: 'Work & Portfolio — WebCrftr | Projects, Prototypes & Concepts',
    description:
      'Inspect WebCrftr websites, workforce applications, AI/ML prototypes, fraud detection studies, and internal system blueprints with transparent project statuses.',
  },
  {
    path: '/technologies',
    label: 'Technologies',
    title: 'Technology Stack — WebCrftr | Frontend, Backend, Mobile, AI & Cloud',
    description:
      'Review the frontend, backend, mobile, database, AI/data, and deployment technologies WebCrftr selects based on project requirements.',
  },
  {
    path: '/process',
    label: 'Process',
    title: 'Development Process — WebCrftr | Seven-Stage Delivery Workflow',
    description:
      'From discovery and system architecture to QA testing, Vercel deployment, and ongoing maintenance—see how WebCrftr delivers digital projects.',
  },
  {
    path: '/about',
    label: 'About',
    title: 'About Prince Rana & WebCrftr — Independent Digital Solutions Studio',
    description:
      'Meet Prince Rana, Founder & Digital Solutions Developer behind WebCrftr. Focused on practical, maintainable digital systems and direct client collaboration.',
  },
  {
    path: '/faq',
    label: 'FAQ',
    title: 'FAQ — WebCrftr | Project Scope, Process, Ownership & Support',
    description:
      'Clear answers about working with WebCrftr, deliverables, project status transparency, source code ownership, AI solutions, and inquiry handling.',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact WebCrftr — Start a Project with Prince Rana',
    description:
      'Reach WebCrftr via project inquiry form, email (webcrftr@gmail.com), phone, or WhatsApp (+91 9518398413) to discuss your website, software, or automation project.',
  },
];

const VALID_PATHS = new Set<string>(ROUTES.map((route) => route.path));

export function normalizePath(rawPath: string): RoutePath {
  const cleaned = rawPath.replace(/\/+$/, '') || '/';
  if (VALID_PATHS.has(cleaned)) {
    return cleaned as RoutePath;
  }
  return '/';
}

export function getRouteMeta(path: RoutePath): RouteMeta {
  return ROUTES.find((route) => route.path === path) ?? ROUTES[0];
}

function updateDocumentHead(route: RouteMeta) {
  document.title = route.title;
  const canonicalUrl = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;

  const setMeta = (selector: string, attribute: string, value: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.setAttribute(attribute, value);
    }
  };

  setMeta('meta[name="description"]', 'content', route.description);
  setMeta('meta[property="og:title"]', 'content', route.title);
  setMeta('meta[property="og:description"]', 'content', route.description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'content', route.title);
  setMeta('meta[name="twitter:description"]', 'content', route.description);
  setMeta('link[rel="canonical"]', 'href', canonicalUrl);
}

export function useRouter() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    updateDocumentHead(getRouteMeta(currentPath));
  }, [currentPath]);

  const navigate = useCallback((to: RoutePath, hash?: string) => {
    const targetUrl = hash ? `${to}#${hash}` : to;
    if (window.location.pathname !== to || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPath(to);

    if (hash) {
      window.setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, []);

  return { currentPath, navigate };
}
