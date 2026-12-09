'use client';
/** @section true */
/** @defaultWidth 100% */
/** @defaultHeight auto */
/** @controls {
  "headingLine1": { "type": "text", "label": "Ім'я рядок 1", "default": "Анна" },
  "headingLine2": { "type": "text", "label": "Прізвище рядок 2", "default": "Сухан" },
  "locLine1": { "type": "text", "label": "Локація рядок 1", "default": "тату студія" },
  "locLine2": { "type": "text", "label": "Локація рядок 2", "default": "у Запоріжжі" },
  "subLine": { "type": "text", "label": "Підзаголовок (під ім'ям)", "default": "професійний тату майстер · вул. Олександрівська, 84" },
  "leadCopy": { "type": "text", "label": "Опис (зліва внизу)", "default": "Професійне художнє татуювання в центрі Запоріжжя (вул. Олександрівська, 84). Чоловічі, жіночі та міні-тату від 500 грн. Безкоштовна консультація та примірка ескізу." },
  "promoLine": { "type": "text", "label": "Акція (справа внизу)", "default": "Консультація безкоштовна! Знижка 20% на перший запис" },
  "ctaLabel": { "type": "text", "label": "Головна кнопка", "default": "Консультація" },
  "secondaryLabel": { "type": "text", "label": "Друга кнопка", "default": "Дізнатись вартість" }
} */

import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { withResponsiveProps, useStaticCanvas } from '@revyme/runtime';
import rawTattoos from '@/cms/tattoos.json';

interface TattooItem {
  _id: string;
  title: string;
  alt?: string;
  image: string;
}

export interface TattooHeroStageProps {
  headingLine1?: string;
  headingLine2?: string;
  locLine1?: string;
  locLine2?: string;
  subLine?: string;
  leadCopy?: string;
  promoLine?: string;
  ctaLabel?: string;
  secondaryLabel?: string;
  className?: string;
  style?: React.CSSProperties;
  'data-responsive'?: string;
}

const PANORAMA_ITEMS: TattooItem[] = Array.isArray(rawTattoos)
  ? (rawTattoos as TattooItem[]).slice(0, 10)
  : [];

