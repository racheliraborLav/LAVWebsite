import type { Metadata } from "next";
import Image from "next/image";
import { PageShell, SectionHead } from "@/components/inner/PageShell";
import { ApplyForm, InterestForm } from "@/components/Forms";
import s from "@/components/inner/inner.module.css";
import a from "./about.module.css";

// About page, in the redesign's style. Anchors: #about, #our-expertise, #contact, #career.
export const metadata: Metadata = { title: "About" };

const GALLERY = [
  { src: "/landing/article-whiteboard.jpg", alt: "Two colleagues working through a diagram at a whiteboard" },
  { src: "/landing/stage-advisory.jpg", alt: "Colleagues reviewing a report on a laptop" },
  { src: "/landing/proof-team.jpg", alt: "A team of colleagues laughing together over coffee" },
  { src: "/landing/article-building.jpg", alt: "A modern glass office building against the sky" },
  { src: "/landing/article-notebook.jpg", alt: "Hands sketching a plan in a notebook beside a laptop" },
];

const CAPABILITIES = [
  { title: "DataOps framework design", text: "Building pipelines and governance models that scale." },
  { title: "Analytics automation", text: "Implementing CI/CD and version control for data teams." },
  {
    title: "Platform optimisation",
    text: "Managing Power BI and Fabric environments for efficiency and cost control.",
  },
  {
    title: "Advanced analytics enablement",
    text: "Empowering teams with predictive and self-service analytics capabilities.",
  },
];

const WHY = [
  {
    title: "Engineering-led culture",
    text: "Our teams are built around engineers and practitioners who thrive on precision, structure and continuous improvement. We apply the same discipline to our internal operations that we bring to our clients’ analytics delivery.",
  },
  {
    title: "Continuous learning",
    text: "We invest heavily in professional development through certifications, peer knowledge-sharing and exposure to diverse enterprise-scale data ecosystems.",
  },
  {
    title: "Global collaboration",
    text: "We operate in a distributed, high-trust environment, working with clients and colleagues across regions and time zones. Every engagement sharpens your ability to deliver value at a global standard.",
  },
  {
    title: "Flexible, high-impact projects",
    text: "From large-scale analytics governance programmes to CI/CD automation frameworks, our projects deliver measurable outcomes for industry-leading organisations across finance, healthcare and retail.",
  },
];

const OPEN_ROLES = ["Azure DevOps Engineer", "Cloud and Data Specialist", "Microsoft Fabric Consultant"];

export default function Page() {
  return (
    <PageShell
      active="About"
      eyebrow="About LAV Systems"
      title="Scaling data into smart,"
      titleStrong="governed business intelligence."
      lead="LAV Systems turns complex data into governed, scalable, high-performance analytics, helping organisations make faster, smarter decisions."
      cta={false}
    >
      {/* Photo strip */}
      <section className={a.gallery} aria-label="Life at LAV Systems">
        <div className={`${s.wrap} ${a.galleryRow}`}>
          {GALLERY.map((g, i) => (
            <div key={g.src} className={`${s.photo} ${i % 2 ? a.tall : a.short}`}>
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 900px) 45vw, 230px" />
            </div>
          ))}
        </div>
      </section>

      {/* About us and our mission */}
      <section id="about" className={s.section}>
        <div className={`${s.wrap} ${s.grid2}`}>
          <div className={a.statement}>
            <p className={s.eyebrow}>About us</p>
            <p className={a.big}>
              We turn complex data into governed, scalable, high-performance analytics, using{" "}
              <strong>Microsoft Fabric, Power BI, Azure DevOps, GitHub, KNIME, Databricks and dbt.</strong>
            </p>
          </div>
          <div className={a.statement}>
            <p className={s.eyebrow}>Our mission</p>
            <p className={a.big}>
              To help organisations build and sustain governed analytics ecosystems, where{" "}
              <strong>every data process is automated, traceable and aligned with business outcomes.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Our expertise */}
      <section id="our-expertise" className={`${s.section} ${s.mint}`}>
        <div className={s.wrap}>
          <SectionHead
            eyebrow="Our expertise"
            title="One governed ecosystem"
            titleStrong="in place of fragmented reports."
            lead="LAV Systems replaces fragmented, manual analytics with a unified, automated and governed ecosystem that scales seamlessly."
          />
          <div className={s.split}>
            <div className={`${s.splitSide} ${s.photo}`} style={{ aspectRatio: "4 / 5" }}>
              <Image
                src="/landing/stage-delivery.jpg"
                alt="An analyst mapping out a plan on a whiteboard, laptop balanced in one arm"
                fill
                sizes="400px"
              />
            </div>
            <ol className={`${s.splitMain} ${s.rows}`}>
              {CAPABILITIES.map((c, i) => (
                <li key={c.title} className={s.row} style={{ listStyle: "none" }}>
                  <span className={s.rowNum}>{String(i + 1).padStart(2, "0")}</span>
                  <div className={s.rowBody}>
                    <h3 className={s.rowTitle}>{c.title}</h3>
                    <p className={s.rowText}>{c.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={`${s.section} ${s.dark}`}>
        <div className={`${s.wrap} ${s.split}`}>
          <div className={`${s.splitSide} ${s.onDark}`}>
            <p className={s.eyebrow}>Contact us</p>
            <h2 className={s.h2}>
              Ready to transform <strong>your data landscape?</strong>
            </h2>
            <p className={a.onDarkText}>
              Connect with our specialist team to explore how we can deliver your next data initiative across DataOps
              governance, delivery, and support and managed services.
            </p>
            <ul className={a.lines}>
              <li>
                <a href="tel:+441234567890">+44 1234 567 890</a>
              </li>
              <li>
                <a href="mailto:contact@lavdata.com">contact@lavdata.com</a>
              </li>
            </ul>
          </div>
          <div className={s.splitMain}>
            <InterestForm />
          </div>
        </div>
      </section>

      {/* Careers */}
      <section id="career" className={`${s.section} ${s.warm}`}>
        <div className={s.wrap}>
          <SectionHead
            eyebrow="Work with us"
            title="Join a team building"
            titleStrong="the future of data operations."
            lead={`Open positions: ${OPEN_ROLES.join(", ")}.`}
          />
          <div className={s.grid}>
            {WHY.map((w, i) => (
              <article key={w.title} className={s.card}>
                <span className={s.cardNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={s.h3}>{w.title}</h3>
                <p className={s.cardText}>{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Write for us */}
      <section className={s.section}>
        <div className={`${s.wrap} ${s.split}`}>
          <div className={s.splitSide}>
            <p className={s.eyebrow}>Write for us</p>
            <h2 className={s.h2}>
              Share what you know <strong>about DataOps.</strong>
            </h2>
            <p className={s.muted}>
              We welcome contributions from data professionals, analytics engineers and thought leaders who share our
              passion for DataOps, data governance and modern analytics delivery. If you have insights, case studies or
              technical perspectives that advance the practice, we would love to feature your voice.
            </p>
          </div>
          <div className={`${s.splitMain} ${a.formWrap}`}>
            <ApplyForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
