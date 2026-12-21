import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="bg-[#F7F7F5] py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-3 lg:col-span-4">
            <p className="text-sm font-medium text-[#52524E]">Common Questions</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111110] md:text-3xl">
              Clear answers before you reach out.
            </h2>
          </div>

          <div className="divide-y divide-[#E2E2DC] border-y border-[#E2E2DC] lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:text-[#1D4ED8]"
                  >
                    <span className="font-display text-base font-semibold text-[#111110] md:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#52524E] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-6 pr-8 text-sm leading-relaxed text-[#52524E] md:text-[15px]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
