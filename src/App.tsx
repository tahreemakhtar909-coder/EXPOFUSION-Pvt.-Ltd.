import { useCallback, useEffect, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ClientsSection } from './components/ClientsSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { HighlightsCarousel } from './components/HighlightsCarousel';
import { IntroStatsSection } from './components/IntroStatsSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessWhySection } from './components/ProcessWhySection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { WhatsAppRedirectPage } from './components/WhatsAppRedirectPage';
import { WorkshopSection } from './components/WorkshopSection';
import { getWhatsAppUrl, ProjectItem } from './data/expoFusionData';

function isWhatsAppPath(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname === '/whatsapp' ||
    window.location.pathname === '/whatsapp/' ||
    window.location.hash === '#whatsapp'
  );
}

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [prefilledLocation, setPrefilledLocation] = useState('');
  const [prefilledEvent, setPrefilledEvent] = useState('');
  const [selectedProjectModalId, setSelectedProjectModalId] = useState<string | null>(null);
  const [showWhatsAppPage, setShowWhatsAppPage] = useState<boolean>(isWhatsAppPath);

  useEffect(() => {
    const handlePopState = () => {
      setShowWhatsAppPage(isWhatsAppPath());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  useEffect(() => {
    const canonicalHref = showWhatsAppPage
      ? 'https://www.expofusion.in/whatsapp'
      : 'https://www.expofusion.in/';
    document.title = showWhatsAppPage
      ? 'WhatsApp Project Desk | Expofusion Events and Exhibitions'
      : 'Expofusion Events and Exhibitions';

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.href = canonicalHref;
    }
    const ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrlMeta) {
      ogUrlMeta.content = canonicalHref;
    }
  }, [showWhatsAppPage]);


  const closeWhatsAppPage = useCallback((scrollToSectionId?: string) => {
    if (window.location.pathname.startsWith('/whatsapp') || window.location.hash === '#whatsapp') {
      try {
        window.history.pushState({ page: 'home' }, '', '/');
      } catch {
        window.location.hash = '';
      }
    }
    setShowWhatsAppPage(false);
    if (scrollToSectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollToSectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceOption: string) => {
      setPreselectedService(serviceOption);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleEnquireSimilar = useCallback(
    (project: ProjectItem) => {
      const mappedService =
        project.category === 'Corporate Events'
          ? 'Corporate Events & Conferences'
          : project.category === 'Branding'
            ? 'Event & Outdoor Branding'
            : 'Exhibition Stall Fabrication';

      setPreselectedService(mappedService);
      setPrefilledLocation(`${project.city}, ${project.country}`);
      setPrefilledEvent(`Similar to ${project.title}`);
      scrollToContact();
    },
    [scrollToContact]
  );

  if (showWhatsAppPage) {
    return (
      <WhatsAppRedirectPage
        onBack={() => closeWhatsAppPage()}
        onEnquireForm={() => closeWhatsAppPage('contact')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#E8DCC8] text-[#042A5A]">
      <Navbar onEnquireClick={scrollToContact} />

      <main>
        <HeroSection onDiscussClick={scrollToContact} />
        <IntroStatsSection />
        <HighlightsCarousel onOpenProject={(id) => setSelectedProjectModalId(id)} />
        <GallerySection />
        <ClientsSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ProcessWhySection />
        <WorkshopSection />
        <PortfolioSection
          selectedProjectModalId={selectedProjectModalId}
          onSelectProjectModalId={setSelectedProjectModalId}
          onEnquireSimilar={handleEnquireSimilar}
        />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection
          preselectedService={preselectedService}
          prefilledLocation={prefilledLocation}
          prefilledEvent={prefilledEvent}
        />
      </main>

      <Footer />

      {/* Bottom-Right Floating Action Stack: WhatsApp Icon above Enquire Now */}
      <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3 md:right-8 md:bottom-8">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with EXPOFUSION (+91 62321 43847)"
          title="Chat with EXPOFUSION on WhatsApp"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#189E4A]"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>

        <button
          type="button"
          onClick={scrollToContact}
          aria-label="Open project enquiry form"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E8DCC8]/45 bg-[#042A5A] px-5 py-3 text-[13px] font-medium text-[#F3ECE0] shadow-lg transition-colors duration-200 hover:border-[#E8DCC8] hover:bg-[#0268DA] whitespace-nowrap cursor-pointer"
        >
          <MessageSquare className="h-4 w-4 shrink-0 text-[#D4BA92]" aria-hidden="true" />
          <span className="hidden sm:inline">Enquire Now</span>
        </button>
      </div>
    </div>
  );
}

