import type { Metadata } from "next";
import { PageShell } from "@/components/inner/PageShell";
import s from "@/components/inner/inner.module.css";

export const metadata: Metadata = { title: "Technology" };

const TECH = [
  { id: "microsoft-azure-data-and-ai", title: "Microsoft Azure Data and AI" },
  { id: "databricks", title: "Databricks" },
  { id: "knime", title: "KNIME" },
  { id: "azure-devops", title: "Azure DevOps" },
  { id: "dbt", title: "DBT" },
];

// The wireframe marks every technology section "Content needed": the cards below say so plainly
// until the real write-ups are added.
export default function Page() {
  return (
    <PageShell
      active="Services"
      eyebrow="Technology"
      title="The platforms we automate,"
      titleStrong="govern and run."
      lead="We build on modern Microsoft and cloud technologies, so your teams keep the tools they know."
    >
      <section className={s.section}>
        <div className={`${s.wrap} ${s.grid}`}>
          {TECH.map((t, i) => (
            <article key={t.id} id={t.id} className={s.card}>
              <span className={s.cardNum}>{String(i + 1).padStart(2, "0")}</span>
              <h2 className={s.h3}>{t.title}</h2>
              <div className={s.pending}>
                <strong>Content to come</strong>
                <span>How LAV uses {t.title} for clients.</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
