import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';

interface WorkPageProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function WorkPage({ onSelectProject }: WorkPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <div className="page-enter">
      <section className="border-b border-[#D8E0E8] bg-[#F2F5F8] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#475261]">Work &amp; Portfolio</p>
            <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0E1116]">
              Projects, prototypes, technical studies, and studio concepts.
            </h1>
            <p className="max-w-[62ch] text-base leading-relaxed text-[#475261] md:text-lg">
              Every item explicitly states its real stage—Completed, In
              Development, Prototype, Technical Study, or Internal Concept. No
              fabricated client testimonials, logos, or performance claims.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-10 flex flex-wrap gap-1.5 border-t border-[#D8E0E8] pt-6"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                    selected
                      ? 'border-[#0E1116] bg-[#0E1116] text-white'
                      : 'border-[#D8E0E8] bg-white text-[#475261] hover:border-[#0E1116]/40 hover:text-[#0E1116]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#D8E0E8] bg-[#F2F5F8] p-10 text-center">
              <p className="font-display text-lg font-semibold text-[#0E1116]">
                No entries listed under {activeCategory} yet.
              </p>
              <p className="mt-2 text-sm text-[#475261]">
                Select another category or view all projects to inspect current
                WebCrftr builds, prototypes, and reference blueprints.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="mt-5 min-h-[44px] cursor-pointer rounded-lg bg-[#0E1116] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F]"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#D8E0E8] bg-[#F2F5F8] transition-colors duration-200 hover:border-[#0E1116]/30"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View details for ${project.title}`}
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
                        <span className="font-mono tabular-nums">{project.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#0E1116]">
                          {project.status}
                        </span>
                      </div>

                      <h2 className="font-display text-xl font-semibold tracking-tight text-[#0E1116]">
                        {project.title}
                      </h2>

                      <p className="text-sm leading-relaxed text-[#475261]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="space-y-4 border-t border-[#D8E0E8] pt-4">
                      <p className="font-mono text-xs text-[#647082]">
                        {project.stack.join(' · ')}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-medium text-[#0E1116] transition-colors hover:text-[#1B3B6F]"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
