'use client';

/** @canvas {
  "viewports": [
    {
      "id": "desktop",
      "label": "Desktop",
      "width": 1200,
      "isPrimary": true,
      "order": 0,
      "height": "auto"
    },
    {
      "id": "tablet",
      "label": "Tablet",
      "width": 1199,
      "isPrimary": false,
      "order": 1,
      "designWidth": 810
    },
    {
      "id": "mobile",
      "label": "Mobile",
      "width": 809,
      "isPrimary": false,
      "order": 2,
      "designWidth": 420
    }
  ],
  "positions": {
    "desktop": {
      "x": 0,
      "y": 0
    },
    "tablet": {
      "x": 1360,
      "y": 0
    },
    "mobile": {
      "x": 2330,
      "y": 0
    }
  }
} */
import React from 'react';
import Link from 'next/link';
import TattooHeroStage from '@/components/TattooHeroStage';
import TattooArchiveGrid from '@/components/TattooArchiveGrid';
import TattooFaqAccordion from '@/components/TattooFaqAccordion';
import TattooConsultModal from '@/components/TattooConsultModal';
import TattooFullscreenMenu from '@/components/TattooFullscreenMenu';

export default function Page() {
  return <div data-id="root" data-name="Page" style={{
    position: 'relative',
    width: '100%',
    height: 'auto',
    minHeight: '900px',
    backgroundColor: '#09090B'
  }}>
  <style>{`
    @media (max-width: 809px) {
      [data-id="img-4"] { height: 43px !important; }
    }
  `}</style>

    <div data-id="div-1" data-name="Div" className="tz-shell" style={{
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#09090B',
      overflowX: 'clip',
      position: 'relative'
    }}>
        <header data-id="header-2" data-name="Header" style={{
        position: 'sticky',
        top: '0px',
        zIndex: '100',
        width: '100%',
        backgroundColor: 'rgba(9, 9, 11, 0.80)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(243, 239, 232, 0.08)',
        display: 'flex',
        flexDirection: 'column'
      }}>
          <div data-id="div-3" data-name="Div" className="tz-editorial" style={{
          position: 'relative'
        }}>
            
    <div data-id="div-2" data-name="Div" className="tz-header-bar" style={{
            position: 'relative'
          }}>
        <Link data-id="a-3" data-name="Link" href="#hero" aria-label="Анна Сухан — На головну" style={{
              display: 'inline-flex',
              alignItems: 'center',
              flexShrink: '0',
              position: 'relative'
            }}>
          <img data-id="img-4" data-name="Img" src="/api/uploads/studio-logo.svg" alt="Логотип сайту" style={{
                height: '47px',
                width: 'auto',
                display: 'block',
                objectFit: 'contain',
                flex: '0 0 auto',
                position: 'relative'
              }}></img>
        </Link>
        <div data-id="div-6" data-name="Div" style={{
              gap: '28px',
              display: 'flex',
              alignItems: 'center',
              flexShrink: '0',
              position: 'relative'
            }}>
          <nav data-id="nav-7" data-name="Nav" className="tz-nav-links" aria-label="Головна навігація" style={{ flex: '0 0 auto',
                order: '0',
                position: 'relative'
              }}>
            <Link data-id="a-8" data-name="Link" href="#about-me" className="tz-nav-link" style={{
                  position: 'relative'
                }}>
              Про мене
            </Link>
            <Link data-id="a-14" data-name="Link" href="#gallery" className="tz-nav-link" style={{
                  position: 'relative'
                }}>
              Мої роботи
            </Link>
            <Link data-id="a-16" data-name="Link" href="#faq" className="tz-nav-link" style={{
                  position: 'relative'
                }}>
              FAQ
            </Link>
            <Link data-id="a-17" data-name="Link" href="#blog" className="tz-nav-link" style={{
                  position: 'relative'
                }}>
              Блог
            </Link>
            <Link data-id="a-18" data-name="Link" href="#contacts" className="tz-nav-link" style={{
                  position: 'relative'
                }}>
              Контакти
            </Link>
          </nav>
          <div data-id="div-19" data-name="Div" style={{
                gap: '10px',
                display: 'flex',
                alignItems: 'center',
                flexShrink: '0',
                order: '1',
                position: 'relative'
              }}>
            <Link data-id="a-20" data-name="Link" href="#consult-popup" className="tz-btn-primary tz-header-cta" style={{ flex: '0 0 auto',
                  order: '0',
                  position: 'relative'
                }}>
              Консультація
            </Link>
            <button data-id="button-21" data-name="Button" id="mobile-menu-trigger" type="button" aria-label="Відкрити меню" className="tz-burger" style={{ flex: '0 0 auto',
                  padding: '0',
                  fontSize: '18px',
                  lineHeight: '1',
                  order: '1',
                  position: 'relative'
                }}>
              ≡
            </button>
          </div>
        </div>
      </div>          </div>
        </header>
        <main data-id="main-17" data-name="Main" style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}>
          <TattooHeroStage data-id="tattooherostage-18" data-name="TattooHeroStage" style={{
          flex: '0 0 auto',
          order: '0',
          position: 'relative'
        }}></TattooHeroStage>
          <section data-id="section-19" data-name="Section" id="about-me" className="tz-section-air" style={{
          flex: '0 0 auto',
          borderTop: '1px solid rgba(243, 239, 232, 0.08)',
          order: '1',
          position: 'relative'
        }}>
            <div data-id="div-20" data-name="Div" className="tz-editorial" style={{
            position: 'relative'
          }}>
              <div data-id="div-21" data-name="Div" className="tz-grid-12" style={{
              alignItems: 'start',
              position: 'relative'
            }}>
                <div data-id="div-22" data-name="Div" className="tz-col-4" style={{
                position: 'relative'
              }}>
                  <div data-id="div-23" data-name="Div" style={{
                  overflow: 'hidden',
                  borderRadius: '12px',
                  width: '100%',
                  aspectRatio: '3 / 4',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative'
                }}>
                    <img data-id="img-24" data-name="Img" src="/api/uploads/about-portrait.webp" alt="Портрет тату майстра на секції Про майстра" style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    display: 'block',
                    flex: '0 0 auto',
                    position: 'relative'
                  }}></img>
                  </div>
                </div>
                <div data-id="div-25" data-name="Div" className="tz-start-6" style={{
                gap: '32px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                  <h2 data-id="h2-26" data-name="H2" className="tz-display" style={{
                  flex: '0 0 auto',
                  fontSize: 'clamp(34px, 4.1vw, 56px)',
                  lineHeight: '1.02',
                  color: '#F3EFE8',
                  textTransform: 'uppercase',
                  order: '0',
                  position: 'relative'
                }}>
                    <span data-id="span-27" data-name="Span" style={{
                    position: 'relative'
                  }}>
                      Привіт, я
                    </span>
                    <span data-id="span-28" data-name="Span" style={{
                    position: 'relative'
                  }}>
                       
                    </span>
                    <span data-id="span-29" data-name="Span" className="tz-serif-italic" style={{
                    color: '#D8C39E',
                    textTransform: 'none',
                    fontSize: '1.14em',
                    marginLeft: '0.26em',
                    position: 'relative'
                  }}>
                      Анна
                    </span>
                  </h2>
                  <p data-id="p-30" data-name="P" style={{
                  fontSize: '16px',
                  lineHeight: '1.74',
                  color: '#A39E95',
                  maxWidth: '64ch',
                  flex: '0 0 auto',
                  order: '1',
                  position: 'relative'
                }}>
                    Шукаєте професійного тату-майстра у Запоріжжі, який втілить вашу ідею в життя? Мене звати Анна Сухан, і я перетворюю ваші мрії про ідеальне татуювання на реальність. У затишній студії в Олександрівському районі Запоріжжя (вул. Олександрівська, 84) я створюю унікальні художні тату, перекриття шрамів та авторські ескізи з 100% дотриманням медичної стерильності. Не відкладайте! Якщо ви шукаєте майстра тату в Запоріжжі, який поєднує художню майстерність, безпеку та індивідуальний підхід — зв'яжіться зі мною.
                  </p>
                  <div data-id="div-31" data-name="Div" className="tz-stats-row" style={{
                  flex: '0 0 auto',
                  order: '2',
                  position: 'relative'
                }}>
                    <div data-id="div-32" data-name="Div" style={{
                    gap: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative'
                  }}>
                      <p data-id="p-33" data-name="P" className="tz-display" style={{
                      flex: '0 0 auto',
                      fontSize: '36px',
                      lineHeight: '1',
                      color: '#E85D2A',
                      order: '0',
                      position: 'relative'
                    }}>
                        120+
                      </p>
                      <p data-id="p-34" data-name="P" style={{
                      fontSize: '13px',
                      color: '#E6E0D6',
                      flex: '0 0 auto',
                      order: '1',
                      position: 'relative'
                    }}>
                        Щасливих клієнтів
                      </p>
                    </div>
                    <div data-id="div-35" data-name="Div" style={{
                    gap: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative'
                  }}>
                      <p data-id="p-36" data-name="P" className="tz-display" style={{
                      flex: '0 0 auto',
                      fontSize: '36px',
                      lineHeight: '1',
                      color: '#D8C39E',
                      order: '0',
                      position: 'relative'
                    }}>
                        2+
                      </p>
                      <p data-id="p-37" data-name="P" style={{
                      fontSize: '13px',
                      color: '#E6E0D6',
                      flex: '0 0 auto',
                      order: '1',
                      position: 'relative'
                    }}>
                        Років досвіду
                      </p>
                    </div>
                    <div data-id="div-41" data-name="Div" style={{
                    gap: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative'
                  }}>
                      <p data-id="p-42" data-name="P" className="tz-display" style={{
                      flex: '0 0 auto',
                      fontSize: '36px',
                      lineHeight: '1',
                      color: '#F3EFE8',
                      order: '0',
                      position: 'relative'
                    }}>
                        100%
                      </p>
                      <p data-id="p-43" data-name="P" style={{
                      fontSize: '13px',
                      color: '#E6E0D6',
                      flex: '0 0 auto',
                      order: '1',
                      position: 'relative'
                    }}>
                        Безпечно та стерильно
                      </p>
                    </div>
                  </div>
                  <div data-id="div-44" data-name="Div" style={{
                  gap: '12px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  flex: '0 0 auto',
                  order: '3',
                  position: 'relative'
                }}>
                    <Link data-id="a-45" data-name="Link" href="#consult-popup" className="tz-btn-primary" style={{
                    flex: '0 0 auto',
                    order: '0',
                    position: 'relative'
                  }}>
                      Консультація
                    </Link>
                    <Link data-id="a-46" data-name="Link" href="#gallery" className="tz-btn-ghost" style={{
                    flex: '0 0 auto',
                    order: '1',
                    position: 'relative'
                  }}>
                      Портфоліо
                    </Link>
                  </div>
                </div>
              </div>
              <div data-id="div-47" data-name="Div" className="tz-grid-12" style={{
              marginTop: '112px',
              paddingTop: '72px',
              borderTop: '1px solid rgba(243, 239, 232, 0.08)',
              alignItems: 'start',
              position: 'relative'
            }}>
                <div data-id="div-50" data-name="Div" className="tz-col-4" style={{
                position: 'relative', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', display: 'flex'
              }}>
                  <h3 data-id="h3-51" data-name="H3" className="tz-display" style={{
                  fontSize: 'clamp(24px, 3vw, 34px)',
                  lineHeight: '1.15',
                  color: '#F3EFE8',
                  position: 'relative', whiteSpace: 'normal', flex: '0 0 auto'
                }}>
                    <span data-id="span-52" data-name="Span" style={{
                    position: 'relative'
                  }}>
                      Чому варто обрати мене як
                    </span>
                    <span data-id="span-53" data-name="Span" style={{
                    position: 'relative'
                  }}>
                       
                    </span>
                    <span data-id="span-54" data-name="Span" className="tz-serif-italic" style={{
                    color: '#D8C39E',
                    fontSize: '1.16em',
                    marginLeft: '0.26em',
                    marginRight: '0.26em',
                    position: 'relative'
                  }}>
                      тату-майстра
                    </span>
                    <span data-id="span-55" data-name="Span" style={{
                    position: 'relative'
                  }}>
                       
                    </span>
                    <span data-id="span-56" data-name="Span" style={{
                    position: 'relative'
                  }}>
                      в Запоріжжі?
                    </span>
                  </h3>
                </div>
                <div data-id="div-58" data-name="Div" className="tz-start-6" style={{
                position: 'relative'
              }}>
                  <div data-id="div-59" data-name="Div" className="tz-why-grid" style={{
                  position: 'relative'
                }}>
                    <div data-id="div-61" data-name="Div" style={{
                    gap: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    paddingTop: '20px',
                    borderTop: '1px solid rgba(243, 239, 232, 0.14)',
                    position: 'relative'
                  }}>
                      <h4 data-id="h4-62" data-name="H4" className="tz-display" style={{
                      flex: '0 0 auto',
                      fontSize: '16px',
                      lineHeight: '1.3',
                      color: '#F3EFE8',
                      order: '0',
                      position: 'relative'
                    }}>
                        Індивідуальний Дизайн
                      </h4>
                      <p data-id="p-63" data-name="P" style={{
                      fontSize: '14px',
                      lineHeight: '1.68',
                      color: '#A39E95',
                      flex: '0 0 auto',
                      order: '1',
                      position: 'relative'
                    }}>
                        Кожне тату — це особлива історія. Я розробляю ексклюзивні ескізи, які повністю відображають ваші побажання та особистість.
                      </p>
                    </div>
                    <div data-id="div-66" data-name="Div" style={{
                    gap: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    paddingTop: '20px',
                    borderTop: '1px solid rgba(243, 239, 232, 0.14)',
                    position: 'relative'
                  }}>
                      <h4 data-id="h4-67" data-name="H4" className="tz-display" style={{
                      flex: '0 0 auto',
                      fontSize: '16px',
                      lineHeight: '1.3',
                      color: '#F3EFE8',
                      order: '0',
                      position: 'relative'
                    }}>
                        Безпека та Стерильність
                      </h4>
                      <p data-id="p-68" data-name="P" style={{
                      fontSize: '14px',
                      lineHeight: '1.68',
                      color: '#A39E95',
                      flex: '0 0 auto',
                      order: '1',
                      position: 'relative'
                    }}>
                        Ваше здоров'я — мій головний пріоритет. Я використовую лише одноразові голки та картриджі, гіпоалергенні пігменти та дотримуюся найвищих стандартів гігієни для вашої повної впевненості.
                      </p>
                    </div>
                    <div data-id="div-69" data-name="Div" style={{
                    gap: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    paddingTop: '20px',
                    borderTop: '1px solid rgba(243, 239, 232, 0.14)',
                    position: 'relative'
                  }}>
                      <h4 data-id="h4-70" data-name="H4" className="tz-display" style={{
                      flex: '0 0 auto',
                      fontSize: '16px',
                      lineHeight: '1.3',
                      color: '#F3EFE8',
                      order: '0',
                      position: 'relative'
                    }}>
                        Якість та Довговічність
                      </h4>
                      <p data-id="p-71" data-name="P" style={{
                      fontSize: '14px',
                      lineHeight: '1.68',
                      color: '#A39E95',
                      flex: '0 0 auto',
                      order: '1',
                      position: 'relative'
                    }}>
                        Моя мета — створити татуювання, яке буде радувати вас роками, зберігаючи яскравість та чіткість. Я надаю детальні рекомендації щодо догляду для ідеального загоєння.
                      </p>
                    </div>
                    <div data-id="div-72" data-name="Div" style={{
                    gap: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    paddingTop: '20px',
                    borderTop: '1px solid rgba(243, 239, 232, 0.14)',
                    position: 'relative'
                  }}>
                      <h4 data-id="h4-73" data-name="H4" className="tz-display" style={{
                      flex: '0 0 auto',
                      fontSize: '16px',
                      lineHeight: '1.3',
                      color: '#F3EFE8',
                      order: '0',
                      position: 'relative'
                    }}>
                        Комфортна Атмосфера
                      </h4>
                      <p data-id="p-74" data-name="P" style={{
                      fontSize: '14px',
                      lineHeight: '1.68',
                      color: '#A39E95',
                      flex: '0 0 auto',
                      order: '1',
                      position: 'relative'
                    }}>
                        У моїй студії ви відчуватимете себе розслаблено та комфортно. Я завжди відкрита для діалогу, щоб кожен етап — від консультації до завершення сеансу — був приємним.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <TattooArchiveGrid data-id="tattooarchivegrid-75" data-name="TattooArchiveGrid" style={{
          flex: '0 0 auto',
          order: '2',
          position: 'relative'
        }}></TattooArchiveGrid>
          <section data-id="section-76" data-name="Section" id="price" className="tz-section-air" style={{
          flex: '0 0 auto',
          borderTop: '1px solid rgba(243, 239, 232, 0.08)',
          order: '3',
          position: 'relative'
        }}>
            <div data-id="div-77" data-name="Div" className="tz-editorial" style={{
            position: 'relative'
          }}>
              <div data-id="div-78" data-name="Div" className="tz-grid-12" style={{
              marginBottom: '64px',
              alignItems: 'start',
              position: 'relative'
            }}>
                <div data-id="div-80" data-name="Div" className="tz-col-5" style={{
                gap: '18px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                  <h2 data-id="h2-81" data-name="H2" className="tz-display" style={{
                  flex: '0 0 auto',
                  fontSize: 'clamp(34px, 4.1vw, 54px)',
                  lineHeight: '1.02',
                  color: '#F3EFE8',
                  textTransform: 'uppercase',
                  order: '0',
                  position: 'relative'
                }}>
                    <span data-id="span-82" data-name="Span" style={{
                    position: 'relative'
                  }}>
                      Вартість
                    </span>
                    <span data-id="span-83" data-name="Span" style={{
                    position: 'relative'
                  }}>
                       
                    </span>
                    <span data-id="span-84" data-name="Span" className="tz-serif-italic" style={{
                    color: '#D8C39E',
                    textTransform: 'none',
                    display: 'block',
                    fontSize: '1.14em',
                    position: 'relative'
                  }}>
                      послуг
                    </span>
                  </h2>
                  <p data-id="p-86" data-name="P" className="tz-serif-italic" style={{
                  flex: '0 0 auto',
                  fontSize: '20px',
                  color: '#E85D2A',
                  order: '1',
                  position: 'relative'
                }}>
                    знижка 20% на перший запис
                  </p>
                </div>
                <div data-id="div-87" data-name="Div" className="tz-start-7" style={{
                gap: '12px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                  <p data-id="p-89" data-name="P" style={{
                  fontSize: '15px',
                  lineHeight: '1.68',
                  color: '#E6E0D6',
                  flex: '0 0 auto',
                  order: '0',
                  position: 'relative'
                }}>
                    Вартість татуювання залежить від багатьох факторів:
                  </p>
                  <p data-id="p-90" data-name="P" style={{
                  fontSize: '14px',
                  lineHeight: '1.68',
                  color: '#A39E95',
                  flex: '0 0 auto',
                  order: '1',
                  position: 'relative'
                }}>
                    — Розмір: Чим більше тату, тим вища вартість.
                  </p>
                  <p data-id="p-91" data-name="P" style={{
                  fontSize: '14px',
                  lineHeight: '1.68',
                  color: '#A39E95',
                  flex: '0 0 auto',
                  order: '2',
                  position: 'relative'
                }}>
                    — Складність дизайну: Деталізація, кількість елементів, наявність тонких ліній або тіней.
                  </p>
                  <p data-id="p-92" data-name="P" style={{
                  fontSize: '14px',
                  lineHeight: '1.68',
                  color: '#A39E95',
                  flex: '0 0 auto',
                  order: '3',
                  position: 'relative'
                }}>
                    — Місце розташування: Деякі ділянки тіла складніші для роботи.
                  </p>
                  <p data-id="p-93" data-name="P" style={{
                  fontSize: '14px',
                  lineHeight: '1.68',
                  color: '#A39E95',
                  flex: '0 0 auto',
                  order: '4',
                  position: 'relative'
                }}>
                    — Час роботи: Робота оплачується погодинно або за фіксовану вартість проекту. Орієнтовна вартість вказана нижче:
                  </p>
                </div>
              </div>
              <div data-id="div-94" data-name="Div" className="tz-price-grid" style={{
              position: 'relative'
            }}>
                <div data-id="div-95" data-name="Div" className="tz-price-card-v2" style={{
                position: 'relative'
              }}>
                  <div data-id="div-96" data-name="Div" style={{
                  gap: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative'
                }}>
                    <p data-id="p-97" data-name="P" style={{
                    fontSize: '14px',
                    color: '#A39E95',
                    flex: '0 0 auto',
                    order: '0',
                    position: 'relative'
                  }}>
                      1 - 2 год
                    </p>
                    <h3 data-id="h3-98" data-name="H3" className="tz-display" style={{
                    flex: '0 0 auto',
                    fontSize: '20px',
                    color: '#F3EFE8',
                    order: '1',
                    position: 'relative'
                  }}>
                      Міні-тату
                    </h3>
                  </div>
                  <p data-id="p-99" data-name="P" className="tz-display" style={{
                  fontSize: '36px',
                  lineHeight: '1.1',
                  color: '#D8C39E',
                  position: 'relative'
                }}>
                    500 грн
                  </p>
                </div>
                <div data-id="div-100" data-name="Div" className="tz-price-featured-v2" style={{
                position: 'relative'
              }}>
                  <div data-id="div-102" data-name="Div" style={{
                  gap: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative'
                }}>
                    <p data-id="p-105" data-name="P" style={{
                    fontSize: '14px',
                    color: '#E85D2A',
                    flex: '0 0 auto',
                    order: '0',
                    position: 'relative'
                  }}>
                      до 4 год
                    </p>
                    <h3 data-id="h3-106" data-name="H3" className="tz-display" style={{
                    flex: '0 0 auto',
                    fontSize: '20px',
                    color: '#F3EFE8',
                    order: '1',
                    position: 'relative'
                  }}>
                      Cереднє тату
                    </h3>
                  </div>
                  <p data-id="p-108" data-name="P" className="tz-display" style={{
                  fontSize: '36px',
                  lineHeight: '1.1',
                  color: '#F3EFE8',
                  position: 'relative'
                }}>
                    2500 - 3000 грн
                  </p>
                </div>
                <div data-id="div-111" data-name="Div" className="tz-price-card-v2" style={{
                position: 'relative'
              }}>
                  <div data-id="div-112" data-name="Div" style={{
                  gap: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative'
                }}>
                    <p data-id="p-113" data-name="P" style={{
                    fontSize: '14px',
                    color: '#A39E95',
                    flex: '0 0 auto',
                    order: '0',
                    position: 'relative'
                  }}>
                      6 - 8 год
                    </p>
                    <h3 data-id="h3-114" data-name="H3" className="tz-display" style={{
                    flex: '0 0 auto',
                    fontSize: '20px',
                    color: '#F3EFE8',
                    order: '1',
                    position: 'relative'
                  }}>
                      Сеанс
                    </h3>
                  </div>
                  <p data-id="p-115" data-name="P" className="tz-display" style={{
                  fontSize: '36px',
                  lineHeight: '1.1',
                  color: '#D8C39E',
                  position: 'relative'
                }}>
                    5000 грн
                  </p>
                </div>
              </div>
              <div data-id="div-116" data-name="Div" style={{
              gap: '14px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              marginTop: '40px',
              position: 'relative'
            }}>
                <Link data-id="a-117" data-name="Link" href="#consult-popup" className="tz-btn-primary" style={{
                flex: '0 0 auto',
                order: '0',
                position: 'relative'
              }}>
                  Консультація
                </Link>
                <Link data-id="a-118" data-name="Link" href="#gallery" className="tz-btn-ghost" style={{
                flex: '0 0 auto',
                order: '1',
                position: 'relative'
              }}>
                  Портфоліо
                </Link>
              </div>
            </div>
          </section>
          <section data-id="section-119" data-name="Section" id="blog" className="tz-section-air" style={{
          flex: '0 0 auto',
          borderTop: '1px solid rgba(243, 239, 232, 0.08)',
          order: '4',
          position: 'relative'
        }}>
            <div data-id="div-120" data-name="Div" className="tz-editorial" style={{
            position: 'relative'
          }}>
              <div data-id="div-123" data-name="Div" style={{
              gap: '16px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: '48px',
              position: 'relative'
            }}>
                <h2 data-id="h2-124" data-name="H2" className="tz-display" style={{
                flex: '0 0 auto',
                fontSize: 'clamp(32px, 3.8vw, 50px)',
                lineHeight: '1.04',
                color: '#F3EFE8',
                textTransform: 'uppercase',
                order: '0',
                position: 'relative'
              }}>
                  <span data-id="span-125" data-name="Span" style={{
                  position: 'relative'
                }}>
                    Цікаве
                  </span>
                  <span data-id="span-126" data-name="Span" style={{
                  position: 'relative'
                }}>
                     
                  </span>
                  <span data-id="span-127" data-name="Span" className="tz-serif-italic" style={{
                  color: '#D8C39E',
                  textTransform: 'none',
                  fontSize: '1.14em',
                  marginLeft: '0.26em',
                  position: 'relative'
                }}>
                    про тату
                  </span>
                </h2>
                <Link data-id="a-129" data-name="Link" href="#consult-popup" style={{
                fontSize: '14px',
                color: '#D8C39E',
                flex: '0 0 auto',
                order: '1',
                position: 'relative'
              }}>
                  Всі статті →
                </Link>
              </div>
              <div data-id="div-130" data-name="Div" className="tz-blog-grid-3" style={{
              position: 'relative'
            }}>
                <article data-id="article-131" data-name="Article" style={{
                gap: '16px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                  <div data-id="div-132" data-name="Div" style={{
                  overflow: 'hidden',
                  borderRadius: '12px',
                  width: '100%',
                  aspectRatio: '4 / 3',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: '0 0 auto',
                  order: '0',
                  position: 'relative'
                }}>
                    <img data-id="img-133" data-name="Img" src="/api/uploads/blog-patriot.webp" alt="Патріотичні тату в Запоріжжі: символіка, що залишається назавжди" style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    flex: '0 0 auto',
                    position: 'relative'
                  }}></img>
                  </div>
                  <h3 data-id="h3-134" data-name="H3" style={{
                  fontFamily: 'var(--font-manrope), "Manrope", sans-serif',
                  fontSize: '17px',
                  fontWeight: '600',
                  lineHeight: '1.45',
                  color: '#F3EFE8',
                  flex: '0 0 auto',
                  order: '1',
                  position: 'relative'
                }}>
                    Патріотичні тату в Запоріжжі: символіка, що залишається назавжди
                  </h3>
                </article>
                <article data-id="article-135" data-name="Article" style={{
                gap: '16px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                  <div data-id="div-136" data-name="Div" style={{
                  overflow: 'hidden',
                  borderRadius: '12px',
                  width: '100%',
                  aspectRatio: '4 / 3',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: '0 0 auto',
                  order: '0',
                  position: 'relative'
                }}>
                    <img data-id="img-137" data-name="Img" src="/api/uploads/blog-sleeve.webp" alt="Масштабні проекти (рукав, спина): скільки сеансів потрібно і як витримати" style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    flex: '0 0 auto',
                    position: 'relative'
                  }}></img>
                  </div>
                  <h3 data-id="h3-138" data-name="H3" style={{
                  fontFamily: 'var(--font-manrope), "Manrope", sans-serif',
                  fontSize: '17px',
                  fontWeight: '600',
                  lineHeight: '1.45',
                  color: '#F3EFE8',
                  flex: '0 0 auto',
                  order: '1',
                  position: 'relative'
                }}>
                    Масштабні проекти (рукав, спина): скільки сеансів потрібно і як витримати
                  </h3>
                </article>
                <article data-id="article-139" data-name="Article" style={{
                gap: '16px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                  <div data-id="div-141" data-name="Div" style={{
                  overflow: 'hidden',
                  borderRadius: '12px',
                  width: '100%',
                  aspectRatio: '4 / 3',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: '0 0 auto',
                  order: '0',
                  position: 'relative'
                }}>
                    <img data-id="img-142" data-name="Img" src="/api/uploads/blog-fineline.webp" alt="Міні-тату (Fine Line): чи правда, що тонкі лінії швидко «пливуть»?" style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    flex: '0 0 auto',
                    position: 'relative'
                  }}></img>
                  </div>
                  <h3 data-id="h3-143" data-name="H3" style={{
                  fontFamily: 'var(--font-manrope), "Manrope", sans-serif',
                  fontSize: '17px',
                  fontWeight: '600',
                  lineHeight: '1.45',
                  color: '#F3EFE8',
                  flex: '0 0 auto',
                  order: '1',
                  position: 'relative'
                }}>
                    Міні-тату (Fine Line): чи правда, що тонкі лінії швидко «пливуть»?
                  </h3>
                </article>
              </div>
            </div>
          </section>
          <TattooFaqAccordion data-id="tattoofaqaccordion-144" data-name="TattooFaqAccordion" style={{
          flex: '0 0 auto',
          order: '5',
          position: 'relative'
        }}></TattooFaqAccordion>
          <section data-id="section-145" data-name="Section" id="contacts" className="tz-section-air" style={{
          flex: '0 0 auto',
          borderTop: '1px solid rgba(243, 239, 232, 0.08)',
          order: '6',
          position: 'relative'
        }}>
            <div data-id="div-146" data-name="Div" className="tz-editorial" style={{
            position: 'relative'
          }}>
              <div data-id="div-148" data-name="Div" className="tz-grid-12" style={{
              alignItems: 'start',
              position: 'relative'
            }}>
                <div data-id="div-149" data-name="Div" className="tz-col-5" style={{
                gap: '24px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                  <h2 data-id="h2-150" data-name="H2" className="tz-display" style={{
                  flex: '0 0 auto',
                  fontSize: 'clamp(34px, 4vw, 52px)',
                  lineHeight: '1.02',
                  color: '#F3EFE8',
                  textTransform: 'uppercase',
                  order: '0',
                  position: 'relative'
                }}>
                    <span data-id="span-151" data-name="Span" style={{
                    position: 'relative'
                  }}>
                      Будемо на зв'язку
                    </span>
                    <span data-id="span-152" data-name="Span" style={{
                    position: 'relative'
                  }}>
                       
                    </span>
                    <span data-id="span-153" data-name="Span" className="tz-serif-italic" style={{
                    color: '#D8C39E',
                    textTransform: 'none',
                    display: 'block',
                    fontSize: '1.14em',
                    position: 'relative'
                  }}>
                      Контакти
                    </span>
                  </h2>
                  <div data-id="div-154" data-name="Div" style={{
                  gap: '6px',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: '0 0 auto',
                  order: '1',
                  position: 'relative'
                }}>
                    <Link data-id="a-155" data-name="Link" href="tel:+380997538887" style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#F3EFE8',
                    flex: '0 0 auto',
                    order: '0',
                    position: 'relative'
                  }}>
                      +380 99 753 88 87
                    </Link>
                    <p data-id="p-156" data-name="P" style={{
                    fontSize: '15px',
                    color: '#A39E95',
                    flex: '0 0 auto',
                    order: '1',
                    position: 'relative'
                  }}>
                      Локація: м. Запоріжжя, вулиця Олександрівська, 84
                    </p>
                  </div>
                  <Link data-id="a-157" data-name="Link" href="https://maps.app.goo.gl/8oiBmeaksTGSdqSW6" target="_blank" rel="noopener noreferrer" style={{
                  overflow: 'hidden',
                  borderRadius: '12px',
                  display: 'block',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  flex: '0 0 auto',
                  order: '2',
                  position: 'relative'
                }}>
                    <img data-id="img-158" data-name="Img" src="/api/uploads/studio-map.webp" alt="Зображення карти з місцезнаходженням студії" style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    position: 'relative'
                  }}></img>
                  </Link>
                </div>
                <div data-id="div-159" data-name="Div" className="tz-start-7" style={{
                gap: '24px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                  <div data-id="div-160" data-name="Div" style={{
                  gap: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: '0 0 auto',
                  order: '0',
                  position: 'relative'
                }}>
                    <h3 data-id="h3-161" data-name="H3" className="tz-display" style={{
                    flex: '0 0 auto',
                    fontSize: '26px',
                    lineHeight: '1.15',
                    color: '#F3EFE8',
                    order: '0',
                    position: 'relative'
                  }}>
                      Зв'язок зі мною
                    </h3>
                    <p data-id="p-162" data-name="P" style={{
                    fontSize: '15px',
                    lineHeight: '1.68',
                    color: '#A39E95',
                    maxWidth: '52ch',
                    flex: '0 0 auto',
                    order: '1',
                    position: 'relative'
                  }}>
                      Ви можете записатись або проконсультуватись зручним для Вас способом за посиланнями:
                    </p>
                  </div>
                  <div data-id="div-164" data-name="Div" style={{
                  gap: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: '0 0 auto',
                  order: '1',
                  position: 'relative'
                }}>
                    <Link data-id="a-165" data-name="Link" href="https://www.instagram.com/vitamin_tattoo_zp/" target="_blank" rel="noopener noreferrer" className="tz-messenger-card" style={{
                    flex: '0 0 auto',
                    order: '0',
                    position: 'relative'
                  }}>
                      <div data-id="div-166" data-name="Div" style={{
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative'
                    }}>
                        <p data-id="p-167" data-name="P" style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#F3EFE8',
                        flex: '0 0 auto',
                        order: '0',
                        position: 'relative'
                      }}>
                          Instagram
                        </p>
                        <p data-id="p-168" data-name="P" style={{
                        fontSize: '13px',
                        color: '#A39E95',
                        flex: '0 0 auto',
                        order: '1',
                        position: 'relative'
                      }}>
                          @vitamin_tattoo_zp
                        </p>
                      </div>
                      <span data-id="span-169" data-name="Span" style={{
                      fontSize: '14px',
                      color: '#E85D2A',
                      position: 'relative'
                    }}>
                        Написати ↗
                      </span>
                    </Link>
                    <Link data-id="a-170" data-name="Link" href="https://t.me/sukhananna" target="_blank" rel="noopener noreferrer" className="tz-messenger-card" style={{
                    flex: '0 0 auto',
                    order: '1',
                    position: 'relative'
                  }}>
                      <div data-id="div-171" data-name="Div" style={{
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative'
                    }}>
                        <p data-id="p-172" data-name="P" style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#F3EFE8',
                        flex: '0 0 auto',
                        order: '0',
                        position: 'relative'
                      }}>
                          Telegram
                        </p>
                        <p data-id="p-173" data-name="P" style={{
                        fontSize: '13px',
                        color: '#A39E95',
                        flex: '0 0 auto',
                        order: '1',
                        position: 'relative'
                      }}>
                          @sukhananna
                        </p>
                      </div>
                      <span data-id="span-174" data-name="Span" style={{
                      fontSize: '14px',
                      color: '#E85D2A',
                      position: 'relative'
                    }}>
                        Написати ↗
                      </span>
                    </Link>
                    <Link data-id="a-175" data-name="Link" href="viber://chat?number=380997538887" className="tz-messenger-card tz-viber-desktop" style={{
                    flex: '0 0 auto',
                    order: '2',
                    position: 'relative'
                  }}>
                      <div data-id="div-176" data-name="Div" style={{
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative'
                    }}>
                        <p data-id="p-177" data-name="P" style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#F3EFE8',
                        flex: '0 0 auto',
                        order: '0',
                        position: 'relative'
                      }}>
                          Viber
                        </p>
                        <p data-id="p-178" data-name="P" style={{
                        fontSize: '13px',
                        color: '#A39E95',
                        flex: '0 0 auto',
                        order: '1',
                        position: 'relative'
                      }}>
                          Чат для комп'ютера · +380 99 753 88 87
                        </p>
                      </div>
                      <span data-id="span-179" data-name="Span" style={{
                      fontSize: '14px',
                      color: '#E85D2A',
                      position: 'relative'
                    }}>
                        Написати ↗
                      </span>
                    </Link>
                    <Link data-id="a-181" data-name="Link" href="viber://add?number=380997538887" className="tz-messenger-card tz-viber-mobile" style={{
                    flex: '0 0 auto',
                    order: '3',
                    position: 'relative'
                  }}>
                      <div data-id="div-182" data-name="Div" style={{
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative'
                    }}>
                        <p data-id="p-185" data-name="P" style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#F3EFE8',
                        flex: '0 0 auto',
                        order: '0',
                        position: 'relative'
                      }}>
                          Viber
                        </p>
                        <p data-id="p-186" data-name="P" style={{
                        fontSize: '13px',
                        color: '#A39E95',
                        flex: '0 0 auto',
                        order: '1',
                        position: 'relative'
                      }}>
                          Додаток на телефоні · +380 99 753 88 87
                        </p>
                      </div>
                      <span data-id="span-187" data-name="Span" style={{
                      fontSize: '14px',
                      color: '#E85D2A',
                      position: 'relative'
                    }}>
                        Написати ↗
                      </span>
                    </Link>
                    <Link data-id="a-188" data-name="Link" href="https://wa.me/qr/D6EDVKYZ7EDXD1" target="_blank" rel="noopener noreferrer" className="tz-messenger-card" style={{
                    flex: '0 0 auto',
                    order: '4',
                    position: 'relative'
                  }}>
                      <div data-id="div-189" data-name="Div" style={{
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative'
                    }}>
                        <p data-id="p-190" data-name="P" style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#F3EFE8',
                        flex: '0 0 auto',
                        order: '0',
                        position: 'relative'
                      }}>
                          WhatsApp
                        </p>
                        <p data-id="p-191" data-name="P" style={{
                        fontSize: '13px',
                        color: '#A39E95',
                        flex: '0 0 auto',
                        order: '1',
                        position: 'relative'
                      }}>
                          Швидкий запис у месенджері
                        </p>
                      </div>
                      <span data-id="span-192" data-name="Span" style={{
                      fontSize: '14px',
                      color: '#E85D2A',
                      position: 'relative'
                    }}>
                        Написати ↗
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <TattooConsultModal data-id="tattooconsultmodal-193" data-name="TattooConsultModal" style={{
        position: 'relative'
      }}></TattooConsultModal>
        <TattooFullscreenMenu data-id="tattoofullscreenmenu-194" data-name="TattooFullscreenMenu" style={{
        position: 'relative'
      }}></TattooFullscreenMenu>
        <footer data-id="footer-195" data-name="Footer" style={{
        width: '100%',
        backgroundColor: '#050506',
        borderTop: '1px solid rgba(243, 239, 232, 0.08)',
        paddingTop: '40px',
        paddingBottom: '40px',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}>
          <div data-id="div-196" data-name="Div" className="tz-editorial" style={{
          position: 'relative'
        }}>
            <div data-id="div-197" data-name="Div" style={{
            gap: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative'
          }}>
              <img data-id="img-198" data-name="Img" src="/api/uploads/studio-logo.svg" alt="Логотип сайту" style={{
              height: '32px',
              width: 'auto',
              display: 'block',
              objectFit: 'contain',
              flex: '0 0 auto',
              order: '0',
              position: 'relative'
            }}></img>
              <div data-id="div-200" data-name="Div" style={{
              gap: '20px',
              display: 'flex',
              flexWrap: 'wrap',
              flex: '0 0 auto',
              order: '1',
              position: 'relative'
            }}>
                <Link data-id="a-201" data-name="Link" href="#about-me" style={{
                fontSize: '13px',
                color: '#A39E95',
                flex: '0 0 auto',
                order: '0',
                position: 'relative'
              }}>
                  Про мене
                </Link>
                <Link data-id="a-202" data-name="Link" href="#gallery" style={{
                fontSize: '13px',
                color: '#A39E95',
                flex: '0 0 auto',
                order: '1',
                position: 'relative'
              }}>
                  Роботи
                </Link>
                <Link data-id="a-203" data-name="Link" href="#consult-popup" style={{
                fontSize: '13px',
                color: '#A39E95',
                flex: '0 0 auto',
                order: '2',
                position: 'relative'
              }}>
                  Запис
                </Link>
                <Link data-id="a-204" data-name="Link" href="#price" style={{
                fontSize: '13px',
                color: '#A39E95',
                flex: '0 0 auto',
                order: '3',
                position: 'relative'
              }}>
                  Вартість
                </Link>
                <Link data-id="a-205" data-name="Link" href="#blog" style={{
                fontSize: '13px',
                color: '#A39E95',
                flex: '0 0 auto',
                order: '4',
                position: 'relative'
              }}>
                  Блог
                </Link>
              </div>
              <Link data-id="a-206" data-name="Link" href="https://barb.ua/uk/zaporozhye/master" target="_blank" rel="noopener noreferrer" style={{
              fontSize: '13px',
              color: '#D8C39E',
              flex: '0 0 auto',
              order: '2',
              position: 'relative'
            }}>
                Перевірено Barb.ua
              </Link>
            </div>
          </div>
        </footer>
      </div>  
      
    
      
    
      
    </div>;
}