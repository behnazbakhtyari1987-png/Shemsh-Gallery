"use client";

import { useEffect } from "react";

/**
 * Zero-render component — sets up IntersectionObserver scroll-reveal on mount.
 * Adds .reveal to key elements and then toggles .in when they enter the viewport.
 */
export default function RevealSetup() {
  useEffect(() => {
    const selectors = [
      ".sec-head",
      ".cat-card",
      ".feat-card",
      ".why-card",
      ".lp-card",
      ".promo",
      ".trust-item",
    ].join(", ");

    const els = document.querySelectorAll<Element>(selectors);
    els.forEach(el => el.classList.add("reveal"));

    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return null;
}
