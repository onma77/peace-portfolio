# Verified Project Inventory — Phase 1

| Field | Value |
| --- | --- |
| Status | Research complete — PaddyCredit verified via ZIP inspection; Director decisions D1/D2 recorded |
| Version | 1.1.0 |
| Author | Primary OpenCode agent (coordinator) |
| Last updated | 2026-12-03 |
| Scope | Verified facts about the five repositories requested for the portfolio |
| Confidence rule | A claim appears here only if it is supported by the repository README, source tree, or git metadata inspected on 2026-12-02 |

> **No project feature, technology, metric or individual contribution in this document is invented.** Where a repository could not be inspected, or where authorship is not documented, the gap is stated instead of filled.

## 1. Inspection method

For each repository, the coordinator:

1. Queried the public GitHub API for repository metadata (language, license, default branch, timestamps, fork status, contributors).
2. Cloned the repository into a temporary inspection directory **outside** the portfolio repository (`%TEMP%\opencode\peace-repos`). Nothing was added to the portfolio working tree, and these repositories will **not** be vendored into the portfolio.
3. Read the README, `docs/` material, package/module manifests, and the source tree.
4. Counted contributors from `git shortlog -sne --all`.
5. Cross-checked README claims against source files where a claim affected the draft description.

**Limits of this inspection:** no dependency installation, no execution of the projects, no test runs, no security audit. Draft descriptions describe what the source and documentation say the project does, not a guarantee that it runs correctly.

## 2. Summary table

| # | Project | Repository | Access | Language | License | Contributors | Collaboration |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | PaddyCredit | `tayande/paddycredit` (private; ZIP inspected 2026-12-03) | **Private — ZIP inspected** | Python | None declared | 4 (per README) | Collaborative |
| 2 | CLI Campus Help Desk | `Cruiz222/cli-campus-help-desk` | Public | Python | MIT | 3 | Collaborative |
| 3 | TournamentLab | `onma77/Tournament-lab` | Public | Python | None declared | 2 | Collaborative |
| 4 | CampusFlow | `tayande/campusflow-pd` | Public | Python | None declared | 3 | Collaborative |
| 5 | Period Tracker | `onma77/period-tracker-app` | Public | Go | None declared | 1 | Independently owned |

GitHub "no license declared" is a factual observation, not a judgement. Public visibility without a license still means default copyright applies.

---

## 3. Project records

### 3.1 PaddyCredit — verified by ZIP inspection

| Field | Value |
| --- | --- |
| Repository | https://github.com/tayande/paddycredit |
| Access on 2026-12-02 | HTTP 404 from the GitHub API, `raw.githubusercontent.com`, and `github.com` to anonymous access |
| Interpretation | The repository is **private**. Anonymous access cannot read it; it is neither renamed nor deleted. |
| Verification on 2026-12-03 | The Director supplied the repository as a **ZIP download**, which was inspected in a temporary directory (`~/tmp/paddycredit-inspect/`), outside the portfolio repository. Nothing was vendored into this repo. |
| Primary language | Python 3.12, Django 6.1 (per README and `requirements.txt`: `Django==6.1.2`) |
| License | None declared (no `LICENSE` file in the ZIP) |
| Contributors | 4 (per the README "Team" table; git history not inspectable from a ZIP) |
| Collaboration | Collaborative — co-founded and built by four Learn2Earn fellows |
| Live application | https://paddycredit.onrender.com (stated in the README; not independently verified) |
| Documentation | `README.md`, `.github/workflows/daily-reminders.yml`, `.github/workflows/daily-backup.yml` |
| Structure | Django apps: `accounts`, `loans`, `repayments`, `admin_dashboard`, `notifications`, `feedback`, `home`, plus `paddycredit` (settings/URLs), `static/`, `templates/` |

**Verified facts (README and file tree only):**

