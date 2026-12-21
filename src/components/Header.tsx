import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '../data/siteContent';

interface HeaderProps {
  onStartProject: () => void;
}

export function Header({ onStartProject }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleMobileNavClick = () => {
    setMenuOpen(false);
  };

  const handleMobileCtaClick = () => {
    setMenuOpen(false);
    onStartProject();
  };

  return (
    <header
      className={`sticky top-0 z-40 h-16 border-b transition-colors duration-200 ${
        isScrolled
          ? 'border-[#E2E2DC] bg-[#F7F7F5]/95 backdrop-blur-md'
          : 'border-transparent bg-[#F7F7F5]'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6 md:px-8">
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-[#111110]"
        >
          {SITE_INFO.brand}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#52524E] underline-offset-4 transition-colors duration-150 hover:text-[#111110] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onStartProject}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] md:inline-flex"
          >
            Start a Project
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E2E2DC] bg-white text-[#111110] transition-colors duration-150 hover:bg-[#EFEFEB] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between border-t border-[#E2E2DC] bg-[#F7F7F5] px-6 py-8 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E2E2DC]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNavClick}
                className="flex min-h-[56px] items-center font-display text-2xl font-semibold tracking-tight text-[#111110] transition-colors hover:text-[#1D4ED8]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-[#E2E2DC] pt-6">
            <button
              type="button"
              onClick={handleMobileCtaClick}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#1D4ED8] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[#1E40AF]"
            >
              Start a Project
            </button>
            <p className="text-center text-xs text-[#52524E]">
              {SITE_INFO.founder} · {SITE_INFO.email}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
