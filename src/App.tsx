import {useCallback, useRef, useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {PortfolioSection} from './components/PortfolioSection';
import {FeaturedStudySection} from './components/FeaturedStudySection';
import {AtelierServicesSection} from './components/AtelierServicesSection';
import {TestimonialsAndFaq} from './components/TestimonialsAndFaq';
import {ContactSection} from './components/ContactSection';
import {
  AboutPracticeView,
  ClientPortalModal,
  PortfolioArchiveView,
  ProjectMonographView,
  ServiceDetailView,
} from './components/DetailViews';
import type {AtelierService, PortfolioProject} from './data/studioData';

type ActiveRoute =
  | {view: 'home'}
  | {view: 'project'; project: PortfolioProject}
  | {view: 'archive'}
  | {view: 'service'; service: AtelierService}
  | {view: 'about-practice'};

export function App() {
  const [route, setRoute] = useState<ActiveRoute>({view: 'home'});
  const [portalOpen, setPortalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [prefilledMessage, setPrefilledMessage] = useState<string | undefined>(undefined);
  const savedScrollY = useRef<number>(0);

  const restoreScrollAndReturnHome = useCallback(() => {
    setRoute({view: 'home'});
    requestAnimationFrame(() => {
      window.scrollTo({top: savedScrollY.current, behavior: 'auto'});
    });
  }, []);

  const openSubView = useCallback((nextRoute: Exclude<ActiveRoute, {view: 'home'}>) => {
    if (route.view === 'home') {
      savedScrollY.current = window.scrollY;
    }
    setRoute(nextRoute);
    requestAnimationFrame(() => {
      window.scrollTo({top: 0, behavior: 'auto'});
    });
  }, [route.view]);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (route.view !== 'home') {
        setRoute({view: 'home'});
        requestAnimationFrame(() => {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({behavior: 'smooth'});
        });
      } else {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({behavior: 'smooth'});
      }
    },
    [route.view]
  );

  const handleEnquireWithService = useCallback(
    (serviceTitle: string, note?: string) => {
      setPreselectedService(serviceTitle);
      if (note) setPrefilledMessage(note);
      setRoute({view: 'home'});
      requestAnimationFrame(() => {
        const el = document.getElementById('contacts');
        el?.scrollIntoView({behavior: 'smooth'});
      });
    },
    []
  );

  if (route.view === 'project') {
    return (
      <>
        <ProjectMonographView
          project={route.project}
          onBack={restoreScrollAndReturnHome}
          onSelectOtherProject={(project) => openSubView({view: 'project', project})}
          onEnquireSimilar={(projectSummary) =>
            handleEnquireWithService(
              'Full-Service Interior Design',
              `${projectSummary}. We would like to discuss spatial direction, timeline, and fees.`
            )
          }
        />
        {portalOpen && (
          <ClientPortalModal
            onClose={() => setPortalOpen(false)}
            onRequestConsultation={() => scrollToSection('contacts')}
          />
        )}
      </>
    );
  }

  if (route.view === 'archive') {
    return (
      <>
        <PortfolioArchiveView
          onBack={restoreScrollAndReturnHome}
          onSelectProject={(project) => openSubView({view: 'project', project})}
        />
        {portalOpen && (
          <ClientPortalModal
            onClose={() => setPortalOpen(false)}
            onRequestConsultation={() => scrollToSection('contacts')}
          />
        )}
      </>
    );
  }

  if (route.view === 'service') {
    return (
      <>
        <ServiceDetailView
          service={route.service}
          onBack={restoreScrollAndReturnHome}
          onEnquireService={(serviceTitle) => handleEnquireWithService(serviceTitle)}
        />
        {portalOpen && (
          <ClientPortalModal
            onClose={() => setPortalOpen(false)}
            onRequestConsultation={() => scrollToSection('contacts')}
          />
        )}
      </>
    );
  }

  if (route.view === 'about-practice') {
    return (
      <>
        <AboutPracticeView
          onBack={restoreScrollAndReturnHome}
          onStartEnquiry={() => scrollToSection('contacts')}
        />
        {portalOpen && (
          <ClientPortalModal
            onClose={() => setPortalOpen(false)}
            onRequestConsultation={() => scrollToSection('contacts')}
          />
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#1c1d1f] text-[#f3f3f4]">
      <div className="relative">
        <div className="md:absolute md:top-0 md:inset-x-0 md:z-40">
          <Navbar
            onNavigateSection={scrollToSection}
            onOpenPortal={() => setPortalOpen(true)}
            onResetToHome={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          />
        </div>

        <main>
          <HeroSection
            onLearnMore={() => scrollToSection('about')}
            onBookConsultation={() => scrollToSection('contacts')}
            onInspectPortfolio={() => scrollToSection('portfolio')}
          />

          <AboutSection
            onOpenStudioStory={() => openSubView({view: 'about-practice'})}
            onOpenMaterialCatalog={() => openSubView({view: 'about-practice'})}
          />

          <PortfolioSection
            onSelectProject={(project) => openSubView({view: 'project', project})}
            onOpenArchive={() => openSubView({view: 'archive'})}
          />

          <FeaturedStudySection
            onSelectStudy={(project) => openSubView({view: 'project', project})}
            onBookConsultation={() =>
              handleEnquireWithService(
                'Material & Finish Consultation',
                'Interested in a Material & Finish Consultation inspired by the Cadogan Square Linen & Plaster Study.'
              )
            }
          />

          <AtelierServicesSection
            onSelectService={(service) => openSubView({view: 'service', service})}
            onStartEnquiry={(serviceTitle) => handleEnquireWithService(serviceTitle)}
          />

          <TestimonialsAndFaq />

          <ContactSection
            preselectedService={preselectedService}
            prefilledMessage={prefilledMessage}
            onNavigateSection={scrollToSection}
            onOpenPortal={() => setPortalOpen(true)}
          />
        </main>
      </div>

      {portalOpen && (
        <ClientPortalModal
          onClose={() => setPortalOpen(false)}
          onRequestConsultation={() => scrollToSection('contacts')}
        />
      )}
    </div>
  );
}

export default App;
