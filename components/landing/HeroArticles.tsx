"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ARTICLES } from "@/lib/landing";
import styles from "@/app/landing.module.css";
import { slide } from "./carousel";
import { ArrowLeft, ArrowRight } from "./Icons";

/** "Latest from LAV": the small article carousel on the right of the hero. */
export function HeroArticles() {
  const track = useRef<HTMLDivElement>(null);

  return (
    <div id="articles" className={`${styles.heroArticles} ${styles.in} ${styles.d2}`}>
      <div className={styles.rowBetween}>
        <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>
          <span className={styles.squareLight} />
          Latest from LAV
        </p>
        <div className={styles.arrows}>
          <button type="button" className={styles.roundLight} aria-label="Previous article" onClick={() => slide(track, -1)}>
            <ArrowLeft />
          </button>
          <button type="button" className={styles.roundLight} aria-label="Next article" onClick={() => slide(track, 1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div ref={track} className={`${styles.track} ${styles.articleTrack}`} tabIndex={0} role="group" aria-label="Latest articles">
        {ARTICLES.map((a) => (
          <Link key={a.title} href="/blog" className={`${styles.articleCard} ${styles.card}`}>
            <Image src={a.image} alt={a.alt} width={1000} height={562} sizes="250px" />
            <span className={styles.articleBody}>
              <span className={styles.articleDate}>{a.date}</span>
              <span className={styles.articleTitle}>{a.title}</span>
              <span className={styles.articleMore}>Read article →</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
