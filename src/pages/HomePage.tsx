import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CORE_PROBLEMS_SOLVED,
  PORTFOLIO_PROJECTS,
  PROCESS_STAGES,
  SERVICE_CATEGORIES,
  SITE_INFO,
  TECHNOLOGY_GROUPS,
  WHY_CHOOSE_WEBCRFTR,
  type PortfolioProject,
  type ServiceId,
} from '../data/siteContent';
import type { RoutePath } from '../lib/router';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  onStartProject: (serviceId?: ServiceId) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export function HomePage({
  onNavigate,
  onStartProject,
  onSelectProject,
}: HomePageProps) {
  const featuredProjects = PORTFOLIO_PROJECTS.filter((project) => project.featured);

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="border-b border-[#D8E0E8] bg-[#F2F5F8] pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div className="space-y-6">
                <p className="text-sm font-medium text-[#475261]">
                  {SITE_INFO.brand} · {SITE_INFO.founder}
                </p>

                <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.05] font-bold tracking-[-0.03em] text-[#0E1116]">
                  Technology That Moves Your Business Forward.
                </h1>

                <p className="max-w-[54ch] text-base leading-relaxed text-[#475261] md:text-lg">
                  From modern websites and custom software to AI-powered
                  applications and intelligent automation, WebCrftr builds
                  digital solutions designed around real business needs.
                </p>

                <p className="text-xs font-medium tracking-wide text-[#647082]">
                  {SITE_INFO.positioning}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onStartProject()}
                  className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0E1116] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1B3B6F]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BCC8D6] bg-white px-5 py-3 text-sm font-medium text-[#0E1116] transition-colors duration-150 hover:border-[#0E1116] hover:bg-[#E9EEF4]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ResilientImage
                src={SITE_INFO.heroImage}
                alt={SITE_INFO.heroImageAlt}
                fallbackTitle="WebCrftr Technology Studio"
                eager
                wrapperClassName="aspect-[16/10] w-full rounded-2xl border border-[#D8E0E8] lg:h-full lg:aspect-auto"
              />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#D8E0E8] pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {WHY_CHOOSE_WEBCRFTR.map((item) => (
              <div key={item.index} className="space-y-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-medium text-[#1B3B6F] tabular-nums">
                    {item.index}
                  </span>
                  <h2 className="font-display text-base font-semibold text-[#0E1116]">
                    {item.title}
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#475261]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What WebCrftr Does / Services Overview */}
      <section className="border-b border-[#D8E0E8] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#475261]">What WebCrftr Does</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#0E1116]">
                Nine disciplines built for real operations.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 self-start whitespace-nowrap text-sm font-medium text-[#1B3B6F] underline underline-offset-4 transition-colors hover:text-[#0E1116] md:self-auto"
            >
              <span>View full services catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CATEGORIES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D8E0E8] bg-[#F2F5F8] p-6 transition-colors duration-200 hover:border-[#0E1116]/30"
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-[#1B3B6F] tabular-nums">
                      {service.index} · {service.code}
                    </span>
                    <span className="text-xs text-[#647082]">
                      {service.capabilities.length} areas
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#0E1116]">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475261]">
                    {service.whatItIs}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#D8E0E8] pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/services', service.id)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-xs font-medium text-[#0E1116] transition-colors hover:text-[#1B3B6F]"
                  >
                    <span>Explore scope</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartProject(service.id)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center text-xs font-medium text-[#1B3B6F] transition-colors hover:text-[#0E1116]"
                  >
                    Inquire
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Business Problems We Solve */}
      <section className="border-b border-[#D8E0E8] bg-[#E9EEF4] py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <p className="text-sm font-medium text-[#475261]">
                Business Problems We Solve
              </p>
              <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.4rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#0E1116]">
                Software starts with an operational bottleneck, not a buzzword.
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/solutions')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 pt-2 text-sm font-medium text-[#1B3B6F] underline underline-offset-4 hover:text-[#0E1116]"
              >
                <span>See solutions by industry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {CORE_PROBLEMS_SOLVED.map((item) => (
                <div
                  key={item.index}
                  className="space-y-2.5 rounded-2xl border border-[#D8E0E8] bg-white p-6"
                >
                  <span className="font-mono text-xs font-medium text-[#1B3B6F] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#0E1116]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475261]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-b border-[#D8E0E8] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#475261]">
                Featured Projects &amp; Prototypes
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#0E1116]">
                Transparent builds, studies, and concepts.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 self-start whitespace-nowrap text-sm font-medium text-[#1B3B6F] underline underline-offset-4 hover:text-[#0E1116] md:self-auto"
            >
              <span>View all {PORTFOLIO_PROJECTS.length} projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D8E0E8] bg-[#F2F5F8] transition-colors duration-200 hover:border-[#0E1116]/30"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="block cursor-pointer overflow-hidden text-left"
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    wrapperClassName="aspect-[4/3] w-full"
                    className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#647082]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#0E1116]">{project.status}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#0E1116]">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475261]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-[#D8E0E8] pt-4">
                    <p className="font-mono text-xs text-[#647082]">
                      {project.stack.slice(0, 4).join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-sm font-medium text-[#0E1116] transition-colors hover:text-[#1B3B6F]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Process Snapshot */}
      <section className="border-b border-[#D8E0E8] bg-[#F2F5F8] py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="space-y-2.5">
                <p className="text-sm font-medium text-[#475261]">Technology Stack</p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1116] md:text-3xl">
                  Chosen for stability and maintainability.
                </h2>
              </div>

              <div className="divide-y divide-[#D8E0E8] border-y border-[#D8E0E8]">
                {TECHNOLOGY_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <h3 className="font-display shrink-0 text-sm font-semibold text-[#0E1116]">
                      {group.title}
                    </h3>
                    <p className="font-mono text-xs text-[#475261] sm:text-right">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/technologies')}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1B3B6F] underline underline-offset-4 hover:text-[#0E1116]"
              >
                <span>Explore full stack notes</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="space-y-2.5">
                <p className="text-sm font-medium text-[#475261]">Development Process</p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1116] md:text-3xl">
                  Seven clear stages from discovery to support.
                </h2>
              </div>

              <ol className="divide-y divide-[#D8E0E8] border-y border-[#D8E0E8]">
                {PROCESS_STAGES.map((stage) => (
                  <li key={stage.index} className="flex items-baseline gap-4 py-3.5">
                    <span className="font-mono text-xs font-medium text-[#1B3B6F] tabular-nums">
                      {stage.index}
                    </span>
                    <span className="font-display text-sm font-semibold text-[#0E1116]">
                      {stage.title}
                    </span>
                  </li>
                ))}
              </ol>

              <button
                type="button"
                onClick={() => onNavigate('/process')}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1B3B6F] underline underline-offset-4 hover:text-[#0E1116]"
              >
                <span>Read stage deliverables</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Band */}
      <section className="bg-[#0E1116] py-20 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#B5C0CE]">
              Ready to plan your next build?
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.1] font-bold tracking-[-0.025em] text-white">
              Direct engineering support for websites, software, and automation.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onStartProject()}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-white px-6 py-3 text-sm font-medium text-[#0E1116] transition-colors hover:bg-[#E9EEF4]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border border-[#3A4658] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white"
            >
              Contact Details
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
