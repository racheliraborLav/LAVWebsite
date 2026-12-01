import Image from "next/image";
import Link from "next/link";
import { FOOTER_COLUMNS } from "@/lib/landing";
import styles from "./chrome.module.css";

/** Footer from the redesign, used on every page. `variant` is kept for older pages and no longer changes anything. */
export function Footer({}: { variant?: "home" | "inner" }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <Image src="/landing/logo-white.png" alt="LAV Systems" width={640} height={136} />
            <p>Trusted data processes, delivered with DataOps automation.</p>
          </div>
          <nav className={styles.footerCols} aria-label="Footer">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className={styles.footerCol}>
                <h2>{col.heading}</h2>
                {col.links.map((link) => (
                  <Link key={link.label} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <span>LAV Systems © 2026</span>
          {/* The privacy and terms pages do not exist yet; point these links at them once written. */}
          <span className={styles.legal}>
            <Link href="#">Privacy policy</Link>
            <Link href="#">Terms of use</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
