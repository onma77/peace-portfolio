import ProjectCard, { type ProjectCardData } from "@/components/ProjectCard";

/**
 * Projects index page.
 *
 * 5 cards in IA §6 ordering:
 *   1. PaddyCredit
 *   2. TournamentLab
 *   3. CLI Campus Help Desk
 *   4. CampusFlow
 *   5. Period Tracker
 *
 * Two campus-helpdesk cards adjacent with disambiguation notes.
 * PaddyCredit dual-button layout (PD-10). No title links (detail pages deferred).
 *
 * @see docs/design/information-architecture.md §6
 * @see docs/projects/verified-project-inventory.md v1.1
 */
export default function Projects() {
  const PROJECTS: ProjectCardData[] = [
    {
      slug: "paddycredit",
      title: "PaddyCredit",
      summary:
        "A live Python/Django micro-lending platform for Learn2Earn fellows in Nigeria. I co-founded the project and built the loan engine.",
      technologies: ["Python", "Django", "PostgreSQL"],
      collaboration: "Collaborative",
      repositoryUrl: "https://github.com/tayande/paddycredit",
      liveAppUrl: "https://paddycredit.onrender.com",
    } as ProjectCardData,
    {
      slug: "tournament-lab",
      title: "TournamentLab",
      summary:
        "A Python CLI esports league manager: deterministic fixtures, validated scores, and a table that recomputes from results. I owned teams, fixtures and storage.",
      technologies: ["Python", "CLI", "Algorithms"],
      collaboration: "Collaborative",
      repositoryUrl: "https://github.com/onma77/Tournament-lab",
    } as ProjectCardData,
    {
      slug: "cli-campus-help-desk",
      title: "CLI Campus Help Desk",
      summary:
        "A Python command-line helpdesk that turns informal campus IT complaints into tracked tickets. It validates each request, derives priority, and keeps an auditable record in JSON.",
      technologies: ["Python", "CLI", "JSON"],
      collaboration: "Collaborative",
      repositoryUrl: "https://github.com/Cruiz222/cli-campus-help-desk",
    } as ProjectCardData,
    {
      slug: "campusflow",
      title: "CampusFlow",
      summary:
        "A Python command-line ticket system with SLA deadlines, escalation, duplicate detection, metrics and an append-only change history. I owned assignment, status workflow, work queue and reports.",
      technologies: ["Python", "CLI", "SLA"],
      collaboration: "Collaborative",
      repositoryUrl: "https://github.com/tayande/campusflow-pd",
    } as ProjectCardData,
    {
      slug: "period-tracker",
      title: "Period Tracker",
      summary:
        "A Go REST API for a menstrual-cycle tracking application. Handles JWT authentication, period records, and cycle predictions. Backend only, work in progress.",
      technologies: ["Go", "REST API", "JWT"],
      collaboration: "Solo",
      status: "Backend only · Work in progress",
      repositoryUrl: "https://github.com/onma77/period-tracker-app",
    } as ProjectCardData,
  ];

  return (
    <section aria-label="Projects">
      <h1 className="title">Projects</h1>

      <p>
        Curated case studies of backend systems I've built — Python/Django and Go / REST API projects.
      </p>

      <div className="grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </section>
  );
}