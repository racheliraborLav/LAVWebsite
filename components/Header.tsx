import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/landing";
import styles from "./chrome.module.css";

/**
 * Sticky dark green navigation bar from the redesign, used on every page.
 * `active` (optional) is the label of the section to mark as current, e.g. "Resources".
 * `variant` is kept so older pages that pass it still compile; it no longer changes anything.
 */
export function Header({ active }: { variant?: "overlay" | "solid"; active?: string }) {
  return (
    <div className={styles.bar}>
      <nav aria-label="Main" className={styles.nav}>
        <Link href="/" className={styles.brand} aria-label="LAV Systems home">
          <Image src="/landing/logo-white.png" alt="LAV Systems" width={640} height={136} priority />
        </Link>
        <div className={styles.links}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={styles.link}
              aria-current={link.label === active ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className={styles.cta}>
            Book a strategy call
          </Link>
        </div>
      </nav>
      <div className={styles.progress} aria-hidden="true" />
    </div>
  );
}
