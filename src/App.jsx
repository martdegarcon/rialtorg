import { useState } from "react";

/* ── Design Tokens (from rialtorg.ru design system) ── */
const T = {
  // Brand
  primary:       "#FA7814",
  primaryHover:  "#F59B0F",
  secondary:     "#5F8715",
  secondaryDark: "#3F5A0C",
  active:        "#FFE06A",
  // Text
  textDark:      "#3A3D45",
  textBody:      "#666666",
  textMuted:     "#919191",
  textWhite:     "#FFFFFF",
  // Backgrounds
  bgPage:        "#FFFFFF",
  bgLight:       "#F8F8F8",
  bgSubtle:      "#F2F2F2",
  bgCream:       "#FAF9F5",
  bgGreenLight:  "#F0F3E8",
  bgOrangeLight: "#FEE4D0",
  bgDark:        "#1C232B",
  bgNavy:        "#1D2E51",
  // Borders
  border:        "#C4C4C4",
  borderLight:   "#EEEEEE",
  borderInput:   "#CCCCCC",
  // Radius
  rBtn:    5,
  rCard:   10,
  rBlock:  12,
  rInput:  2,
  // Gradients
  gradOrange: "linear-gradient(180deg, #FBA908 0%, #FA7814 100%)",
  gradGreen:  "linear-gradient(180deg, #5F8715 0%, #3F5A0C 100%)",
};

/* ── Shared Components ── */

function Badge({ children }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      background: T.secondary, color: T.textWhite,
      borderRadius: 3, padding: "5px 14px",
      fontSize: 12, fontWeight: 600, fontFamily: "'Roboto', sans-serif",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2C9B00" }} />
      {children}
    </span>
  );
}

function StatBlock({ value, label }) {
  return (
    <div style={{
      flex: "1 1 130px", textAlign: "center",
      padding: "18px 10px", background: T.bgPage,
      borderRadius: T.rCard, border: `1px solid ${T.borderLight}`,
    }}>
      <div style={{
        fontSize: 26, fontWeight: 700, color: T.primary,
        fontFamily: "'Montserrat', sans-serif", textTransform: "uppercase",
      }}>{value}</div>
      <div style={{
        fontSize: 13, color: T.textBody, marginTop: 4,
        fontFamily: "'Roboto', sans-serif",
      }}>{label}</div>
    </div>
  );
}

function SectionHead({ label, title, subtitle, center, light }) {
  return (
    <div style={{ textAlign: center ? "center" : "left", marginBottom: 40 }}>
      {label && (
        <div style={{
          fontSize: 12, fontWeight: 600, letterSpacing: 2,
          textTransform: "uppercase",
          color: light ? "rgba(255,255,255,0.5)" : T.textMuted,
          fontFamily: "'Roboto', sans-serif", marginBottom: 10,
        }}>{label}</div>
      )}
      <h2 style={{
        fontSize: 30, fontWeight: 700, lineHeight: "42px",
        color: light ? T.textWhite : T.primary,
        fontFamily: "'Montserrat', sans-serif",
        textTransform: "uppercase", margin: 0,
      }}>{title}</h2>
      {center && !light && (
        <div style={{
          width: 60, height: 3, background: T.primary,
          margin: "14px auto 0", borderRadius: 2,
        }} />
      )}
      {subtitle && (
        <p style={{
          fontSize: 16, color: light ? "rgba(255,255,255,0.75)" : T.textBody,
          fontFamily: "'Roboto', sans-serif", marginTop: 14,
          lineHeight: 1.6, maxWidth: center ? 600 : "none",
          marginLeft: center ? "auto" : 0, marginRight: center ? "auto" : 0,
        }}>{subtitle}</p>
      )}
    </div>
  );
}

