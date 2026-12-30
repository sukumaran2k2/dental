import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { OrthodonticsSection } from './components/OrthodonticsSection';
import { SmileJourneySection } from './components/SmileJourneySection';
import { TeamAndTestimonials } from './components/TeamAndTestimonials';
import { AppointmentBookingForm } from './components/AppointmentBookingForm';
import { Footer } from './components/Footer';
import { DENTAL_SERVICES } from './data/clinicData';

export function App() {
  const [selectedServiceId, setSelectedServiceId] = useState(DENTAL_SERVICES[0].id);
  const [bookingNotes, setBookingNotes] = useState('');

  // Progressive fallback for scroll-progress & scroll-reveal when CSS animation-timeline isn't supported
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      doc.style.setProperty('--scroll-progress', String(progress));
    };
    if (!prefersReducedMotion) {
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    let observer: IntersectionObserver | undefined;
    let mutationObserver: MutationObserver | undefined;
    if (!prefersReducedMotion) {
      document.documentElement.classList.add('reveal-ready');
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.1 }
      );

      const observeAll = () => {
        document.querySelectorAll('.reveal-card:not(.is-visible)').forEach((el) => observer?.observe(el));
      };

      requestAnimationFrame(observeAll);

      mutationObserver = new MutationObserver(observeAll);
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById('book-appointment');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToBooking();
  };

  const handleBookOrthodontics = (optionName: string) => {
    setSelectedServiceId('orthodontic-treatment');
    setBookingNotes(`Interested in Orthodontic Treatment: ${optionName}`);
    scrollToBooking();
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <Header onBookClick={scrollToBooking} />
      <main>
        <HeroSection onBookClick={scrollToBooking} />
        <ServicesSection onSelectService={handleSelectService} />
        <OrthodonticsSection onBookOrthodontics={handleBookOrthodontics} />
        <SmileJourneySection />
        <TeamAndTestimonials />
        <AppointmentBookingForm
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
          notes={bookingNotes}
          onNotesChange={setBookingNotes}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
