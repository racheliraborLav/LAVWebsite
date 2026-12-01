import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowUpRight } from "@/components/landing/Icons";
import s from "./inner.module.css";

/**
 * Layout for every inner page: the shared header, a dark green hero band, the page's own sections,
 * a closing "book a call" band and the shared footer.
 */
export function PageShell({
  active,
  eyebrow,
  title,
  titleStrong,
  lead,
  aside,
  children,
  cta = true,
}: {
  /** Header item to mark as current, e.g. "Services" */
  active?: string;
  eyebrow: string;
  title: string;
  /** Second half of the headline, shown in the heavier weight */
  titleStrong?: string;
  lead?: ReactNode;
  /** Optional content on the right of the hero, e.g. a link or short note */
  aside?: ReactNode;
  children: ReactNode;
  /** Show the closing "book a call" band (default true) */
  cta?: boolean;
}) {
  return (
    <>
      <Header active={active} />
      <main className={s.page}>
        <header className={s.hero}>
          <Image src="/landing/dots.png" alt="" width={1011} height={1126} className={s.heroDots} />
          <div className={`${s.wrap} ${s.heroInner}`}>
            <div className={`${s.heroCopy} ${s.onDark}`}>
              <p className={s.eyebrow}>{eyebrow}</p>
              <h1 className={s.h1}>
                {title} {titleStrong && <strong>{titleStrong}</strong>}
              </h1>
              {lead && <p className={s.heroLead}>{lead}</p>}
            </div>
            {aside && <div className={s.heroAside}>{aside}</div>}
          </div>
        </header>

        {children}

        {cta && <CallBand />}
      </main>
      <Footer />
    </>
  );
}

/** Closing band linking to the Home page contact form. */
export function CallBand() {
  return (
    <section className={s.cta}>
      <Image src="/landing/dots.png" alt="" width={1011} height={1126} className={s.ctaDots} />
      <div className={`${s.wrap} ${s.ctaInner}`}>
        <div className={`${s.ctaCopy} ${s.onDark}`}>
          <p className={s.eyebrow}>Contact us</p>
          <h2 className={s.h2}>
            Ready to put <strong>DataOps to work?</strong>
          </h2>
          <p>Book a free 30-minute strategy call and we will map out where automation pays off first.</p>
        </div>
        <Link href="/#contact" className={s.btnLight}>
          Book a free strategy call
          <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}

/** Section heading row: eyebrow and title on the left, an optional short lead on the right. */
export function SectionHead({
  eyebrow,
  title,
  titleStrong,
  lead,
}: {
  eyebrow: string;
  title: string;
  titleStrong?: string;
  lead?: ReactNode;
}) {
  return (
    <div className={s.sectionHead}>
      <div className={s.sectionTitle}>
        <p className={s.eyebrow}>{eyebrow}</p>
        <h2 className={s.h2}>
          {title} {titleStrong && <strong>{titleStrong}</strong>}
        </h2>
      </div>
      {lead && <p className={s.sectionLead}>{lead}</p>}
    </div>
  );
}
