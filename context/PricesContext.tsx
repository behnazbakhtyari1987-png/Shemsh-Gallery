"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { initPrices, tickPrices, PricesMap, PriceState } from "@/lib/data";

const PricesContext = createContext<PricesMap>({});

export function PricesProvider({ children }: { children: ReactNode }) {
  // initPrices() now returns ch:0 for every item, so SSR and the first
  // client render produce identical HTML — no hydration mismatch.
  const [prices, setPrices] = useState<PricesMap>(() => initPrices());

  useEffect(() => {
    // Runs only in the browser, after hydration is complete.
    // Seed realistic random ch values immediately so the UI looks live
    // from the very first paint (user won't see the brief ch:0 state).
    setPrices(prev => {
      const seeded: PricesMap = {};
      Object.keys(prev).forEach(id => {
        const cur: PriceState = prev[id];
        seeded[id] = { ...cur, ch: +(Math.random() * 1.6 - 0.4).toFixed(2) };
      });
      return seeded;
    });

    const id = setInterval(() => {
      setPrices(prev => tickPrices(prev));
    }, 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <PricesContext.Provider value={prices}>
      {children}
    </PricesContext.Provider>
  );
}

export function usePrices(): PricesMap {
  return useContext(PricesContext);
}
