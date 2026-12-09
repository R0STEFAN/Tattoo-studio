'use client';
/** @section true */
/** @defaultWidth 100% */
/** @defaultHeight auto */
/** @controls {
  "titleBold": { "type": "text", "label": "Заголовок (Bold)", "default": "Запис на" },
  "titleItalic": { "type": "text", "label": "Заголовок (Italic)", "default": "консультацію" },
  "promoNote": { "type": "text", "label": "Акція", "default": "Консультація безкоштовна! Знижка 20% на перший запис" },
  "hint": { "type": "text", "label": "Підказка", "default": "При записі вкажіть ідею, розмір та місце татуювання." }
} */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Camera, MapPin, MessageCircle, Send, X } from 'lucide-react';
import { withResponsiveProps } from '@revyme/runtime';

export interface TattooConsultModalProps {
  titleBold?: string;
  titleItalic?: string;
  promoNote?: string;
  hint?: string;
  className?: string;
  style?: React.CSSProperties;
  'data-responsive'?: string;
}

function TattooConsultModal(props: TattooConsultModalProps) {
  const {
    titleBold = 'Запис на',
    titleItalic = 'консультацію',
    promoNote = 'Консультація безкоштовна! Знижка 20% на перший запис',
    hint = 'При записі вкажіть ідею, розмір та місце татуювання.',
    className = '',
    style,
  } = props;

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const trigger = target.closest('a[href="#consult-popup"], button[data-consult-trigger="true"]');
      if (trigger) {
        e.preventDefault();
        setIsOpen(true);
      }
    };
    const onCustomOpen = () => setIsOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('click', onDocumentClick, true);
    window.addEventListener('revyme:open-consult', onCustomOpen);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocumentClick, true);
      window.removeEventListener('revyme:open-consult', onCustomOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div data-id="root" className={className} style={{ width: '100%', height: '0px', ...style }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 10000,
              backgroundColor: 'rgba(5, 5, 6, 0.86)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '14px',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Консультація"
              style={{
                width: 'min(580px, 100%)',
                backgroundColor: '#111114',
                border: '1px solid rgba(243, 239, 232, 0.22)',
                borderRadius: '14px',
                padding: '24px 26px',
                boxShadow: '0 36px 96px rgba(0, 0, 0, 0.85)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <h2
                    className="tz-display"
                    style={{
                      fontSize: 'clamp(20px, 2.5vw, 26px)',
                      lineHeight: 1.08,
                      color: '#F3EFE8',
                      textTransform: 'uppercase',
                    }}
                  >
                    <span>{titleBold} </span>
                    <span className="tz-serif-italic" style={{ color: '#D8C39E', textTransform: 'none', fontSize: '1.14em' }}>
                      {titleItalic}
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Закрити вікно"
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '999px',
                    border: '1px solid rgba(243, 239, 232, 0.24)',
                    backgroundColor: 'transparent',
                    color: '#F3EFE8',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <X size={15} />
                </button>
              </div>

              {/* High-contrast legible promo banner */}
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(232, 93, 42, 0.14)',
                  border: '1px solid rgba(232, 93, 42, 0.36)',
                  fontSize: '14px',
                  fontWeight: 600,
                  lineHeight: 1.4,
                  color: '#FF9E7A',
                }}
              >
                {promoNote}
              </div>

              <p style={{ fontSize: '14px', lineHeight: 1.55, color: '#D6CFC4' }}>
                {hint}
              </p>

              {/* Messengers & Instagram only (no direct phone call) */}
              <div className="tz-consult-grid">
                <a
                  href="https://www.instagram.com/vitamin_tattoo_zp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tz-messenger-card"
                  style={{ padding: '13px 15px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'rgba(232, 93, 42, 0.14)', color: '#E85D2A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Camera size={16} />
                    </span>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: '#F3EFE8' }}>Instagram</div>
                      <div style={{ fontSize: '12px', color: '#A39E95' }}>@vitamin_tattoo_zp</div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} color="#D8C39E" />
                </a>

                <a
                  href="https://t.me/sukhananna"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tz-messenger-card"
                  style={{ padding: '13px 15px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'rgba(232, 93, 42, 0.14)', color: '#E85D2A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Send size={16} />
                    </span>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: '#F3EFE8' }}>Telegram</div>
                      <div style={{ fontSize: '12px', color: '#A39E95' }}>@sukhananna</div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} color="#D8C39E" />
                </a>

                {/* Viber Desktop */}
                <a
                  href="viber://chat?number=380997538887"
                  className="tz-messenger-card tz-viber-desktop"
                  style={{ padding: '13px 15px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'rgba(232, 93, 42, 0.14)', color: '#E85D2A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MessageCircle size={16} />
                    </span>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: '#F3EFE8' }}>Viber</div>
                      <div style={{ fontSize: '12px', color: '#A39E95' }}>Чат на комп'ютері</div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} color="#D8C39E" />
                </a>

                {/* Viber Mobile/Tablet */}
                <a
                  href="viber://add?number=380997538887"
                  className="tz-messenger-card tz-viber-mobile"
                  style={{ padding: '13px 15px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'rgba(232, 93, 42, 0.14)', color: '#E85D2A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MessageCircle size={16} />
                    </span>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: '#F3EFE8' }}>Viber</div>
                      <div style={{ fontSize: '12px', color: '#A39E95' }}>Додаток на пристрої</div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} color="#D8C39E" />
                </a>

                <a
                  href="https://wa.me/qr/D6EDVKYZ7EDXD1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tz-messenger-card"
                  style={{ padding: '13px 15px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'rgba(232, 93, 42, 0.14)', color: '#E85D2A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MessageCircle size={16} />
                    </span>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: '#F3EFE8' }}>WhatsApp</div>
                      <div style={{ fontSize: '12px', color: '#A39E95' }}>Написати чат</div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} color="#D8C39E" />
                </a>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '8px',
                  paddingTop: '10px',
                  borderTop: '1px solid rgba(243, 239, 232, 0.12)',
                  fontSize: '12px',
                  color: '#A39E95',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={13} color="#E85D2A" />
                  м. Запоріжжя, вул. Олександрівська, 84
                </span>
                <a
                  href="https://maps.app.goo.gl/8oiBmeaksTGSdqSW6"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#D8C39E' }}
                >
                  Google Maps ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default withResponsiveProps(TattooConsultModal);