function ClientCard({ icon, title, desc, tag }) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        flex: "1 1 280px", background: T.bgPage,
        border: `2px solid ${h ? T.primary : T.borderLight}`,
        borderRadius: T.rCard, padding: "24px 22px 22px",
        transition: "all 0.3s", cursor: "default",
      }}
    >
      <div style={{
        width: 46, height: 46, borderRadius: T.rCard,
        background: T.bgGreenLight,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 22, marginBottom: 16,
      }}>{icon}</div>
      <h3 style={{
        fontSize: 18, fontWeight: 600, color: T.textDark, margin: "0 0 10px",
        fontFamily: "'Montserrat', sans-serif", lineHeight: 1.35,
      }}>{title}</h3>
      <p style={{
        fontSize: 14, color: T.textBody, lineHeight: 1.6, margin: "0 0 16px",
        fontFamily: "'Roboto', sans-serif",
      }}>{desc}</p>
      <span style={{
        display: "inline-block", fontSize: 12, fontWeight: 600,
        color: T.textWhite, background: T.secondary,
        padding: "4px 12px", borderRadius: 3,
        fontFamily: "'Roboto', sans-serif",
      }}>{tag}</span>
    </div>
  );
}

function CategoryItem({ num, label }) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "flex", alignItems: "center", gap: 14,
        padding: "13px 16px", background: h ? T.bgGreenLight : T.bgPage,
        borderRadius: T.rBtn, transition: "all 0.2s", cursor: "default",
        border: `1px solid ${h ? T.secondary : T.borderLight}`,
      }}
    >
      <span style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        width: 30, height: 30, borderRadius: T.rBtn,
        background: h ? T.secondary : T.bgLight,
        color: h ? T.textWhite : T.textMuted,
        fontSize: 12, fontWeight: 700,
        fontFamily: "'Montserrat', sans-serif",
        transition: "all 0.2s", flexShrink: 0,
      }}>{num}</span>
      <span style={{
        fontSize: 14, fontWeight: 500, color: T.textDark,
        fontFamily: "'Roboto', sans-serif",
      }}>{label}</span>
    </div>
  );
}

function StepItem({ num, title, desc, accent }) {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
      <div style={{
        width: 40, height: 40, borderRadius: T.rBtn,
        background: accent ? T.primary : T.bgGreenLight,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 15, fontWeight: 700,
        color: accent ? T.textWhite : T.secondary,
        fontFamily: "'Montserrat', sans-serif",
        flexShrink: 0,
      }}>{num}</div>
      <div>
        <div style={{
          fontSize: 15, fontWeight: 600, color: T.textDark,
          fontFamily: "'Montserrat', sans-serif", marginBottom: 3,
        }}>{title}</div>
        <div style={{
          fontSize: 13, color: T.textBody, lineHeight: 1.55,
          fontFamily: "'Roboto', sans-serif",
        }}>{desc}</div>
      </div>
    </div>
  );
}

function AdvantageCard({ icon, title, desc }) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        flex: "1 1 300px", padding: "24px 20px",
        borderRadius: T.rCard, background: T.bgPage,
        border: `1px solid ${h ? T.primary : T.borderLight}`,
        transition: "all 0.3s", cursor: "default",
      }}
    >
      <div style={{
        width: 42, height: 42, borderRadius: T.rCard,
        background: T.bgGreenLight,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 20, marginBottom: 14,
      }}>{icon}</div>
      <h4 style={{
        fontSize: 16, fontWeight: 600, color: T.textDark,
        fontFamily: "'Montserrat', sans-serif", margin: "0 0 8px",
      }}>{title}</h4>
      <p style={{
        fontSize: 14, color: T.textBody, lineHeight: 1.6, margin: 0,
        fontFamily: "'Roboto', sans-serif",
      }}>{desc}</p>
    </div>
  );
}

