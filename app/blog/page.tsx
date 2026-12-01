import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/inner/PageShell";
import { ARTICLES } from "@/lib/landing";
import s from "@/components/inner/inner.module.css";
import b from "./blog.module.css";

export const metadata: Metadata = { title: "Blog" };

// The articles are the three from the Home page (lib/landing.ts). The pages they open do not exist yet,
// so each card links back here until real article pages are added.
export default function Page() {
  const [featured, ...rest] = ARTICLES;

  return (
    <PageShell
      active="Resources"
      eyebrow="Resources / Blog"
      title="News and thinking"
      titleStrong="from LAV Systems."
      lead="Announcements, client stories and practical guides to running data like software."
    >
      <section className={s.section}>
        <div className={s.wrap}>
          <p className={s.eyebrow}>Most recent</p>
          <Link href="/blog" className={`${s.card} ${b.featured}`}>
            <div className={`${s.photo} ${b.featuredImage}`}>
              <Image src={featured.image} alt={featured.alt} fill sizes="(max-width: 900px) 100vw, 640px" priority />
            </div>
            <div className={b.featuredBody}>
              <span className={s.cardNum}>{featured.date}</span>
              <h2 className={s.h2}>{featured.title}</h2>
              <span className={s.cardMore}>Read article →</span>
            </div>
          </Link>

          <p className={`${s.eyebrow} ${b.allLabel}`}>All articles</p>
          <div className={s.grid}>
            {rest.map((a) => (
              <Link key={a.title} href="/blog" className={s.card}>
                <div className={s.photo} style={{ aspectRatio: "16 / 10" }}>
                  <Image src={a.image} alt={a.alt} fill sizes="(max-width: 900px) 100vw, 380px" />
                </div>
                <span className={s.cardNum}>{a.date}</span>
                <h3 className={s.h3}>{a.title}</h3>
                <span className={s.cardMore}>Read article →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
