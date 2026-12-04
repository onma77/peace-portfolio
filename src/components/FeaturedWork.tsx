import ProjectCard, { type ProjectCardData } from "./ProjectCard";
import styles from "./FeaturedWork.module.css";

/**
 * Featured projects data.
 * Source: docs/projects/verified-project-inventory.md v1.1 (Director-confirmed D1, D2).
 *
 * PaddyCredit: ZIP-verified 2026-12-03; dual-button layout (PD-10).
 *   repositoryIsPublic is false — the GitHub chip renders disabled.
 *   When the repository is made public, flip this flag to true.
 *
 * TournamentLab: verified public repo; contribution documented (teams, fixtures, storage).
 *
 * Period Tracker: verified public repo; solo; backend-only, in-progress (PD-13).
 */
const FEATURED_PROJECTS: ProjectCardData[] = [
  {
    slug: "paddycredit",
    title: "PaddyCredit",
    summary:
      "A live Python/Django micro-lending platform for Learn2Earn fellows in Nigeria. I co-founded the project and built the loan engine.",
    technologies: ["Python", "Django", "PostgreSQL"],
    collaboration: "Collaborative",
    repositoryUrl: "https://github.com/tayande/paddycredit",
    /* PD-10 dual-button variant */
    liveAppUrl: "https://paddycredit.onrender.com",
    repositoryIsPublic: false,
  },
  {
    slug: "tournamentlab",
    title: "TournamentLab",
    summary:
      "A Python CLI esports league manager: deterministic fixtures, validated scores, and a table that recomputes from results. I owned teams, fixtures and storage.",
    technologies: ["Python", "CLI", "Algorithms"],
    collaboration: "Collaborative",
    repositoryUrl: "https://github.com/onma77/Tournament-lab",
  },
  {
    slug: "period-tracker",
    title: "Period Tracker",
    summary:
      "A Go REST API for a menstrual-cycle tracking application. Handles JWT authentication, period records, and cycle predictions. Backend only, work in progress.",
    technologies: ["Go", "REST API", "JWT"],
    collaboration: "Solo",
    status: "Backend only · Work in progress",
    repositoryUrl: "https://github.com/onma77/period-tracker-app",
  },
];

export default function FeaturedWork() {
  return (
    <section aria-labelledby="featured-work-heading" className={styles.section}>
      <h2 id="featured-work-heading" className={styles.heading}>
        Featured work
      </h2>
      <div className={styles.grid}>
        {FEATURED_PROJECTS.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </section>
  );
}
