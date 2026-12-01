import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, SectionHead } from "@/components/inner/PageShell";
import { INDUSTRIES } from "@/lib/landing";
import s from "@/components/inner/inner.module.css";

export const metadata: Metadata = { title: "Who we serve" };

const GROUPS = [
  {
    id: "analytics-engineers",
    title: "Analytics Engineers",
    lines: [
      "We help analytics engineers accelerate delivery through tested CI/CD workflows and automated pipelines that eliminate manual deployments.",
      "Our DataOps frameworks standardize processes across dev, test, and production, making environment promotion effortless and fully traceable.",
      "With LAV Systems, engineers spend less time managing deployments and more time building scalable, production-ready data products.",
    ],
  },
  {
    id: "bi-developers",
    title: "BI Developers",
    lines: [
      "For BI developers, we simplify the entire lifecycle, from report creation to deployment.",
      "Our solutions improve version control, consistency, and governance within tools like Power BI and Fabric, ensuring that every release is efficient, secure, and fully documented.",
      "By reducing friction and dependency on manual steps, we help BI teams deliver insights faster while maintaining full control over their analytics landscape.",
    ],
  },
  {
    id: "data-product-owners",
    title: "Data Product Owners",
    lines: [
      "We give data product owners the governance visibility and cost accountability needed to manage analytics as a business asset.",
      "Our frameworks provide clear oversight into data pipelines, resource usage, and deployment schedules, allowing owners to make informed decisions and maintain compliance.",
      "With LAV Systems, product owners gain transparency, control, and confidence across every stage of the analytics lifecycle.",
    ],
  },
  {
    id: "data-leaders",
    title: "Data Leaders",
    lines: [
      "For heads of data, analytics directors, and chief data officers, we enable sustainable, scalable analytics operations that align with enterprise governance and compliance standards.",
      "We design DataOps strategies that balance agility with control, giving leaders the structure to scale analytics confidently while reducing operational risk and cloud waste.",
      "With LAV Systems as a partner, data leaders can move from fragmented, reactive reporting to a governed, forward-looking analytics capability that drives strategic outcomes.",
    ],
  },
];

export default function Page() {
  return (
    <PageShell
      active="Who we serve"
      eyebrow="Who we serve"
      title="Built for the people who"
      titleStrong="build, run and rely on data."
      lead="At LAV Systems, we work with both technical and leadership roles across the analytics value chain, helping them build, automate and govern modern data environments."
    >
      <section className={s.section}>
        <div className={s.wrap}>
          <SectionHead
            eyebrow="The roles we work with"
            title="Our frameworks help teams move faster,"
            titleStrong="with precision."
            lead="Every role gets something different from DataOps. Here is what changes for each of them."
          />
          <div className={s.grid2}>
            {GROUPS.map((g, i) => (
              <article key={g.id} id={g.id} className={s.card}>
                <span className={s.cardNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={s.h3}>{g.title}</h3>
                {g.lines.map((line) => (
                  <p key={line} className={s.cardText}>
                    {line}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.mint}`}>
        <div className={s.wrap}>
          <SectionHead
            eyebrow="Industries"
            title="Built for industries where"
            titleStrong="data has to be right."
            lead="We work across regulated and fast-moving sectors."
          />
          <div className={s.grid}>
            {INDUSTRIES.map((ind) => (
              <Link key={ind.title} href="/#industries" className={s.card}>
                <h3 className={s.h3}>{ind.title}</h3>
                <p className={s.cardText}>{ind.text}</p>
                <span className={s.cardMore}>See on the home page →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
