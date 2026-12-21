import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ServiceId, WorkSpecimen } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface WorkModalProps {
  specimen: WorkSpecimen | null;
  onClose: () => void;
  onInquireSimilar: (serviceId: ServiceId) => void;
}

export function WorkModal({
  specimen,
  onClose,
  onInquireSimilar,
}: WorkModalProps) {
  useEffect(() => {
    if (!specimen) return;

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
  }, [specimen, onClose]);

  if (!specimen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2E2DC] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E2E2DC] bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#686863]">
            <span className="font-mono tabular-nums">{specimen.index}</span>
            <span aria-hidden="true">·</span>
            <span>{specimen.category}</span>
            <span aria-hidden="true">·</span>
            <span>{specimen.kindLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification modal"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E2E2DC] text-[#111110] transition-colors hover:bg-[#EFEFEB]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8">
          <ResilientImage
            src={specimen.image}
            alt={specimen.imageAlt}
            fallbackTitle={specimen.title}
            wrapperClassName="mb-7 aspect-[16/10] w-full rounded-xl border border-[#E2E2DC]"
          />

          <div className="space-y-4">
            <h2
              id="work-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#111110] md:text-3xl"
            >
              {specimen.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#52524E]">
              {specimen.overview}
            </p>
            <p className="font-mono text-xs text-[#686863]">
              Stack: {specimen.stack.join(' · ')}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#E2E2DC] pt-7 md:grid-cols-2">
            <div className="space-y-3">
              <h3 className="font-display text-base font-semibold text-[#111110]">
                Key Deliverables
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#52524E]">
                {specimen.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1D4ED8]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-base font-semibold text-[#111110]">
                Engineering Notes
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#52524E]">
                {specimen.engineeringNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#111110]"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E2DC] pt-6">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] cursor-pointer rounded-lg border border-[#E2E2DC] px-4 py-2 text-sm font-medium text-[#111110] transition-colors hover:bg-[#EFEFEB]"
            >
              Close
            </button>

            <button
              type="button"
              onClick={() => onInquireSimilar(specimen.serviceId)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
            >
              <span>Request a similar build</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
