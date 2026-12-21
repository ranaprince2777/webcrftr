import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_ENTRIES } from '../data/siteContent';

interface FaqPageProps {
  onStartProject: () => void;
}

export function FaqPage({ onStartProject }: FaqPageProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ENTRIES[0]?.id ?? null);

  return (
    <div className="page-enter">
      <section className="border-b border-[#D8E0E8] bg-[#F2F5F8] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#475261]">
              Frequently Asked Questions
            </p>
            <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0E1116]">
              Straightforward answers before starting a project.
            </h1>
            <p className="max-w-[58ch] text-base leading-relaxed text-[#475261] md:text-lg">
              How WebCrftr scopes work, handles code ownership, labels project
              statuses transparently, and processes project inquiries.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[960px] px-5 md:px-8">
          <div className="divide-y divide-[#D8E0E8] border-y border-[#D8E0E8]">
            {FAQ_ENTRIES.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id}>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#1B3B6F]"
                  >
                    <span className="font-display text-base font-semibold text-[#0E1116] md:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#475261] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1B3B6F]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-6 pr-8 text-sm leading-relaxed text-[#475261] md:text-[15px]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#D8E0E8] bg-[#F2F5F8] p-7 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-bold text-[#0E1116]">
                Have another question?
              </h2>
              <p className="text-sm text-[#475261]">
                Send a quick message through the inquiry form, email, or WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0E1116] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F]"
            >
              <span>Go to Contact</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
