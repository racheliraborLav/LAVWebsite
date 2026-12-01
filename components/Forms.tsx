"use client";

import { useState } from "react";
import { ArrowUpRight } from "./landing/Icons";
import f from "./forms.module.css";

// Neither form is connected to a backend yet: submitting only stops the page reloading.
// Wire `onSubmit` to your form handler or CRM when ready.
const stop = (e: React.FormEvent) => e.preventDefault();

const INTERESTS = [
  "DataOps Advisory & Strategy",
  "DataOps Delivery",
  "Support/Managed Data Services",
  "Training & Advisory",
  "Other",
];

/** About page "Contact us" form: pick a topic, then name, email and message. */
export function InterestForm() {
  const [interest, setInterest] = useState(INTERESTS[0]);
  return (
    <form className={f.form} onSubmit={stop}>
      <p className={f.lead}>I&apos;m interested in:</p>
      <div className={f.chips}>
        {INTERESTS.map((label) => (
          <button
            key={label}
            type="button"
            className={label === interest ? `${f.chip} ${f.chipOn}` : f.chip}
            aria-pressed={label === interest}
            onClick={() => setInterest(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={f.row}>
        <label className={f.field}>
          <span>Your name</span>
          <input name="name" placeholder="e.g. Jane Smith" autoComplete="name" />
        </label>
        <label className={f.field}>
          <span>Your email</span>
          <input name="email" type="email" placeholder="jane.smith@company.com" autoComplete="email" />
        </label>
      </div>
      <label className={f.field}>
        <span>Your message</span>
        <textarea name="message" rows={4} placeholder="Tell us about your data platform" />
      </label>
      <button type="submit" className={f.submit}>
        Send message
        <ArrowUpRight />
      </button>
    </form>
  );
}

/** About page "Write for us" form. */
export function ApplyForm() {
  return (
    <form className={f.form} onSubmit={stop}>
      <label className={f.field}>
        <span>Your name</span>
        <input name="name" placeholder="e.g. Jane Smith" autoComplete="name" />
      </label>
      <label className={f.field}>
        <span>Your email</span>
        <input name="email" type="email" placeholder="jane.smith@company.com" autoComplete="email" />
      </label>
      <label className={f.field}>
        <span>Topic you would like to write about</span>
        <input name="topic" placeholder="e.g. Testing semantic models in CI/CD" />
      </label>
      <button type="submit" className={f.submit}>
        Apply
        <ArrowUpRight />
      </button>
    </form>
  );
}
