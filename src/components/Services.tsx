import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/siteContent';

interface ServicesProps {
  onInquireService: (serviceId: ServiceId) => void;
}

export function Services({ onInquireService }: ServicesProps) {
  return (
    <section id="services" className="border-b border-[#E2E2DC] bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#52524E]">Capabilities</p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#111110]">
              Practical engineering services for modern web products.
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm leading-relaxed text-[#52524E] md:text-right">
            Clear deliverables, readable TypeScript code, and zero agency bloat
            between your brief and the live build.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {SERVICES.map((service) => {
            const spanClass = service.featured ? 'lg:col-span-7' : 'lg:col-span-5';
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl border border-[#E2E2DC] bg-[#F7F7F5] p-7 transition-colors duration-200 hover:border-[#C8C8C0] md:p-8 ${spanClass}`}
              >
                <div className="space-y-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-medium text-[#686863] tabular-nums">
                      {service.index}.
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#111110] md:text-2xl">
                      {service.title}
                    </h3>
                  </div>

                  <p className="max-w-[60ch] text-[15px] leading-relaxed text-[#52524E]">
                    {service.summary}
                  </p>

                  <ul className="space-y-2.5 border-t border-[#E2E2DC] pt-5 text-sm text-[#111110]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1D4ED8]"
                        />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-[#E2E2DC] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-[#52524E]">
                    {service.idealFor}
                  </p>

                  <button
                    type="button"
                    onClick={() => onInquireService(service.id)}
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 self-start whitespace-nowrap text-sm font-medium text-[#1D4ED8] transition-colors duration-150 hover:text-[#1E40AF] sm:self-auto"
                  >
                    <span>Discuss scope</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
