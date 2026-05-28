"use client";

import { usePrices } from "@/context/PricesContext";
import { ITEM_MAP, FEAT_IDS, fmt, Item } from "@/lib/data";

/* ─── Visual art per category ─── */
function FeatArt({ item }: { item: Item }) {
  if (item.cat === "bar") {
    const w = item.weight.replace(/[^\d.]/g, "");
    return (
      <div className="bar" style={{ width: "75%", aspectRatio: "16/10", transform: "rotate(-3deg)" }}>
        <div className="bar-stamp">
          <div className="bar-brand">SHAMSH</div>
          <div className="bar-w">{w}g</div>
          <div className="bar-fine">999.9</div>
          <div className="bar-sku">{item.sku}</div>
        </div>
      </div>
    );
  }
  if (item.cat === "melted") {
    return <div className="melted" style={{ width: "65%", height: "55%" }} />;
  }
  if (item.cat === "parsian") {
    return (
      <div className="parsian-card" style={{ width: "65%", height: "80%" }}>
        <div className="coin">
          <div className="coin-stamp">
            <div className="coin-stamp-arc">پارسیان</div>
            <div className="coin-stamp-label">{item.weight}</div>
            <div className="coin-stamp-year">9999</div>
          </div>
        </div>
      </div>
    );
  }
  // emami / bahar / half / quart
  const isEmami = item.id === "emami" || item.id === "half" || item.id === "quart";
  const label = item.id === "half" ? "نیم" : item.id === "quart" ? "ربع" : "تمام";
  return (
    <div className="coin" style={{ width: "62%", aspectRatio: "1" }}>
      <div className="coin-stamp">
        <div className="coin-stamp-arc">{isEmami ? "امامی" : "بهار آزادی"}</div>
        <div className="coin-stamp-icon">
          <svg width="100%" height="100%" viewBox="0 0 60 60" fill="currentColor">
            <path d="M30 8 L36 24 L52 24 L40 34 L44 50 L30 40 L16 50 L20 34 L8 24 L24 24 Z" />
          </svg>
        </div>
        <div className="coin-stamp-label">{label}</div>
        <div className="coin-stamp-year">{item.weight}</div>
      </div>
    </div>
  );
}

function catLabel(cat: string) {
  return { coin: "سکه", parsian: "سکه پارسیان", melted: "طلای آبشده", bar: "شمش طلا" }[cat] ?? "";
}

function TagBadge({ index }: { index: number }) {
  if (index === 0) return <span className="feat-tag gold">پرفروش</span>;
  if (index === 4) return <span className="feat-tag">جدید</span>;
  if (index === 5) return <span className="feat-tag green">پیشنهاد ویژه</span>;
  return null;
}

const ArrowLeft = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" style={{ transform: "scaleX(-1)" }}>
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

export default function FeaturedProducts() {
  const prices = usePrices();

  return (
    <section className="feat-section">
      <div className="container">
        <div className="sec-head">
          <div className="sec-head-row">
            <div>
              <div className="sec-eyebrow">پرفروش‌ترین‌ها</div>
              <h2>منتخب این هفته.</h2>
              <p>محبوب‌ترین سکه‌ها و شمش‌های هفته — انتخاب مشتریان ما.</p>
            </div>
            <a href="#" className="sec-link">
              همه محصولات
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ transform: "scaleX(-1)" }}>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        <div className="feat-grid">
          {FEAT_IDS.map((id, i) => {
            const item = ITEM_MAP[id];
            const state = prices[id];
            if (!item || !state) return null;
            return (
              <article key={id} className="feat-card">
                <TagBadge index={i} />
                <button className="feat-tag heart" aria-label="افزودن به علاقه‌مندی">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
                <div className="feat-art">
                  <FeatArt item={item} />
                </div>
                <div className="feat-body">
                  <span className="feat-cat">{catLabel(item.cat)}</span>
                  <div className="feat-name">{item.name}</div>
                  <div className="feat-specs">
                    <span className="feat-spec">وزن: {item.weight}</span>
                    <span className="feat-spec">عیار: {item.purity}</span>
                  </div>
                  <div className="feat-price-row">
                    <div>
                      <div className="feat-price-l">قیمت لحظه‌ای</div>
                      <div className="feat-price">
                        {fmt(state.v)}<span className="unit">ت</span>
                      </div>
                    </div>
                    <button className="feat-buy">خرید <ArrowLeft /></button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
