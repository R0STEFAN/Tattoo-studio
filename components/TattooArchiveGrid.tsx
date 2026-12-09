'use client';
/** @section true */
/** @defaultWidth 100% */
/** @defaultHeight auto */
/** @controls {
  "headingBold": { "type": "text", "label": "Заголовок (Bold)", "default": "Мої" },
  "headingItalic": { "type": "text", "label": "Заголовок (Italic)", "default": "роботи" },
  "description": { "type": "text", "label": "Опис секції", "default": "Тут Ви можете ознайомитись з останніми роботами тату-майстра Анни Сухан із міста Запоріжжя, або перейти на сторінку зі всіма роботами" }
} */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { withResponsiveProps, useStaticCanvas } from '@revyme/runtime';
import rawTattoos from '@/cms/tattoos.json';

interface TattooWork {
  _id: string;
  title: string;
  subtitle?: string;
  alt?: string;
  image: string;
  primaryCategory?: string;
  primarySlug?: string;
  categorySlugs?: string[] | string;
  placement?: string;
  excerpt?: string;
}

export interface TattooArchiveGridProps {
  headingBold?: string;
  headingItalic?: string;
  description?: string;
  className?: string;
  style?: React.CSSProperties;
  'data-responsive'?: string;
}

const FILTER_DEFS = [
  { slug: 'all', label: 'Всі роботи' },
  { slug: 'men', label: 'Чоловічі тату' },
  { slug: 'women', label: 'Жіночі тату' },
  { slug: 'zsu', label: 'Тату для ЗСУ' },
  { slug: 'parni', label: 'Парні тату' },
  { slug: 'mini', label: 'Міні-тату' },
];

const FULL_BENTO_CLASSES = [
  'tz-tile-a',
  'tz-tile-tall',
  'tz-tile-b',
  'tz-tile-b',
  'tz-tile-b',
  'tz-tile-tall',
  'tz-tile-a',
  'tz-tile-b',
  'tz-tile-a',
  'tz-tile-b',
  'tz-tile-tall',
  'tz-tile-b',
  'tz-tile-tall',
  'tz-tile-a',
  'tz-tile-b',
  'tz-tile-b',
];

function getBentoTileClass(idx: number, total: number): string {
  if (total >= 8) return FULL_BENTO_CLASSES[idx % FULL_BENTO_CLASSES.length];
  if (total <= 2) return 'tz-tile-a';
  if (total === 3) return idx === 0 ? 'tz-tile-a' : 'tz-tile-tall';
  if (total === 4) {
    if (idx === 0) return 'tz-tile-a';
    if (idx === 1) return 'tz-tile-tall';
    return 'tz-tile-b';
  }
  return FULL_BENTO_CLASSES[idx % FULL_BENTO_CLASSES.length];
}