- PaddyCredit is a live micro-lending platform for Learn2Earn fellows in Nigeria: borrowers apply for small loans, repay by uploading payment receipts, and borrowing limits grow with a full repayment history; admins review applications, disburse loans and confirm repayments from a dedicated dashboard.
- Documented loan rules: first loan ₦5,000; 20% interest due in 30 days; day-26 reminder; late penalty of 20% of principal per 30 days overdue; borrowing limit doubles after each fully repaid loan (up to ₦100,000, never decreases); one active loan at a time.
- Tech stack per README: Python 3.12, Django 6.1; PostgreSQL on Supabase (SQLite for local development); Cloudinary for receipts and profile photos; Brevo API email with SendGrid fallback; hosted on Render with Gunicorn and WhiteNoise; GitHub Actions for daily reminders and encrypted daily backups.
- The test suite is documented as "over 330 tests" — not run; no verification of results.
- **Peace's role (per README team table):** "Co-founder — I built the loan engine: applications, interest, penalties and limit growth." (Paraphrase of the README's "Co-founder: loan engine (applications, interest, penalties and limit growth)"; the `loans` app in the tree covers applications, limits, interest, penalties and reminders.)

**What is not verified:** git metadata (commit dates, contributor counts beyond the README), test results, runtime behaviour, and the live application. No license was declared in the ZIP.

**Safe draft description (portfolio card):**

> A live Python/Django micro-lending platform for Learn2Earn fellows in Nigeria. Borrowers apply for loans starting at ₦5,000, repay by uploading payment receipts in full or in parts, and unlock a doubling borrowing limit (up to ₦100,000) as they build a repayment history; admins review applications, disburse and confirm repayments from a dashboard with a recorded activity log. The loan engine handles interest, day-26 reminders, late penalties and limit growth. I co-founded the project and built the loan engine: applications, interest, penalties and limit growth.

**Suggested tags:** Python, Django, PostgreSQL, micro-lending, repayment tracking, workflow and validation, scheduled jobs.

**Director decision recorded (D1, 2026-12-03):** the PaddyCredit card publishes with the **live application** as the primary link and the private GitHub repository as a labelled secondary link. No broken link ships:

- The card renders **both** buttons.
- **Live app** button: always enabled → https://paddycredit.onrender.com
- **GitHub** button: enabled only when a link-check confirms https://github.com/tayande/paddycredit resolves publicly. Until then it renders as a disabled "Repository private" chip with the same visual weight. When the repository is made public, a config flag flips it to an active button.

---

### 3.2 CLI Campus Help Desk

| Field | Value |
| --- | --- |
| Repository | https://github.com/Cruiz222/cli-campus-help-desk |
| Access | Public |
| Primary language | Python (201 KB of Python) |
| License | MIT |
| Created / last push | 2026-10-09 / 2026-10-15 |
| Contributors | `Cruiz222` (24 commits), `onma77` (16), `HerPerception` (15) |
| Collaboration | Collaborative (3 contributors) |
| Documentation | `README.md`, `docs/ai-learning-log.md`, `docs/design-decisions.md`, `roadmap.md`, plus `campusflow_pro/docs/*` |
| Structure | `main.py`, `campusflow/` package, `campusflow_pro/` package, `tests/`, `tests_pro/` |

**Verified functionality** (README plus matching source modules):

- Interactive command-line ticket manager for campus technical support requests.
- Ticket creation with title, category, urgency, and number of affected users, with input validation.
- Automatic priority calculation into low, medium, high, or critical.
- Ticket assignment to staff.
- Status workflow `open → in_progress → resolved`, including reopening resolved tickets.
- Work queue of open tickets sorted by priority.
- Reporting by status and priority.
- JSON file persistence so tickets survive a restart.
- A `campusflow_pro` subtree that adds audit history, duplicate detection, SLA deadlines and escalation, an SLA attention queue, metrics, an "Engineering Knowledge Lab" quiz, and schema-v2 JSON persistence, with a matching `tests_pro/` suite.
- Python standard library only; no third-party runtime dependencies declared.

**What is documented about authorship:** the README lists responsibilities for "Engineer A" and "Engineer B" but does **not** map those labels to names. Commit history includes `onma77`, but no document attributes specific modules to Peace.

**What is not verified:** individual contribution of Peace; test results; runtime behaviour.

**Safe draft description (portfolio card):**

> A Python command-line helpdesk that turns informal campus IT complaints into tracked tickets. It validates each request, derives priority from urgency and the number of affected users, routes work through an assignment and status workflow, and keeps an auditable record in JSON. The repository also contains an extended version with SLA deadlines, escalation, duplicate detection and a knowledge-check quiz.

**Suggested tags:** Python, CLI, JSON persistence, workflow automation, unit testing.

**Decision needed (D2):** confirm Peace's role in this repository so the card can state contribution honestly (or state "Collaborative project" without naming modules). Also confirm whether the card should describe only the base `campusflow` tool or also the `campusflow_pro` extension.

