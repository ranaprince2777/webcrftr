import { ArrowRight } from 'lucide-react';
import {
  BUSINESS_SOLUTIONS,
  SERVICE_CATEGORIES,
  type ServiceId,
} from '../data/siteContent';

interface SolutionsPageProps {
  onInquireService: (serviceId: ServiceId) => void;
}

export function SolutionsPage({ onInquireService }: SolutionsPageProps) {
  const getServiceLabel = (id: ServiceId) =>
    SERVICE_CATEGORIES.find((service) => service.id === id)?.shortTitle ?? id;

  return (
    <div className="page-enter">
      <section className="border-b border-[#D8E0E8] bg-[#F2F5F8] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#475261]">
              Solutions by Business Requirement
            </p>
            <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0E1116]">
              Tailored digital systems matched to how your team works.
            </h1>
            <p className="max-w-[60ch] text-base leading-relaxed text-[#475261] md:text-lg">
              Whether you need daily site attendance tracking, inventory and
              billing control, customer portals, or automated reporting, each
              engagement begins with the practical realities of your sector.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {BUSINESS_SOLUTIONS.map((solution) => (
              <article
                key={solution.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D8E0E8] bg-[#F2F5F8] p-7 transition-colors duration-200 hover:border-[#0E1116]/30 md:p-8"
              >
                <div className="space-y-4">
                  <span className="font-mono text-xs font-medium text-[#1B3B6F] tabular-nums">
                    {solution.index}
                  </span>
                  <h2 className="font-display text-xl font-bold tracking-tight text-[#0E1116] md:text-2xl">
                    {solution.audience}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#475261] md:text-[15px]">
                    {solution.summary}
                  </p>

                  <ul className="space-y-2 border-t border-[#D8E0E8] pt-4 text-sm text-[#0E1116]">
                    {solution.systems.map((system) => (
                      <li key={system} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1B3B6F]"
                        />
                        <span>{system}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-4 border-t border-[#D8E0E8] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#647082]">
                    {solution.recommendedServices.map(getServiceLabel).join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => onInquireService(solution.recommendedServices[0])}
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 self-start whitespace-nowrap text-sm font-medium text-[#1B3B6F] transition-colors hover:text-[#0E1116] sm:self-auto"
                  >
                    <span>Discuss solution</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
