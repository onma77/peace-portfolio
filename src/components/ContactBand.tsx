import Link from "next/link";
import styles from "./ContactBand.module.css";

/* Contact details from docs/product/requirements.md §4.1 (Director-supplied). */
const CONTACT_EMAIL = "peaceoigoga77@gmail.com";

export default function ContactBand() {
  return (
    <section aria-labelledby="contact-band-heading" className={styles.band}>
      <div className={styles.bandInner}>
        <h2 id="contact-band-heading" className={styles.heading}>
          Get in touch
        </h2>
        <p className={styles.text}>
          Have a project in mind, or want to talk about backend or AI engineering?
          I read every message.
        </p>
        <div className={styles.ctaRow}>
          <a
            className={styles.primaryButton}
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
          <Link href="/contact" className={styles.secondaryButton}>
            Contact me
          </Link>
        </div>
      </div>
    </section>
  );
}
