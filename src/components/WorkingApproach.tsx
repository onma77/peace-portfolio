import styles from "./WorkingApproach.module.css";

/**
 * Working approach principles.
 * Each principle ≤ 20 words (design direction §4.2, section 4).
 *
 * <!-- DRAFT: working approach — Director to confirm -->
 *
 * Derived from verified project evidence (inventory §3):
 *  1. Fairness rules in TournamentLab (deterministic tie-breaker order)
 *  2. SLA rules in CampusFlow (one escalation per cycle, deadlines by priority)
 *  3. Validation in all projects (input rejected, state never corrupted)
 */
const PRINCIPLES: string[] = [
  /* 1. From TournamentLab: deterministic, verifiable rules over ad-hoc judgement. */
  "Write the rules down, then code them — validation rejects bad input before it corrupts state.",
  /* 2. From CampusFlow: SLA deadlines, one escalation per cycle, measurable boundaries. */
  "Every system I build has measurable boundaries: deadlines, limits, and escalation paths that are explicit.",
  /* 3. From all projects: standards-based, documented, testable. */
  "Ship complete, working systems with documented design decisions and a test suite that proves they hold.",
];

export default function WorkingApproach() {
  return (
    <section aria-labelledby="working-approach-heading" className={styles.section}>
      <h2 id="working-approach-heading" className={styles.heading}>
        How I work
      </h2>
      <ul className={styles.list}>
        {PRINCIPLES.map((principle, index) => (
          <li key={index} className={styles.item}>
            <span className={styles.index} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className={styles.principle}>{principle}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
