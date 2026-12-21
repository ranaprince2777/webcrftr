import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_CONTENT } from '../data/siteContent';

export type LegalModalType = keyof typeof LEGAL_CONTENT | null;

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [type, onClose]);

  if (!type) return null;

  const content = LEGAL_CONTENT[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#D8E0E8] bg-white p-6 shadow-xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#D8E0E8] pb-4">
          <div className="space-y-1">
            <h2
              id="legal-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#0E1116]"
            >
              {content.title}
            </h2>
            <p className="text-xs text-[#647082]">{content.updated}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${content.title}`}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#D8E0E8] text-[#0E1116] transition-colors hover:bg-[#E9EEF4]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6">
          {content.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="font-display text-base font-semibold text-[#0E1116]">
                {section.heading}
              </h3>
              <p className="text-sm leading-relaxed text-[#475261]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end border-t border-[#D8E0E8] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] cursor-pointer rounded-lg bg-[#0E1116] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
