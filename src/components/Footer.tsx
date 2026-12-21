import { Mail, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE_INFO } from '../data/siteContent';
import { ROUTES, type RoutePath } from '../lib/router';
import type { LegalModalType } from './LegalModal';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#27303F] bg-[#0E1116] py-14 text-[#C6CFDC]">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display inline-block text-xl font-bold tracking-tight text-white"
            >
              {SITE_INFO.brand}
            </a>
            <p className="max-w-[40ch] text-sm leading-relaxed text-[#A3B0C2]">
              {SITE_INFO.positioning}
            </p>
            <p className="pt-1 text-xs text-[#9AA8BB]">
              {SITE_INFO.founder} · {SITE_INFO.designation}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display mb-3 text-sm font-semibold text-white">
              Navigation
            </h2>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {ROUTES.map((route) => (
                <a
                  key={route.path}
                  href={route.path}
                  onClick={(e) => handleNav(e, route.path)}
                  className="text-[#B5C0CE] transition-colors duration-150 hover:text-white"
                >
                  {route.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h2 className="font-display mb-3 text-sm font-semibold text-white">
              Direct Contact
            </h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-2.5 text-[#C6CFDC] transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                <span className="break-all">{SITE_INFO.email}</span>
              </a>
              <a
                href={`tel:${SITE_INFO.phoneTel}`}
                className="flex items-center gap-2.5 text-[#C6CFDC] transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#C6CFDC] transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#86EFAC]" aria-hidden="true" />
                <span>WhatsApp ({SITE_INFO.phoneDisplay})</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#27303F] pt-6 text-xs text-[#9AA8BB] sm:flex-row sm:items-center">
          <p>
            © {SITE_INFO.copyrightYear} {SITE_INFO.brand} · {SITE_INFO.founder}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={SITE_INFO.websiteUrl}
              className="transition-colors hover:text-white"
            >
              {SITE_INFO.websiteHost}
            </a>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
