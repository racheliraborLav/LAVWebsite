import type { Metadata } from "next";
import Image from "next/image";
import { PageShell, SectionHead } from "@/components/inner/PageShell";
import { STATS, TESTIMONIALS } from "@/lib/landing";
import s from "@/components/inner/inner.module.css";
import c from "./success.module.css";

export const metadata: Metadata = { title: "Customer Success" };

// The case studies and quote come from the existing site content; the stats are the design's
// own placeholders ([XX]) until real figures are supplied in lib/landing.ts.
const EBOOKS = [
  {
    title: "DataOps for Retail and CPG",
    challenge: "Fragmented Power BI estate with hundreds of unmanaged reports.",
    impact: "Rationalised workspaces, introduced DevOps pipelines, embedded Scrum Master and BA.",
    outcome: "40% reduction in report duplication, faster release cycles, cost visibility on Azure Fabric usage.",
  },
  {
    title: "DataOps for Financial Services: a CDAO’s guide",
    challenge: "Manual deployments lead to errors and downtime.",
    impact: "Implemented CI/CD pipelines and aligned environments to dev, test and production.",
    outcome: "Zero failed deployments in the first six months.",
  },
  {
    title: "What CI/CD means for data teams",
  },
];

export default function Page() {
  const quote = TESTIMONIALS[0];

  return (
    <PageShell
      active="Customer success"
      eyebrow="Customer success"
      title="Results our clients"
      titleStrong="can measure."
      lead="How data teams moved from manual releases to tested, governed pipelines with LAV Systems."
    >
      <section className={`${s.section} ${s.warm}`}>
        <div className={`${s.wrap} ${s.split}`}>
          <div className={`${s.splitSide} ${s.photo}`} style={{ aspectRatio: "4 / 3" }}>
            <Image src="/landing/proof-team.jpg" alt="A team of colleagues laughing together over coffee" fill sizes="400px" />
          </div>
          <div className={`${s.splitMain} ${c.quote}`}>
            <p className={s.eyebrow}>What clients say</p>
            <blockquote>
              {quote.quote} <strong>{quote.quoteStrong}</strong>
            </blockquote>
            <p>
              <strong>{quote.name}</strong>, {quote.role}
              <br />
              <span className={s.muted}>{quote.company}</span>
            </p>
          </div>
        </div>
        <div className={`${s.wrap} ${c.stats}`}>
          {STATS.map((st) => (
            <div key={st.label}>
              <div className={c.statValue}>{st.value}</div>
              <div className={s.muted}>{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="e-book" className={s.section}>
        <div className={s.wrap}>
          <SectionHead
            eyebrow="E-books"
            title="Field guides from"
            titleStrong="real engagements."
            lead="Each guide walks through the challenge, what we changed and the outcome."
          />
          <div className={s.grid}>
            {EBOOKS.map((e) => (
              <article key={e.title} className={s.card}>
                <div className={c.cover} aria-hidden="true">
                  <Image src="/landing/dots.png" alt="" width={1011} height={1126} className={c.coverDots} />
                  <span>{e.title}</span>
                </div>
                <h3 className={s.h3}>{e.title}</h3>
                {e.challenge ? (
                  <dl className={c.facts}>
                    <dt>The challenge</dt>
                    <dd>{e.challenge}</dd>
                    <dt>Our impact</dt>
                    <dd>{e.impact}</dd>
                    <dt>The outcome</dt>
                    <dd>{e.outcome}</dd>
                  </dl>
                ) : (
                  <div className={s.pending}>
                    <strong>Summary to come</strong>
                    <span>Add the challenge, impact and outcome for this guide.</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
