import { PROCESS_STEPS, SITE_INFO } from '../data/siteContent';

export function ProcessSection() {
  return (
    <section className="border-b border-[#E2E2DC] bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div id="process" className="scroll-mt-24">
          <div className="mb-14 max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#52524E]">Workflow</p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#111110]">
              A straightforward four-step path from brief to live site.
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E2E2DC] border-y border-[#E2E2DC] md:grid-cols-2 md:divide-y-0 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.index}
                className={`py-8 md:px-6 md:py-10 ${
                  idx === 0 ? 'md:pl-0' : ''
                } ${
                  idx === PROCESS_STEPS.length - 1 ? 'lg:pr-0' : ''
                } ${
                  idx % 2 === 1 ? 'md:border-l md:border-[#E2E2DC]' : ''
                } ${
                  idx >= 2 ? 'md:border-t md:border-[#E2E2DC] lg:border-t-0' : ''
                } ${
                  idx > 0 ? 'lg:border-l lg:border-[#E2E2DC]' : ''
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="font-mono text-sm font-medium text-[#1D4ED8] tabular-nums">
                    {step.index}
                  </span>
                  <span className="text-xs text-[#686863]">
                    {step.durationLabel}
                  </span>
                </div>
                <h3 className="font-display mb-3 text-lg font-semibold text-[#111110]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#52524E]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          id="about"
          className="mt-20 grid scroll-mt-24 grid-cols-1 gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12"
        >
          <div className="space-y-3 lg:col-span-4">
            <p className="text-sm font-medium text-[#52524E]">About the Founder</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111110] md:text-3xl">
              {SITE_INFO.founder}
            </h2>
            <p className="text-sm text-[#52524E]">
              {SITE_INFO.role} · {SITE_INFO.brand}
            </p>
          </div>

          <div className="space-y-5 lg:col-span-8">
            <p className="max-w-[66ch] text-base leading-relaxed text-[#111110] md:text-lg">
              WebCrftr is an independent web design and engineering practice led
              directly by Prince Rana. Every project prioritizes clear hierarchy,
              dependable front-end engineering, and codebases that stay easy to
              maintain after launch.
            </p>
            <p className="max-w-[66ch] text-[15px] leading-relaxed text-[#52524E]">
              Rather than layering agency overhead or inflated claims on top of
              simple web builds, WebCrftr focuses on honest scope, direct
              communication, accessible responsive layouts, and clean production
              deployments configured for platforms like Vercel.
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-[#E2E2DC] pt-6 sm:grid-cols-3">
              <div className="space-y-1">
                <p className="text-xs text-[#686863]">Core Stack</p>
                <p className="text-sm font-medium text-[#111110]">
                  React · TypeScript · Tailwind
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-[#686863]">Deployment Focus</p>
                <p className="text-sm font-medium text-[#111110]">
                  Vite · Vercel · Static & SPA
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-[#686863]">Direct Contact</p>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-block break-all text-sm font-medium text-[#1D4ED8] hover:underline"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
