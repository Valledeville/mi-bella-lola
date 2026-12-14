/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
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

type ViewportMode = 'mobile' | 'desktop';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewportMode>('mobile');
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [selectedService, setSelectedService] = useState<
    ServicePackage['id'] | 'a-medida'
  >('tematico');
  const bookingNameRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const checkWidth = () => {
      setIsSmallScreen(window.innerWidth < 768);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  // En móvil real (< 768px) siempre se muestra el diseño móvil a pantalla completa.
  // En escritorio, el usuario puede alternar entre la vista móvil exacta de 390 px y 1440 px.
  const isMobileMode = isSmallScreen || viewMode === 'mobile';
  const showDesktopFrame = !isSmallScreen && viewMode === 'mobile';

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

  const pageContent = (
    <>
      {/* 1. Cabecera fija (con menú desplegable en móvil) */}
      <Navbar
        onReserveClick={() => scrollToBooking()}
        isMobileMode={isMobileMode}
        hasPreviewBar={showDesktopFrame}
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
    </>
  );

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{
        backgroundColor: showDesktopFrame ? '#f1ede9' : 'var(--bg-canvas)',
        color: 'var(--ink-primary)',
      }}
    >
      {/* Selector de formato de previsualización (solo visible en escritorio) */}
      {!isSmallScreen && (
        <div
          className={`${
            viewMode === 'desktop'
              ? 'fixed bottom-5 right-5 z-50 shadow-lg'
              : 'sticky top-0 z-50 w-full'
          }`}
          style={{
            backgroundColor:
              viewMode === 'desktop'
                ? 'var(--bg-surface)'
                : 'rgba(255, 255, 255, 0.94)',
            backdropFilter: 'blur(10px)',
            border:
              viewMode === 'desktop'
                ? '1px solid var(--border-subtle)'
                : undefined,
            borderBottom:
              viewMode === 'mobile'
                ? '1px solid rgba(45, 35, 42, 0.1)'
                : undefined,
            borderRadius: viewMode === 'desktop' ? '9999px' : undefined,
          }}
        >
          <div
            className={
              viewMode === 'desktop'
                ? 'p-1.5 flex items-center gap-1'
                : 'max-w-[1320px] mx-auto px-6 h-14 flex items-center justify-between gap-4'
            }
          >
            {viewMode === 'mobile' && (
              <p
                className="text-sm font-semibold"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Vista previa móvil <span className="tabular-nums font-bold" style={{ color: 'var(--ink-primary)' }}>390 px</span> · Mi bella Lola
              </p>
            )}

            <div
              role="group"
              aria-label="Cambiar entre vista móvil y escritorio"
              className="inline-flex items-center gap-1 p-1 rounded-full"
              style={{
                backgroundColor:
                  viewMode === 'desktop' ? 'transparent' : '#f4eff1',
              }}
            >
              <button
                type="button"
                onClick={() => setViewMode('mobile')}
                aria-pressed={viewMode === 'mobile'}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap cursor-pointer transition-colors"
                style={{
                  backgroundColor:
                    viewMode === 'mobile' ? 'var(--brand-pink)' : 'transparent',
                  color:
                    viewMode === 'mobile' ? '#ffffff' : 'var(--ink-secondary)',
                }}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Móvil · 390 px</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('desktop')}
                aria-pressed={viewMode === 'desktop'}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap cursor-pointer transition-colors"
                style={{
                  backgroundColor:
                    viewMode === 'desktop' ? 'var(--brand-pink)' : 'transparent',
                  color:
                    viewMode === 'desktop' ? '#ffffff' : 'var(--ink-secondary)',
                }}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Escritorio · 1440 px</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {showDesktopFrame ? (
        <div className="py-8 px-4 flex justify-center">
          <div
            className="w-[390px] max-w-full rounded-[28px] overflow-x-clip shadow-[0_24px_70px_rgba(36,24,32,0.14)]"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid rgba(45, 35, 42, 0.14)',
            }}
          >
            {pageContent}
          </div>
        </div>
      ) : (
        pageContent
      )}
    </div>
  );
}
