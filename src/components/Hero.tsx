import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className={styles.hero}>
      <div className={styles.heroInner}>
        {/* Eyebrow — mono, muted (design direction §4.3)
         * Role label confirmed by Director (O1): "BACKEND ENGINEER" */}
        <p className={styles.eyebrow}>BACKEND ENGINEER</p>

        {/* h1 — the person's name (design direction §4.3) */}
        <h1 id="hero-heading" className={styles.title}>
          Peace Onma Oigoga
        </h1>

        {/* Supporting paragraph — draft value statement (O7, Director to confirm).
         * Max 2 sentences, max ~220 characters. */}
        <p className={styles.statement}>
          {/* DRAFT: O7 value statement — Director to confirm */}
          I build small, working software — and I can show you how it works. My work
          spans backend systems in Python and Go, with interests in AI engineering.
        </p>

        {/* CTA row — View projects (primary) + Contact me (secondary) */}
        <div className={styles.ctaRow}>
          <Link href="/projects" className={styles.primaryButton}>
            View projects
          </Link>
          <Link href="/contact" className={styles.secondaryButton}>
            Contact me
          </Link>
        </div>

        {/* Metadata line — omitted until Director confirms every item (design direction §4.3).
         * "Based in Nigeria · Python · Go" is a candidate; not included for now.
         * <!-- DRAFT: metadata line — Director to confirm --> */}
      </div>
    </section>
  );
}
