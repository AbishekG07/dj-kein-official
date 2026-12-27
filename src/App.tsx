import { useCallback, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { GenresSection } from './components/GenresSection';
import { MixesSection } from './components/MixesSection';
import { ServicesSection } from './components/ServicesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingSection } from './components/BookingSection';
import { SocialAndFooter } from './components/SocialAndFooter';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preselectedEvent, setPreselectedEvent] = useState<string>('');

  const handlePreloaderDone = useCallback(() => setHeroReady(true), []);

  const scrollToId = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnquireService = (eventType: string) => {
    setPreselectedEvent(eventType);
    scrollToId('#booking');
  };

  return (
    <div className="min-h-screen bg-obsidian text-white">
      <CustomCursor />
      <Preloader onComplete={handlePreloaderDone} />
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main id="main-content">
        <HeroSection
          ready={heroReady}
          onExplore={() => scrollToId('#about')}
          onBook={() => scrollToId('#booking')}
          onListenPreview={() => scrollToId('#mixes')}
        />

        <AboutSection onBook={() => scrollToId('#booking')} />

        <GenresSection onOpenFeaturedRemix={() => scrollToId('#mixes')} />

        <MixesSection />

        <ServicesSection
          onEnquireService={handleEnquireService}
          onBookNow={() => scrollToId('#booking')}
        />

        <ExperienceSection />

        <ReviewsSection onBook={() => scrollToId('#booking')} />

        <BookingSection preselectedEventType={preselectedEvent} />

        <SocialAndFooter onBook={() => scrollToId('#booking')} />
      </main>
    </div>
  );
}
