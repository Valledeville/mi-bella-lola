import React from 'react';
import { ConfettiScatterSvg } from './FestiveAccents';

interface PhraseBannerProps {
  isMobileMode: boolean;
}

/**
 * Franja festiva destacada con la frase motivadora solicitada:
 * «Haz de tu cumpleaños el día más especial de tu vida»
 */
export const PhraseBanner: React.FC<PhraseBannerProps> = ({ isMobileMode }) => {
  return (
    <section
      aria-label="Filosofía de celebración"
      className={`relative overflow-hidden ${
        isMobileMode ? 'py-10 px-4' : 'py-14 lg:py-16 px-6'
      }`}
      style={{
        backgroundColor: 'var(--bg-band)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <ConfettiScatterSvg className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-90" />

      <div
        className={`${
          isMobileMode ? 'w-full' : 'max-w-[1040px] mx-auto'
        } text-center relative z-10`}
      >
        <p
          className={`font-display font-bold headline-balance tracking-[-0.015em] ${
            isMobileMode
              ? 'text-[1.4rem] leading-[1.24]'
              : 'text-[clamp(1.65rem,3vw,2.6rem)] leading-[1.2]'
          }`}
          style={{ color: 'var(--ink-primary)' }}
        >
          «Haz de tu cumpleaños el día más especial de tu vida»
        </p>
        <p
          className={`mt-2.5 font-medium ${
            isMobileMode ? 'text-[13px] leading-relaxed' : 'text-[15px]'
          }`}
          style={{ color: 'var(--ink-secondary)' }}
        >
          Decoración cuidada al milímetro · Globos orgánicos, mosaicos y mesas dulces con sello propio
        </p>
      </div>
    </section>
  );
};