**Director decision recorded (D2, 2026-12-03):** Peace was Engineer B on this project. The card uses collaborative wording and does not name specific modules. The base `campusflow` tool is the card's primary subject; the `campusflow_pro` extension is mentioned as part of the repository, without assigning it to any individual.

**Positioning note:** this repository's README is titled "CampusFlow — Campus Helpdesk Ticket Manager" and its packages are named `campusflow`/`campusflow_pro`. The separately listed CampusFlow repository is a different repository with a different contributor mix. The portfolio must not present them as unrelated concepts or as the same codebase. Suggested handling: present this as the **CLI Campus Help Desk** and mention that it explores the same campus-support domain as CampusFlow, without claiming they are one project.

---

### 3.3 TournamentLab

| Field | Value |
| --- | --- |
| Repository | https://github.com/onma77/Tournament-lab |
| Access | Public |
| Primary language | Python (44.6 KB) |
| License | None declared |
| Created / last push | 2026-11-05 / 2026-11-19 |
| Contributors | `tayande` (14 commits), `onma77` (11) |
| Collaboration | Collaborative (2 contributors, documented roles) |
| Documentation | `README.md`, `docs/data_contract.md`, `docs/design-decisions.md`, `docs/demo-season.md`, two AI learning logs |
| Structure | `main.py`, `tournament/` package (teams, fixtures, results, standings, storage, cli), `tests/` |

**Verified functionality:**

- Command-line esports league manager for 4–8 teams.
- Single round-robin schedule generation: every pair meets exactly once, with deterministic fixture IDs and ordering.
- Score recording with validation; each fixture accepts one result; rejected input changes nothing.
- League table computed from played fixtures rather than stored.
- Points 3/1/0 for win/draw/loss with tie-breakers in a fixed order: points, goal difference, goals for, team name.
- Champion declared only when every fixture is played; standings labelled "in progress" before that.
- JSON save/load with full-file validation and schema version; invalid files are rejected without altering in-memory state.
- Deterministic demo simulation on a copy of the season.
- 64 `unittest` tests documented in the README; standard library only.

**Documented individual contribution (README, explicit):**

- Engineer A — **Onma Peace Oigoga** (`onma77`): teams, fixtures, storage.
- Engineer B — **Terngu David Ayande** (`tayande`): results, standings, champion, CLI.

This is the clearest verified attribution among the five projects and can be used in the portfolio, attributed as "my contribution" only for the parts listed.

**What is not verified:** test results; runtime behaviour; a license for reuse.

**Safe draft description (portfolio card):**

> A Python command-line esports league manager built around fairness. It registers 4–8 teams, generates a single round-robin fixture list, validates every score, and recomputes the league table from results so standings can never drift. Ties resolve through a fixed rule order, and a champion is declared only when every fixture has been played. Seasons persist as validated JSON. Built collaboratively; I owned teams, fixtures and storage.

**Suggested tags:** Python, CLI, algorithms, data validation, JSON persistence, unit testing.

---

### 3.4 CampusFlow

| Field | Value |
| --- | --- |
| Repository | https://github.com/tayande/campusflow-pd |
| Access | Public |
| Primary language | Python (144 KB) |
| License | None declared |
| Created / last push | 2026-10-09 / 2026-10-15 |
| Contributors | `tayande` (37 commits), `HerPerception` (21), `onma77` (13) |
| Collaboration | Collaborative (3 contributors, documented roles) |
| Documentation | `README.md`, `docs/design-decisions.md`, `docs/final-check.md`, multiple AI learning logs and reflections |
| Structure | `campusflow/` package (main, tickets, storage, workflow, reports, timeutil, sla, history, duplicates, knowledge_lab), `tests/`, `data/`, `docs/` |

**Verified functionality:**

- Command-line ticket system for campus technical support requests, motivated in the README by lost informal complaints.
- Ticket creation with title, category (Network/Hardware/Software/Other), urgency, and affected users; program derives ID and priority.
- Priority rules based on urgency and affected-user thresholds.
- Assignment, status workflow with allowed transitions, and reopening of resolved tickets.
- Work queue ordered by priority.
- Summary report by status and priority.
- SLA deadlines per priority (60 minutes, 4 hours, 1 day, 2 days), overdue detection, one escalation record per ticket per SLA cycle, and an SLA attention queue.
- Metrics including overdue unresolved totals and current-cycle escalations.
- Duplicate-ticket warning based on title and category.
- Append-only ticket history with actor and timestamp.
- "Engineering Knowledge Lab" quiz with saved results.
- JSON schema-v2 persistence; corrupt or old-format files are rejected without data loss.
- `unittest` suite for every module; standard library only.

