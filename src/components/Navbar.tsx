import React, { useEffect, useState } from 'react';
import { Calendar, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';
import { LolaLogo } from './LolaLogo';

const NAV_ITEMS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Opiniones', href: '#opiniones' },
  { label: 'Reservar', href: '#reservar' },
  { label: 'Contacto', href: '#contacto' },
];

interface NavbarProps {
  onReserveClick: () => void;
  isMobileMode: boolean;
  hasPreviewBar?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onReserveClick,
  isMobileMode,
  hasPreviewBar = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Cerrar el desplegable si cambiamos de modo móvil a escritorio
  useEffect(() => {
    if (!isMobileMode) {
      setMobileOpen(false);
    }
  }, [isMobileMode]);

  const headerPositionClass = isMobileMode
    ? `sticky ${hasPreviewBar ? 'top-14' : 'top-0'} z-40`
    : 'fixed top-0 inset-x-0 z-40';

  return (
    <header
      className={`${headerPositionClass} backdrop-blur-md transition-colors duration-200`}
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 94%, transparent)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className={
          isMobileMode
            ? 'px-4 h-[60px] flex items-center justify-between gap-3'
            : 'max-w-[1320px] mx-auto px-6 lg:px-10 h-[76px] flex items-center justify-between gap-8'
        }
      >
        {/* Zona 1: Logotipo Mi bella Lola */}
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 rounded-lg shrink-0"
          style={{ outlineColor: 'var(--brand-pink)' }}
          aria-label="Mi bella Lola — Ir al inicio"
        >
          <LolaLogo size={isMobileMode ? 'sm' : 'md'} />
        </a>

        {/* Zona 2 y 3 en escritorio */}
        {!isMobileMode && (
          <>
            <nav
              aria-label="Navegación principal"
              className="hidden lg:flex items-center gap-8"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[15px] font-semibold whitespace-nowrap shrink-0 relative py-1 transition-colors duration-150 hover:text-[var(--brand-pink)] focus-visible:outline-2 focus-visible:outline-offset-4 rounded"
                  style={{
                    color: 'var(--ink-secondary)',
                    outlineColor: 'var(--brand-pink)',
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden lg:flex items-center shrink-0">
              <button
                type="button"
                onClick={onReserveClick}
                className="btn-primary px-6 py-2.5 text-[15px] font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ outlineColor: 'var(--brand-pink)' }}
              >
                Reservar fecha
              </button>
            </div>
          </>
        )}

        {/* Botón de menú desplegable (siempre visible en 390px y en pantallas < lg) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`${
            isMobileMode ? 'inline-flex' : 'inline-flex lg:hidden'
          } items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2`}
          style={{
            backgroundColor: mobileOpen
              ? 'var(--bg-accent-tint)'
              : 'var(--bg-surface)',
            color: mobileOpen ? 'var(--brand-pink)' : 'var(--ink-primary)',
            border: mobileOpen
              ? '1px solid var(--brand-pink)'
              : '1px solid var(--border-subtle)',
            outlineColor: 'var(--brand-pink)',
          }}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-dropdown-nav"
        >
          {mobileOpen ? (
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          ) : (
            <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
          )}
          <span>Menú</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              mobileOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Menú desplegable móvil */}
      {mobileOpen && (
        <nav
          id="mobile-dropdown-nav"
          aria-label="Menú desplegable"
          className={`${
            isMobileMode ? 'block' : 'block lg:hidden'
          } px-4 pb-5 pt-2`}
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderTop: '1px solid var(--border-subtle)',
            borderBottom: '1px solid var(--border-subtle)',
            boxShadow: '0 14px 32px rgba(45, 35, 42, 0.1)',
          }}
        >
          <ul className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href} style={{ borderColor: 'var(--border-subtle)' }}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between min-h-[48px] px-2 text-[16px] font-semibold transition-colors active:opacity-70"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span>{item.label}</span>
                  <span
                    className="text-xs font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid grid-cols-1 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReserveClick();
              }}
              className="btn-primary min-h-[48px] px-5 text-[15px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Reservar fecha</span>
            </button>

            <a
              href={CONTACT_INFO.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="btn-secondary min-h-[46px] px-5 text-[15px] font-semibold inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Llamar ahora · {CONTACT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
