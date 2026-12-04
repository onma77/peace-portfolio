import Link from "next/link";
import styles from "./Footer.module.css";

/* Contact details from docs/product/requirements.md §4.1 (Director-supplied).
 * Phone and email must NOT appear in metadata or structured data.
 * tel: value is verbatim per the current spec; international form is an
 * open question (QA Q-05 / B6) — not inferred here.
 */
const CONTACT = {
  email: "peaceoigoga77@gmail.com",
  phoneDisplay: "09160652443",
  phoneHref: "tel:09160652443",
  github: "https://github.com/onma77",
  linkedin: "https://www.linkedin.com/in/peace-oigoga-9b7ba3364/",
} as const;

const FOOTER_NAV = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        {/* Contact details — selectable text, never images */}
        <address className={styles.contact}>
          <p className={styles.contactHeading}>Contact</p>
          <ul className={styles.contactList}>
            <li>
              <a className={styles.contactLink} href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </li>
            <li>
              {/* Visible label + tel: link; international form unresolved (Q-05) */}
              <a className={styles.contactLink} href={CONTACT.phoneHref}>
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                className={styles.contactLink}
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub{" "}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                className={styles.contactLink}
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn{" "}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </address>

        {/* Nav repeat */}
        <nav aria-label="Footer" className={styles.nav}>
          <p className={styles.contactHeading}>Navigate</p>
          <ul className={styles.navList}>
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <Link className={styles.navLink} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* "Last updated" line — omitted until a content pipeline supplies it.
         * Do not fake recency. (Design direction §3.2) */}
        <p className={styles.meta}>
          {/* TODO: "Last updated" date line will appear here when the content
              pipeline can supply it. Omitted for now. */}
          &copy; {new Date().getFullYear()} Peace Onma Oigoga
        </p>
      </div>
    </footer>
  );
}
