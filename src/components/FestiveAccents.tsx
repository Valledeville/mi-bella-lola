import React from 'react';

export const GoogleGIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
    />
  </svg>
);

export const StarRow: React.FC<{ rating?: number; size?: 'sm' | 'md' }> = ({
  rating = 5,
  size = 'sm',
}) => {
  const px = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.floor(rating);
        const partial = !filled && star - rating < 1;
        return (
          <svg
            key={star}
            viewBox="0 0 20 20"
            className={px}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`half-star-${star}`}>
                <stop offset="72%" stopColor="#F5A623" />
                <stop offset="72%" stopColor="#E5DFD5" />
              </linearGradient>
            </defs>
            <path
              fill={
                filled
                  ? '#F5A623'
                  : partial
                    ? `url(#half-star-${star})`
                    : '#E5DFD5'
              }
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.063 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.96z"
            />
          </svg>
        );
      })}
    </span>
  );
};

/**
 * Ilustración artesanal de globos orgánicos mate (estilo editorial festivo)
 */
export const BalloonClusterSvg: React.FC<{
  className?: string;
  variant?: 'left' | 'right';
}> = ({ className = '', variant = 'left' }) => {
  if (variant === 'right') {
    return (
      <svg
        viewBox="0 0 150 185"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Cuerdas delicadas */}
        <path
          d="M52 108C50 132 58 156 54 180"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M96 92C94 122 86 150 92 178"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M118 118C115 142 108 160 112 180"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Globo menta atrás */}
        <ellipse cx="96" cy="52" rx="32" ry="38" fill="var(--confetti-3)" opacity="0.26" />
        <ellipse cx="96" cy="52" rx="32" ry="38" stroke="var(--confetti-3)" strokeOpacity="0.45" strokeWidth="1.4" />
        <path d="M84 32C86 27 91 24 96 24" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        <path d="M93 90L96 95L99 90Z" fill="var(--confetti-3)" opacity="0.4" />

        {/* Globo rosa principal */}
        <ellipse cx="52" cy="70" rx="30" ry="36" fill="var(--confetti-1)" opacity="0.2" />
        <ellipse cx="52" cy="70" rx="30" ry="36" stroke="var(--confetti-1)" strokeOpacity="0.42" strokeWidth="1.4" />
        <path d="M40 50C42 45 46 43 51 42" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
        <path d="M49 106L52 111L55 106Z" fill="var(--confetti-1)" opacity="0.4" />

        {/* Globo amarillo miel */}
        <ellipse cx="116" cy="92" rx="22" ry="26" fill="var(--confetti-2)" opacity="0.28" />
        <ellipse cx="116" cy="92" rx="22" ry="26" stroke="var(--confetti-2)" strokeOpacity="0.45" strokeWidth="1.3" />
        <path d="M108 79C110 76 113 74 116 74" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
        <path d="M114 118L116 122L118 118Z" fill="var(--confetti-2)" opacity="0.45" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 150 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M46 98C48 126 42 152 49 178"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M94 112C92 138 99 156 93 180"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="46" cy="58" rx="32" ry="38" fill="var(--confetti-2)" opacity="0.26" />
      <ellipse cx="46" cy="58" rx="32" ry="38" stroke="var(--confetti-2)" strokeOpacity="0.45" strokeWidth="1.4" />
      <path d="M34 38C36 33 41 30 46 30" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
      <path d="M43 96L46 101L49 96Z" fill="var(--confetti-2)" opacity="0.42" />

      <ellipse cx="94" cy="76" rx="28" ry="34" fill="var(--confetti-1)" opacity="0.2" />
      <ellipse cx="94" cy="76" rx="28" ry="34" stroke="var(--confetti-1)" strokeOpacity="0.42" strokeWidth="1.4" />
      <path d="M83 58C85 54 89 51 93 51" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
      <path d="M91 110L94 115L97 110Z" fill="var(--confetti-1)" opacity="0.4" />

      <ellipse cx="30" cy="108" rx="18" ry="22" fill="var(--confetti-4)" opacity="0.26" />
      <ellipse cx="30" cy="108" rx="18" ry="22" stroke="var(--confetti-4)" strokeOpacity="0.42" strokeWidth="1.3" />
    </svg>
  );
};

/**
 * Confeti editorial sutil y festivo para fondos de portada y franjas
 */
export const ConfettiScatterSvg: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 1200 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Papelitos festivos y serpentinas suaves */}
    <rect x="64" y="32" width="12" height="5" rx="2.5" transform="rotate(-24 64 32)" fill="var(--confetti-1)" opacity="0.55" />
    <circle cx="145" cy="78" r="4.5" fill="var(--confetti-2)" opacity="0.6" />
    <path d="M210 38C218 30 226 42 234 34" stroke="var(--confetti-3)" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
    <rect x="315" y="168" width="11" height="5" rx="2.5" transform="rotate(32 315 168)" fill="var(--confetti-4)" opacity="0.5" />
    <path d="M430 44L436 52L427 55Z" fill="var(--confetti-1)" opacity="0.48" />
    <circle cx="545" cy="28" r="3.5" fill="var(--confetti-3)" opacity="0.55" />
    <rect x="680" y="176" width="13" height="5" rx="2.5" transform="rotate(-18 680 176)" fill="var(--confetti-2)" opacity="0.58" />
    <path d="M792 40C800 32 808 44 816 36" stroke="var(--confetti-1)" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
    <circle cx="910" cy="166" r="4.5" fill="var(--confetti-3)" opacity="0.55" />
    <rect x="1015" y="42" width="12" height="5" rx="2.5" transform="rotate(28 1015 42)" fill="var(--confetti-4)" opacity="0.52" />
    <path d="M1110 144L1118 151L1108 155Z" fill="var(--confetti-2)" opacity="0.58" />
    <circle cx="1142" cy="68" r="4" fill="var(--confetti-1)" opacity="0.5" />
    <circle cx="118" cy="172" r="3.5" fill="var(--confetti-4)" opacity="0.5" />
  </svg>
);
