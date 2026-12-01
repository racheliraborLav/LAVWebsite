import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/inner/PageShell";
import s from "@/components/inner/inner.module.css";

export const metadata: Metadata = { title: "Webinars" };

// The wireframe's Webinar page is empty, so this shows an honest "nothing scheduled yet" state.
export default function Page() {
  return (
    <PageShell
      active="Resources"
      eyebrow="Resources / Webinars"
      title="Live sessions on"
      titleStrong="DataOps in practice."
      lead="Walkthroughs of CI/CD for data, governance and observability, with time for your questions."
    >
      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.pending}>
            <strong>No webinars are scheduled yet.</strong>
            <span>New sessions will be listed here. In the meantime, read the latest from the blog.</span>
            <Link href="/blog" className={s.textLink}>
              Go to the blog →
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
