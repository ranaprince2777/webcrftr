import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  WORK_CATEGORIES,
  WORK_SPECIMENS,
  type WorkCategory,
  type WorkSpecimen,
} from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface WorkShowcaseProps {
  onSelectWork: (specimen: WorkSpecimen) => void;
}

export function WorkShowcase({ onSelectWork }: WorkShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');

  const filteredSpecimens =
    activeCategory === 'All'
      ? WORK_SPECIMENS
      : WORK_SPECIMENS.filter((item) => item.category === activeCategory);

  return (
    <section id="work" className="border-b border-[#E2E2DC] bg-[#F7F7F5] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#52524E]">
              Selected Specimens · Internal Concepts
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#111110]">
              Interface studies and reference architecture.
            </h2>
            <p className="max-w-[58ch] text-sm leading-relaxed text-[#52524E] md:text-[15px]">
              To keep every claim accurate, these entries are transparently
              labeled WebCrftr concept builds—no invented client logos,
              testimonials, or fabricated performance metrics.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter concept builds by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E2DC] bg-white p-1"
          >
            {WORK_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#111110] text-white'
                      : 'text-[#52524E] hover:bg-[#EFEFEB] hover:text-[#111110]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredSpecimens.map((specimen) => {
            const isWide =
              activeCategory === 'All' && specimen.layoutSpan === 'wide';

            return (
              <article
                key={specimen.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E2E2DC] bg-white transition-colors duration-200 hover:border-[#C8C8C0] ${
                  isWide ? 'md:col-span-2 md:grid md:grid-cols-12 md:items-stretch' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectWork(specimen)}
                  aria-label={`View details for ${specimen.title}`}
                  className={`block cursor-pointer overflow-hidden text-left ${
                    isWide ? 'md:col-span-7' : ''
                  }`}
                >
                  <ResilientImage
                    src={specimen.image}
                    alt={specimen.imageAlt}
                    fallbackTitle={specimen.title}
                    wrapperClassName={
                      isWide
                        ? 'aspect-[4/3] w-full md:h-full md:aspect-auto'
                        : 'aspect-[4/3] w-full'
                    }
                    className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </button>

                <div
                  className={`flex flex-col justify-between gap-6 p-7 md:p-8 ${
                    isWide ? 'md:col-span-5' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#686863]">
                      <span className="font-mono tabular-nums">{specimen.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{specimen.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{specimen.kindLabel}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#111110] md:text-2xl">
                      {specimen.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#52524E] md:text-[15px]">
                      {specimen.summary}
                    </p>
                  </div>

                  <div className="flex flex-col gap-5 border-t border-[#E2E2DC] pt-5">
                    <p className="font-mono text-xs text-[#52524E]">
                      {specimen.stack.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectWork(specimen)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 self-start whitespace-nowrap text-sm font-medium text-[#111110] transition-colors duration-150 hover:text-[#1D4ED8]"
                    >
                      <span>Inspect specification</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
