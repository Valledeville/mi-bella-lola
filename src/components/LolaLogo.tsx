import React from 'react';

interface LolaLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Logotipo artesanal de Mi bella Lola:
 * Cabeza de bulldog francés blanco y negro con lazo rosa y expresión divertida,
 * junto al nombre en tipografía alegre distinta al resto y en color rosa.
 */
export const LolaLogo: React.FC<LolaLogoProps> = ({ size = 'md' }) => {
  const iconDim = size === 'sm' ? 42 : size === 'lg' ? 58 : 48;
  const textSize =
    size === 'sm'
      ? 'text-[1.45rem]'
      : size === 'lg'
        ? 'text-[2.1rem]'
        : 'text-[1.7rem]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Oreja izquierda (bat ear clásica de bulldog francés) */}
        <path
          d="M17 34C12 18 17 7 25 8C31 9 34 18 33 27Z"
          fill="#221E20"
          stroke="#221E20"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M20 29C17.5 19 20 13 24.5 13.5C27.8 14 29.5 19 29 25Z"
          fill="#F9B8CE"
        />

        {/* Oreja derecha (blanca con borde negro) */}
        <path
          d="M63 34C68 18 63 7 55 8C49 9 46 18 47 27Z"
          fill="#FFFFFF"
          stroke="#221E20"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M60 29C62.5 19 60 13 55.5 13.5C52.2 14 50.5 19 51 25Z"
          fill="#F9B8CE"
        />

        {/* Cabeza redondeada blanca y negra */}
        <path
          d="M18 46C18 31 27 23 40 23C53 23 62 31 62 46C62 60 53 69 40 69C27 69 18 60 18 46Z"
          fill="#FFFFFF"
          stroke="#221E20"
          strokeWidth="2.6"
        />

        {/* Mancha negra asimétrica sobre el ojo izquierdo (pied Frenchie) */}
        <path
          d="M19 42C20 30 27 24 36.5 23.6C38.5 29 37 38 32 43C27 48 21 48 19 42Z"
          fill="#221E20"
        />

        {/* Mancha negra pequeña junto a la oreja derecha */}
        <path
          d="M54 27C58 30 61 35 61.5 41C57 40 54 35 54 27Z"
          fill="#221E20"
        />

        {/* Ojo izquierdo alegre y brillante */}
        <circle cx="30" cy="41.5" r="4.3" fill="#221E20" />
        <circle cx="30" cy="41.5" r="3.2" fill="#181416" />
        <circle cx="28.6" cy="40" r="1.4" fill="#FFFFFF" />
        <circle cx="31.3" cy="42.7" r="0.7" fill="#FFFFFF" />

        {/* Ojo derecho con guiño divertido / expresión chispeante */}
        <circle cx="50" cy="41.5" r="4.3" fill="#221E20" />
        <circle cx="48.8" cy="40" r="1.4" fill="#FFFFFF" />
        <circle cx="51.2" cy="42.7" r="0.7" fill="#FFFFFF" />

        {/* Cejas expresivas simpáticas */}
        <path
          d="M25.5 34.5C27.5 32.8 31 32.8 33 34"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M47 34.5C49 32.8 52.5 32.8 54.5 34.5"
          stroke="#221E20"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Mofletes rosados */}
        <ellipse cx="24" cy="51.5" rx="3.8" ry="2.2" fill="#F8A8C4" opacity="0.85" />
        <ellipse cx="56" cy="51.5" rx="3.8" ry="2.2" fill="#F8A8C4" opacity="0.85" />

        {/* Hocico simpático */}
        <path
          d="M34.5 47.5C34.5 45.2 37 44.3 40 44.3C43 44.3 45.5 45.2 45.5 47.5C45.5 50 42.8 52 40 52C37.2 52 34.5 50 34.5 47.5Z"
          fill="#221E20"
        />
        <ellipse cx="38.5" cy="46.4" rx="1.5" ry="0.9" fill="#FFFFFF" opacity="0.55" />

        {/* Sonrisa juguetona y lengüita rosa divertida */}
        <path
          d="M32 54.5C34 57.5 37.5 58 40 55.8C42.5 58 46 57.5 48 54.5"
          stroke="#221E20"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M37 56.5C37 61.5 38.6 64.5 41.2 64.2C43.5 64 44.5 61 43.8 56.8Z"
          fill="#F45D91"
          stroke="#221E20"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M40.5 57.2V61.6"
          stroke="#C72D64"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Lazo rosa coqueto en la oreja derecha */}
        <g transform="translate(52 17) rotate(18)">
          <path
            d="M0 0C-5 -6 -13 -5 -12 1C-11 6 -4 6 0 2Z"
            fill="#EA4C89"
            stroke="#221E20"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M0 0C5 -6 13 -5 12 1C11 6 4 6 0 2Z"
            fill="#EA4C89"
            stroke="#221E20"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M-6 -1.5C-8 -1.5 -9 0 -8.5 1.5"
            stroke="#FFD6E6"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M6 -1.5C8 -1.5 9 0 8.5 1.5"
            stroke="#FFD6E6"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle
            cx="0"
            cy="1"
            r="3.1"
            fill="#FF7EB3"
            stroke="#221E20"
            strokeWidth="1.8"
          />
        </g>
      </svg>

      <span
        className={`font-logo leading-none tracking-normal ${textSize}`}
        style={{ color: 'var(--brand-pink)' }}
      >
        Mi bella Lola
      </span>
    </span>
  );
};
