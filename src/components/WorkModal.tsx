import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { PortfolioProject, ServiceId } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface WorkModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquireSimilar: (serviceId: ServiceId) => void;
}

export function WorkModal({
  project,
  onClose,
  onInquireSimilar,
}: WorkModalProps) {
  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#D8E0E8] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#D8E0E8] bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#647082]">
            <span className="font-mono tabular-nums">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#0E1116]">{project.status}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#D8E0E8] text-[#0E1116] transition-colors hover:bg-[#E9EEF4]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            wrapperClassName="mb-7 aspect-[16/10] w-full rounded-xl border border-[#D8E0E8]"
          />

          <div className="space-y-4">
            <h2
              id="work-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#0E1116] md:text-3xl"
            >
              {project.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#475261]">
              {project.overview}
            </p>
            <p className="font-mono text-xs text-[#647082]">
              Stack: {project.stack.join(' · ')}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#D8E0E8] pt-7 md:grid-cols-2">
            <div className="space-y-3">
              <h3 className="font-display text-base font-semibold text-[#0E1116]">
                Deliverables &amp; Scope
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#475261]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1B3B6F]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-base font-semibold text-[#0E1116]">
                Transparency &amp; Notes
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#475261]">
                {project.notes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0E1116]"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8E0E8] pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer rounded-lg border border-[#D8E0E8] px-4 py-2 text-sm font-medium text-[#0E1116] transition-colors hover:bg-[#E9EEF4]"
              >
                Close
              </button>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D8E0E8] px-4 py-2 text-sm font-medium text-[#0E1116] transition-colors hover:bg-[#E9EEF4]"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onInquireSimilar(project.serviceId)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#0E1116] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F]"
            >
              <span>Discuss a similar build</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
