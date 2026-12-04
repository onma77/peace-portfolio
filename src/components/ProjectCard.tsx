import styles from "./ProjectCard.module.css";

export interface ProjectCardData {
  slug: string;
  title: string;
  summary: string;
  technologies: string[];
  collaboration: "Collaborative" | "Solo" | "Unknown";
  status?: string;
  repositoryUrl: string;
  liveAppUrl?: string;
  repositoryIsPublic?: boolean;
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
      {(metaLine || disambiguationNote) && (
        <p className={styles.metaLine}>
          {metaLine}
          {disambiguationNote && (
            <span className={styles.disambiguationNote}>{disambiguationNote}</span>
          )}
        </p>
      )}

      <h3 className={styles.title}>{title}</h3>

      <p id={`summary-${slug}`} className={styles.summary}>
        {summary}
      </p>

      {technologies.length > 0 && (
        <ul className={styles.tags} aria-label={`Technologies for ${title}`}>
          {technologies.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className={styles.buttonRow}>
        {isDualButton ? (
          <>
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