function Btn({ children, variant = "primary", onClick, style: s }) {
  const [h, setH] = useState(false);
  const styles = {
    primary: {
      background: h ? T.primaryHover : T.primary,
      color: T.textWhite,
      border: "1px solid transparent",
    },
    green: {
      background: h ? T.secondaryDark : T.secondary,
      color: T.textWhite,
      border: "1px solid transparent",
    },
    outline: {
      background: h ? T.bgGreenLight : "transparent",
      color: T.primary,
      border: `1px solid ${T.primary}`,
    },
    white: {
      background: h ? T.bgLight : T.bgPage,
      color: T.textDark,
      border: `1px solid ${T.border}`,
    },
    navy: {
      background: h ? "#253a63" : T.bgNavy,
      color: T.textWhite,
      border: "1px solid transparent",
    },
  };
  return (
    <button
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      onClick={onClick}
      style={{
        ...styles[variant],
        padding: "11px 15px", borderRadius: T.rBtn,
        fontSize: 14, fontWeight: 400,
        fontFamily: "'Roboto', sans-serif",
        cursor: "pointer", transition: "all 0.25s",
        ...s,
      }}
    >{children}</button>
  );
}

function ChipGroup({ options, selected, onSelect }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onSelect(o)}
          style={{
            padding: "7px 14px", borderRadius: T.rBtn,
            fontSize: 13, fontWeight: 500,
            fontFamily: "'Roboto', sans-serif",
            border: `1px solid ${selected === o ? T.primary : T.borderInput}`,
            background: selected === o ? T.primary : T.bgPage,
            color: selected === o ? T.textWhite : T.textDark,
            cursor: "pointer", transition: "all 0.2s",
          }}
        >{o}</button>
      ))}
    </div>
  );
}

/* ── Main Landing Page ── */

