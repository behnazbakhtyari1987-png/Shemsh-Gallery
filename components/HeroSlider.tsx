"use client";

import { useState, useEffect, useCallback } from "react";
import { usePrices } from "@/context/PricesContext";
import { fmt } from "@/lib/data";

const TOTAL = 3;
const INTERVAL = 6000;

/* ─── CSS coin art ─── */
function CoinStamp({ arc, label, year, icon }: { arc?: string; label?: string; year?: string; icon?: React.ReactNode }) {
  return (
    <div className="coin-stamp">
      {arc   && <div className="coin-stamp-arc">{arc}</div>}
      {icon  && <div className="coin-stamp-icon">{icon}</div>}
      {label && <div className="coin-stamp-label">{label}</div>}
      {year  && <div className="coin-stamp-year">{year}</div>}
    </div>
  );
}

const StarIcon = () => (
  <svg width="100%" height="100%" viewBox="0 0 60 60" fill="currentColor">
    <path d="M30 8 L36 24 L52 24 L40 34 L44 50 L30 40 L16 50 L20 34 L8 24 L24 24 Z" />
  </svg>
);
const TulipIcon = () => (
  <svg width="100%" height="100%" viewBox="0 0 60 60" fill="currentColor">
    <path d="M30 12 C20 12 16 22 18 32 C20 42 30 48 30 48 C30 48 40 42 42 32 C44 22 40 12 30 12 Z" />
  </svg>
);
const CrossIcon = () => (
  <svg width="100%" height="100%" viewBox="0 0 60 60" fill="currentColor">
    <circle cx="30" cy="30" r="14" fill="none" stroke="currentColor" strokeWidth="3" />
    <path d="M30 16 V44 M16 30 H44" stroke="currentColor" strokeWidth="3" />
  </svg>
);

/* ─── Background decorations ─── */
function HeroBg({ glowRight = false }: { glowRight?: boolean }) {
  return (
    <div className="hero-bg">
      <div
        className="hero-bg-glow"
        style={glowRight ? { insetInlineStart: "auto", insetInlineEnd: "-150px" } : undefined}
      />
      <div className="hero-bg-grid" />
      <div className="hero-bg-noise" />
    </div>
  );
}

