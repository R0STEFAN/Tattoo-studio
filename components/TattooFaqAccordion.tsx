'use client';
/** @section true */
/** @defaultWidth 100% */
/** @defaultHeight auto */
/** @controls {
  "headingBold": { "type": "text", "label": "Заголовок (Bold)", "default": "Поширені" },
  "headingItalic": { "type": "text", "label": "Заголовок (Italic)", "default": "запитання" }
} */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { withResponsiveProps } from '@revyme/runtime';

export interface TattooFaqAccordionProps {
  headingBold?: string;
  headingItalic?: string;
  className?: string;
  style?: React.CSSProperties;
  'data-responsive'?: string;
}

const FAQ_ITEMS = [
  {
    q: '1. Як записатися на сеанс або консультацію?',
    a: 'Записатися можна декількома способами: Через кнопку на головній сторінці сайту. Написавши в приватні повідомлення в Instagram @vitamin_tattoo_zp. Через месенджери за посиланнями: Viber, Telegram, WhatsApp. Будь ласка, при записі вкажіть вашу ідею, бажаний розмір та місце розташування татуювання.',
  },
  {
    q: '2. Чи потрібна консультація перед сеансом?',
    a: 'Консультація бажана, особливо якщо у вас складна ідея, ви не впевнені щодо дизайну, розміру або місця розташування, або це ваше перше татуювання. Консультація допоможе нам обговорити всі деталі, розробити ескіз та розрахувати вартість. Консультації зазвичай безкоштовні.',
  },
  {
    q: '3. Скільки коштує татуювання?',
    a: "Вартість татуювання залежить від багатьох факторів: Розмір — чим більше тату, тим вища вартість. Складність дизайну — деталізація, кількість елементів, наявність тонких ліній або тіней. Місце розташування — деякі ділянки тіла складніші для роботи. Час роботи — робота оплачується погодинно або за фіксовану вартість проекту. Мінімальна вартість татуювання становить від 500 грн. Для точного розрахунку вартості, будь ласка, зв'яжіться зі мною та опишіть свою ідею.",
  },
  {
    q: '4. Чи потрібна передоплата для запису?',
    a: 'Наразі для бронювання дати та часу сеансу передоплата не потрібна. Проте, якщо ви не зможете прийти, будь ласка, повідомте про це заздалегідь. Це дозволить мені запропонувати ваш час іншому клієнту.',
  },
  {
    q: '5. Що робити, якщо мені потрібно перенести або скасувати запис?',
    a: 'Будь ласка, повідомте мене про це якомога раніше, але не пізніше ніж за 48 годин до призначеного часу. У цьому випадку передоплата зберігається і буде зарахована на новий сеанс. Якщо ви скасовуєте запис менш ніж за 48 годин або не приходите, передоплата не повертається.',
  },
  {
    q: '6. Чи боляче робити татуювання?',
    a: 'Відчуття болю дуже індивідуальні. Більшість людей відчувають дискомфорт або печіння, а не гострий біль. Деякі ділянки тіла (наприклад, ребра, стопи, лікті) є більш чутливими, ніж інші (плечі, стегна, ікри). Я завжди намагаюся зробити процес максимально комфортним для вас, роблю перерви за потребою.',
  },
  {
    q: '7. З якого віку можна робити татуювання?',
    a: 'В Україні робити татуювання дозволено особам, які досягли 18-річного віку. Особам до 18 років татуювання можу зробити за письмовою згодою батьків та їх присутністю на сеансі.',
  },
  {
    q: '8. Які стандарти гігієни та безпеки у вашій студії?',
    a: "Гігієна та безпека є моїм головним пріоритетом. Я використовую: Виключно одноразові голки та картриджі, які відкриваються при клієнті. Одноразові рукавички та бар'єрний захист для обладнання. Професійні засоби для дезінфекції поверхонь та обладнання. Усе багаторазове обладнання проходить повний цикл стерилізації у сухожаровій шафі, сертифікованій для використання в Україні. Робоче місце завжди ретельно дезінфікується до і після кожного сеансу.",
  },
  {
    q: '9. Скільки часу займає процес загоєння? Як доглядати за татуюванням?',
    a: 'Початкове загоєння займає приблизно 2-3 тижні, під час яких шкіра відновиться. Повне загоєння може тривати до 4-6 тижнів або довше, залежно від розміру та складності тату. Я надаю детальні інструкції з догляду за татуюванням після сеансу, які включають: Регулярне промивання тату антибактеріальним милом. Нанесення спеціального загоювального крему. Уникнення прямих сонячних променів, саун, басейнів, інтенсивних фізичних навантажень. Захист тату від травм та тертя.',
  },
  {
    q: '10. Чи робите ви перекриття старих татуювань?',
    a: 'Так, я працюю з перекриттям старих або невдалих татуювань. Це складний процес, який потребує індивідуальної консультації та розробки особливого дизайну, щоб старе тату було повністю приховане. Будь ласка, надішліть фото старого тату та вашу ідею для нового.',
  },
  {
    q: '11. Як підготуватися до сеансу татуювання?',
    a: 'Щоб зробити сеанс максимально комфортним: Добре виспіться напередодні. Щільно поїжте за 2-3 години до сеансу. Уникайте вживання алкоголю за 24 години до сеансу, а також енергетиків та кофеїну в день сеансу, оскільки вони можуть розріджувати кров і збільшувати чутливість. Одягніть комфортний одяг, який не буде обмежувати рухи і дозволить легко дістати до місця татуювання.',
  },
  {
    q: '12. Де ви знаходитесь?',
    a: 'Моя студія знаходиться за адресою: місто Запоріжжя, вулиця Олександрівська, 84. Детальну карту та маршрут ви можете знайти на сторінці «Контакти» або в моєму Instagram.',
  },
];

