import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES, type ServiceId } from '../data/siteContent';

interface ServicesPageProps {
  onInquireService: (serviceId: ServiceId) => void;
}

export function ServicesPage({ onInquireService }: ServicesPageProps) {
  const jumpToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="page-enter">
      <section className="border-b border-[#D8E0E8] bg-[#F2F5F8] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#475261]">
              Services Catalogue · A through I
            </p>
            <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0E1116]">
              Digital services structured around practical outcomes.
            </h1>
            <p className="max-w-[60ch] text-base leading-relaxed text-[#475261] md:text-lg">
              Every service clearly states what it is, which operational problem
              it addresses, what is delivered, and who it serves—without
              inflated agency promises.
            </p>
          </div>

          <div
            aria-label="Jump to service category"
            className="mt-10 flex flex-wrap gap-2 border-t border-[#D8E0E8] pt-6"
          >
            {SERVICE_CATEGORIES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => jumpToService(service.id)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#D8E0E8] bg-white px-3.5 py-2 text-xs font-medium text-[#0E1116] transition-colors hover:border-[#0E1116] hover:bg-[#E9EEF4]"
              >
                <span className="font-mono text-[#1B3B6F]">{service.code}</span>
                <span>{service.shortTitle}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] space-y-12 px-5 md:px-8">
          {SERVICE_CATEGORIES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-2xl border border-[#D8E0E8] bg-[#F2F5F8] p-7 md:p-10"
            >
              <div className="flex flex-col justify-between gap-6 border-b border-[#D8E0E8] pb-6 lg:flex-row lg:items-end">
                <div className="space-y-2">
                  <p className="font-mono text-xs font-medium text-[#1B3B6F] tabular-nums">
                    {service.index} · Category {service.code}
                  </p>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1116] md:text-3xl">
                    {service.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onInquireService(service.id)}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 self-start whitespace-nowrap rounded-lg bg-[#0E1116] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F] lg:self-auto"
                >
                  <span>Inquire about {service.shortTitle}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-5">
                  <div className="space-y-1.5">
                    <h3 className="text-xs font-semibold tracking-wide text-[#647082]">
                      What it is
                    </h3>
                    <p className="text-sm leading-relaxed text-[#0E1116] md:text-[15px]">
                      {service.whatItIs}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xs font-semibold tracking-wide text-[#647082]">
                      Business problem solved
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475261]">
                      {service.problemSolved}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xs font-semibold tracking-wide text-[#647082]">
                      Who needs this service
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475261]">
                      {service.whoNeedsIt}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
                  <div className="space-y-3 rounded-xl border border-[#D8E0E8] bg-white p-5">
                    <h3 className="font-display text-base font-semibold text-[#0E1116]">
                      Service Coverage
                    </h3>
                    <ul className="space-y-2 text-sm text-[#475261]">
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1B3B6F]"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 rounded-xl border border-[#D8E0E8] bg-white p-5">
                    <h3 className="font-display text-base font-semibold text-[#0E1116]">
                      Deliverables Provided
                    </h3>
                    <ul className="space-y-2.5 text-sm text-[#0E1116]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0E1116]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
