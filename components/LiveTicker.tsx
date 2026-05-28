"use client";

import { usePrices } from "@/context/PricesContext";
import { TICKER_IDS, ITEM_MAP, fmt, pct } from "@/lib/data";

export default function LiveTicker() {
  const prices = usePrices();

  // Double the items for seamless marquee loop
  const allItems = [...TICKER_IDS, ...TICKER_IDS];

  return (
    <div className="ticker" aria-label="قیمت‌های زنده">
      <div className="ticker-lead">
        <span className="ticker-dot" aria-hidden="true" />
        <span>قیمت زنده · LIVE</span>
      </div>
      <div className="ticker-track-wrap">
        <div className="ticker-track">
          {allItems.map((id, i) => {
            const item = ITEM_MAP[id];
            const state = prices[id];
            if (!item || !state) return null;
            const up = state.ch >= 0;
            return (
              <span key={i} className="ticker-item">
                <span className="ticker-name">{item.name}</span>
                <span className="ticker-price">{fmt(state.v)}</span>
                <span className={`ticker-ch ${up ? "up" : "down"}`}>
                  {up ? "▲" : "▼"} {pct(state.ch)}
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
