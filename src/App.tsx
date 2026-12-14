/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PhraseBanner } from './components/PhraseBanner';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { ServicePackage } from './data/content';

export default function App() {
  const [isMobileMode, setIsMobileMode] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [selectedService, setSelectedService] = useState<
    ServicePackage['id'] | 'a-medida'
  >('tematico');
  const bookingNameRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const checkWidth = () => {
      setIsMobileMode(window.innerWidth < 768);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  const scrollToBooking = (serviceId?: ServicePackage['id']) => {
    if (serviceId) {
      setSelectedService(serviceId);
    }
    const target = document.getElementById('reservar');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      bookingNameRef.current?.focus({ preventScroll: true });
    }, 550);
  };

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--ink-primary)',
      }}
    >
      {/* 1. Cabecera fija (con menú desplegable en móvil) */}
      <Navbar
        onReserveClick={() => scrollToBooking()}
        isMobileMode={isMobileMode}
      />

      <main>
        {/* 2. Portada */}
        <Hero
          onReserveClick={() => scrollToBooking()}
          isMobileMode={isMobileMode}
        />

        {/* Frase de fondo / celebración destacada */}
        <PhraseBanner isMobileMode={isMobileMode} />

        {/* 3. Servicios (una sola columna en móvil) */}
        <ServicesSection
          onSelectService={(serviceId) => scrollToBooking(serviceId)}
          isMobileMode={isMobileMode}
        />

        {/* 4. Galería */}
        <GallerySection isMobileMode={isMobileMode} />

        {/* 5. Opiniones */}
        <ReviewsSection isMobileMode={isMobileMode} />

        {/* 6. Reservar */}
        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          nameInputRef={bookingNameRef}
          isMobileMode={isMobileMode}
        />

        {/* 7. Contacto */}
        <ContactSection isMobileMode={isMobileMode} />

        {/* 8. Preguntas frecuentes en acordeón */}
        <FaqSection isMobileMode={isMobileMode} />
      </main>

      {/* 9. Pie */}
      <Footer isMobileMode={isMobileMode} />
    </div>
  );
}
