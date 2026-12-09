'use client';
/** @section true */
/** @defaultWidth 100% */
/** @defaultHeight auto */
/** @controls {
  "ctaLabel": { "type": "text", "label": "Кнопка консультації", "default": "Консультація" }
} */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { withResponsiveProps } from '@revyme/runtime';

export interface TattooFullscreenMenuProps {
  ctaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
  'data-responsive'?: string;
}

const NAV_ITEMS = [
  { num: '01', label: 'Про мене', href: '#about-me' },
  { num: '02', label: 'Мої роботи', href: '#gallery' },
  { num: '03', label: 'Вартість послуг', href: '#price' },
  { num: '04', label: 'FAQ', href: '#faq' },
  { num: '05', label: 'Блог', href: '#blog' },
  { num: '06', label: 'Контакти', href: '#contacts' },
];

function TattooFullscreenMenu(props: TattooFullscreenMenuProps) {
  const { ctaLabel = 'Консультація', className = '', style } = props;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const trigger = target.closest('#mobile-menu-trigger, button[data-menu-trigger="true"]');
      if (trigger) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('click', onDocumentClick, true);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocumentClick, true);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <div data-id="root" className={className} style={{ width: '100%', height: '0px', ...style }}>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Навігація сайту"
            style={{
              position: 'fixed',
              inset: 0,
              width: '100vw',
              height: '100dvh',
              zIndex: 9998,
              backgroundColor: '#09090B',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              paddingBottom: '28px',
            }}
          >
            {/* Top Bar inside Fullscreen Menu */}
            <div style={{ width: '100%', borderBottom: '1px solid rgba(243, 239, 232, 0.08)' }}>
              <div className="tz-editorial">
                <div className="tz-header-bar">
                  <a
                    href="#hero"
                    onClick={() => setOpen(false)}
                    style={{ display: 'inline-flex', alignItems: 'center' }}
                  >
                    <img
                      src="/api/uploads/studio-logo.svg"
                      alt="Логотип сайту"
                      style={{
                        height: '38px',
                        width: 'auto',
                        display: 'block',
                        objectFit: 'contain',
                      }}
                    />
                  </a>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <a
                      href="#consult-popup"
                      onClick={() => setOpen(false)}
                      className="tz-btn-primary"
                      style={{ padding: '10px 18px' }}
                    >
                      {ctaLabel}
                    </a>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Закрити меню"
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '999px',
                        border: '1px solid rgba(243, 239, 232, 0.28)',
                        backgroundColor: 'transparent',
                        color: '#F3EFE8',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Massive Bold Interactive Nav Links */}
            <div className="tz-editorial" style={{ paddingTop: '24px', paddingBottom: '24px', flex: 1, display: 'flex', alignItems: 'center' }}>
              <nav className="tz-fs-nav" aria-label="Повноекранне меню">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="tz-fs-link"
                  >
                    <span>{item.label}</span>
                    <span
                      className="tz-serif-italic"
                      style={{
                        fontSize: '0.48em',
                        color: '#D8C39E',
                        fontWeight: 400,
                      }}
                    >
                      {item.num}
                    </span>
                  </motion.a>
                ))}
              </nav>
            </div>

            {/* Bottom Contact Strip */}
            <div className="tz-editorial">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px',
                  paddingTop: '18px',
                  borderTop: '1px solid rgba(243, 239, 232, 0.10)',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>
                  <a href="tel:+380997538887" style={{ fontSize: '15px', fontWeight: 600, color: '#F3EFE8' }}>
                    +380 99 753 88 87
                  </a>
                  <span style={{ fontSize: '13px', color: '#A39E95' }}>
                    м. Запоріжжя, вул. Олександрівська, 84
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
                  <a href="https://www.instagram.com/vitamin_tattoo_zp/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '13px', color: '#D8C39E' }}>
                    Instagram <ArrowUpRight size={12} style={{ display: 'inline' }} />
                  </a>
                  <a href="https://t.me/sukhananna" target="_blank" rel="noopener noreferrer" style={{ fontSize: '13px', color: '#D8C39E' }}>
                    Telegram <ArrowUpRight size={12} style={{ display: 'inline' }} />
                  </a>
                  <a href="viber://chat?number=380997538887" className="tz-viber-desktop" style={{ fontSize: '13px', color: '#D8C39E', alignItems: 'center', gap: '4px' }}>
                    Viber <ArrowUpRight size={12} style={{ display: 'inline' }} />
                  </a>
                  <a href="viber://add?number=380997538887" className="tz-viber-mobile" style={{ fontSize: '13px', color: '#D8C39E', alignItems: 'center', gap: '4px' }}>
                    Viber <ArrowUpRight size={12} style={{ display: 'inline' }} />
                  </a>
                  <a href="https://wa.me/qr/D6EDVKYZ7EDXD1" target="_blank" rel="noopener noreferrer" style={{ fontSize: '13px', color: '#D8C39E' }}>
                    WhatsApp <ArrowUpRight size={12} style={{ display: 'inline' }} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default withResponsiveProps(TattooFullscreenMenu);
