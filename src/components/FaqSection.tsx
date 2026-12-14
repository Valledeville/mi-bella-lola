import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

interface FaqSectionProps {
  isMobileMode: boolean;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ isMobileMode }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="preguntas-frecuentes"
      className={
        isMobileMode
          ? 'py-12 scroll-mt-16'
          : 'py-20 lg:py-24 scroll-mt-20'
      }
      style={{
        backgroundColor: 'var(--bg-soft)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className={
          isMobileMode
            ? 'px-4'
            : 'max-w-[1000px] mx-auto px-6 lg:px-10'
        }
      >
        <div
          className={
            isMobileMode
              ? 'mb-6'
              : 'text-center max-w-2xl mx-auto mb-12'
          }
        >
          <p
            className={
              isMobileMode
                ? 'text-xs font-semibold mb-1.5'
                : 'text-sm font-semibold mb-2.5'
            }
            style={{ color: 'var(--brand-pink)' }}
          >
            Resolvemos tus dudas antes de reservar
          </p>
          <h2
            className={`font-display font-bold headline-balance tracking-[-0.015em] ${
              isMobileMode
                ? 'text-[1.6rem] leading-[1.16]'
                : 'text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15]'
            }`}
            style={{ color: 'var(--ink-primary)' }}
          >
            Preguntas frecuentes
          </h2>
        </div>

        <div
          className="divide-y"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                style={{
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className={`w-full text-left flex items-center justify-between gap-4 cursor-pointer transition-colors hover:bg-black/[0.015] focus-visible:outline-2 focus-visible:outline-inset ${
                    isMobileMode
                      ? 'min-h-[56px] px-4 py-4'
                      : 'px-6 py-5 lg:px-8 lg:py-6 gap-6'
                  }`}
                  style={{ outlineColor: 'var(--brand-pink)' }}
                >
                  <span className="flex items-baseline gap-2.5">
                    <span
                      className="text-xs font-bold tabular-nums shrink-0"
                      style={{ color: 'var(--brand-pink)' }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display font-semibold ${
                        isMobileMode
                          ? 'text-[15px] leading-snug'
                          : 'text-base lg:text-[17px]'
                      }`}
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {item.question}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    style={{ color: 'var(--brand-pink)' }}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className={
                      isMobileMode
                        ? 'px-4 pb-4 pl-10'
                        : 'px-6 pb-6 lg:px-8 lg:pb-7 pl-12 lg:pl-[3.85rem]'
                    }
                  >
                    <p
                      className={
                        isMobileMode
                          ? 'text-[13.5px] leading-[1.65]'
                          : 'text-[15px] leading-[1.7]'
                      }
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
