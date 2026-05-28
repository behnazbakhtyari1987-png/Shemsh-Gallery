/* ============================================================
   SHEMESH GALLERY — shared data, types & utilities
   ============================================================ */

export const FA_DIGITS = ["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"];

export const toFa = (n: number | string): string =>
  String(n).replace(/\d/g, d => FA_DIGITS[+d]);

export function fmt(n: number): string {
  const v = Math.round(n).toString();
  return toFa(v.replace(/\B(?=(\d{3})+(?!\d))/g, "٬"));
}

export function pct(n: number): string {
  const s = n > 0 ? "+" : n < 0 ? "-" : "";
  return s + toFa(Math.abs(n).toFixed(2)) + "٪";
}

export interface Item {
  id: string;
  cat: "coin" | "bar" | "melted" | "parsian";
  thumb: string;
  name: string;
  sku: string;
  weight: string;
  purity: string;
  mid: number;
  spread: number;
}

export const ITEMS: Item[] = [
  { id: "emami",  cat: "coin",    thumb: "coin",    name: "سکه تمام امامی",          sku: "SG-C-100", weight: "۸٫۱۳ گ",  purity: "۹۰۰",   mid: 183010000,  spread: 0.9 },
  { id: "bahar",  cat: "coin",    thumb: "coin",    name: "سکه تمام بهار آزادی",      sku: "SG-B-100", weight: "۸٫۱۳ گ",  purity: "۹۰۰",   mid: 178020000,  spread: 1.0 },
  { id: "half",   cat: "coin",    thumb: "coin",    name: "نیم سکه",                  sku: "SG-C-050", weight: "۴٫۰۶ گ",  purity: "۹۰۰",   mid: 94000000,   spread: 1.2 },
  { id: "quart",  cat: "coin",    thumb: "coin",    name: "ربع سکه",                  sku: "SG-C-025", weight: "۲٫۰۳ گ",  purity: "۹۰۰",   mid: 52500000,   spread: 1.5 },
  { id: "m18",    cat: "melted",  thumb: "melted",  name: "طلای ۱۸ عیار (هر گرم)",   sku: "SG-M-018", weight: "۱ گ",     purity: "۷۵۰",   mid: 18180000,   spread: 1.2 },
  { id: "p1g",    cat: "parsian", thumb: "parsian", name: "پارسیان ۱ گرم",            sku: "SG-P-010", weight: "۱ گ",     purity: "۹۹۹۹",  mid: 2243000,    spread: 1.6 },
  { id: "p05",    cat: "parsian", thumb: "parsian", name: "پارسیان ۰٫۵ گ",            sku: "SG-P-005", weight: "۰٫۵ گ",  purity: "۹۹۹۹",  mid: 1200000,    spread: 1.9 },
  { id: "b1g",    cat: "bar",     thumb: "bar",     name: "شمش طلا ۱ گرم",            sku: "SG-B-010", weight: "۱ گ",     purity: "۹۹۹٫۹", mid: 28930000,   spread: 1.4 },
  { id: "b2g5",   cat: "bar",     thumb: "bar",     name: "شمش طلا ۲٫۵ گرم",          sku: "SG-B-025", weight: "۲٫۵ گ",  purity: "۹۹۹٫۹", mid: 69120000,   spread: 1.4 },
  { id: "b5g",    cat: "bar",     thumb: "bar",     name: "شمش طلا ۵ گرم",            sku: "SG-B-050", weight: "۵ گ",     purity: "۹۹۹٫۹", mid: 138240000,  spread: 1.5 },
  { id: "b10g",   cat: "bar",     thumb: "bar",     name: "شمش طلا ۱۰ گرم",           sku: "SG-B-100", weight: "۱۰ گ",    purity: "۹۹۹٫۹", mid: 275720000,  spread: 1.6 },
  { id: "bhoz",   cat: "bar",     thumb: "bar",     name: "شمش نیم اونسی",            sku: "SG-B-HOZ", weight: "۱۴٫۱ گ", purity: "۹۹۹٫۹", mid: 421970000,  spread: 1.7 },
  { id: "b20g",   cat: "bar",     thumb: "bar",     name: "شمش طلا ۲۰ گرم",           sku: "SG-B-200", weight: "۲۰ گ",    purity: "۹۹۹٫۹", mid: 537600000,  spread: 1.7 },
  { id: "b1oz",   cat: "bar",     thumb: "bar",     name: "شمش ۱ اونسی",              sku: "SG-B-1OZ", weight: "۳۱٫۱ گ", purity: "۹۹۹٫۹", mid: 835180000,  spread: 1.8 },
  { id: "b50g",   cat: "bar",     thumb: "bar",     name: "شمش طلا ۵۰ گرم",           sku: "SG-B-500", weight: "۵۰ گ",    purity: "۹۹۹٫۹", mid: 1324800000, spread: 1.9 },
  { id: "b100g",  cat: "bar",     thumb: "bar",     name: "شمش طلا ۱۰۰ گرم",          sku: "SG-B-001", weight: "۱۰۰ گ",   purity: "۹۹۹٫۹", mid: 2641920000, spread: 2.0 },
];

export const ITEM_MAP = Object.fromEntries(ITEMS.map(x => [x.id, x])) as Record<string, Item>;

export interface PriceState {
  v: number;
  ch: number;
  prev: number;
}

export type PricesMap = Record<string, PriceState>;

export function initPrices(): PricesMap {
  const state: PricesMap = {};
  ITEMS.forEach(it => {
    // ch is deterministically 0 so SSR and first client render produce identical HTML.
    // PricesContext seeds realistic values inside useEffect (client-only) right after mount.
    state[it.id] = { v: it.mid, ch: 0, prev: it.mid };
  });
  return state;
}

export function tickPrices(prev: PricesMap): PricesMap {
  const next = { ...prev };
  ITEMS.forEach(it => {
    const drift = (Math.random() - 0.48) * 0.0012;
    next[it.id] = {
      prev: prev[it.id].v,
      v: Math.round(prev[it.id].v * (1 + drift)),
      ch: +(prev[it.id].ch + (Math.random() - 0.5) * 0.05).toFixed(2),
    };
  });
  return next;
}

export function sparkPath(seed: number, w = 100, h = 28): string {
  const pts: number[] = [];
  // Fully deterministic — multiple harmonics produce natural-looking variation without Math.random(),
  // so SSR and client hydration always produce identical SVG paths.
  for (let i = 0; i < 24; i++) {
    pts.push(
      Math.sin(i / 3.0 + seed) * 0.50 +
      Math.sin(i / 2.1 + seed * 1.7) * 0.20 +
      Math.cos(i / 4.3 + seed * 0.8) * 0.15
    );
  }
  const min = Math.min(...pts), max = Math.max(...pts), r = max - min || 1;
  return pts.map((v, i) => {
    const x = (i / (pts.length - 1)) * w;
    const y = h - ((v - min) / r) * h;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}

// IDs shown in the live ticker
export const TICKER_IDS = [
  "emami","bahar","half","quart","m18","p1g",
  "b1g","b2g5","b5g","b10g","bhoz","b20g","b1oz","b50g","b100g",
];

// IDs shown in the live prices table
export const LP_IDS = [...TICKER_IDS];

// IDs shown in featured products
export const FEAT_IDS = ["emami","bahar","half","quart","p1g","m18","b5g","b100g"];