**Documented individual contribution (README, explicit):**

- Engineer A — **Terngu David Ayande** (`tayande`): ticket creation and validation, priority engine, JSON storage, main menu; Pro: time helpers, SLA deadlines, escalation, JSON v2 storage.
- Engineer B, first sprint — **Peace Onma Oigoga** (`onma77`): assignment, status workflow, work queue, reports.
- Engineer B, Pro — **Offorbuzor Osinaka Divine** (`HerPerception`): audit history, duplicate warning, SLA attention queue, metrics, menu wiring, Engineering Knowledge Lab.

The README also states the team used an AI assistant (Claude) as tutor/reviewer and for parts of the code. **The portfolio must not present AI-assisted code as wholly hand-written, and must not claim contributions beyond the listed ones.**

**What is not verified:** test results; runtime behaviour; license.

**Safe draft description (portfolio card):**

> A Python command-line platform that replaces lost informal campus IT requests with tracked tickets. It derives priority from urgency and impact, enforces a status workflow, surfaces a priority-ordered work queue, and adds SLA deadlines, escalation, duplicate detection, metrics and an append-only change history. Built collaboratively in two sprints with pull-request review; I owned assignment, status workflow, the work queue and reporting in the first sprint.

**Suggested tags:** Python, CLI, SLA/escalation, workflow design, JSON persistence, unit testing.

---

### 3.5 Period Tracker

| Field | Value |
| --- | --- |
| Repository | https://github.com/onma77/period-tracker-app |
| Access | Public |
| Primary language | Go (module `cycle-app-backend`, Go 1.25) |
| License | None declared |
| First / last commit | 2026-07-16 / 2026-10-21 (13 commits) |
| Contributors | `onma77` (13 commits) — sole contributor |
| Collaboration | Independently owned |
| Documentation | **No README** (`cycle-app-backend/README.md` is 0 bytes). No design docs. |
| Structure | `cycle-app-backend/` only: `cmd/server`, `internal/{config,handlers,middleware,models,repository,routes,services,utils}`, `go.mod`, empty `.env` |
| Tests | **None** (0 `*_test.go` files) |

**Verified functionality (read from source):**

- HTTP JSON API using Go's `net/http` `ServeMux`.
- User registration and login with bcrypt password hashing (`golang.org/x/crypto`) and JWT issuance/validation (`github.com/golang-jwt/jwt/v5`).
- Authenticated routes via bearer-token middleware: `/profile`, `/periods`, `/cycle`, `/prediction`, `/ovulation`, `/symptoms`.
- Period records per user with start date, optional end date, flow, and notes; create and list endpoints.
- Cycle summary: average cycle length computed from consecutive period start dates, last period start, total periods.
- Next-period prediction: last start date plus the average cycle length.
- Ovulation estimate: average cycle minus 14 days, with a fertile window from 5 days before to 1 day after the estimate.
- Symptom records with date, name, severity, and notes.
- Health guidance endpoint returning educational content (possible causes, self-care, when to see a gynaecologist, urgent warnings, disclaimer) for cramps, heavy bleeding, bloating, and a general fallback.
- **Storage is in-memory** (slice-backed repositories); data is lost on restart. No database, no migrations.
- Unauthenticated `/health-guidance` and `/health` endpoints; registration/login are public.
- No frontend is present in the repository.

**What is not verified:** that the API builds or runs; test coverage; deployment; persistence; clinical accuracy of the guidance (it is explicitly labelled educational in the code).

**Safe draft description (portfolio card):**

> A Go REST API for a menstrual-cycle tracking application. It handles registration and JWT authentication, records periods and symptoms per user, and calculates average cycle length, next-period estimates and an estimated ovulation window. A health-guidance endpoint provides educational content with explicit medical disclaimers. The repository contains the backend service only; data storage is in-memory and the project is a work in progress.

**Suggested tags:** Go, REST API, JWT authentication, bcrypt, health data, in-memory storage.

**Sensitivity note:** this project handles health data. The portfolio should describe capabilities without implying medical advice or clinical validity, and must keep the code's own disclaimer language in mind. No real user data may be shown.