/* ─── Slide 1: Coins ─── */
function SlideCoins({ price }: { price: number }) {
  return (
    <>
      <HeroBg />
      <div className="container">
        <div className="hero-slide-inner">
          <div className="hero-left">
            <div className="hero-eyebrow">
              <span className="ticker-dot" />
              بازار طلا و سکه ایران
            </div>
            <h1>
              دروازه‌ی امن سرمایه:<br />
              <span className="gold-text">مرجع تخصصی معاملات طلا و سکه.</span>
            </h1>
            <p className="lede">
              از سکه‌ی پارسیان ۰٫۱ گرم تا سکه‌ی تمام امامی و شمش‌های ۱ کیلویی.
              قیمت‌گذاری شفاف، تسویه‌ی آنی، گواهی اصالت برای هر قطعه.
            </p>
            <div className="hero-cta">
              <a href="#prices" className="btn btn-gold btn-lg">
                مشاهده قیمت لحظه‌ای
                <svg className="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ transform: "scaleX(-1)" }}>
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
              <a href="#cats" className="btn btn-outline-light btn-lg">کاوش محصولات</a>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-k">معاملات روزانه</div>
                <div className="hero-stat-v">۴٫۲ <span style={{ fontSize: 14, color: "rgba(255,255,255,.5)" }}>میلیارد ت</span></div>
              </div>
              <div>
                <div className="hero-stat-k">مشتریان فعال</div>
                <div className="hero-stat-v">۱۲۰٬۰۰۰+</div>
              </div>
              <div>
                <div className="hero-stat-k">امتیاز اعتماد</div>
                <div className="hero-stat-v">۴٫۹ / ۵</div>
              </div>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-coin-stack">
              <div className="coin c1">
                <CoinStamp arc="جمهوری اسلامی ایران" icon={<StarIcon />} label="سکه تمام" year="۱۴۰۴ · ۸٫۱۳ G" />
              </div>
              <div className="coin c2">
                <CoinStamp arc="بهار آزادی" icon={<TulipIcon />} label="نیم" year="۴٫۰۶ G" />
              </div>
              <div className="coin c3">
                <CoinStamp arc="امامی" icon={<CrossIcon />} label="ربع" />
              </div>
            </div>
            <div className="hero-spot-card">
              <div className="label">
                <span>سکه تمام امامی</span>
                <span className="ch">▲ ۰٫۴۲٪</span>
              </div>
              <div className="v">
                <span>{fmt(price)}</span>
                <span className="unit">تومان</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── Slide 2: Bars ─── */
function SlideBars({ price }: { price: number }) {
  return (
    <>
      <HeroBg glowRight />
      <div className="container">
        <div className="hero-slide-inner">
          <div className="hero-left">
            <div className="hero-eyebrow"><span className="ticker-dot" /> سرمایه‌گذاری بلندمدت</div>
            <h1>شمش طلا،<br /><span className="gold-text">با خلوص ۹۹۹٫۹.</span></h1>
            <p className="lede">شمش‌های استاندارد ایران، گواهی‌شده با خلوص ۹۹۹٫۹. از ۱ گرم تا ۱۰۰ گرم. هر قطعه با QR و گواهی blockchain.</p>
            <div className="hero-cta">
              <a href="#" className="btn btn-gold btn-lg">خرید شمش طلا</a>
              <a href="#" className="btn btn-outline-light btn-lg">راهنمای سرمایه‌گذاری</a>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-k">شمش ۱۰۰ گرم</div>
                <div className="hero-stat-v gold-text mono">{fmt(price)}</div>
              </div>
              <div>
                <div className="hero-stat-k">موجودی خزانه</div>
                <div className="hero-stat-v">۴٬۸۲۰ کیلو</div>
              </div>
              <div>
                <div className="hero-stat-k">شمش‌های موجود</div>
                <div className="hero-stat-v">۲۲ مدل</div>
              </div>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-bar-stack">
              <div className="bar b1">
                <div className="bar-stamp">
                  <div className="bar-brand">SHAMSH GALLERY</div>
                  <div className="bar-w">5g</div>
                  <div className="bar-fine">999.9 FINE GOLD</div>
                  <div className="bar-sku">SG-B-050 · TEHRAN</div>
                </div>
              </div>
              <div className="bar b2">
                <div className="bar-stamp">
                  <div className="bar-brand">SHAMSH</div>
                  <div className="bar-w">1g</div>
                  <div className="bar-fine">999.9</div>
                </div>
              </div>
              <div className="bar b3">
                <div className="bar-stamp">
                  <div className="bar-brand">SHAMSH</div>
                  <div className="bar-w">10g</div>
                  <div className="bar-fine">999.9</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── Slide 3: Melted ─── */
function SlideMelted({ price }: { price: number }) {
  return (
    <>
      <HeroBg />
      <div className="container">
        <div className="hero-slide-inner">
          <div className="hero-left">
            <div className="hero-eyebrow"><span className="ticker-dot" /> بازار آبشده</div>
            <h1>طلای آبشده،<br /><span className="gold-text">با عیار آزمایشگاهی.</span></h1>
            <p className="lede">آبشده‌ی ۱۸ عیار و ۹۹۵، با وزن و عیار تأیید‌شده‌ی آزمایشگاهی. قیمت بر اساس گرم طلای ۱۸ عیار بازار تهران.</p>
            <div className="hero-cta">
              <a href="#" className="btn btn-gold btn-lg">قیمت آبشده امروز</a>
              <a href="#" className="btn btn-outline-light btn-lg">آزمایشگاه عیارسنجی</a>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-k">طلای ۱۸ عیار</div>
                <div className="hero-stat-v gold-text mono">{fmt(price)}</div>
              </div>
              <div>
                <div className="hero-stat-k">آبشده ۹۹۵</div>
                <div className="hero-stat-v mono">۲۴٬۱۲۰٬۰۰۰</div>
              </div>
              <div>
                <div className="hero-stat-k">حداقل سفارش</div>
                <div className="hero-stat-v">۲ گرم</div>
              </div>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-melted">
              <div className="melted" />
              <div className="hero-melted-info">
                <div className="hero-melted-info-row">
                  <span className="hero-melted-info-k">عیار</span>
                  <span className="hero-melted-info-v">۹۹۵</span>
                </div>
                <div className="hero-melted-info-row">
                  <span className="hero-melted-info-k">وزن نمونه</span>
                  <span className="hero-melted-info-v">۱۰٫۵۲ گ</span>
                </div>
                <div className="hero-melted-info-row">
                  <span className="hero-melted-info-k">آزمایشگاه</span>
                  <span className="hero-melted-info-v">XRF-TEHRAN</span>
                </div>
                <div className="hero-melted-info-row">
                  <span className="hero-melted-info-k">قیمت گرم</span>
                  <span className="hero-melted-info-v">{fmt(price)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── Main slider ─── */
export default function HeroSlider() {
  const [idx, setIdx] = useState(0);
  const prices = usePrices();

  const emamiPrice = prices["emami"]?.v ?? 183010000;
  const barPrice   = prices["b100g"]?.v ?? 2641920000;
  const meltedPrice = prices["m18"]?.v  ?? 18180000;

  const goTo = useCallback((i: number) => {
    setIdx(((i % TOTAL) + TOTAL) % TOTAL);
  }, []);

  // auto-rotate
  useEffect(() => {
    const t = setInterval(() => setIdx(prev => (prev + 1) % TOTAL), INTERVAL);
    return () => clearInterval(t);
  }, []);

  const slides = [
    <SlideCoins  key={0} price={emamiPrice} />,
    <SlideBars   key={1} price={barPrice} />,
    <SlideMelted key={2} price={meltedPrice} />,
  ];

  return (
    <section className="hero">
      <div className="hero-stage">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`hero-slide${i === idx ? " is-active" : ""}`}
            data-slide={i}
            aria-hidden={i !== idx}
          >
            {/* Re-render content for the active slide */}
            {i === idx && slide}
          </div>
        ))}
      </div>

      {/* Arrows */}
      <div className="hero-arrows">
        <button className="hero-arrow" aria-label="قبلی" onClick={() => goTo(idx - 1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button className="hero-arrow" aria-label="بعدی" onClick={() => goTo(idx + 1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Dots */}
      <div className="hero-dots">
        {Array.from({ length: TOTAL }, (_, i) => (
          <button
            key={i}
            className={`hero-dot${i === idx ? " is-active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`اسلاید ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
