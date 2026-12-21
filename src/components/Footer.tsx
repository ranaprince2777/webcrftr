import { NAV_LINKS, SITE_INFO } from '../data/siteContent';
import type { LegalModalType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-[#2D2D2A] bg-[#111110] py-12 text-[#C8C8C0]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <a
              href="#top"
              className="font-display inline-block text-lg font-bold tracking-tight text-white"
            >
              {SITE_INFO.brand}
            </a>
            <p className="text-xs text-[#A8A8A0]">
              Web design &amp; engineering by {SITE_INFO.founder}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-150 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="transition-colors duration-150 hover:text-white"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#2D2D2A] pt-6 text-xs text-[#A8A8A0] sm:flex-row sm:items-center">
          <p>
            © {SITE_INFO.copyrightYear} {SITE_INFO.brand} · {SITE_INFO.founder}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="break-all transition-colors hover:text-white"
            >
              {SITE_INFO.email}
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
