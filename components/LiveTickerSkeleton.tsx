/**
 * LiveTickerSkeleton — server-rendered placeholder shown while the
 * real LiveTicker JS bundle loads (Solution A: ssr:false approach).
 *
 * Matches the exact DOM structure and CSS classes of LiveTicker so
 * there is zero layout shift when the live component swaps in.
 */

import { TICKER_IDS, ITEM_MAP } from "@/lib/data";

const PLACEHOLDER_ITEMS = [...TICKER_IDS, ...TICKER_IDS];

export default function LiveTickerSkeleton() {
  return (
    <div className="ticker" aria-label="قیمت‌های زنده — در حال بارگذاری">
      <div className="ticker-lead">
        <span className="ticker-dot" aria-hidden="true" />
        <span>قیمت زنده · LIVE</span>
      </div>
      <div className="ticker-track-wrap">
        <div className="ticker-track">
          {PLACEHOLDER_ITEMS.map((id, i) => {
            const item = ITEM_MAP[id];
            if (!item) return null;
            return (
              <span key={i} className="ticker-item">
                <span className="ticker-name">{item.name}</span>
                {/* Static mid price — no random ch, so SSR is fully deterministic */}
                <span className="ticker-price" aria-hidden="true">
                  {/* intentionally blank — avoids showing stale price then flashing live price */}
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                </span>
                <span className="ticker-ch up" aria-hidden="true">
                  ▲ ۰.۰۰٪
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
