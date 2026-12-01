"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { INDUSTRIES } from "@/lib/landing";
import styles from "@/app/landing.module.css";
import { slide } from "./carousel";
import { ArrowLeft, ArrowRight } from "./Icons";

const TICKS = 22;

/** "Who we serve": full-width industry carousel with a tick progress bar and square arrow buttons. */
export function Industries() {
  const track = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);
  const [card, setCard] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    setTick(Math.round(p * (TICKS - 1)));
    setCard(Math.round(p * (INDUSTRIES.length - 1)));
  };

  return (
    <section id="industries" className={styles.industries}>
      <div className={`${styles.wrap} ${styles.wrapIncl}`}>
        <div className={styles.industriesHead}>
          <p className={styles.eyebrow}>
            <span className={styles.square} />
            Who we serve
          </p>
          <h2 className={styles.h2}>
            Built for industries where <strong>data has to be right.</strong>
          </h2>
        </div>
      </div>

      <div
        ref={track}
        className={`${styles.track} ${styles.industryTrack} ${styles.rv}`}
        tabIndex={0}
        role="group"
        aria-label="Industries"
        onScroll={onScroll}
      >
        {INDUSTRIES.map((ind) => (
          <article key={ind.title} className={styles.industry}>
            <Image src={ind.image} alt={ind.alt} fill sizes="(max-width: 1000px) 84vw, 860px" />
            <div className={styles.industryCap}>
              <h3>{ind.title}</h3>
              <p>{ind.text}</p>
              <Link href="/#contact">Learn more</Link>
            </div>
          </article>
        ))}
      </div>

      <div className={`${styles.wrap} ${styles.wrapIncl} ${styles.industriesFoot}`}>
        <span className={styles.footSpacer} aria-hidden="true" />
        <div className={styles.ticks} aria-hidden="true">
          {Array.from({ length: TICKS }, (_, i) => (
            <span key={i} className={i === tick ? styles.tickOn : styles.tick} />
          ))}
        </div>
        <div className={styles.arrows}>
          <span className={styles.srOnly} aria-live="polite">
            Industry {card + 1} of {INDUSTRIES.length}
          </span>
          <button type="button" className={styles.squareBtn} aria-label="Previous industry" onClick={() => slide(track, -1)}>
            <ArrowLeft size={22} stroke={1.4} />
          </button>
          <button type="button" className={styles.squareBtn} aria-label="Next industry" onClick={() => slide(track, 1)}>
            <ArrowRight size={22} stroke={1.4} />
          </button>
        </div>
      </div>
    </section>
  );
}
