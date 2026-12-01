import Image from "next/image";
import Link from "next/link";
import { STAGES } from "@/lib/landing";
import { PageShell, SectionHead } from "./inner/PageShell";
import s from "./inner/inner.module.css";

export type Service = {
  /** Position in the three-stage journey shown on the Home page (0, 1 or 2) */
  stage: number;
  title: string;
  intro: string;
  points: { title: string; text: string }[];
};

export const SERVICES: Record<string, Service> = {
  advisory: {
    stage: 0,
    title: "DataOps Advisory & Strategy",
    intro:
      "At LAV Systems, we combine deep DataOps expertise with real-world implementation experience to help organizations modernize and govern their analytics operations. We take the time to understand your data environment, business goals, and technical realities, then design tailored DataOps frameworks that align strategy with execution. Our advisory approach ensures every process, from data architecture to deployment, operates with structure, efficiency, and long-term sustainability.",
    points: [
      {
        title: "Data Platform Performance Health Check:",
        text: "Over time, workspaces multiply, reports duplicate, and costs rise. We streamline environments, reduce redundancy, and set you up with governance that lasts.",
      },
      {
        title: "Extensive Reporting and Architecture (Comprehensive data architecture and reporting framework):",
        text: "We design reporting frameworks and a comprehensive data architecture that integrate your data sources, ensure consistent reporting, and enable traceable insight delivery.",
      },
      {
        title: "Data Governance:",
        text: "Governance is built into everything we do. We establish policies, standards, and frameworks that define how data is created, named, versioned, and accessed across your organization. Our approach ensures your analytics remain auditable, secure, and aligned with regulatory and organizational compliance requirements.",
      },
      {
        title: "Master Data Management:",
        text: "We help businesses gain control over their critical data entities through centralized master data management practices. Our approach improves data consistency across systems, reduces duplication, and enables unified reporting and analysis across the enterprise.",
      },
    ],
  },
  delivery: {
    stage: 1,
    title: "DataOps Delivery",
    intro:
      "Our DataOps Delivery service builds the operational backbone of your analytics ecosystem, integrating automation, governance, and collaboration into every stage of data delivery. We design and implement reliable, traceable pipelines that connect business, analytics, and engineering teams, enabling faster deployments, higher data quality, and fully governed environments across development, test, and production.",
    points: [
      {
        title: "Collaborative business, analytics and engineering environment:",
        text: "We design and implement pipelines for analytics teams. Whether starting from scratch or enhancing what you have, we build processes that support agile delivery across dev, test and production environments.",
      },
      {
        title: "Automated CI/CD workflows:",
        text: "No more manual deployments. Our pipelines ensure every dataset, report, and model moves seamlessly from development to production with full traceability.",
      },
      {
        title: "Inbuilt data quality reporting:",
        text: "Our frameworks include automated data quality monitoring that flags refresh issues, inconsistencies, and failed transformations. This proactive observability ensures that teams detect and resolve data issues before they impact decision-making.",
      },
      {
        title: "API driven cloud model integration:",
        text: "Enable seamless connectivity across your analytics ecosystem with API-driven cloud integrations that automate synchronization, improve scalability, and eliminate manual interventions.",
      },
    ],
  },
  managed: {
    stage: 2,
    title: "Support/Managed Data Services:",
    intro:
      "Our Managed Data Services provide ongoing operational support for organizations that require consistent oversight, governance, and delivery continuity across their analytics landscape. Using the SFIA framework, we embed skilled professionals directly into your teams to maintain performance, accountability, and alignment with enterprise objectives. This model ensures that your analytics operations remain reliable, well-governed, and continuously improving long after initial deployment.",
    points: [
      {
        title: "Embedded Expertise:",
        text: "We deliver long-term value through embedded expertise, integrating seamlessly with your in-house teams to sustain project momentum and technical precision. By aligning with the SFIA, our services establish clear responsibilities, role definitions, and governance structures that promote accountability and measurable outcomes.",
      },
      {
        title: "Specialised Roles:",
        text: "Our managed service teams are built with the right mix of technical and operational experts, including Scrum Masters, DAX Developers, DevOps engineers, Data Modelling Specialists, and Cost Analysts. Each professional brings domain-specific knowledge to ensure your data operations remain efficient, compliant, and strategically aligned.",
      },
      {
        title: "Sustained Delivery:",
        text: "We provide continuous oversight, backlog management, and performance optimisation to keep analytics projects on track. Through proactive monitoring and regular governance reviews, we help organizations maintain stable, high-performing data environments that adapt to evolving business needs.",
      },
    ],
  },
};

export function ServicePage({ service }: { service: Service }) {
  const stage = STAGES[service.stage];
  const others = Object.values(SERVICES).filter((x) => x.stage !== service.stage);

  return (
    <PageShell
      active="Services"
      eyebrow={`Stage ${service.stage + 1} of ${STAGES.length} / ${service.title.replace(/:$/, "")}`}
      title={stage.title}
      titleStrong={stage.titleStrong}
      lead={stage.points.join(" · ")}
    >
      <section className={s.section}>
        <div className={`${s.wrap} ${s.split}`}>
          <div className={s.splitSide}>
            <p className={s.eyebrow}>Overview</p>
            <h2 className={s.h2}>{service.title.replace(/:$/, "")}</h2>
            <p className={s.muted}>{service.intro}</p>
          </div>
          <div className={s.splitMain}>
            {stage.image ? (
              <div className={s.photo} style={{ aspectRatio: "4 / 3" }}>
                <Image src={stage.image.src} alt={stage.image.alt} fill sizes="(max-width: 900px) 100vw, 700px" />
              </div>
            ) : (
              <div className={s.pending}>
                <strong>Photo to come</strong>
                <span>Add an image for this service in components/ServicePage.tsx.</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.mint}`}>
        <div className={s.wrap}>
          <SectionHead eyebrow="What is included" title="How we deliver it," titleStrong="step by step." />
          <ol className={s.rows}>
            {service.points.map((p, i) => (
              <li key={p.title} className={s.row} style={{ listStyle: "none" }}>
                <span className={s.rowNum}>{String(i + 1).padStart(2, "0")}</span>
                <div className={s.rowBody}>
                  <h3 className={s.rowTitle}>{p.title.replace(/:$/, "")}</h3>
                  <p className={s.rowText}>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <SectionHead eyebrow="The other stages" title="Start wherever you are today," titleStrong="and grow from there." />
          <div className={s.grid2}>
            {others.map((o) => {
              const st = STAGES[o.stage];
              return (
                <Link key={o.title} href={st.href} className={s.card}>
                  <span className={s.cardNum}>Stage {o.stage + 1}</span>
                  <h3 className={s.h3}>{o.title.replace(/:$/, "")}</h3>
                  <p className={s.cardText}>
                    {st.title} {st.titleStrong}
                  </p>
                  <span className={s.cardMore}>{st.cta} →</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
