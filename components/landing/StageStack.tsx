"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { STAGES } from "@/lib/landing";
import styles from "@/app/landing.module.css";

// Where the first card pins (just under the header) and how much of each covered card stays showing:
// just its label bar (51px, a little less once the card has shrunk).
const PIN_TOP = 86;
const PIN_STEP = 49;
// How much a card shrinks for each card that comes over it, and how far its body slides up under its bar.
const SHRINK = 0.025;
const SLIDE = 96;
// The body slides up over this much scrolling, starting a little after the card pins.
const SLIDE_DELAY = 50;
const SLIDE_SPAN = 150;

// The stage cards move like cohere.com's "Purpose-built AI solutions" deck. Each card pins under the header
// and the next slides up over it. As a card is covered, its body slides up under its bar and the card shrinks
// a little, both tied to the scroll position. The last card does not pin: it slides over the others, then the
// deck scrolls away with the cards still staggered. On small screens, short windows (see .stage in
// landing.module.css) and for reduced-motion users the cards simply stack.
export function StageStack() {
  const deck = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = Array.from(deck.current?.children ?? []) as HTMLElement[];
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const last = cards.length - 1;
    let frame = 0;

    // Pinned cards cannot leave the deck, so they would all line up on their bottom edges as it scrolls away.
    // Each earlier card reserves room below itself so it leaves PIN_STEP above the one after it, and the next
    // card's negative top margin cancels that room out in the layout.
    function layout() {
      const pinned = getComputedStyle(cards[0]).position === "sticky";
      const lastHeight = cards[last].offsetHeight;
      cards.forEach((card, i) => {
        const room = pinned && i < last ? lastHeight - card.offsetHeight + (last - i) * PIN_STEP : 0;
        card.style.marginBottom = `${room}px`;
        if (i < last) cards[i + 1].style.marginTop = `${-room}px`;
      });
      update();
    }

    function update() {
      frame = 0;
      const animate = motion.matches && getComputedStyle(cards[0]).position === "sticky";
      const gap = parseFloat(getComputedStyle(deck.current!).rowGap) || 0;
      // For each card after the first: how far it has scrolled since the card before it pinned.
      const travelled = cards.map((card, i) => {
        if (i === 0) return 0;
        const before = cards[i - 1];
        const start = PIN_TOP + (i - 1) * PIN_STEP + before.offsetHeight + gap;
        return start - card.getBoundingClientRect().top;
      });
      cards.forEach((card, i) => {
        if (!animate || i === last) {
          card.style.removeProperty("--shrink");
          card.style.removeProperty("--slide");
          return;
        }
        // The shrink builds up as each later card travels to its place (one full card's worth per card).
        let covered = 0;
        for (let j = i + 1; j <= last; j++) {
          const span = cards[j - 1].offsetHeight + gap - PIN_STEP;
          covered += Math.min(1, Math.max(0, travelled[j] / span));
        }
        const slide = Math.min(1, Math.max(0, (travelled[i + 1] - SLIDE_DELAY) / SLIDE_SPAN));
        card.style.setProperty("--shrink", (1 - covered * SHRINK).toFixed(4));
        card.style.setProperty("--slide", `${(-slide * SLIDE).toFixed(1)}px`);
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const resized = new ResizeObserver(layout);
    cards.forEach((card) => resized.observe(card));
    window.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", schedule);
    layout();
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div ref={deck} className={styles.stages}>
      {STAGES.map((stage, i) => (
        <div
          key={stage.label}
          className={`${styles.stage} ${styles[stage.tone]}`}
          style={i < STAGES.length - 1 ? { top: PIN_TOP + i * PIN_STEP } : undefined}
        >
          <div className={styles.stageBar}>
            <span>{stage.label}</span>
            <span>
              Stage {i + 1} of {STAGES.length}
            </span>
          </div>
          <div className={styles.stageBody}>
            <div className={styles.stageCopy}>
              <h3>
                {stage.title} <strong>{stage.titleStrong}</strong>
              </h3>
              <ul>
                {stage.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Link href={stage.href} className={styles.stageCta}>
                {stage.cta}
              </Link>
            </div>
            {stage.image ? (
              <div className={styles.stageImage}>
                <Image src={stage.image.src} alt={stage.image.alt} fill sizes="(max-width: 900px) 100vw, 560px" />
              </div>
            ) : (
              <div className={styles.stageVisual}>
                <Image src="/landing/dots.png" alt="" width={1011} height={1126} className={styles.stageDots} />
                <div className={styles.release}>
                  <div className={styles.releaseHead}>
                    <span>Release pipeline</span>
                    <span>Sales model v4.2</span>
                  </div>
                  <div className={styles.releaseRows}>
                    <div>
                      <span>Development</span>
                      <span>Tests passed</span>
                    </div>
                    <div>
                      <span>Test</span>
                      <span>Checks passed</span>
                    </div>
                    <div>
                      <strong>Production</strong>
                      <span>Live, no manual steps</span>
                    </div>
                  </div>
                  <p>Every change versioned, tested and traceable.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