**Decision needed (D3):** confirm whether to present an in-progress backend-only project, and whether to add a "work in progress / backend only" badge so the portfolio remains accurate.

---

## 4. Cross-project findings

1. **Four of five repositories are publicly verifiable.** PaddyCredit's repository is private, but the project was verified on 2026-12-03 by ZIP inspection and is publishable per the Director's D1 dual-button decision (live app link; GitHub button gated on public visibility).
2. **Two repositories share a campus-helpdesk domain.** `cli-campus-help-desk` and `campusflow-pd` are separate repositories with different contributor mixes and different feature depth. The portfolio should either present both with distinct positioning or choose one, and must not imply they are a single product.
3. **Attribution varies by project.** TournamentLab, CampusFlow and PaddyCredit document Peace's exact responsibilities (PaddyCredit: co-founder, loan engine). CLI Campus Help Desk does not map its "Engineer A/B" labels to names; per the Director (D2), the card uses collaborative wording without naming modules. Period Tracker is solo.
4. **Licensing is mostly undeclared.** Only CLI Campus Help Desk declares a license (MIT). Publishing descriptions is fine; redistributing or vendoring code without a license would not be.
5. **Documentation quality varies.** CampusFlow and TournamentLab have substantial design and process docs. Period Tracker has none. The portfolio card design must not assume every project has a case study.
6. **Nothing was added to the portfolio repository.** All inspection happened in a temporary directory.
7. **One `.env` file exists in Period Tracker but is empty (0 bytes).** No secret was read, copied, or exposed during inspection.

## 5. Content model implications

The project content model must support the fields the verified data actually has, not a richer fictional schema:

| Field | Required | Source |
| --- | --- | --- |
| `title` | Yes | Director-approved display name |
| `slug` | Yes | Derived |
| `summary` | Yes | Coordinator draft, Director-approved |
| `description` | Yes | Verified text above |
| `repositoryUrl` | Yes | Exact URL; must resolve before launch |
| `technologies` | Yes | Verified language/framework list only |
| `features` | Optional | Verified feature list |
| `contribution` | Optional | Documented role, or null |
| `collaboration` | Yes | `solo` / `collaborative` / `unknown` |
| `status` | Optional | e.g. "Work in progress", "Backend only" |
| `media` | Optional | Only if the Director supplies assets |
| `year` | Optional | From repository timestamps, not guessed |
| `order` | Yes | Editorial ordering |

Fields must not be rendered when empty, and the layout must remain complete with only the required fields. Adding a sixth project should mean adding one content entry and one optional image, with no component redesign.

## 6. Open questions for the Director

| ID | Question | Status |
| --- | --- | --- |
| D1 | Is PaddyCredit private, renamed, or removed? What is the correct URL, and what should the card say? | **Resolved 2026-12-03 (Director):** ZIP inspected 2026-12-03; the GitHub repository is private; the live application (https://paddycredit.onrender.com) is used as the primary card link; dual-button decision recorded in §3.1 |
| D2 | What was Peace's role in CLI Campus Help Desk? May the card describe it as collaborative without naming modules? | **Resolved 2026-12-03 (Director):** Peace was Engineer B; the card uses collaborative wording and does not name modules |
| D3 | Should the Period Tracker card be published as an in-progress, backend-only project? | **Open** — Director input needed |
| D4 | Should both campus-helpdesk repositories be featured, and with what distinct positioning? | **Open** — avoids confusing duplicate-looking cards |
| D5 | Who writes/approves the final project copy: the coordinator drafts, or the Director supplies it? | **Open** — copy approval authority |
| D6 | Are screenshots or demo media available for any project? | **Open** — cards can ship text-only, but media must be real |
| D7 | Should the portfolio link to any live deployment of these projects? | **Open** — no live deployment is verified in the repositories inspected (PaddyCredit's live app is the Director-supplied exception recorded in D1) |

## 7. Change log

| Version | Date | Change |
| --- | --- | --- |
| 1.0.0 | 2026-12-02 | Initial inventory from public repository inspection |
| 1.1.0 | 2026-12-03 | PaddyCredit verified via ZIP inspection (§3.1 rewritten, §2 row updated); Director decisions D1 (dual-button design, live app link) and D2 (Engineer B, collaborative wording) recorded; §6 status column added; §4 findings 1 and 3 updated |
