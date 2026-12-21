import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalModal, type LegalModalType } from './components/LegalModal';
import { ProcessSection } from './components/ProcessSection';
import { Services } from './components/Services';
import { WorkModal } from './components/WorkModal';
import { WorkShowcase } from './components/WorkShowcase';
import type { ServiceId, WorkSpecimen } from './data/siteContent';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceId>('web-design');
  const [activeSpecimen, setActiveSpecimen] = useState<WorkSpecimen | null>(null);
  const [activeLegal, setActiveLegal] = useState<LegalModalType>(null);

  const scrollToContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      contactElement.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleInquireService = (serviceId: ServiceId) => {
    setSelectedService(serviceId);
    scrollToContact();
  };

  const handleInquireSimilar = (serviceId: ServiceId) => {
    setActiveSpecimen(null);
    setSelectedService(serviceId);
    window.setTimeout(() => {
      scrollToContact();
    }, 60);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111110]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#111110] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Header onStartProject={scrollToContact} />

      <main id="main-content">
        <Hero onStartProject={scrollToContact} />
        <Services onInquireService={handleInquireService} />
        <WorkShowcase onSelectWork={setActiveSpecimen} />
        <ProcessSection />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer onOpenLegal={setActiveLegal} />

      <WorkModal
        specimen={activeSpecimen}
        onClose={() => setActiveSpecimen(null)}
        onInquireSimilar={handleInquireSimilar}
      />

      <LegalModal type={activeLegal} onClose={() => setActiveLegal(null)} />
    </div>
  );
}
