import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  SITE_INFO,
  WHY_CHOOSE_WEBCRFTR,
} from '../data/siteContent';
import type { RoutePath } from '../lib/router';
import { QrCodeCard } from '../components/QrCodeCard';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
  onStartProject: () => void;
}

export function AboutPage({ onNavigate, onStartProject }: AboutPageProps) {
  return (
    <div className="page-enter">
      <section className="border-b border-[#D8E0E8] bg-[#F2F5F8] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div className="space-y-5">
                <p className="text-sm font-medium text-[#475261]">
                  About {SITE_INFO.brand}
                </p>
                <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0E1116]">
                  An independent technology studio built around practical engineering.
                </h1>
                <p className="max-w-[58ch] text-base leading-relaxed text-[#475261] md:text-lg">
                  Founded by <strong className="font-semibold text-[#0E1116]">{SITE_INFO.founder}</strong> ({SITE_INFO.designation}),
                  WebCrftr helps businesses replace cluttered workflows and
                  outdated sites with clear websites, custom software, mobile
                  apps, AI solutions, and maintainable automation.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartProject}
                  className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#0E1116] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F]"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/work')}
                  className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border border-[#BCC8D6] bg-white px-5 py-3 text-sm font-medium text-[#0E1116] transition-colors hover:border-[#0E1116]"
                >
                  Explore Work
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ResilientImage
                src={SITE_INFO.aboutImage}
                alt={SITE_INFO.aboutImageAlt}
                fallbackTitle="WebCrftr responsive engineering"
                wrapperClassName="aspect-[4/3] w-full rounded-2xl border border-[#D8E0E8] lg:h-full lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#D8E0E8] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <p className="text-sm font-medium text-[#475261]">Vision &amp; Approach</p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1116] md:text-3xl">
                {SITE_INFO.founder}
              </h2>
              <p className="text-sm text-[#647082]">{SITE_INFO.designation}</p>
            </div>

            <div className="space-y-5 text-[15px] leading-relaxed text-[#475261] lg:col-span-8">
              <p className="text-base text-[#0E1116] md:text-lg">
                WebCrftr was created around a simple belief: good digital
                technology should make everyday business operations clearer,
                faster, and less dependent on repetitive manual work.
              </p>
              <p>
                Many small and growing businesses face the same gap—generic
                website templates feel impersonal, enterprise software is overly
                complex, and freelance handoffs often leave behind messy,
                undocumented code. WebCrftr bridges that gap as a focused
                independent digital solutions studio.
              </p>
              <p>
                Work spans responsive websites, custom internal software,
                workforce Android apps, data dashboards, practical AI/ML
                prototypes, business automation, and paperless digital
                transformation—always built with direct communication from first
                requirement through live deployment.
              </p>

              <div className="grid grid-cols-1 gap-6 border-t border-[#D8E0E8] pt-8 sm:grid-cols-2">
                {WHY_CHOOSE_WEBCRFTR.map((item) => (
                  <div key={item.index} className="space-y-1.5">
                    <h3 className="font-display text-base font-semibold text-[#0E1116]">
                      {item.index}. {item.title}
                    </h3>
                    <p className="text-sm text-[#475261]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E9EEF4] py-16 md:py-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0E1116]">
              Connect directly with {SITE_INFO.founder}
            </h2>
            <div className="flex flex-wrap gap-4 text-sm">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex min-h-[40px] items-center gap-2 font-medium text-[#0E1116] hover:text-[#1B3B6F]"
              >
                <Mail className="h-4 w-4 text-[#1B3B6F]" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </a>
              <a
                href={`tel:${SITE_INFO.phoneTel}`}
                className="inline-flex min-h-[40px] items-center gap-2 font-medium text-[#0E1116] hover:text-[#1B3B6F]"
              >
                <Phone className="h-4 w-4 text-[#1B3B6F]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 font-medium text-[#0E1116] hover:text-[#1B3B6F]"
              >
                <MessageCircle className="h-4 w-4 text-[#166534]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <QrCodeCard />
        </div>
      </section>
    </div>
  );
}
