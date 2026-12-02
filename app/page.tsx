import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroArticles } from "@/components/landing/HeroArticles";
import { DataOpsAccordion } from "@/components/landing/DataOpsAccordion";
import { Industries } from "@/components/landing/Industries";
import { Testimonials } from "@/components/landing/Testimonials";
import { StageStack } from "@/components/landing/StageStack";
import { ArrowDown, ArrowUpRight } from "@/components/landing/Icons";
import { ACE_NAV, ACE_PIPELINES, ACE_TABS, CALL_AGENDA, CLIENTS, STATS } from "@/lib/landing";
import styles from "./landing.module.css";

// The "Why leading teams trust LAV Systems" section is hidden until its quotes and stats are ready.
// Set this to true to show it again.
const SHOW_PROOF = false;

// Home page, built from the "LAV Systems landing page redesign" design (Main.dc.html).
// Words live in lib/landing.ts; this file is the layout.

export default function Home() {
  return (
    <>
      <Header />

      <main className={styles.page}>
        {/* Hero, with the latest articles and the client marquee */}
        <header id="top" className={styles.hero}>
          <Image src="/landing/hero-bg.jpg" alt="" fill priority sizes="100vw" className={styles.cover} />
          <div className={styles.heroShade} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={`${styles.eyebrow} ${styles.eyebrowLight} ${styles.in}`}>
                <span className={styles.squareLight} />
                DataOps automation for enterprise analytics
              </p>
              <h1 className={`${styles.h1} ${styles.in} ${styles.d1}`}>
                Data your business can trust, <strong>delivered on repeat.</strong>
              </h1>
              <p className={`${styles.heroLead} ${styles.in} ${styles.d2}`}>
                We plan, deploy and govern your analytics operations with automated CI/CD pipelines, version control
                and real-time observability.
              </p>
              <div className={`${styles.heroActions} ${styles.in} ${styles.d3}`}>
                <Link href="#contact" className={styles.btnWhite}>
                  Book a free strategy call
                  <ArrowUpRight />
                </Link>
                <Link href="#how" className={styles.linkWhite}>
                  See how it works
                </Link>
              </div>
            </div>
            <HeroArticles />
          </div>
          <div className={styles.trusted}>
            <div className={styles.trustedInner}>
              <p className={styles.trustedLabel}>Trusted by</p>
              <div className={styles.marqueeMask}>
                <div className={styles.marquee}>
                  {[0, 1].map((copy) => (
                    <div key={copy} className={styles.marqueeRow} aria-hidden={copy === 1 || undefined}>
                      {CLIENTS.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Why LAV, and DataOps in plain terms */}
        <section id="how" className={`${styles.wrap} ${styles.how}`}>
          <div className={`${styles.why} ${styles.rv}`}>
            <p className={`${styles.eyebrow} ${styles.whyLabel}`}>
              <span className={styles.square} />
              Why LAV
            </p>
            <div className={styles.whyBody}>
              <p className={styles.statement}>
                Software teams automated their releases years ago. <strong>Most data teams are still shipping by hand.</strong>{" "}
                <span>
                  We close that gap, so every number your business runs on is tested, versioned and trusted, every time it
                  changes.
                </span>
              </p>
              <Link href="#services" className={styles.textLink}>
                See how we work with you
                <ArrowDown />
              </Link>
            </div>
          </div>

          <div className={styles.plain}>
            <div className={`${styles.plainIntro} ${styles.rv}`}>
              <p className={styles.eyebrow}>
                <span className={styles.square} />
                DataOps, in plain terms
              </p>
              <h2 className={styles.h2small}>
                Software discipline, <strong>applied to your data.</strong>
              </h2>
              <p className={styles.muted}>
                DataOps brings the practices software teams use to ship code to the data your business runs on. Every
                practice pays off twice: once for the people who rely on the numbers, and once for the team that produces
                them.
              </p>
              <div className={styles.pills}>
                <span className={styles.pillBiz}>For the business</span>
                <span className={styles.pillTeam}>For your data team</span>
              </div>
            </div>
            <DataOpsAccordion />
          </div>
        </section>

        {/* How we work with you: three stacked stage cards */}
        <section id="services" className={styles.services}>
          <div className={`${styles.wrap} ${styles.servicesInner}`}>
            <div className={styles.sectionHead}>
              <div className={styles.sectionTitle}>
                <p className={styles.eyebrow}>
                  <span className={styles.square} />
                  How we work with you
                </p>
                <h2 className={styles.h2}>
                  From first health check <strong>to fully managed.</strong>
                </h2>
              </div>
              <p className={styles.sectionLead}>
                Start wherever you are today. Each stage stands on its own, and together they take you from diagnosis to a
                data platform that runs itself.
              </p>
            </div>

            <StageStack />
          </div>
        </section>

        {/* ACE platform */}
        <section id="ace" className={`${styles.wrap} ${styles.ace}`}>
          <div className={styles.sectionHead}>
            <div className={styles.sectionTitle}>
              <p className={styles.eyebrow}>
                <span className={styles.square} />
                Where it all comes together
              </p>
              <h2 className={styles.h2}>
                Every pipeline in one place. <strong>Every release under control.</strong>
              </h2>
            </div>
            <p className={styles.sectionLead}>
              Every stage runs through ACE: one place where your teams find, run and monitor the pipelines we build
              together, across Azure DevOps, Power BI and Microsoft Fabric.
            </p>
          </div>

          <div className={`${styles.aceFrame} ${styles.rv}`}>
            <Image src="/landing/ace-bg.jpg" alt="" fill sizes="(max-width: 1264px) 100vw, 1136px" className={styles.cover} />
            <div
              className={styles.aceApp}
              role="img"
              aria-label="The ACE platform showing company pipelines across Azure DevOps, Power BI and Microsoft Fabric"
            >
              <div className={styles.aceSide} aria-hidden="true">
                {ACE_NAV.map((item) => (
                  <div key={item} className={item === "Pipelines" ? styles.aceNavOn : styles.aceNav}>
                    {item}
                  </div>
                ))}
              </div>
              <div className={styles.aceMain} aria-hidden="true">
                <div className={styles.aceTop}>
                  <div className={styles.aceTitle}>Pipelines</div>
                  <div className={styles.aceNew}>+ New pipeline</div>
                </div>
                <div className={styles.aceTabs}>
                  {ACE_TABS.map((tab) => (
                    <span key={tab} className={tab === "Company pipelines" ? styles.aceTabOn : undefined}>
                      {tab}
                    </span>
                  ))}
                </div>
                <div className={styles.aceGrid}>
                  {ACE_PIPELINES.map((p) => (
                    <div key={p.title} className={styles.aceCard}>
                      <div className={styles.aceCardTitle}>{p.title}</div>
                      <div className={styles.aceCardText}>{p.text}</div>
                      <div className={styles.aceTags}>
                        {p.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Industries />

        {/* Customer success ("Why leading teams trust LAV Systems"): hidden for now, see SHOW_PROOF above. */}
        {SHOW_PROOF && (
          <section id="proof" className={styles.proof}>
            <div className={`${styles.wrap} ${styles.proofInner}`}>
              <div className={`${styles.proofImage} ${styles.rv}`}>
                <Image
                  src="/landing/proof-team.jpg"
                  alt="A team of colleagues laughing together over coffee"
                  fill
                  sizes="340px"
                />
              </div>
              <Testimonials />
            </div>
            <div className={`${styles.wrap} ${styles.statsWrap}`}>
              <div className={styles.stats}>
                {STATS.map((s) => (
                  <div key={s.label}>
                    <div className={styles.statValue}>{s.value}</div>
                    <div className={styles.statLabel}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Contact */}
        <section id="contact" className={styles.contact}>
          <Image src="/landing/dots.png" alt="" width={1011} height={1126} className={styles.contactDots} />
          <div className={`${styles.wrap} ${styles.contactInner}`}>
            <div className={styles.contactCopy}>
              <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>
                <span className={styles.squareLight} />
                Contact us
              </p>
              <h2 className={styles.h2contact}>
                Ready to put <strong>DataOps to work?</strong>
              </h2>
              <p className={styles.contactLead}>Book a free strategy call. In 30 minutes we will:</p>
              <ul className={styles.agenda}>
                {CALL_AGENDA.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className={styles.consultant}>
                <div className={styles.avatar} role="img" aria-label="Photo placeholder: portrait of Maryam Olaniyan">
                  Photo
                </div>
                <div>
                  <strong>You will speak with Maryam Olaniyan</strong>
                  <span>Data Consultant, LAV Systems</span>
                </div>
              </div>
              <div className={styles.contactLines}>
                <span>[YOUR PHONE]</span>
                <span>[YOUR EMAIL]</span>
              </div>
            </div>

            {/* Not connected to anything yet: wire it to your form handler or CRM. */}
            <form className={`${styles.form} ${styles.rv}`} action="#">
              <div className={styles.formRow}>
                <label className={styles.field}>
                  <span>Full name</span>
                  <input name="name" type="text" placeholder="e.g. Jane Smith" autoComplete="name" />
                </label>
                <label className={styles.field}>
                  <span>Business email</span>
                  <input name="email" type="email" placeholder="jane.smith@company.com" autoComplete="email" />
                </label>
              </div>
              <div className={styles.formRow}>
                <label className={styles.field}>
                  <span>Company</span>
                  <input name="company" type="text" placeholder="Company name" autoComplete="organization" />
                </label>
                <label className={styles.field}>
                  <span>Service of interest</span>
                  <select name="service" defaultValue="Advisory and strategy">
                    <option>Advisory and strategy</option>
                    <option>DataOps delivery</option>
                    <option>Managed data services</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
              </div>
              <label className={styles.field}>
                <span>How can we improve your data operations?</span>
                <textarea name="message" rows={4} placeholder="e.g. We want to reduce manual intervention" />
              </label>
              <label className={styles.consent}>
                <input name="consent" type="checkbox" />
                I agree to receive email communications from LAV Systems
              </label>
              <button type="button" className={styles.submit}>
                Book my strategy call
                <ArrowUpRight />
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
