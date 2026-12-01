import type { RefObject } from "react";

/** Scroll a horizontal track by one card (card width plus the gap), in the given direction. */
export function slide(track: RefObject<HTMLElement | null>, dir: 1 | -1) {
  const el = track.current;
  if (!el) return;
  const card = el.firstElementChild as HTMLElement | null;
  const gap = parseFloat(getComputedStyle(el).columnGap) || 16;
  const step = card ? card.getBoundingClientRect().width + gap : 400;
  el.scrollBy({ left: dir * step, behavior: "smooth" });
}
