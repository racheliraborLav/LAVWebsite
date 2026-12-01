"use client";

import { useState } from "react";
import { DATAOPS } from "@/lib/landing";
import styles from "@/app/landing.module.css";

/** "DataOps, in plain terms": six practices, one open at a time; clicking the open one closes it. */
export function DataOpsAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className={`${styles.dops} ${styles.rv}`}>
      {DATAOPS.map((d, i) => {
        const isOpen = i === open;
        return (
          <div key={d.tech} className={styles.dopsItem}>
            <button
              type="button"
              className={styles.dopsBtn}
              aria-expanded={isOpen}
              aria-controls={`dops-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span className={styles.dopsNum}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.dopsText}>
                <span className={styles.dopsTech}>{d.tech}</span>
                <span className={styles.dopsHead}>{d.head}</span>
              </span>
              <span className={styles.dopsSign} aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div id={`dops-${i}`} className={`${styles.dopsPanel} ${styles.in}`}>
                <div className={styles.forBiz}>
                  <span>For the business</span>
                  <p>{d.business}</p>
                </div>
                <div className={styles.forTeam}>
                  <span>For your data team</span>
                  <p>{d.team}</p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