function getSlugs(item: TattooWork): string[] {
  if (Array.isArray(item.categorySlugs)) return item.categorySlugs;
  if (typeof item.categorySlugs === 'string') {
    return item.categorySlugs
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return item.primarySlug ? [item.primarySlug] : [];
}

function TattooArchiveGrid(props: TattooArchiveGridProps) {
  const {
    headingBold = 'Мої',
    headingItalic = 'роботи',
    description = 'Тут Ви можете ознайомитись з останніми роботами тату-майстра Анни Сухан із міста Запоріжжя, або перейти на сторінку зі всіма роботами',
    className = '',
    style,
  } = props;

  const isStatic = useStaticCanvas();
  const [activeSlug, setActiveSlug] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(8);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const items: TattooWork[] = useMemo(
    () => (Array.isArray(rawTattoos) ? (rawTattoos as TattooWork[]) : []),
    []
  );

  const filterCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const f of FILTER_DEFS) {
      if (f.slug === 'all') continue;
      map[f.slug] = items.filter((item) => getSlugs(item).includes(f.slug)).length;
    }
    return map;
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeSlug === 'all') return items;
    return items.filter((item) => getSlugs(item).includes(activeSlug));
  }, [items, activeSlug]);

  const visibleItems = useMemo(() => {
    if (isStatic) return filteredItems;
    return filteredItems.slice(0, visibleCount);
  }, [filteredItems, visibleCount, isStatic]);

  // Progressive scroll-loading of the next Bento block (+4 works -> 12 -> 16)
  useEffect(() => {
    if (isStatic) return;
    if (visibleCount >= filteredItems.length) return;
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((prev) => Math.min(filteredItems.length, prev + 4));
        }
      },
      { rootMargin: '180px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visibleCount, filteredItems.length, isStatic]);

  const selectedItem =
    selectedIndex !== null && visibleItems[selectedIndex] ? visibleItems[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % Math.max(1, visibleItems.length)
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % Math.max(1, visibleItems.length)
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex, visibleItems.length]);

  return (
    <section
      data-id="root"
      id="gallery"
      className={`tz-section-air ${className}`.trim()}
      style={{
        backgroundColor: '#09090B',
        ...style,
      }}
    >
      <div className="tz-editorial">
        {/* Aligned onto shared col-6 rail line (tz-start-6) so pills stay in one single row */}
        <div
          className="tz-grid-12"
          style={{
            marginBottom: '52px',
            alignItems: 'end',
          }}
        >
          <div className="tz-col-4">
            <h2
              className="tz-display"
              style={{
                fontSize: 'clamp(34px, 4.1vw, 56px)',
                lineHeight: 1.0,
                color: '#F3EFE8',
                textTransform: 'uppercase',
              }}
            >
              <span data-prop="headingBold">{headingBold}</span>{' '}
              <span
                data-prop="headingItalic"
                className="tz-serif-italic"
                style={{
                  color: '#D8C39E',
                  textTransform: 'none',
                  fontSize: '1.14em',
                }}
              >
                {headingItalic}
              </span>
            </h2>
          </div>

          <div
            className="tz-start-6"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <p
              data-prop="description"
              style={{
                fontSize: '15px',
                lineHeight: 1.68,
                color: '#A39E95',
                maxWidth: '580px',
              }}
            >
              {description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {FILTER_DEFS.filter((f) => (filterCounts[f.slug] || 0) > 0).map((f) => {
                const active = activeSlug === f.slug;
                return (
                  <button
                    key={f.slug}
                    type="button"
                    onClick={() => {
                      setSelectedIndex(null);
                      setVisibleCount(8);
                      setActiveSlug(f.slug);
                    }}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '999px',
                      fontSize: '12px',
                      letterSpacing: '0.02em',
                      cursor: 'pointer',
                      border: active
                        ? '1px solid #E85D2A'
                        : '1px solid rgba(243, 239, 232, 0.16)',
                      backgroundColor: active ? '#E85D2A' : 'transparent',
                      color: active ? '#09090B' : '#E6E0D6',
                      fontWeight: active ? 700 : 500,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlug}
            initial={isStatic ? false : { opacity: 0.25, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.22 }}
            className="tz-bento-grid"
          >
            {visibleItems.map((item, idx) => (
              <motion.button
                key={item._id}
                type="button"
                initial={isStatic ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx >= 8 ? (idx - 8) * 0.05 : 0 }}
                onClick={() => setSelectedIndex(idx)}
                aria-label={item.alt || item.title}
                className={`tz-bento-tile ${getBentoTileClass(idx, visibleItems.length)}`}
              >
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  className="tz-bento-img"
                />
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Scroll sentinel for automatic progressive loading */}
        <div ref={sentinelRef} aria-hidden="true" style={{ height: '1px', width: '100%' }} />

        {/* Placeholder "Всі роботи" link at bottom of gallery */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '48px',
          }}
        >
          <a
            href="#all-works"
            onClick={(e) => {
              e.preventDefault();
              setVisibleCount(filteredItems.length);
            }}
            className="tz-btn-ghost"
          >
            Всі роботи
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      {/* Lightbox Popup */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'rgba(5, 5, 6, 0.88)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="tz-lightbox-card"
              style={{
                width: 'min(980px, 100%)',
                display: 'grid',
                backgroundColor: '#111114',
                border: '1px solid rgba(243, 239, 232, 0.26)',
                borderRadius: '12px',
                boxShadow: '0 32px 90px rgba(0, 0, 0, 0.78)',
              }}
            >
              <div className="tz-lightbox-media">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.alt || selectedItem.title}
                  className="tz-lightbox-img"
                />
              </div>

              <div className="tz-lightbox-body">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      marginBottom: '12px',
                    }}
                  >
                    <span
                      className="tz-mono"
                      style={{
                        fontSize: '11px',
                        letterSpacing: '0.14em',
                        color: '#E85D2A',
                        textTransform: 'uppercase',
                      }}
                    >
                      {selectedItem.primaryCategory || 'Робота'} · {selectedItem.placement || 'Запоріжжя'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(null)}
                      aria-label="Закрити перегляд"
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '999px',
                        border: '1px solid rgba(243, 239, 232, 0.28)',
                        backgroundColor: 'transparent',
                        color: '#F3EFE8',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <h3
                    className="tz-display"
                    style={{
                      fontSize: 'clamp(16px, 2vw, 20px)',
                      lineHeight: 1.25,
                      color: '#F3EFE8',
                      marginBottom: '12px',
                    }}
                  >
                    {selectedItem.title}
                  </h3>

                  <p className="tz-lightbox-excerpt">
                    {selectedItem.excerpt || selectedItem.alt}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(243, 239, 232, 0.12)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      aria-label="Попередня робота"
                      className="tz-btn-ghost"
                      style={{ padding: '10px 12px' }}
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % visibleItems.length
                        )
                      }
                      aria-label="Наступна робота"
                      className="tz-btn-ghost"
                      style={{ padding: '10px 12px' }}
                    >
                      <ChevronRight size={16} />
                    </button>
                    <span
                      className="tz-mono"
                      style={{
                        fontSize: '11px',
                        color: '#716D65',
                        marginLeft: '6px',
                      }}
                    >
                      {(selectedIndex ?? 0) + 1} / {visibleItems.length}
                    </span>
                  </div>

                  <a
                    href="#consult-popup"
                    onClick={() => setSelectedIndex(null)}
                    className="tz-btn-primary"
                  >
                    Консультація
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default withResponsiveProps(TattooArchiveGrid);
