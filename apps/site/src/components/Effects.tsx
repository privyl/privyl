"use client";

import { useEffect } from "react";

/**
 * Small page-wide effects, in one place:
 * 1. Cards: a blue light follows the pointer (sets --mx / --my, read by .card::before).
 * 2. Timelines: the line fills as you scroll (sets --p and marks steps as "lit").
 *
 * Values are set with element.style.setProperty(), which the Content Security Policy allows
 * (it only blocks style="" attributes written in the HTML).
 */
export function Effects() {
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onPointer, { passive: true });

    let frame = 0;
    const updateTimelines = () => {
      frame = 0;
      for (const tl of document.querySelectorAll<HTMLElement>(".timeline")) {
        const r = tl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height));
        tl.style.setProperty("--p", p.toFixed(3));
        const steps = tl.querySelectorAll(".timeline-step");
        steps.forEach((s, i) => s.classList.toggle("lit", p >= i / steps.length + 0.02));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateTimelines);
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    updateTimelines();

    return () => {
      document.removeEventListener("pointermove", onPointer);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