export default function RialtorgLanding() {
  const [objectType, setObjectType] = useState("Школа");
  const [purchaseType, setPurchaseType] = useState("44-ФЗ");

  const container = { width: "100%",
    maxWidth: 1440,
    margin: "0 auto",
    padding: "0 80px", };

  return (
    <div style={{
      fontFamily: "'Roboto', sans-serif",
      background: T.bgPage, minHeight: "100vh", overflowX: "hidden",
      color: T.textDark,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Roboto:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder, textarea::placeholder { color: ${T.textMuted}; }
        input:focus, textarea:focus { outline: none; border-color: ${T.primary} !important; }
      `}</style>

      {/* ═══ HEADER ═══ */}
      <header style={{ background: T.bgPage, borderBottom: `1px solid ${T.borderLight}` }}>
        <div style={{ ...container, display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 40, height: 40, borderRadius: "50%",
              background: T.gradOrange,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, fontWeight: 800, color: T.textWhite,
              fontFamily: "'Montserrat', sans-serif",
            }}>R</div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: T.textDark, fontFamily: "'Montserrat', sans-serif", lineHeight: 1.1 }}>РИАЛТОРГ</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, letterSpacing: 1.5, fontFamily: "'Roboto', sans-serif" }}>ДЕТЯМ</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ textAlign: "right" }}>
              <a href="tel:88002006004" style={{ fontSize: 16, fontWeight: 700, color: T.textDark, textDecoration: "none", fontFamily: "'Montserrat', sans-serif" }}>
                8 (800) 200-60-04
              </a>
              <div style={{ fontSize: 12, color: T.textMuted }}>звонок по России бесплатный</div>
            </div>
            <a href="mailto:hello@rialtorg.ru" style={{ fontSize: 14, color: T.textBody, textDecoration: "none" }}>hello@rialtorg.ru</a>
            <Btn variant="outline" style={{ padding: "9px 15px", fontSize: 14 }}>Заказать звонок</Btn>
          </div>
        </div>
      </header>

      {/* ═══ NAV BAR (Orange) ═══ */}
      <nav style={{ background: T.primary, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ ...container, display: "flex", alignItems: "center", height: 52, gap: 0 }}>
          {["Комплектация", "Каталог", "Готовые помещения", "Сервис", "Производство", "О нас", "Контакты"].map((item) => (
            <a key={item} style={{
              padding: "14px 12px", display: "flex", alignItems: "center",
              fontSize: 15, fontWeight: 600, color: T.textWhite,
              textDecoration: "none", cursor: "pointer",
              fontFamily: "'Roboto', sans-serif",
              transition: "color 0.2s",
            }}>{item}</a>
          ))}
        </div>
      </nav>

      {/* ═══ 01 / HERO ═══ */}
      <section style={{ background: T.bgGreenLight, padding: "60px 0" }}>
        <div style={container}>
          <Badge>Федеральная программа модернизации 2022–2026</Badge>
          <h1 style={{
            fontSize: "clamp(26px, 4vw, 30px)",
            fontWeight: 600, lineHeight: "42px",
            color: T.textDark, fontFamily: "'Montserrat', sans-serif",
            margin: "22px 0 0", maxWidth: 700,
          }}>
            Поставка и оснащение образовательных учреждений{" "}
            <span style={{ color: T.primary }}>под ключ</span>
          </h1>
          <p style={{
            fontSize: 16, color: T.textBody, lineHeight: 1.6,
            marginTop: 16, maxWidth: 640,
          }}>
            Работаем с генподрядчиками и учреждениями в рамках 44-ФЗ и 223-ФЗ.
            Школы, детские сады, техникумы — от ТЗ до полного комплекта документов.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <Btn variant="primary" style={{ padding: "14px 24px", fontSize: 16 }}>Получить расчёт КП →</Btn>
            <Btn variant="white" style={{ padding: "14px 24px", fontSize: 16 }}>Смотреть каталог</Btn>
          </div>

          {/* Stats strip */}
          <div style={{
            display: "flex", flexWrap: "wrap", gap: 14, marginTop: 40,
            padding: "20px 24px", background: T.bgPage,
            borderRadius: T.rBlock, border: `1px solid ${T.borderLight}`,
          }}>
            <StatBlock value="58+" label="регионов поставки" />
            <StatBlock value="24–48ч" label="подготовка КП" />
            <StatBlock value="500к₽" label="минимальный объект" />
            <StatBlock value="44-ФЗ" label="и 223-ФЗ" />
          </div>
        </div>
      </section>

      {/* ═══ 02 / С КЕМ РАБОТАЕМ ═══ */}
      <section style={{ background: T.bgPage, padding: "60px 0" }}>
        <div style={container}>
          <SectionHead
            label="С кем работаем"
            title="Работаем с теми, кто отвечает за оснащение объектов"
          />
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <ClientCard
              icon="🏗️"
              title="Генподрядчики и подрядные организации"
              desc="Взяли объект под ключ — ремонт + оснащение. Нужен поставщик мебели и оборудования по ТЗ заказчика, чтобы не тормозить сдачу объекта."
              tag="Поставка по ТЗ"
            />
            <ClientCard
              icon="🏛️"
              title="Государственные и муниципальные учреждения"
              desc="Школы, детские сады, колледжи в рамках 44-ФЗ и 223-ФЗ. Помогаем с формированием спецификаций и сопровождением закупки."
              tag="44-ФЗ / 223-ФЗ"
            />
            <ClientCard
              icon="⚙️"
              title="Техникумы, колледжи, мастерские"
              desc="Среднее специальное образование — приоритет программы. Станки, лаборатории, мастерские, учебные комплексы."
              tag="Спецоборудование"
            />
          </div>
        </div>
      </section>

      {/* ═══ 03 / ЧТО ПОСТАВЛЯЕМ ═══ */}
      <section style={{ background: T.bgLight, padding: "60px 0" }}>
        <div style={container}>
          <SectionHead
            center
            title="Оснащение любой сложности — от стула до лаборатории"
            subtitle="Не нужно собирать поставку из разных источников. Всё — у нас."
          />
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 10,
          }}>
            {[
              "Учебная и школьная мебель",
              "Мебель для детских садов",
              "Оснащение СПО и мастерских",
              "Лаборатории и учебно-производственные комплексы",
              "Интерактивное и цифровое оборудование",
              "Спортивные залы и инвентарь",
              "Актовые залы и конференц-оборудование",
              "Пищеблоки и технологическое оборудование",
              "Робототехника и учебные комплексы",
              "Методические и дидактические материалы",
            ].map((item, i) => (
              <CategoryItem key={i} num={String(i + 1).padStart(2, "0")} label={item} />
            ))}
          </div>
          <div style={{
            marginTop: 30, textAlign: "center", padding: "18px 20px",
            background: T.bgOrangeLight, borderRadius: T.rCard,
          }}>
            <span style={{ fontSize: 15, color: T.textDark, fontWeight: 500 }}>Есть ТЗ?</span>{" "}
            <button style={{
              background: "none", border: "none", color: T.primary,
              fontSize: 15, fontWeight: 700, cursor: "pointer",
              textDecoration: "underline", textUnderlineOffset: 3,
            }}>Отправить на расчёт →</button>
          </div>
        </div>
      </section>

      {/* ═══ 04 / КАК РАБОТАЕМ ═══ */}
      <section style={{ background: T.bgPage, padding: "60px 0" }}>
        <div style={{ ...container, display: "flex", gap: 48, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 340px" }}>
            <SectionHead
              label="Как работаем"
              title="Полный цикл — от заявки до передачи документов"
              subtitle="Вы передаёте ТЗ или спецификацию — мы берём всё остальное на себя."
            />
            <div style={{
              background: T.bgOrangeLight, borderRadius: T.rBlock,
              padding: "22px 24px",
            }}>
              <div style={{
                fontSize: 18, fontWeight: 700, color: T.primary,
                fontFamily: "'Montserrat', sans-serif", marginBottom: 8,
              }}>КП за 24–48 часов</div>
              <p style={{ fontSize: 14, color: T.textBody, lineHeight: 1.6, marginBottom: 16 }}>
                Отправьте ТЗ или спецификацию — подготовим расчёт по каждой позиции без задержек.
              </p>
              <Btn variant="primary" style={{ padding: "11px 20px" }}>Отправить ТЗ →</Btn>
            </div>
          </div>
          <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: 20 }}>
            <StepItem num={1} title="Получение заявки и анализ задачи" desc="Изучаем объект, сроки, бюджет, особенности закупки" />
            <StepItem num={2} title="Работа с ТЗ или формирование спецификации" desc="Разбираем документацию или помогаем сформировать с нуля" />
            <StepItem num={3} title="Подготовка КП — 24–48 часов" desc="Коммерческое предложение с ценами, сроками, характеристиками" accent />
            <StepItem num={4} title="Согласование и заключение договора" desc="Состав поставки, этапы, условия оплаты" />
            <StepItem num={5} title="Производство и комплектация" desc="Собственное и контрактное производство под ТЗ" />
            <StepItem num={6} title="Логистика и поставка на объект" desc="58+ регионов, включая удалённые и труднодоступные" />
            <StepItem num={7} title="Монтаж и ввод оборудования" desc="При необходимости — монтаж силами нашей команды" />
            <StepItem num={8} title="Передача закрывающих документов" desc="Акты, накладные, гарантии, сертификаты — полный комплект" />
          </div>
        </div>
      </section>

      {/* ═══ 05 / ТЕНДЕРЫ И 44-ФЗ ═══ */}
      <section style={{ background: T.bgGreenLight, padding: "60px 0" }}>
        <div style={container}>
          <SectionHead
            title="Работаем в рамках 44-ФЗ и 223-ФЗ"
            subtitle="Понимаем логику госзакупок. Помогаем пройти весь путь — от ТЗ до закрытия поставки."
          />
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {[
              {
                title: "Что делаем в рамках тендеров",
                items: [
                  "Подбор оборудования под техническое задание",
                  "Формирование спецификаций под конкурсную документацию",
                  "Подготовка коммерческих предложений для тендеров",
                  "Помощь в написании технического задания",
                  "Полный пакет закрывающих документов",
                  "Сопровождение закупки на всех этапах",
                ],
              },
              {
                title: "Производство и возможности",
                items: [
                  "Собственное и контрактное производство под ТЗ",
                  "Нестандартные размеры и решения",
                  "Комплектация крупных объектов и сетевых поставок",
                  "Поставка в удалённые и региональные объекты",
                  "Сжатые сроки при ограниченной логистике",
                  "Работа с проектами любой сложности",
                ],
              },
            ].map((col) => (
              <div key={col.title} style={{
                flex: "1 1 300px", padding: "24px",
                background: T.bgPage, borderRadius: T.rCard,
                border: `1px solid ${T.borderLight}`,
              }}>
                <h3 style={{
                  fontSize: 18, fontWeight: 700, color: T.textDark,
                  fontFamily: "'Montserrat', sans-serif", marginBottom: 20,
                }}>{col.title}</h3>
                {col.items.map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12 }}>
                    <span style={{ color: T.secondary, fontSize: 15, marginTop: 1, flexShrink: 0, lineHeight: 1 }}>✓</span>
                    <span style={{ fontSize: 14, color: T.textBody, lineHeight: 1.55 }}>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 06 / ПРЕИМУЩЕСТВА ═══ */}
      <section style={{ background: T.bgPage, padding: "60px 0" }}>
        <div style={container}>
          <SectionHead center title="Почему с нами работают" />
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <AdvantageCard icon="📋" title="Понимаем логику госзакупок" desc="Знаем, как устроена документация по 44-ФЗ и 223-ФЗ. Не нужно объяснять с нуля — работаем в системе." />
            <AdvantageCard icon="📐" title="Работаем строго по ТЗ" desc="Поставляем то, что прописано. Без замен и отступлений от спецификации без согласования." />
            <AdvantageCard icon="🔗" title="Закрываем поставку без разрывов" desc="От первой позиции до последней. Комплектность — наша ответственность, не ваша." />
            <AdvantageCard icon="📦" title="Полный пакет документов" desc="Акты, накладные, сертификаты, гарантии. Всё для закрытия объекта и отчётности." />
            <AdvantageCard icon="⚡" title="КП за 24–48 часов" desc="Быстрый расчёт по вашему ТЗ или спецификации. Не ждёте неделями — решение быстро." />
            <AdvantageCard icon="💰" title="Решения под бюджет" desc="Собственное производство позволяет предложить конкурентные цены без потери качества." />
          </div>
        </div>
      </section>

      {/* ═══ 07 / ГЕОГРАФИЯ ═══ */}
      <section style={{ background: T.gradGreen, padding: "60px 0" }}>
        <div style={container}>
          <SectionHead
            light
            title="Поставляем туда, куда другие не едут"
            subtitle="Работаем по всей России — включая удалённые регионы, объекты с ограниченной логистикой и сжатыми сроками."
          />
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 16,
          }}>
            {[
              { val: "58+", lbl: "регионов поставки" },
              { val: "500к", lbl: "минимальный объект" },
              { val: "∞", lbl: "без ограничений по сложности" },
              { val: "8", lbl: "шагов до сдачи объекта" },
            ].map((s, i) => (
              <div key={i} style={{
                padding: "24px 20px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: T.rBlock,
              }}>
                <div style={{
                  fontSize: 34, fontWeight: 700, color: T.active,
                  fontFamily: "'Montserrat', sans-serif",
                }}>{s.val}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 6 }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 08 / ФОРМА ═══ */}
      <section style={{ background: T.bgCream, padding: "60px 0" }}>
        <div style={{ ...container, maxWidth: 660 }}>
          <SectionHead
            center
            title="Получите КП под ваш объект за 24–48 часов"
            subtitle="Заполните заявку — подготовим расчёт стоимости и комплект оборудования под ваш проект или техническое задание."
          />

          <div style={{
            background: T.bgPage, padding: "28px 24px",
            borderRadius: T.rBlock, border: `1px solid ${T.borderLight}`,
            textAlign: "left",
          }}>
            <div style={{ display: "flex", gap: 14, marginBottom: 16, flexWrap: "wrap" }}>
              <input placeholder="Ваше имя" style={{
                flex: "1 1 200px", padding: "12px 18px",
                borderRadius: T.rInput, border: `1px solid ${T.borderInput}`,
                fontSize: 16, fontFamily: "'Roboto', sans-serif",
              }} />
              <input placeholder="+7 (___) ___-__-__" style={{
                flex: "1 1 200px", padding: "12px 18px",
                borderRadius: T.rInput, border: `1px solid ${T.borderInput}`,
                fontSize: 16, fontFamily: "'Roboto', sans-serif",
              }} />
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.textDark, marginBottom: 8 }}>Тип объекта</div>
              <ChipGroup
                options={["Школа", "Детский сад", "Техникум / СПО", "Генподряд", "Другое"]}
                selected={objectType} onSelect={setObjectType}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.textDark, marginBottom: 8 }}>Тип закупки</div>
              <ChipGroup
                options={["44-ФЗ", "223-ФЗ", "Прямой договор"]}
                selected={purchaseType} onSelect={setPurchaseType}
              />
            </div>

            <input placeholder="Бюджет (опционально), например от 2 000 000 ₽" style={{
              width: "100%", padding: "12px 18px",
              borderRadius: T.rInput, border: `1px solid ${T.borderInput}`,
              fontSize: 16, fontFamily: "'Roboto', sans-serif",
              marginBottom: 16,
            }} />

            <textarea placeholder="Опишите объект или вставьте ссылку на документацию" rows={3} style={{
              width: "100%", padding: "12px 18px",
              borderRadius: T.rInput, border: `1px solid ${T.borderInput}`,
              fontSize: 16, fontFamily: "'Roboto', sans-serif",
              resize: "vertical", marginBottom: 20,
            }} />

            <button style={{
              width: "100%", padding: "18.5px 27.5px",
              borderRadius: T.rBtn,
              background: T.primary, color: T.textWhite,
              fontSize: 18, fontWeight: 600,
              fontFamily: "'Montserrat', sans-serif",
              border: "none", cursor: "pointer",
              transition: "background 0.25s",
            }}>
              Отправить заявку →
            </button>

            <p style={{
              fontSize: 13, color: T.textMuted,
              textAlign: "center", marginTop: 14, lineHeight: 1.5,
            }}>
              Работаем по договору. Документация предоставляется в полном объёме.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{ background: T.bgDark, padding: "60px 0" }}>
        <div style={{
          ...container, display: "flex",
          justifyContent: "space-between", flexWrap: "wrap", gap: 24,
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: T.gradOrange,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16, fontWeight: 800, color: T.textWhite,
                fontFamily: "'Montserrat', sans-serif",
              }}>R</div>
              <span style={{ fontSize: 16, fontWeight: 700, color: T.textWhite, fontFamily: "'Montserrat', sans-serif" }}>РиалТорг-Детям</span>
            </div>
            <p style={{ fontSize: 13, color: T.textMuted }}>© 2026 ООО «РиалТорг-Детям»</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <a href="tel:88002006004" style={{
              fontSize: 16, fontWeight: 700, color: T.textWhite,
              textDecoration: "none", fontFamily: "'Montserrat', sans-serif",
            }}>8 (800) 200-60-04</a>
            <p style={{ fontSize: 14, color: T.primary, marginTop: 6 }}>hello@rialtorg.ru</p>
            <p style={{ fontSize: 13, color: T.textMuted, marginTop: 4 }}>Челябинск, ул. Коммунальная, 24</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
