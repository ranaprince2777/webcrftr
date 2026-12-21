import { useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalModal, type LegalModalType } from './components/LegalModal';
import { WorkModal } from './components/WorkModal';
import type { PortfolioProject, ServiceId } from './data/siteContent';
import { useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { ProcessPage } from './pages/ProcessPage';
import { ServicesPage } from './pages/ServicesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { TechnologiesPage } from './pages/TechnologiesPage';
import { WorkPage } from './pages/WorkPage';

export default function App() {
  const { currentPath, navigate } = useRouter();
  const [selectedService, setSelectedService] = useState<ServiceId>(
    'website-development',
  );
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null,
  );
  const [activeLegal, setActiveLegal] = useState<LegalModalType>(null);

  const handleStartProject = (serviceId?: ServiceId) => {
    if (serviceId) {
      setSelectedService(serviceId);
    }
    navigate('/contact');
  };

  const handleInquireSimilar = (serviceId: ServiceId) => {
    setActiveProject(null);
    setSelectedService(serviceId);
    navigate('/contact');
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/services':
        return <ServicesPage onInquireService={handleStartProject} />;
      case '/solutions':
        return <SolutionsPage onInquireService={handleStartProject} />;
      case '/work':
        return <WorkPage onSelectProject={setActiveProject} />;
      case '/technologies':
        return <TechnologiesPage onStartProject={() => handleStartProject()} />;
      case '/process':
        return <ProcessPage onStartProject={() => handleStartProject()} />;
      case '/about':
        return (
          <AboutPage
            onNavigate={(path) => navigate(path)}
            onStartProject={() => handleStartProject()}
          />
        );
      case '/faq':
        return <FaqPage onStartProject={() => handleStartProject()} />;
      case '/contact':
        return (
          <ContactPage
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        );
      case '/':
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onStartProject={handleStartProject}
            onSelectProject={setActiveProject}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F5F8] text-[#0E1116]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#0E1116] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        currentPath={currentPath}
        onNavigate={(path) => navigate(path)}
        onStartProject={() => handleStartProject()}
      />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer
        onNavigate={(path) => navigate(path)}
        onOpenLegal={setActiveLegal}
      />

      <BackToTop />

      <WorkModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquireSimilar={handleInquireSimilar}
      />

      <LegalModal type={activeLegal} onClose={() => setActiveLegal(null)} />
    </div>
  );
}
