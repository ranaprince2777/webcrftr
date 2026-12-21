import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const handleClick = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className="fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D8E0E8] bg-white text-[#0E1116] shadow-sm transition-colors duration-150 hover:border-[#0E1116] hover:bg-[#0E1116] hover:text-white"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
