import Link from "next/link";
import styles from "./ProjectCard.module.css";

/**
 * Project card data.
 * Mirrors the Project interface in docs/architecture-recommendation.md §6
 * plus the PaddyCredit dual-button fields (PD-10).
 */
export interface ProjectCardData {
  slug: string;
  title: string;
  /** Card summary, ≤ 160 characters (design direction §5.2 zone 4). */
  summary: string;
  /** Technologies for the card — 1–3 labels (design direction §5.2 zone 5). */
  technologies: string[];
  /** Collaboration label: "Collaborative" | "Solo" | "Unknown" (design direction §5.2 zone 2). */
  collaboration: "Collaborative" | "Solo" | "Unknown";
  /** Optional factual status badge, e.g. "Backend only · Work in progress". */
  status?: string;
  /** Exact GitHub URL — must resolve publicly before launch. */
  repositoryUrl: string;
  /**
   * PaddyCredit dual-button variant (PD-10):
   * When present, the card renders a live-app button plus a GitHub button/chip.
   */
  liveAppUrl?: string;
  /** Whether the repository is publicly resolvable (drives chip vs. button). */
  repositoryIsPublic?: boolean;
  /**
   * Disambiguation note for the two campus-helpdesk projects (PD-12).
   * Rendered in the meta line (zone 2).
   */
  disambiguationNote?: string;
}

export default function ProjectCard({
  slug,
  title,
  summary,
  technologies,
  collaboration,
  status,
  repositoryUrl,
  liveAppUrl,
  repositoryIsPublic,
  disambiguationNote,
}: ProjectCardData) {
  const isDualButton = Boolean(liveAppUrl);
  const isRepoPublic = repositoryIsPublic === true;

  /* Meta line (zone 2): collaboration label + optional status + disambiguation note */
  const metaParts: string[] = [];
  if (collaboration && collaboration !== "Unknown") {
    metaParts.push(collaboration);
  }
  if (status) {
    metaParts.push(status);
  }
  const metaLine = metaParts.join(" · ");

  return (
    <article className={styles.card}>
      {/* Zone 2: Meta line */}
      {(metaLine || disambiguationNote) && (
        <p className={styles.metaLine}>
          {metaLine}
          {disambiguationNote && (
            <span className={styles.disambiguationNote}>{disambiguationNote}</span>
          )}
        </p>
      )}

      {/* Zone 3: Title — h3 containing the link to /projects/{slug} */}
      <h3 className={styles.title}>
        <Link href={`/projects/${slug}`} className={styles.titleLink} aria-describedby={`summary-${slug}`}>
          {title}
        </Link>
      </h3>

      {/* Zone 4: Summary — ≤ 160 characters, 3 lines max */}
      <p id={`summary-${slug}`} className={styles.summary}>
        {summary}
      </p>

      {/* Zone 5: Tags — 1–3 technology labels, non-interactive */}
      {technologies.length > 0 && (
        <ul className={styles.tags} aria-label={`Technologies for ${title}`}>
          {technologies.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
      )}

      {/* Zone 6: Button row */}
      <div className={styles.buttonRow}>
        {isDualButton ? (
          /* PaddyCredit dual-button variant (PD-10, IA §5) */
          <>
            {/* Live app button — always enabled */}
            <a
              className={styles.primaryButton}
              href={liveAppUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live app
              <span className="sr-only">
                {" "}
                for {title} (opens in a new tab)
              </span>
            </a>

            {isRepoPublic ? (
              /* State (a): repository is public — active GitHub button */
              <a
                className={styles.secondaryButton}
                href={repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub repository
                <span className="sr-only">
                  {" "}
                  for {title} (opens in a new tab)
                </span>
              </a>
            ) : (
              /* State (b): repository is private — disabled chip (not focusable).
               * A <span> with no href, no tabindex, and aria-disabled="true".
               * The accessible name communicates that the repo is intentionally
               * unavailable, not broken (IA §5.4). */
              <span className={styles.chip} aria-disabled="true">
                Repository private
                <span className="sr-only">
                  {" "}
                  for {title} (private — not available)
                </span>
              </span>
            )}
          </>
        ) : (
          /* Standard variant: single repository button */
          <a
            className={styles.secondaryButton}
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub repository
            <span className="sr-only">
              {" "}
              for {title} (opens in a new tab)
            </span>
          </a>
        )}
      </div>
    </article>
  );
}
