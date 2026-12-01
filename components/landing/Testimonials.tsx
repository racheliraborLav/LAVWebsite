"use client";

import { useState } from "react";
import { TESTIMONIALS } from "@/lib/landing";
import styles from "@/app/landing.module.css";
import { ArrowLeft, ArrowRight } from "./Icons";

/** "Why leading teams trust LAV Systems": one quote at a time, cycling with the arrows. */
export function Testimonials() {
  const [i, setI] = useState(0);
  const n = TESTIMONIALS.length;
  const t = TESTIMONIALS[i];

  return (
    <div className={styles.proofBody}>
      <p className={styles.eyebrow}>
        <span className={styles.square} />
        Why leading teams trust LAV Systems
      </p>
      <div key={i} className={`${styles.quote} ${styles.in}`}>
        <blockquote>
          {t.quote} {t.quoteStrong && <strong>{t.quoteStrong}</strong>}
        </blockquote>
        <p className={styles.quoteBy}>
          <strong>{t.name}</strong>, {t.role}
          <br />
          <span>{t.company}</span>
        </p>
      </div>
      <div className={styles.arrows}>
        <button type="button" className={styles.roundDark} aria-label="Previous testimonial" onClick={() => setI((i + n - 1) % n)}>
          <ArrowLeft />
        </button>
        <button type="button" className={styles.roundDark} aria-label="Next testimonial" onClick={() => setI((i + 1) % n)}>
          <ArrowRight />
        </button>
        <span className={styles.count} aria-live="polite">
          {i + 1} / {n}
        </span>
      </div>
    </div>
  );
}
