import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STAGES } from '../data/siteContent';

interface ProcessPageProps {
  onStartProject: () => void;
}

export function ProcessPage({ onStartProject }: ProcessPageProps) {
  return (
    <div className="page-enter">
      <section className="border-b border-[#D8E0E8] bg-[#F2F5F8] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#475261]">Development Process</p>
            <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0E1116]">
              Seven structured stages from requirement to ongoing support.
            </h1>
            <p className="max-w-[60ch] text-base leading-relaxed text-[#475261] md:text-lg">
              Clear checkpoints keep scope predictable, prevent hidden
              surprises, and ensure every shipped build is tested across devices
              before launch.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <ol className="divide-y divide-[#D8E0E8] border-y border-[#D8E0E8]">
            {PROCESS_STAGES.map((stage) => (
              <li
                key={stage.index}
                className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:gap-10"
              >
                <div className="flex items-baseline gap-4 lg:col-span-4">
                  <span className="font-mono text-sm font-medium text-[#1B3B6F] tabular-nums">
                    {stage.index}
                  </span>
                  <h2 className="font-display text-xl font-bold tracking-tight text-[#0E1116] md:text-2xl">
                    {stage.title}
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[#475261] md:text-[15px] lg:col-span-4">
                  {stage.summary}
                </p>

                <div className="space-y-2.5 lg:col-span-4">
                  <p className="text-xs font-semibold tracking-wide text-[#647082]">
                    Stage Deliverables
                  </p>
                  <ul className="space-y-2 text-sm text-[#0E1116]">
                    {stage.deliverables.map((item) => (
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
              </li>
            ))}
          </ol>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#D8E0E8] bg-[#E9EEF4] p-7 md:flex-row md:items-center md:p-8">
            <div className="max-w-xl space-y-1.5">
              <h2 className="font-display text-xl font-bold text-[#0E1116]">
                Start with Stage 01 — Discovery &amp; Requirements
              </h2>
              <p className="text-sm text-[#475261]">
                Share a brief summary of your project to align on scope,
                deliverables, and a realistic delivery plan.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0E1116] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