function TattooFaqAccordion(props: TattooFaqAccordionProps) {
  const {
    headingBold = 'Поширені',
    headingItalic = 'запитання',
    className = '',
    style,
  } = props;

  const [openIndex, setOpenIndex] = useState<number>(0);

  const leftItems = FAQ_ITEMS.slice(0, 6);
  const rightItems = FAQ_ITEMS.slice(6, 12);

  const renderItem = (item: { q: string; a: string }, realIdx: number) => {
    const isOpen = openIndex === realIdx;
    return (
      <div
        key={item.q}
        style={{
          borderTop: '1px solid rgba(243, 239, 232, 0.13)',
          paddingTop: '18px',
          paddingBottom: '18px',
        }}
      >
        <button
          type="button"
          onClick={() => setOpenIndex(isOpen ? -1 : realIdx)}
          aria-expanded={isOpen}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '14px',
            backgroundColor: 'transparent',
            border: 'none',
            textAlign: 'left',
            cursor: 'pointer',
            color: isOpen ? '#F3EFE8' : '#E6E0D6',
            padding: 0,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span
              className="tz-mono"
              style={{
                fontSize: '10px',
                letterSpacing: '0.14em',
                color: isOpen ? '#E85D2A' : '#716D65',
              }}
            >
              {String(realIdx + 1).padStart(2, '0')}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-manrope), "Manrope", sans-serif',
                fontSize: '15px',
                fontWeight: 600,
                lineHeight: 1.42,
              }}
            >
              {item.q.replace(/^\d+\.\s*/, '')}
            </span>
          </div>

          <span
            style={{
              flexShrink: 0,
              marginTop: '16px',
              width: '30px',
              height: '30px',
              borderRadius: '999px',
              border: isOpen
                ? '1px solid #E85D2A'
                : '1px solid rgba(243, 239, 232, 0.22)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isOpen ? '#E85D2A' : '#A39E95',
            }}
          >
            {isOpen ? <Minus size={13} /> : <Plus size={13} />}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div
                style={{
                  paddingTop: '12px',
                  paddingRight: '16px',
                  fontSize: '14px',
                  lineHeight: 1.7,
                  color: '#A39E95',
                }}
              >
                {item.a}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section
      data-id="root"
      id="faq"
      className={`tz-section-air ${className}`.trim()}
      style={{
        backgroundColor: '#09090B',
        borderTop: '1px solid rgba(243, 239, 232, 0.08)',
        ...style,
      }}
    >
      <div className="tz-editorial">
        {/* Narrow 270px left column + two equal 50/50 FAQ columns aligned flat at top */}
        <div className="tz-faq-layout">
          <div className="tz-faq-side">
            <h2
              className="tz-display"
              style={{
                fontSize: 'clamp(26px, 2.7vw, 38px)',
                lineHeight: 1.04,
                color: '#F3EFE8',
                textTransform: 'uppercase',
              }}
            >
              <span data-prop="headingBold" style={{ display: 'block' }}>
                {headingBold}
              </span>
              <span
                data-prop="headingItalic"
                className="tz-serif-italic"
                style={{
                  display: 'block',
                  color: '#D8C39E',
                  textTransform: 'none',
                  fontSize: '1.14em',
                }}
              >
                {headingItalic}
              </span>
            </h2>

            <div
              style={{
                width: '100%',
                aspectRatio: '3 / 4',
                overflow: 'hidden',
                borderRadius: '12px',
              }}
            >
              <img
                src="/api/uploads/faq-portrait.webp"
                alt="Портрет тату майстра на секції Поширені запитання"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            <a href="#consult-popup" className="tz-btn-ghost" style={{ alignSelf: 'flex-start' }}>
              Консультація
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {leftItems.map((item, idx) => renderItem(item, idx))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {rightItems.map((item, idx) => renderItem(item, idx + 6))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default withResponsiveProps(TattooFaqAccordion);
