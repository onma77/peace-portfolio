import styles from "./WorkingApproach.module.css";

const PRINCIPLES: string[] = [
  "Write the rules down, then code them — validation rejects bad input before it corrupts state.",
  "Every system I build has measurable boundaries: deadlines, limits, and escalation paths that are explicit.",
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
