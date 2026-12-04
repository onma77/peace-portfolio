import Link from "next/link";
import styles from "./AboutTeaser.module.css";

export default function AboutTeaser() {
  return (
    <section aria-labelledby="about-teaser-heading" className={styles.section}>
      {/* DRAFT: about teaser — Director to confirm.
       * 2–4 sentences linking to /about (design direction §4.2, section 5).
       * Drafted from the inventory's collaboration pattern. */}
      <h2 id="about-teaser-heading" className={styles.heading}>
        About me
      </h2>
      <div className={styles.content}>
        <p className={styles.text}>
          I work best in small teams where each person owns a clear slice of the system.
          In every project I&rsquo;ve contributed to — from the loan engine in PaddyCredit
          to the ticket workflows in CampusFlow — I focused on the parts that keep the
          whole thing honest: validation, state transitions, and the rules that make
          behaviour predictable.
        </p>
        <Link href="/about" className={styles.link}>
          Read more about me
        </Link>
      </div>
    </section>
  );
}
