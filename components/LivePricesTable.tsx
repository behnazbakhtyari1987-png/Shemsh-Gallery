"use client";

import { useState, useEffect, useMemo } from "react";
import { usePrices } from "@/context/PricesContext";
import { ITEM_MAP, LP_IDS, fmt, pct, toFa, sparkPath } from "@/lib/data";

export default function LivePricesTable() {
  const prices = usePrices();
  const [ago, setAgo] = useState(0);

  // Reset ago counter every time prices tick (2.5s)
  useEffect(() => { setAgo(0); }, [prices]);

  // Count up seconds since last update
  useEffect(() => {
    const id = setInterval(() => setAgo(prev => prev + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Compute sparklines once per mount (stable random shapes)
  const sparks = useMemo(
    () => LP_IDS.map((_, i) => sparkPath(i * 1.7)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const ArrowLeft = () => (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" style={{ transform: "scaleX(-1)" }}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );

  return (
    <section id="prices" className="lp-section">
      <div className="container">
        <div className="sec-head">
          <div className="sec-head-row">
            <div>
              <div className="sec-eyebrow">قیمت لحظه‌ای</div>
              <h2>قیمت طلا و سکه، شفاف و آنی.</h2>
              <p>قیمت‌های بازار تهران، با محاسبه‌ی اسپرد. بدون لایه‌ی پنهان.</p>
            </div>
            <a href="#" className="sec-link">
              صفحه‌ی کامل قیمت‌ها
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ transform: "scaleX(-1)" }}>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        <div className="lp-card">
          {/* Table header */}
          <div className="lp-head">
            <div className="lp-head-l">
              <h3>بازار طلا و سکه</h3>
              <span className="lp-head-pill">
                <span className="ticker-dot" />
                بازار باز · تهران
              </span>
            </div>
            <div className="lp-head-r">
              <span>واحد: تومان (IRR)</span>
              <span>•</span>
              <span>بروزرسانی {toFa(ago)} ثانیه پیش</span>
            </div>
          </div>

          {/* Column labels */}
          <div className="lp-row lp-row-head">
            <div>محصول</div>
            <div>وزن</div>
            <div>عیار</div>
            <div>نمودار</div>
            <div>قیمت لحظه‌ای</div>
            <div>تغییر</div>
            <div />
          </div>

          {/* Rows */}
          {LP_IDS.map((id, idx) => {
            const item = ITEM_MAP[id];
            const state = prices[id];
            if (!item || !state) return null;
            const up = state.ch >= 0;
            const stroke = up ? "var(--up)" : "var(--down)";
            const thumbClass =
              item.thumb === "bar"     ? "lp-prod-thumb bar"    :
              item.thumb === "melted"  ? "lp-prod-thumb melted" :
              item.thumb === "parsian" ? "lp-prod-thumb parsian":
              "lp-prod-thumb";

            return (
              <div key={id} className="lp-row">
                {/* Product */}
                <div className="lp-prod">
                  <span className={thumbClass} aria-hidden="true" />
                  <div>
                    <div className="lp-prod-name">{item.name}</div>
                    <div className="lp-prod-sku">{item.sku}</div>
                  </div>
                </div>

                {/* Weight */}
                <div className="lp-mono">{item.weight}</div>

                {/* Purity */}
                <div className="lp-mono">{item.purity}</div>

                {/* Sparkline */}
                <div>
                  <svg width="100%" height="28" viewBox="0 0 100 28" preserveAspectRatio="none">
                    <path d={sparks[idx]} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* Price */}
                <div
                  className="lp-price"
                  style={{ color: state.v > state.prev ? "var(--up)" : state.v < state.prev ? "var(--down)" : undefined }}
                >
                  {fmt(state.v)}{" "}
                  <span style={{ fontSize: 10, color: "var(--grey-500)", fontWeight: 500 }}>ت</span>
                </div>

                {/* Change */}
                <div>
                  <span className={`lp-ch ${up ? "up" : "down"}`}>
                    {up ? "▲" : "▼"} {pct(state.ch)}
                  </span>
                </div>

                {/* Action */}
                <div>
                  <button className="lp-buy">
                    خرید <ArrowLeft />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
