import { ArrowRight } from 'lucide-react';
import { TECHNOLOGY_GROUPS } from '../data/siteContent';

interface TechnologiesPageProps {
  onStartProject: () => void;
}

export function TechnologiesPage({ onStartProject }: TechnologiesPageProps) {
  return (
    <div className="page-enter">
      <section className="border-b border-[#D8E0E8] bg-[#F2F5F8] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#475261]">Technology Stack</p>
            <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0E1116]">
              Reliable tools chosen for the problem, never for hype.
            </h1>
            <p className="max-w-[62ch] text-base leading-relaxed text-[#475261] md:text-lg">
              Each group below notes both the technologies actively powering
              current WebCrftr builds and complementary tools selected only when
              specific project scope calls for them.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TECHNOLOGY_GROUPS.map((group) => (
              <article
                key={group.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D8E0E8] bg-[#F2F5F8] p-7"
              >
                <div className="space-y-4">
                  <span className="font-mono text-xs font-medium text-[#1B3B6F] tabular-nums">
                    {group.index}
                  </span>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1116]">
                    {group.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#475261]">
                    {group.description}
                  </p>

                  <div className="border-t border-[#D8E0E8] pt-4">
                    <p className="font-mono text-xs leading-7 text-[#0E1116]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                </div>

                <p className="mt-6 border-t border-[#D8E0E8] pt-4 text-xs leading-relaxed text-[#647082]">
                  {group.usageNote}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#D8E0E8] bg-[#E9EEF4] p-7 md:flex-row md:items-center md:p-8">
            <div className="max-w-xl space-y-1.5">
              <h2 className="font-display text-xl font-bold text-[#0E1116]">
                Unsure which stack fits your requirement?
              </h2>
              <p className="text-sm text-[#475261]">
                Share your goals and existing setup—WebCrftr will recommend the
                simplest maintainable stack before development begins.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0E1116] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F]"
            >
              <span>Ask about architecture</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