function TattooHeroStage(props: TattooHeroStageProps) {
  const {
    headingLine1 = 'Анна',
    headingLine2 = 'Сухан',
    locLine1 = 'тату студія',
    locLine2 = 'у Запоріжжі',
    subLine = 'професійний тату майстер · вул. Олександрівська, 84',
    leadCopy = 'Професійне художнє татуювання в центрі Запоріжжя (вул. Олександрівська, 84). Чоловічі, жіночі та міні-тату від 500 грн. Безкоштовна консультація та примірка ескізу.',
    promoLine = 'Консультація безкоштовна! Знижка 20% на перший запис',
    ctaLabel = 'Консультація',
    secondaryLabel = 'Дізнатись вартість',
    className = '',
    style,
  } = props;

  const isStatic = useStaticCanvas();
  const [scrollPhase, setScrollPhase] = useState(0.5);

  useEffect(() => {
    if (isStatic) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setScrollPhase((prev) => (prev + dt * 0.04) % 1);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isStatic]);

  const count = Math.max(1, PANORAMA_ITEMS.length);

  return (
    <section
      data-id="root"
      id="hero"
      className={`tz-hero-canvas ${className}`.trim()}
      style={{
        backgroundColor: '#09090B',
        color: '#F3EFE8',
        ...style,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse 42% 58% at 50% 62%, rgba(232, 93, 42, 0.14) 0%, rgba(216, 195, 158, 0.05) 42%, rgba(9, 9, 11, 0) 76%)',
          zIndex: 0,
        }}
      />

      <div
        aria-hidden="true"
        className="tz-editorial"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            height: '100%',
            width: '100%',
          }}
        >
          <div style={{ borderLeft: '1px solid rgba(243, 239, 232, 0.045)', height: '100%' }} />
          <div style={{ borderLeft: '1px solid rgba(243, 239, 232, 0.045)', height: '100%' }} />
          <div style={{ borderLeft: '1px solid rgba(243, 239, 232, 0.045)', height: '100%' }} />
          <div style={{ borderLeft: '1px solid rgba(243, 239, 232, 0.045)', borderRight: '1px solid rgba(243, 239, 232, 0.045)', height: '100%' }} />
        </div>
      </div>

      {/* Top Left: Анна / Сухан + subtitle; Top Right: тату студія / у Запоріжжі across Desktop, Tablet & Mobile */}
      <div className="tz-editorial" style={{ position: 'relative', zIndex: 4 }}>
        <div className="tz-hero-top-split">
          <div className="tz-hero-left-head">
            <h1 className="tz-display tz-hero-h1">
              <span data-prop="headingLine1" style={{ display: 'block' }}>{headingLine1}</span>
              <span data-prop="headingLine2" style={{ display: 'block' }}>{headingLine2}</span>
            </h1>
            <p data-prop="subLine" className="tz-hero-sub">
              {subLine}
            </p>
          </div>

          <div className="tz-hero-right-head">
            <span data-prop="locLine1" className="tz-serif-italic tz-hero-loc" style={{ display: 'block' }}>
              {locLine1}
            </span>
            <span data-prop="locLine2" className="tz-serif-italic tz-hero-loc" style={{ display: 'block' }}>
              {locLine2}
            </span>
          </div>
        </div>
      </div>

      {/* Portrait & Panoramic 3D Cards Stage */}
      <div className="tz-hero-portrait-stage">
        <div
          className="tz-hero-panorama"
          aria-label="3D панорама тату робіт"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.92) 12%, #000 26%, #000 74%, rgba(0,0,0,0.92) 88%, transparent 100%)',
            maskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.92) 12%, #000 26%, #000 74%, rgba(0,0,0,0.92) 88%, transparent 100%)',
          }}
        >
          {PANORAMA_ITEMS.map((item, idx) => {
            let norm = ((idx / count) + scrollPhase) % 1;
            if (norm > 0.5) norm -= 1;
            const theta = norm * Math.PI * 1.15;
            const x = Math.sin(theta) * 960;
            const z = (1 - Math.cos(theta)) * 320 - 95;
            const rotY = -Math.sin(theta) * 36;
            const opacity = Math.abs(norm) > 0.44 ? 0 : Math.max(0.22, 1 - Math.abs(norm) * 1.4);

            return (
              <a
                key={item._id}
                href="#gallery"
                title={item.title}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '234px',
                  height: '312px',
                  marginLeft: '-117px',
                  marginTop: '-156px',
                  transform: `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg)`,
                  opacity,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid rgba(243, 239, 232, 0.16)',
                  backgroundColor: '#111114',
                  boxShadow: '0 26px 66px rgba(0, 0, 0, 0.68)',
                  pointerEvents: opacity > 0.2 ? 'auto' : 'none',
                  cursor: 'pointer',
                  zIndex: 1,
                }}
              >
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </a>
            );
          })}
        </div>

        {/* Bottom darkening gradient mask over the 3D panorama cards */}
        <div
          aria-hidden="true"
          className="tz-hero-cards-scrim"
        />

        {/* Cutout portrait of Anna */}
        <div className="tz-hero-portrait-wrap">
          <img
            src="/api/uploads/hero-portrait.png"
            alt="Головний портрет тату майстра Анни Сухан у Запоріжжі"
            style={{
              height: '100%',
              width: 'auto',
              maxWidth: 'none',
              objectFit: 'contain',
              objectPosition: 'center bottom',
              display: 'block',
              filter: 'contrast(101%) saturate(74%) hue-rotate(7deg) drop-shadow(0 18px 46px rgba(0, 0, 0, 0.84))',
            }}
          />
        </div>

        {/* Bottom scrim in front of portrait base for copy contrast */}
        <div
          aria-hidden="true"
          className="tz-hero-portrait-scrim"
        />

        {/* Mobile-only lead copy overlaid inside portrait container over gradient scrim */}
        <div className="tz-hero-lead-mobile">
          <p className="tz-hero-lead-mobile-copy">{leadCopy}</p>
        </div>
      </div>

      {/* Bottom scattered corners */}
      <div className="tz-editorial" style={{ position: 'relative', zIndex: 5 }}>
        <div className="tz-hero-corners">
          <div className="tz-hero-lead-col">
            <p data-prop="leadCopy" className="tz-hero-lead-desktop">
              {leadCopy}
            </p>
            <div className="tz-hero-actions">
              <a href="#consult-popup" className="tz-btn-primary tz-hero-btn">
                <span data-prop="ctaLabel">{ctaLabel}</span>
                <ArrowUpRight size={15} />
              </a>
              <a href="#price" className="tz-btn-ghost tz-hero-btn">
                <span data-prop="secondaryLabel">{secondaryLabel}</span>
              </a>
            </div>
          </div>

          <div className="tz-hero-promo-col">
            <span data-prop="promoLine" className="tz-serif-italic tz-hero-promo-text">
              {promoLine}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default withResponsiveProps(TattooHeroStage);
