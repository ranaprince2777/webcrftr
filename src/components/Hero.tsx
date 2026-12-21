import { ArrowUpRight } from 'lucide-react';
import { ENGINEERING_STANDARDS, SITE_INFO } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onStartProject: () => void;
}

export function Hero({ onStartProject }: HeroProps) {
  return (
    <section
      id="top"
      className="border-b border-[#E2E2DC] bg-[#F7F7F5] pt-10 pb-16 md:pt-16 md:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#52524E]">
                {SITE_INFO.brand} · Founded by {SITE_INFO.founder}
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.85rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[#111110]">
                Websites engineered for clarity, speed, and real launch.
              </h1>

              <p className="max-w-[54ch] text-base leading-relaxed text-[#52524E] md:text-lg">
                Independent web design and front-end engineering by Prince Rana.
                Custom React, TypeScript, and Tailwind interfaces built cleanly,
                audited across devices, and prepared for Vercel deployment.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#work"
                className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-sm font-medium text-[#111110] underline decoration-[#C8C8C0] underline-offset-4 transition-colors duration-150 hover:decoration-[#111110]"
              >
                Explore Concept Work
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ResilientImage
              src={SITE_INFO.heroImage}
              alt={SITE_INFO.heroImageAlt}
              fallbackTitle="WebCrftr studio workspace"
              eager
              wrapperClassName="aspect-[16/10] w-full rounded-2xl border border-[#E2E2DC] lg:h-full lg:aspect-auto"
            />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E2E2DC] pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {ENGINEERING_STANDARDS.map((item) => (
            <div key={item.index} className="space-y-2">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-[#686863] tabular-nums">
                  {item.index}
                </span>
                <h2 className="font-display text-base font-semibold text-[#111110]">
                  {item.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#52524E]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
