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
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E2E2DC] bg-white p-6 shadow-xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#E2E2DC] pb-4">
          <div className="space-y-1">
            <h2
              id="legal-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#111110]"
            >
              {content.title}
            </h2>
            <p className="text-xs text-[#686863]">{content.updated}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${content.title}`}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E2E2DC] text-[#111110] transition-colors hover:bg-[#EFEFEB]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6">
          {content.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="font-display text-base font-semibold text-[#111110]">
                {section.heading}
              </h3>
              <p className="text-sm leading-relaxed text-[#52524E]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end border-t border-[#E2E2DC] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] cursor-pointer rounded-lg bg-[#111110] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2A2A27]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
