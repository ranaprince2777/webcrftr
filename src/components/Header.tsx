import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';
import { ROUTES, type RoutePath } from '../lib/router';

interface HeaderProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onStartProject: () => void;
}

export function Header({ currentPath, onNavigate, onStartProject }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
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

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 h-16 border-b transition-colors duration-200 ${
        isScrolled
          ? 'border-[#D8E0E8] bg-[#F2F5F8]/95 backdrop-blur-md'
          : 'border-[#E1E7EE] bg-[#F2F5F8]'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-6 px-5 md:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-[#0E1116]"
        >
          {SITE_INFO.brand}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {ROUTES.map((route) => {
            const isActive = currentPath === route.path;
            return (
              <a
                key={route.path}
                href={route.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, route.path)}
                className={`shrink-0 whitespace-nowrap text-[13px] font-medium underline-offset-4 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0E1116] underline decoration-[#1B3B6F] decoration-2'
                    : 'text-[#475261] hover:text-[#0E1116] hover:underline hover:decoration-[#BCC8D6]'
                }`}
              >
                {route.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onStartProject();
            }}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#0E1116] px-4 py-2 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#1B3B6F] lg:inline-flex"
          >
            Start a Project
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#D8E0E8] bg-white text-[#0E1116] transition-colors duration-150 hover:bg-[#E9EEF4] lg:hidden"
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
          className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-[#D8E0E8] bg-[#F2F5F8] px-6 py-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#D8E0E8]">
            {ROUTES.map((route) => {
              const isActive = currentPath === route.path;
              return (
                <a
                  key={route.path}
                  href={route.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, route.path)}
                  className={`flex min-h-[52px] items-center justify-between font-display text-xl font-semibold tracking-tight transition-colors ${
                    isActive ? 'text-[#1B3B6F]' : 'text-[#0E1116] hover:text-[#1B3B6F]'
                  }`}
                >
                  <span>{route.label}</span>
                  {isActive && (
                    <span className="font-sans text-xs font-medium text-[#475261]">
                      Current
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="mt-6 space-y-3 border-t border-[#D8E0E8] pt-5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onStartProject();
              }}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#0E1116] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F]"
            >
              Start a Project
            </button>
            <p className="text-center text-xs text-[#475261]">
              {SITE_INFO.email} · {SITE_INFO.phoneDisplay}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
