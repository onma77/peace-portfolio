# Peace Portfolio — Phase 1 Design Direction and Responsive Specification

| Field | Value |
| --- | --- |
| Status | **DRAFT — proposal for Director approval. Not approved. No build authorised.** |
| Version | 0.2.0 |
| Owner | ui-ux-designer (subagent) |
| Approver | Peace (Project Director) via the primary OpenCode coordinator |
| Date | 2026-12-02 |
| Scope | Audience assumptions, IA, Home/About/Projects/Contact specification, project case-study model, responsive and accessibility requirements, visual direction options, frontend handoff |
| Implementation | Implementation-agnostic. No framework, library, CMS or hosting is assumed or chosen. |
| Related | `AGENTS.md`, `docs/architecture.md` (§8 open requirements), `docs/project-plan.md`, `docs/agent-workflow.md` |
| Reconciled against | `docs/product/requirements.md` (recorded Director instruction), `docs/projects/verified-project-inventory.md`, `docs/frontend/phase-1-frontend-plan.md`, `docs/backend/phase-1-contact-architecture.md`, `docs/qa/phase-1-acceptance-criteria.md` |

---

## 0. How to read this document

Every statement carries one of these labels. Do not upgrade a label without evidence.

| Label | Meaning |
| --- | --- |
| **[VERIFIED]** | Checked directly against a public source during this task; source cited. |
| **[ASSUMPTION]** | A design assumption used to make progress. Needs Director confirmation. |
| **[DECISION REQUESTED]** | A choice only the Director can make. Listed again in §13. |
| **[CONTENT REQUIRED]** | Real content must be supplied by the Director. Do not invent it. |
| **[UNAVAILABLE]** | Source material could not be verified; must not be presented as fact. |
| **[STANDARD]** | Requirement traceable to WCAG 2.2 or a published design-system guideline. |

### 0.1 Phase note (read before reviewing)

`docs/project-plan.md` places *sitemap and page inventory* in Phase 1 (P1-03) and *wireframes, visual system, component specs* in Phase 2 (P2-01–P2-04). This task was briefed as "Phase 1 research and specification" but asks for visual direction, tokens and component behaviour, which are Phase 2 deliverables.

**This document is produced as commissioned, and it is explicitly a pre-decision draft.** It does not authorise Phase 2 to begin, does not authorise interface build, and does not resolve any Phase 1 open requirement. The coordinator should record whether it is accepted as Phase 1 input, deferred to Phase 2, or used as the Phase 2 draft. **[DECISION REQUESTED]**

Version 0.2.0 was reconciled against the peer Phase 1 documents produced after v0.1.0. `docs/product/requirements.md` records explicit Director instruction and therefore **outranks this document** wherever the two disagree. The conflicts found, and how each was handled, are listed in §0.3. Several conflicts could not be resolved by design; they are escalated as B1–B6 in §13.

### 0.2 What this document is not

- Not user research. No interviews, analytics, usability sessions or A/B tests were run.
- Not a content source. No project claims, metrics, testimonials, job titles, availability statements or response-time promises were invented.
- Not an architecture decision. Nothing here requires a specific framework, router, CMS or styling technology.
- Not an implementation brief. It specifies outcomes and constraints; the frontend engineer chooses the mechanism.

### 0.3 Reconciliation with peer Phase 1 documents

| # | Conflict | Source of higher authority | Resolution in this revision |
| --- | --- | --- | --- |
| C1 | v0.1.0 specified a **three-field** contact form and treated "subject" as optional. | `docs/product/requirements.md` §4.2 and `docs/backend/phase-1-contact-architecture.md` require `name`, `email`, `subject`, `message`. | **Corrected.** §7 now specifies four required fields with the proposed length limits, marked as pending Director confirmation (QA `Q-04`). |
| C2 | v0.1.0 prohibited nested links in cards and made the whole card one link. | `docs/product/requirements.md` §3.2 requires a **GitHub repository button on every card**; `docs/frontend/phase-1-frontend-plan.md` §7.3 forbids a giant card link for the same reason. | **Corrected.** The card is a container with exactly two interactive targets: the title (internal case study) and the repository button (external). §5.2 rewritten. |
| C3 | v0.1.0 recommended external links open in the **same tab**. | `docs/product/requirements.md` §3.2 requires `target="_blank"` with `rel="noopener noreferrer"` and an announced new-tab indication. | **Corrected.** §9.8 now requires the Director's pattern; same-tab navigation remains only for internal links. |
| C4 | v0.1.0 used a placeholder email and treated the LinkedIn link as unapproved. | `docs/product/requirements.md` §4.1 supplies email, phone, GitHub and LinkedIn as **Director-required contact details**. | **Corrected.** §3.2 and §7 use the real values; phone publication is recorded as an accepted product decision with its scraping risk. |
| C5 | v0.1.0 listed the WCAG target as unconfirmed. | `docs/product/requirements.md` §6 records **WCAG 2.2 AA** explicitly. | **Confirmed.** §9.1 treats AA as a recorded requirement, while noting `docs/architecture.md` still lists R19 as nominal. |
| C6 | v0.1.0 recommended merging or demoting one of the two CampusFlow repositories. | `docs/projects/verified-project-inventory.md` §4.2 recommends **two entries with distinct positioning**; it is still Director decision D4. | **Changed recommendation.** §1.3 now recommends distinct positioning and forbids implying one codebase. D4 remains open. |
| C7 | v0.1.0 said Period Tracker had no verifiable features. | The coordinator's inventory read the Go source and verified the API surface, authentication, prediction logic, in-memory storage and absence of tests. | **Updated.** §1.2, §6.4 and §6.9 now distinguish "empty README" from "verified by source inspection". Health-data rules added. |
| C8 | v0.1.0 assumed cards could link to case studies without challenge. | `docs/qa/phase-1-acceptance-criteria.md` A-04 / Q-01 records the opposite assumption: cards link to repositories and only four routes are required, while `docs/project-plan.md` §3.1 lists project detail pages. | **Escalated, not resolved.** §5.2 designs both links so the card survives either outcome; Q-01 is added to §13 as a blocking scope question. |
| C9 | **Five cards are required** (`docs/product/requirements.md` §3.2, QA `AC-PROJ-01`), but PaddyCredit cannot be verified and QA makes public reachability a P0 gate. | Director requirement + QA release gate | **Escalated as a launch-blocking contradiction.** §5.5 and §13 explain that the design cannot satisfy "exactly five" and "no unverified or dead link" simultaneously. Only the Director can choose. |

No other conflict was found. Where a peer document is more detailed than this one on project facts, `docs/projects/verified-project-inventory.md` governs.

---

## 1. Evidence base

### 1.1 Verification log (performed 2026-12-02)

| Item | Method | Result |
| --- | --- | --- |
| `github.com/tayande/paddycredit` | Public page fetch, then GitHub API | **404 — not publicly available.** Not present in the owner's 42 public repositories (two pages checked). **[UNAVAILABLE]** |
| `github.com/Cruiz222/cli-campus-help-desk` | Public page fetch | Found. README, MIT licence, 55 commits, 0 stars, 0 forks, no repository description. **[VERIFIED]** |
| `github.com/onma77/Tournament-lab` | Public page fetch | Found. README, 25 commits, no licence file listed, no repository description. **[VERIFIED]** |
| `github.com/tayande/campusflow-pd` | Public page fetch | Found. README, 71 commits, no licence file listed, no repository description. **[VERIFIED]** |
| `github.com/onma77/period-tracker-app` | Public page fetch, folder and README fetch | Found. Go code under `cycle-app-backend/` only. `README.md` is **0 bytes**. Repository description: "help women understand their cycle better". 13 commits. **[VERIFIED — very limited]** |
| GitHub REST API | API calls | Rate-limited (HTTP 403) for three repositories; page fetches were used instead. No authenticated tooling was available, and none was requested. |
| `onma77/peace-portfolio` | Owner repository list | A public repository named `peace-portfolio` ("my project portfolio") exists, updated 2026-12-02. Its relationship to this project is unknown. **[DECISION REQUESTED / UNAVAILABLE]** |

Nothing was cloned and no repository was modified by this task. No credentials were used.

The coordinator subsequently inspected every accessible repository by cloning it outside this repository and reading the source (`docs/projects/verified-project-inventory.md`). That document is the source of record for project facts and is more detailed than this task's independent page-level verification. Where the two differ in depth, the inventory governs; this design does not re-assert weaker claims.

### 1.2 What the repositories actually support

These are the only project facts this design may rely on. Anything beyond them is marked **[CONTENT REQUIRED]**.

| Project | Verified description | Verified specifics usable in a case study | Gaps |
| --- | --- | --- | --- |
| **PaddyCredit** | None | None | Repository inaccessible. No features, stack, role, outcome or purpose may be stated. |
| **CLI Campus Help Desk** (`Cruiz222`) | Python command-line ticket manager for campus technical support, titled "CampusFlow" in its README. MIT licensed. | Ticket creation with validation, automatic priority (low/medium/high/critical), assignment, status workflow `open → in_progress → resolved` with reopen, priority-sorted work queue, reports by status and priority, JSON persistence, standard-library only, `unittest` suite. A `campusflow_pro` subtree adds audit history, duplicate detection, SLA deadlines and escalation, an SLA queue, metrics and a knowledge-lab quiz. 55 commits from 3 contributors (`Cruiz222` 24, `onma77` 16, `HerPerception` 15). `docs/` contains an AI learning log, design decisions and a roadmap. | README names "Engineer A"/"Engineer B" without mapping either to Peace. No screenshot or demo media. |
| **TournamentLab** (`onma77`) | Python command-line esports league manager for 4–8 teams, focused on fairness. | Single round-robin scheduling (N×(N−1)/2 fixtures, deterministic IDs), score validation that rejects a second submission, standings computed from fixtures (never stored), points 3/1/0, tie-breakers points → goal difference → goals for → name, champion only when all fixtures are played, JSON save/load with `schema_version: 1` and full-file validation, seeded demo simulation on a copy, 64 `unittest` tests, standard-library only, Python 3.8+, documented design decisions and data contract. | No licence file in the root listing. Contribution split is documented by name: Peace Onma Oigoga — teams, fixtures, storage; Terngu David Ayande — results, standings, champion, CLI. No user numbers, outcome measures or screenshots. |
| **CampusFlow** (`tayande/campusflow-pd`) | Python command-line ticket system for campus technical support requests, with documented problem statement. | Ticket lifecycle, priority engine, assignment, work queue, reports, SLA deadlines by priority (60 min / 4 h / 1 day / 2 days), overdue escalation recorded once per cycle, metrics, duplicate-ticket warning, append-only history, "Engineering Knowledge Lab" quiz, JSON v2 storage with corruption handling. 71 commits from 3 contributors (`tayande` 37, `HerPerception` 21, `onma77` 13). | No licence file in the root listing. No screenshots. README names the three roles explicitly, including "Peace Onma Oigoga (GitHub: onma77)" as Engineer B for the first sprint. It discloses AI-assistant use for some code; how to present that is a Director decision (§13, B5), not a design decision. |
| **Period Tracker** (`onma77`) | Go REST API for a menstrual-cycle tracking application; repository description says it helps women understand their cycle better. 13 commits, sole contributor. | Read from source by the coordinator: `net/http` JSON API; registration and login with bcrypt and JWT; authenticated `/profile`, `/periods`, `/cycle`, `/prediction`, `/ovulation`, `/symptoms` routes; average cycle length, next-period estimate, ovulation estimate with fertile window; symptom records; educational health-guidance endpoint with explicit medical disclaimers. Storage is in-memory (data lost on restart). No tests, no frontend. | `cycle-app-backend/README.md` is 0 bytes; no design docs. Runtime, deployment and clinical accuracy are unverified. This is the canonical "undocumented repository" example for §6.4. |

### 1.3 Duplicate-project finding

`cli-campus-help-desk` and `campusflow-pd` are separate repositories in the same campus-helpdesk domain. They do not share a codebase, but the overlap is real: the `Cruiz222` repository contains a `campusflow_pro` subtree whose feature list (SLA deadlines, escalation, duplicate detection, knowledge lab) closely matches `campusflow-pd`. Each has three contributors, with different contributor mixes. Presenting them as two unrelated flagship products will look duplicated; merging them into one entry would misrepresent two distinct repositories and their authors.

**Recommendation:** present both, with **distinct positioning and an explicit note that they are separate repositories exploring the same domain**. Do not merge them, do not imply one codebase, and do not present one as a later version of the other. Whether both are featured, or one becomes primary, is **Director decision D4** (`docs/projects/verified-project-inventory.md` §6). The content model supports either outcome without redesign (`repositoryLinks`, `status`).

### 1.4 Standards and references used

| Source | Used for |
| --- | --- |
| [WCAG 2.2 Recommendation, 5 October 2023](https://www.w3.org/TR/WCAG22/) | Conformance target; success criteria cited throughout §9. |
| [W3C WAI — What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) | Confirmed 2.4.11 Focus Not Obscured (AA), 2.5.8 Target Size (AA, 24×24 CSS px), 3.2.6 Consistent Help (A), 3.3.7 Redundant Entry (A). |
| `docs/product/requirements.md` (recorded Director instruction) | Authoritative for routes, five-project requirement, card GitHub button, external-link policy, contact fields and contact details. |
| `docs/projects/verified-project-inventory.md` (coordinator) | Project facts, contribution attribution, licensing status, sensitive-data notes. Source of record. |
| `docs/frontend/phase-1-frontend-plan.md` §6–§8 | Agreed card-link composition, external-link attributes, mobile disclosure choice, contact form state model. |
| `docs/backend/phase-1-contact-architecture.md` §4–§7 | Contact field limits, validation, spam baseline, privacy/retention constraints. |
| [GOV.UK Design System — Error summary](https://design-system.service.gov.uk/components/error-summary/) | Error-summary pattern: summary plus inline message, identical wording, focus moved to summary, `role="alert"`, "Error:" prefix in page title. |
| [W3C WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) | Disclosure navigation pattern, focus management, landmark expectations. |
| [web.dev — Core Web Vitals](https://web.dev/articles/vitals) | Performance targets already proposed in `docs/architecture.md` §3.2. |
| [MDN — `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) | Reduced-motion requirement. |
| Contrast values in this document | **Computed by the author** with the WCAG relative-luminance formula on the exact hex tokens in §10.6. Every ratio shown was calculated, not estimated. |

No third-party visual inspiration was copied. Typeface suggestions are limited to open-licensed families (§10.9).

---

## 2. Audience and positioning assumptions

### 2.1 Assumptions

These are **design assumptions**, not research findings. Each one changes something concrete if it is wrong.

| ID | Assumption | Confidence | What it drives | If wrong |
| --- | --- | --- | --- | --- |
| A1 | Primary audience is **hiring managers and technical interviewers** screening an early-career developer, most often on a phone, in under two minutes. | Low–medium. No evidence supplied. | Home hero, above-the-fold CTA, card scannability, fast evidence. | If the primary audience is clients, add services/pricing language and a stronger enquiry CTA; if peers, add technical depth and repo-first links. |
| A2 | Secondary audience is **engineers and collaborators** who will open the GitHub repositories. | Medium | Repository links, stack detail, verification sections. | If peers dominate, move repository links onto cards. |
| A3 | Tertiary audience is **potential clients or mentors** arriving from a shared link or profile. | Low | Contact prominence, privacy reassurance. | If clients dominate, Contact becomes the primary CTA and case studies need outcomes. |
| A4 | Readers will scan **titles, summaries and stack labels** before reading any prose. | Medium (widely observed web behaviour; not measured here). | Card anatomy, one-line summaries, ≤3 tags. | If deep reading is expected, expand prose measure and contents navigation. |
| A5 | Peace is applying for **software development roles**, not selling design or product services. | Low. Inferred from the project set; not confirmed. | Positioning statement, CTA wording, absence of service pages. | If positioning is broader, the hero and About need a different frame. |
| A6 | The site will be **single-language (English)** at launch. | Medium; matches `docs/architecture.md` R15 default. | No language switcher, no locale routing. | Adds routing, a persistent language control and per-locale content. |

**Do not** convert A1–A6 into claims on the site ("hire me", "available for work", "I build production systems"). Availability, seniority and specialism are **[CONTENT REQUIRED]**.

### 2.2 Positioning options

| Option | Home hero claim | Strength | Risk |
| --- | --- | --- | --- |
| **P1 — Evidence-first engineer** | "I build small, working software — and I can show you how it works." | Matches the verified material: four documented CLI systems, tests, design notes. Honest at an early career stage. | Undersells if the Director has stronger commercial experience not yet supplied. |
| **P2 — Craft and systems thinker** | "I care about the rules behind the interface — validation, fairness, state." | Differentiates through the actual content (fairness rules, SLA rules, state machines). | More abstract; weaker for non-technical screeners. |

**Recommendation:** P1 as the frame, with P2 as the supporting idea in About and in case-study "How it works" sections. Both are supported by verified material; neither requires invented claims. **[DECISION REQUESTED]**

### 2.3 Success signals (qualitative, to be confirmed)

No analytics were specified or approved (`docs/architecture.md` R12). Until the Director defines a metric (`R20`), the design optimises for these observable behaviours, which QA can check without tracking users:

1. A first-time visitor can name what Peace does and reach a project in one interaction.
2. A visitor can tell, from a project page, what Peace personally built.
3. A visitor can contact Peace from any page in at most two interactions.
4. No page requires horizontal scrolling at 320 CSS px width.

---

## 3. Information architecture

### 3.1 Sitemap

```text
/                       Home
/about                  About
/projects               Projects index
/projects/{slug}        Project detail / case study
/contact                Contact (dedicated route — required)
/privacy                Privacy notice (conditional on contact data or analytics)
/404                    Not found (system)
/error                  Unexpected error (system)
```

Deliberately **not** in launch scope: writing/blog (`R8` unresolved), services, testimonials, résumé download (unless supplied), newsletter, search, admin.

**Why no search:** with four or five projects, search adds a field, an empty-results state, result ranking and keyboard behaviour for no user benefit. Revisit above roughly 20 projects or if writing is added.

### 3.2 Navigation model

**Header (all pages)**

- Identity: name or wordmark, linking to `/`. On mobile it must not be truncated to an unreadable string.
- Primary links, in this order: **About · Projects · Contact**.
- Contact is visually emphasised (primary button style) but remains a normal link in the same landmark. It is the required dedicated route.
- Current page: `aria-current="page"` **and** a non-colour indicator (weight change plus a 2 px underline). Colour alone fails 1.4.1.
- No "Home" item: the identity link is the home affordance and is a web convention. Screen-reader users still get an accessible name of "Peace Onma Oigoga — home".

**Footer (all pages)**

- Contact email `peaceoigoga77@gmail.com` as a `mailto:` link (the fallback when the form fails).
- Telephone `09160652443` as a `tel:` link with a human-readable visible label. The displayed and dialled strings are recorded Director decisions; the international dialling form is unresolved (QA `Q-05`).
- GitHub profile `https://github.com/onma77` and LinkedIn profile `https://www.linkedin.com/in/peace-oigoga-9b7ba3364/`, both with `target="_blank"` and `rel="noopener noreferrer"`, and both announced as opening in a new tab.
- Repeat of the four primary destinations.
- Privacy notice link, when it exists.
- "Last updated" date for the site or the page, if the content pipeline can supply it. Do not fake recency.
- All contact details are **selectable text**, never images.
- No newsletter signup, no social widgets, no third-party embeds.
- The phone number and email must not be placed in metadata, structured data or analytics payloads (accepted-risk mitigation in `docs/product/requirements.md` §8).

**Consistent help (3.2.6, Level A):** contact details appear in the same relative position in the footer on every page, and Contact is always in the same header position. This is a conformance requirement, not a preference.

### 3.3 Page inventory

| Route | Page purpose | Primary action | Secondary action | Content status |
| --- | --- | --- | --- | --- |
| `/` | Establish who Peace is and route to evidence | View projects | Contact me | Copy **[CONTENT REQUIRED]**; structure specified §4 |
| `/about` | Explain background, working approach, context | View projects | Contact me | Entirely **[CONTENT REQUIRED]**; structure specified §4.6 |
| `/projects` | Let a reader compare and choose a project | Open a project | Contact me | 4 publishable; 1 blocked (B1); 1 sources-limited (§6.4) |
| `/projects/{slug}` | Prove what Peace built and how | Contact me | Next project / repository | Per-project; template §6 |
| `/contact` | Start a conversation | Send message | Email directly | Destination/retention **[DECISION REQUESTED]** |
| `/privacy` | Explain what contact data is collected and kept | — | Contact | Required if data is stored or analytics added (`R16`) |
| `/404` | Recover from a bad link | View projects | Contact | Copy design only |

### 3.4 URL and metadata rules

- Slugs are lowercase, hyphenated, stable and human-readable (`/projects/tournament-lab`). Renaming a live slug requires a redirect; this is a frontend/coordinator concern, recorded in the handoff.
- One `h1` per page. The `h1` is the page's real title, not the site name.
- Title pattern: `{Page} — Peace Onma Oigoga`; project pages use the project title first.
- Meta description: unique per page, 120–160 characters, drawn from real content. No keyword stuffing.
- Canonical URL on every page; Open Graph and Twitter card metadata.
- **Since verified project imagery is unavailable**, social preview images should be generated typographically from the project title and site tokens rather than borrowed stock images. This is a frontend task; the token values are in §10.
- `sitemap.xml` and `robots.txt` generated from the route list; `/privacy` included only when published.

### 3.5 Content hierarchy principle

Across the site: **claim → evidence → action**, in that order, at every level.

- Page level: what this page is → the substance → the next step.
- Card level: what the project is → what Peace did → open it.
- Section level: heading that states the point → supporting detail.

Never lead with a decorative image, a quote, or an unverifiable statistic.

---

## 4. Page structures

### 4.1 Home — objective

Answer three questions in order, without scrolling on a 360×640 phone where possible: *Who is this? What have they built? How do I reach them?*

### 4.2 Home — section specification

| # | Section | Purpose | Content requirements | Notes |
| --- | --- | --- | --- | --- |
| 1 | Header | Orientation and navigation | Name/wordmark | §3.2 |
| 2 | Hero | Identity, role, one-sentence positioning | Name; role line; 1–2 sentence value statement; primary + secondary CTA | **[CONTENT REQUIRED]** — no availability badge, no years-of-experience figure, no employer claims unless supplied |
| 3 | Featured work | Immediate evidence | 3 project cards | Hidden entirely if fewer than 1 project is publishable; About section then moves up |
| 4 | Working approach | Differentiation without metrics | 3 short principles, each ≤20 words | **[CONTENT REQUIRED]**; omit section rather than fill with generic copy |
| 5 | About teaser | Human context | 2–4 sentences + link to `/about` | Optional portrait |
| 6 | Contact band | Convert interest | One sentence + email + link to `/contact` | Reuses footer help pattern |
| 7 | Footer | Navigation, fallback contact, legal | See §3.2 | |

### 4.3 Home hero specification

**Type-only variant (default, because no verified portrait exists):**

- Eyebrow (mono, 12–14 px, letter-spaced, muted): `SOFTWARE DEVELOPER` or the Director's preferred role label **[CONTENT REQUIRED]**.
- `h1`: the person's name, or the positioning sentence if the name is the wordmark. Recommended: name as `h1`, positioning as a following paragraph — this keeps the document outline honest and makes the name findable.
- Supporting paragraph: maximum 2 sentences, maximum ~220 characters, 60–75 characters per line.
- CTA row: **View projects** (primary), **Contact me** (secondary text button).
- A 1 px rule and mono metadata line (for example "Based in Nigeria · Works in Python and Go") only if the Director confirms every item. No flags or emoji.

**Portrait variant:** portrait sits right on ≥1024 px, above the text on mobile; 4:5 or 1:1 crop; explicit width/height; descriptive `alt` only if the portrait conveys identity, otherwise empty `alt` with the name already adjacent. Never a stock photo of a different person.

**Primary CTA rationale:** "View projects" wins over "Contact me" because the reader's first question is *can this person build?*, and every verified asset on this site is project evidence. Contact stays one interaction away in the header at all times, so the cost of not leading with it is low. **[ASSUMPTION]** tied to A1; revisit if the audience decision says otherwise.

### 4.4 Home — states

| State | Behaviour |
| --- | --- |
| No published projects | Hide section 3; hero secondary CTA becomes primary; no empty placeholder on Home. |
| One or two featured projects | Show what exists; do not pad the grid with placeholders. |
| Content fetch failure (only if content is loaded client-side) | Section is omitted, not rendered as a broken frame. Server-rendered content should make this state impossible; if it can still happen, log and show nothing rather than an error on the landing page. |
| Very long name or role | Headline wraps to a maximum of 3 lines on mobile; no clipping, no ellipsis on the `h1`. |

### 4.5 Home — what must not be added

- Auto-rotating carousels, parallax, animated counters, marquees, "scroll to explore" prompts.
- Skill percentage bars, logo walls, testimonials, or client names without written permission and a real source.
- A cookie banner for analytics that has not been approved.

### 4.6 About page structure

| Block | Content | Requirement |
| --- | --- | --- |
| `h1` + intro | Who Peace is and what kind of work he wants | 2–4 sentences, first person or neutral third person, chosen once and used consistently |
| Background | Education, training, relevant experience | **[CONTENT REQUIRED]**; factual dates only |
| How I work | 3–5 principles with a concrete example each | No generic claims ("passionate", "detail-oriented") |
| Tools and technologies | Grouped list (languages, tools, practices) | Only technologies actually used in the featured projects or confirmed by the Director; no proficiency percentages |
| Selected work link | Route to `/projects` | — |
| Contact | Email + link | Consistent with footer |

About must be readable as plain prose without images. It must not duplicate the Home page verbatim; Home is the summary, About is the detail.

---

## 5. Projects index

### 5.1 Layout

- `h1`: "Projects" (short, exact).
- Intro: one or two sentences explaining selection criteria. Example pattern: "Selected projects, mostly command-line tools in Python and Go. Each page explains what I built and how it works." — only if true after content review. **[CONTENT REQUIRED]**
- Grid: 1 column mobile, 2 columns ≥768 px, 3 columns ≥1024 px. Cards align to a shared baseline; rows do not need equal heights but must not look ragged — use consistent internal spacing rather than stretching content.
- Gap: 16 px mobile, 24 px tablet, 32 px desktop.
- Ordering: a manual `order` value, with `featured` projects first. Default order must be intentional, not alphabetical or by commit date, because neither reflects relevance.

### 5.2 Card anatomy

Zones, top to bottom. Every zone is optional except 2, 3, 4, 5 and 6. Collaboration status is always present in zone 2; year and status badge are optional.

| Zone | Content | Rules |
| --- | --- | --- |
| 1. Media | Screenshot, diagram or abstract typographic plate | 3:2 or 16:10; fixed aspect ratio to prevent layout shift; `alt` describes what is shown or empty if decorative; no stock imagery; if no media, the card renders without a gap |
| 2. Meta line | Collaboration label, optional status badge, optional year | Mono, 12–13 px, muted; only verified values. Collaboration is one of "Collaborative", "Solo", "Unknown"; status only if factual ("Work in progress", "Backend only"); e.g. "Collaborative · 2026". Never guess collaboration from a repository name. |
| 3. Title | Project name, `h3`, **containing the link to `/projects/{slug}`** | 2 lines max on mobile, no ellipsis mid-word; the focus ring wraps the link text, not the whole card |
| 4. Summary | One or two sentences from the verified description | ≤160 characters, 3 lines max; written per card, not auto-truncated from the case study |
| 5. Tags | 1–3 technology labels | Non-interactive at launch; if more than 3, show `+N` with an accessible label ("2 more technologies"); no proficiency claims |
| 6. Repository button | External link to the exact GitHub URL, visible label "GitHub repository" | `target="_blank"` + `rel="noopener noreferrer"`; accessible name includes the project name and "opens in a new tab"; minimum 24×24 px target |

**Exactly two interactive targets, and no giant link.** The card container is not clickable and is not a link. The title opens the case study; the repository button opens the repository. This is required by `docs/product/requirements.md` §3.2 and matches `docs/frontend/phase-1-frontend-plan.md` §7.3: a card that is itself a link *and* contains an external link has ambiguous activation and fails label-in-name expectations. Hover may tint the container, but activation happens only on the two links.

**If project detail pages are deferred** (QA `Q-01`), the title link is removed and the repository button becomes the card's only action. No other layout change is needed; the card must not be retrofitted into a single giant link.

**Accessible names:** the title link's name is the project name, and the summary is connected with `aria-describedby` so the link is not read as a bare name. The repository link's accessible name is "GitHub repository for {project name} (opens in a new tab)"; the visible words "GitHub repository" must appear inside that accessible name (label in name). The arrow or external-link icon is decorative.

### 5.3 Scannability rules

- A reader must be able to compare all projects on **name, one-line summary and technologies** without opening any of them.
- No card body text below 14 px; no grey-on-grey summaries (measured values in §10.6).
- Maximum three tags visible; taxonomy is controlled, not free text.
- Consistent verb form in summaries ("Records…", "Generates…", "Tracks…"), not mixed marketing and technical registers.
- The number of cards visible before scrolling at 390×844 with default text size should be at least two.

### 5.4 Filtering and tagging — decision

**Recommendation: no interactive filtering at launch.**

Justification, tied to the actual inventory:

1. Four or five projects fit in one desktop view and roughly two mobile screens. Filtering saves little.
2. The set has no strong orthogonal facets: three verified projects are Python CLIs, one is a Go backend, and one is unverifiable. A filter with a single populated category produces dead ends.
3. Filters require additional states (selected, no results, reset, URL sync, keyboard model), all of which need design, build and QA for no demonstrated benefit.
4. Tags already support scanning without interaction.

**Trigger conditions for adding filters** (record these; do not add filters before one is true):

- More than 9 published projects, **or**
- Two or more genuinely populated facets (for example language and project type) each with at least three projects, **or**
- A user test shows people failing to find a known project.

**Pre-defined upgrade path, so no redesign is needed later:**

- Convert tags into a single-select filter row of toggle buttons above the grid, `All` first, plus a result count announced politely.
- State lives in the URL query so filtered views are linkable and survive reload.
- The filter row is a labelled group; selection is conveyed by more than colour; keyboard operable with standard button semantics; no custom listbox.
- Filtered empty state replaces the grid with an explanation and a "Show all projects" action, and focus moves to the result heading.
- Cards, grid and page header do not change.

### 5.5 States

| State | Content | Behaviour |
| --- | --- | --- |
| Default | All published projects | — |
| **Fewer than five published** | Render only the verified entries; no placeholder cards | This is a **known contradiction** with "exactly five cards" (`docs/product/requirements.md` §3.2, QA `AC-PROJ-01`). The design does not pad the grid with an unverified card or a dead repository link. Escalated in §13 (B1). |
| **PaddyCredit unresolved** | No card and no repository link | A 404 link fails QA `AC-PROJ-05` and is a credibility defect. The page states nothing about the project until the Director supplies access or approved copy. |
| **Empty (no published projects)** | Heading "No projects published yet." plus one sentence: "Selected work will appear here as it is ready." plus **Contact me** | Must look intentional, not broken. No dashed placeholder boxes, no "coming soon" tiles. |
| Filtered empty (future) | "No projects match these filters." plus "Show all projects" | Focus moves to this heading; announcement via a status region. |
| Loading (only if content is fetched after page load) | 3 skeleton cards matching final dimensions | Container marked busy; no infinite shimmer; no spinner that shifts layout. If pages are server-rendered, omit this state entirely. |
| Load error (same condition) | "Projects could not load." plus retry, plus email fallback | Error text is specific and non-technical; no stack traces or status codes in the UI. |
| Missing cover image | Card renders text-only | No grey box labelled "image unavailable". |
| Very long title/summary | Clamp to specified lines | Full text remains available on the detail page and in the accessible name. |

### 5.6 Adding projects without redesign

Design constraints that make growth safe:

- Card count is unbounded; the grid wraps. No fixed column count, no hand-positioned cards.
- All content comes from one project record; no bespoke layout per project.
- Project order is data, not markup.
- A project with zero media, zero tags or a missing year still renders correctly.
- Case-study sections are optional per project (§6); adding a section to one project does not require adding it to all.
- Slug is the only route parameter; new projects need no new routes or components.

Acceptance test for growth: adding a sixth project must be possible by adding one content record and one optional image, with no changes to card, grid, index or navigation.

---

## 6. Project detail / case-study model

### 6.1 Principle: a case study is an argument, not a template to fill

Every section answers a reader's question. If the answer does not exist, the section is **not rendered**. Empty headings, "TBD", "Coming soon" and lorem ipsum are prohibited.

### 6.2 Section model, in fixed order

| # | Section | Reader's question | Required? |
| --- | --- | --- | --- |
| 1 | Header (title, summary, meta, links) | What is this and what was my part? | Required |
| 2 | Context and problem | Why does it exist? | Optional |
| 3 | What I built | What did Peace personally do? | Required for team projects; recommended otherwise |
| 4 | How it works | What is the interesting engineering? | Optional |
| 5 | Verification | How do we know it works? | Optional — evidence only |
| 6 | What I learned / what's next | Reflection and honesty about limits | Optional |
| 7 | Links and further reading | Where to check | Required if a repository exists |
| 8 | Prev/next + contact CTA | What next? | Required |

Section headings are plain and specific: "The problem", "What I built", "How it works", "Testing and verification", "What I'd do next". No "The Challenge", no "The Solution", no "Impact" unless there is measured impact.

### 6.3 Content model (implementation-agnostic)

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | text | Yes | Project name as displayed; must match the Director-approved name |
| `slug` | text | Yes | Stable, unique, lowercase, hyphenated |
| `summary` | text ≤160 chars | Yes | Card text and meta-description base |
| `description` | text | Yes | The verified description from `docs/projects/verified-project-inventory.md`, Director-approved. Detail-page lead. |
| `repository` | {label, url} | Yes | Exact GitHub URL; must resolve publicly before launch |
| `collaboration` | enum `solo \| collaborative \| unknown` | Yes | Shown on the card; never guessed |
| `technologies` | list of labels | Yes | Verified languages/tools only; max 3 shown on card |
| `contribution` | text or list | No | Peace's documented part; required for a team project before a personal claim is made |
| `features` | list of text | No | Verified feature list; optional |
| `status` | enum or text | No | Only factual values, e.g. "Work in progress", "Backend only" |
| `year` | number or range | No | Only from repository timestamps or Director confirmation |
| `media` | image or diagram | No | `alt` required if informative; licence must be known |
| `sections` | list of {heading, body, media} | No | Rendered in fixed order; body supports paragraphs, lists, code samples |
| `links` | list of {label, url, kind} | No | Extra repository/demo links; supports the CampusFlow case |
| `featured` | boolean | No | Controls Home selection |
| `order` | number | Yes | Stable manual ordering |
| `published` | boolean | Yes | Drafts never render |

This is the same shape as `docs/frontend/phase-1-frontend-plan.md` §5.1; naming should be aligned in one schema, not duplicated in two. Deliberately excluded: metrics, testimonials, client names and "impact" fields. Adding any of these requires a sourced value and Director approval.

**Card-versus-detail interpretation:** `docs/product/requirements.md` §3.3 lists "verified description" among the minimum project fields. This design treats that as a **content-model** requirement: the card shows the ≤160-character `summary`, and the full `description` appears on the detail page. Rendering the full description on every card would add roughly four lines per card and defeat the scannability goal in §5.3. If the Director intends the full description to be visible on the card, that is a content-display decision that changes card height, not structure — recorded in §13 (B4).

### 6.4 Graceful degradation by documentation level

| Documentation level | Sections rendered | Example in current set |
| --- | --- | --- |
| **Rich** (README + design notes + tests) | All sections that have content | TournamentLab; CampusFlow (`campusflow-pd`), which also has a problem statement and design decisions |
| **Rich docs, unclear personal attribution** | Header, Context, How it works (honestly framed), Verification (only documented tests), Links. No "What I built" claim until the role is confirmed. | CLI Campus Help Desk — it has a README plus `docs/`, but "Engineer A/B" is not mapped to a person |
| **Source-verified, undocumented** (empty or absent README, readable code) | Header, a short "About this project" paragraph derived from source, technologies, Links, plus an explicit "documentation is limited" note. No section that would require guessing intent. | Period Tracker — README is 0 bytes, but the API surface is verifiable from the Go source |
| **Inaccessible** | Nothing. Do not publish a page. | PaddyCredit — until access or approved written copy is supplied |

**The "limited documentation" pattern** is a short, neutral note in the page body, for example: "This repository has no README. The description below is based on reading the source code." It must not imply features that were not verified, and it must not apologise repeatedly. One note, placed before the first section.

**Health data (Period Tracker):** the page must describe capabilities, not medical advice or clinical validity, and must not display or imply real user data. The code's own educational disclaimer is part of the verified content and should be reflected in the copy. This is a content-safety requirement, not an optional tone preference.

**Minimum viable case study** (the floor for publishing): title, summary, one to three bullets describing Peace's contribution (or an explicit "collaboration unknown" label), technologies, collaboration status, repository link, and either a context sentence or the limited-documentation note. Everything else is optional. This means a project cannot be blocked from publication by a missing "Impact" section.

### 6.5 Team contribution and credit

Team projects dominate this set, so credit must be handled precisely.

- Always separate **the project** from **Peace's part**. The required formulation is a role line, not a vague "we built".
- Use "My part:" followed by a concrete list, using only documented modules. Verified examples: CampusFlow — "My part: assignment, status workflow, work queue and reports (first sprint)"; TournamentLab — "My part: teams, fixtures and storage."
- Where the repository does not attribute a role to Peace, say so: "Collaborative project. Individual contributions are not documented in the repository." Do not convert participation into authorship. CLI Campus Help Desk is the current case.
- Name collaborators only with permission and only as they are already named publicly. The READMEs already name Terngu David Ayande and Offorbuzor Osinaka Divine; whether to repeat those names on the portfolio is a Director/collaborator-permission question, not an automatic right.
- Do not expand initials or infer identity from GitHub handles.
- Never claim sole authorship of a team repository. Never claim a collaborator's work.

### 6.6 Evidence and claims rules

| Claim type | Rule |
| --- | --- |
| Feature exists | Must be in the README or visible in the repository structure |
| Test count / coverage | Only if stated in the repository; quote the number and link to the source |
| Performance, users, revenue, adoption | Only with a verifiable source. Otherwise omit. There is no approved source today. |
| Dates | Only from commit history or supplied by the Director |
| "Production", "live", "deployed" | Only with a working, approved URL |
| AI assistance | Factual disclosure if the Director chooses to include it; do not editorialise |

### 6.7 Detail page states

| State | Behaviour |
| --- | --- |
| Unknown slug | Custom 404 with the site shell, a short explanation, links to Projects and Contact. Correct HTTP status. |
| No cover image | Header uses the typographic treatment: title, meta, rule. No placeholder image. |
| No repository link | Omit the links block rather than showing a disabled button. |
| Only one project | Hide prev/next; keep the "All projects" link. |
| Very long case study | Optional in-page contents list on ≥1024 px, generated from section headings; not a sticky sidebar if it would obscure focus (2.4.11). |
| Draft/unpublished project | Returns 404 to the public, not a partial page. |

### 6.8 Detail page header layout

- Breadcrumb or back link: "Projects" — one of the two, not both, to avoid duplicate navigation. Recommendation: a back link above the title on all viewports, because breadcrumbs with two levels add little and consume vertical space on mobile.
- `h1` = project title.
- Lead paragraph = summary or the first paragraph of the verified description.
- Meta list (definition list semantics): Collaboration, Status (if any), Role, Year, Technologies — only populated rows render.
- Link row: repository link(s) with visible label ("View the repository on GitHub") and the external-link indication described in §9.8.
- Divider, then sections.

### 6.9 Per-project readiness

| Project | Can publish today? | Missing before publication |
| --- | --- | --- |
| PaddyCredit | **No** | Repository access or approved written description; collaboration status; Peace's role; technologies; any verifiable feature. A 404 link cannot ship. |
| CLI Campus Help Desk | Yes, with neutral wording | Which of "Engineer A/B" is Peace (Q3); distinct positioning versus CampusFlow (Q2); a source note that MIT is declared |
| TournamentLab | Yes | Licence status (none declared); permission to name the collaborator; screenshots optional |
| CampusFlow | Yes | Licence status (none declared); AI-disclosure decision (B5); distinct positioning versus the CLI repository (Q2) |
| Period Tracker | Yes, as a source-verified and explicitly undocumented entry | Confirmation that an in-progress backend-only project should be published (Q4); approved description; "Backend only / work in progress" status label; health-data wording review; licence status |

This table makes the five-card conflict concrete: four entries can be published honestly today, and the fifth cannot. The design will not fill the gap with a dead link or invented copy. §13 (B1) puts the resolution to the Director.

---

## 7. Contact page

### 7.1 Objective and hierarchy

The page has one job: start a conversation with the least friction and the most honesty about what happens to the message.

Order: `h1` → one-sentence invitation → **direct contact block** (email, telephone, GitHub, LinkedIn) → form → privacy note → response expectation.

Showing direct contact **before** the form is deliberate: it is the accessible fallback if the form, JavaScript, the network or the mail provider fails, and it serves people who prefer their own mail client or telephone. All four details are selectable text, never images. `mailto:` and `tel:` links stay in the same tab; GitHub and LinkedIn open in a new tab with an announced indication.

### 7.2 Layout

- Single column, max 640 px for the form; page max width per §8.
- Direct contact block above the form, visually distinct but not a competing primary action.
- Form fields stacked; never side-by-side on mobile; name and email may sit side-by-side only ≥768 px and only if error text still has room beneath each field.
- Submit button full width on mobile, auto width on desktop; aligned left with the field column.
- No required-field asterisks without a legend; if any field is optional, mark that field "(optional)" instead of marking the rest required.
- All four fields are required, so no marker is needed; state "All fields are required" once, near the top.

### 7.3 Fields

| Field | Label | Type | Autocomplete | Helper text | Validation | Error message |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Name | text | `name` | None | Required; 2–80 characters after trimming; reject only whitespace | Empty: "Enter your name". Too short: "Your name must be at least 2 characters" |
| 2 | Email address | email | `email` | "I'll reply to this address." | Required; pragmatic format check (single `@`, domain with a dot); max 254 characters | Empty: "Enter your email address". Invalid: "Enter an email address in the correct format, like name@example.com" |
| 3 | Subject | text | `off` | None | Required; 3–120 characters after trimming; reject line breaks | Empty: "Enter a subject". Too short: "Your subject must be at least 3 characters". Too long: "Your subject must be 120 characters or fewer" |
| 4 | Message | textarea | `off` | "A sentence or two about what you have in mind is enough." plus remaining-character count when under 200 | Required; 10–2,000 characters after trimming | Empty: "Enter a message". Too short: "Your message must be at least 10 characters". Too long: "Your message must be 2,000 characters or fewer — you've used 2,140." |

**Length limits are proposals, not approved values.** They come from `docs/product/requirements.md` §4.2 and `docs/backend/phase-1-contact-architecture.md` §5, and QA tracks them as `Q-04`. Client and server must enforce identical limits; the server is authoritative.

Do not add a "What is this about?" category select on top of the required Subject field. It duplicates an existing field and adds a decision without a routing need.

**No placeholder-as-label.** Placeholders may be omitted entirely; if used, they must not repeat the label and must not carry instructions.

### 7.4 Validation behaviour

- Validate on submit, not on every keystroke. Re-validate a field on blur **after** the first submit attempt, so the user is not corrected mid-typing.
- Trim before validating and treat whitespace-only input as empty. Line breaks in the name and subject are normalised server-side; they are not surfaced as a user-facing error unless they change an otherwise valid value.
- On submit failure: render an error summary at the top of `<main>`, above the `h1` if a back link is present, move focus to it, and also render an inline message next to each invalid field. Wording must be identical in both places. This is the GOV.UK pattern and is cited in §1.4.
- Page title becomes "Error: Contact — Peace Onma Oigoga" so assistive technology announces the problem on navigation.
- Each invalid field gets `aria-invalid="true"` and is associated with its error text; the field is not replaced or re-created.
- Never clear entered values on error. Never disable the submit button as a validation strategy.
- Error summary container uses an alert role; it must not fire on page load.
- No error message may blame the user, use exclamation marks, or expose technical detail.

### 7.5 State matrix

| State | What the user sees | Focus / announcement | Requirements |
| --- | --- | --- | --- |
| Idle | Four empty fields, helper text, submit "Send message", privacy note | Normal order | — |
| Focus | 2 px focus ring with offset on every control, including the textarea and submit | — | §9.3 |
| Submitting | Button label changes to "Sending…", button disabled and marked busy, fields remain visible and readable, a polite status message says the message is being sent | Status region announces; focus stays on the button | Prevent double submission; keep the form recoverable |
| Validation error | Summary with heading "There is a problem", one link per error, inline messages, fields marked invalid | Focus to summary | §7.4 |
| Server error | "Your message could not be sent." plus "Try again, or email peaceoigoga77@gmail.com directly." Form values retained; retry available | Alert announced; focus to the message | Do not claim the message was received |
| Rate limited | "Too many messages have been sent from this connection. Try again in a few minutes, or email peaceoigoga77@gmail.com directly." | Alert | Do not reveal exact limits or internal identifiers |
| Success | Form replaced by a confirmation panel: "Thanks — your message has been received." plus what happens next and the email fallback | Heading receives focus; panel announced | Use "received" by default. Say "sent" only if the server confirmed delivery or hand-off; never simulate success |
| Network offline | Inline notice with the email fallback; submit re-enabled | Alert | Do not lose input |
| JavaScript unavailable | Standard form submission with server-rendered validation and the same messages | Normal page navigation | Progressive enhancement is required; the form must not depend on client-side rendering |

**Copy that must not be written until the backend is decided:** any promise of response time ("I usually reply within 24 hours"). If the Director supplies a real commitment, it may be shown; otherwise say only what is true, e.g. "I read every message."

### 7.6 Privacy note

Place it immediately above the submit button, at 14 px minimum, not hidden behind a tooltip.

Required content (exact wording depends on the backend decisions D9/D10):

1. What is collected: name, email address, subject and message.
2. Why: to read the message and reply.
3. Where it is sent: the site sends it to Peace's email through a named transactional email provider. The provider's name must be disclosed once the Director approves one.
4. What is not done: no marketing list, no sale, no third-party advertising.
5. How long it is kept: **pending D10**. The backend proposal is to deliver by email and keep no application database copy; if that is approved and implemented, say exactly that. If messages are stored, state the retention period and deletion route.
6. Link to the privacy notice when it exists (`R16`).

The note must not claim "we never store anything" unless that is true of the implementation. "Nothing is kept on this site; the message exists in my email inbox" is acceptable only if that is literally the architecture.

**Publication gate:** while D9 (provider) and D10 (retention) are unresolved, the form is not published. The page shows the direct contact block and a short line that the form is unavailable. Do not ship a form whose privacy statement cannot be completed truthfully.

### 7.7 Abuse protection constraints

The Director-recorded baseline (`docs/product/requirements.md` §4.2) and the backend proposal are: **honeypot field + timing check + server-side rate limiting**, with CAPTCHA only if abuse later justifies its privacy and accessibility cost.

- The honeypot is not a visible or labelled field. Put it in a wrapper marked `aria-hidden="true"` and `inert`, give the input `tabindex="-1"`, `autocomplete="off"` and a name that autofill will not target (never "name", "email", "phone" or "subject"). Clip it with `position:absolute; left:-9999px; width:1px; height:1px; overflow:hidden` inside a positioned container, and ensure it cannot create horizontal scroll. It must never receive focus, never appear in the accessibility tree and never be reachable by Tab.
- The timing check rejects submissions completed implausibly fast (proposal: under 3 seconds after form render). Both controls are bot-directed: they return the **same generic response** as a real submission while the server discards the message. That response is not a legitimate user's success state, and a human submission must never be classified as spam by a threshold that a normal typist can hit. If false positives are ever observed, the email fallback is already on the page.
- Rate limiting is server-side; the design specifies only the user-facing message in §7.5. Limit values are not exposed in copy.
- No CAPTCHA on day one. If one is approved later, it needs an accessible alternative and a privacy-notice update.
- Never block paste into any field, and never block password managers or autofill.

### 7.8 Contact page accessibility specifics

- Every field has a persistent visible label, programmatically associated.
- Helper text and error text are both referenced from the field, not just the last one.
- The email address is a real `mailto:` link and the telephone number a real `tel:` link, both with visible text.
- GitHub and LinkedIn links open in a new tab; the new-tab behaviour is in the accessible name, not conveyed by an icon alone.
- The success panel's heading is focusable programmatically (not a tab stop) so focus can land on it.
- No time limits, no auto-advance, no modal confirmation.

---

## 8. Responsive behaviour

### 8.1 Breakpoints

Mobile-first. These are content-driven breakpoints, expressed as ranges for design and as min-widths for implementation. Content must remain usable at **320 px and 375 px** (QA viewports VP-1 and VP-3), even though the named token steps start at 360 px; `base` therefore starts at 320 px.

| Token | Range | Grid | Page gutter | Container max | Nav |
| --- | --- | --- | --- | --- | --- |
| `base` | 320–479 px | 4 columns, 16 px gutter | 16 px (20 px at ≥400) | fluid | Disclosure menu |
| `sm` | 480–767 px | 4 columns, 20 px gutter | 24 px | fluid | Disclosure menu |
| `md` | 768–1023 px | 8 columns, 24 px gutter | 32 px | 720 px content / 100% | Disclosure menu |
| `lg` | 1024–1279 px | 12 columns, 24 px gutter | 40 px | 960 px | Inline nav |
| `xl` | 1280–1439 px | 12 columns, 32 px gutter | 48 px | 1120 px | Inline nav |
| `2xl` | 1440 px + | 12 columns, 32 px gutter | 48 px minimum | 1180 px, centred | Inline nav |

Implementation should use the three or four breakpoints that the layout actually needs; the extra ranges exist to describe behaviour, not to force six media queries.

### 8.2 Layout adaptation

| Element | base | md | lg+ |
| --- | --- | --- | --- |
| Header height | 56 px | 64 px | 72 px |
| Hero | Text only, stacked, 32 px top | 48 px top | Two columns if portrait exists (7/5 split) |
| Featured work | 1 column | 2 columns | 3 columns |
| Project card media | Full width, 3:2 | 3:2 | 3:2 |
| Projects index | 1 column | 2 columns | 3 columns |
| Project detail | Single column, prose 100% | Prose max 720 px | Prose 720 px + optional contents rail at ≥1200 px |
| About | Single column | Single column, 720 px prose | Two columns: prose 7/12, facts rail 4/12 with 1 column gap |
| Contact | Single column | Form 640 px, left aligned | Same, with the direct contact block beside the heading |
| Footer | Stacked groups | 2 columns | 4 columns, legal row beneath |

### 8.3 Navigation behaviour

**< 1024 px — disclosure menu (not a modal drawer)**

- A button labelled "Menu" with an expanded/collapsed state announced, controlling a panel that appears directly beneath the header.
- Button target at least 44×44 px, visually a text button with a 24 px icon; the word "Menu" is preferable to a bare hamburger for clarity.
- Opening moves the next Tab stop to the first link; focus is **not** trapped, because the panel is not modal and the rest of the page remains usable.
- `docs/product/requirements.md` §2 requires focus to be trapped "appropriately when modal". This pattern is not modal, so no trap applies and the condition is not triggered. If the Director later chooses a modal drawer, it must use a modal dialog with a real focus trap, `Escape`, scroll lock and focus restoration; that is a different component and a new decision.
- `Escape` closes the panel and returns focus to the button.
- Activating a link closes the panel.
- Panel links are full-width rows, minimum 48 px tall, with dividers.
- The panel pushes content down; it does not overlay it. No background scrim, no scroll lock, no focus trap, no `aria-modal`.
- On resize to ≥1024 px, the panel closes and the button is removed from the accessibility tree.
- Page behind remains scrollable; this avoids the scroll-position bugs and focus-loss that off-canvas drawers cause.

**≥ 1024 px — inline nav**

- Links in a single row, 16 px gap minimum between targets, current page marked with `aria-current="page"` plus weight and underline.
- Contact rendered as the primary button. It keeps the same accessible name as the mobile link ("Contact").
- No dropdowns, no mega-menus, no hover-only content.

**Sticky header:** allowed, but it must not hide focused content (2.4.11). Set a scroll offset equal to header height on all in-page targets. Do not auto-hide the header on scroll; that behaviour causes focus and orientation problems and saves little space.

### 8.4 Typography and measure

- Body text 16 px minimum on mobile, 17–18 px on ≥1024 px if the chosen typeface runs small.
- Measure: 60–75 characters for prose; 45–60 for card summaries.
- Headings scale fluidly between defined minimum and maximum; they never exceed 3 lines on a 320 px viewport.
- No justified text, no hyphenation on headings, no letter-spacing below 0 on body text.
- Line height 1.5 minimum for body; 1.1–1.25 for display sizes.

### 8.5 Images and media

- Every image has explicit width and height (or an aspect-ratio box) to prevent layout shift.
- Responsive sources with sensible widths; no image wider than needed at 2× density.
- Card media uses a fixed aspect ratio and `object-fit: cover`; no upscaling of small screenshots beyond 1.5×.
- Screenshots of terminal output must remain legible at 320 px: prefer cropped, high-contrast captures over full-window screenshots. If legibility fails, use a text excerpt instead of the image.
- No video at launch. If added, no autoplay with sound, and captions are mandatory.

### 8.6 Reflow and zoom

- Content must reflow to 320 CSS px without horizontal scrolling (1.4.10), including code samples, which scroll inside their own container rather than the page.
- At 200% zoom and 400% zoom, no content is clipped or overlapped; navigation remains operable.
- Text spacing overrides (1.4.12) must not clip labels, buttons or card text.
- Orientation is not locked; landscape phone must work.

---

## 9. Accessibility requirements

### 9.1 Target

WCAG 2.2 Level AA across all public pages. This is a **recorded Director requirement** in `docs/product/requirements.md` §6; `docs/architecture.md` still lists R19 as nominal, so the coordinator should keep the two documents consistent. This document adds no AAA requirements, but avoids gratuitous violations (for example, focus indicators that would also meet 2.4.13).

### 9.2 Landmarks and document structure

Each page uses:

| Landmark | Content | Notes |
| --- | --- | --- |
| Skip link | First focusable element | Targets `<main>`; visible on focus; 44 px target |
| `header` (banner) | Identity + navigation | One per page |
| `nav` | Primary navigation | Labelled "Primary" |
| `main` | Page content, one `h1` | `id` used by skip link |
| `footer` (contentinfo) | Contact, links, privacy | One per page |

- One `h1` per page.
- Headings descend without skipping levels; card titles are `h3` under an `h2` section heading, or `h2` if there is no section heading.
- Lists are marked up as lists; metadata uses definition-list semantics; the form uses a real `form` with associated labels.
- No `div` buttons, no click handlers on non-interactive elements, no positive `tabindex`.

### 9.3 Focus

- Every interactive element has a visible focus indicator: 2 px ring in the focus token, with a 2 px offset in the surface colour.
- Measured contrast: `#1A5FD0` on paper `#FAF8F3` = **5.51:1**; on white = **5.85:1**. The offset ensures the ring is separated from a dark button surface, where the ring colour itself has only 1.34:1 against the accent. The adjacent surface gap measures 7.38:1 against the accent, so the indicator remains perceivable.
- Focus is never removed without replacement; `outline: none` alone is prohibited.
- Focus order follows reading order: skip link → identity → nav → main content → footer.
- Focus is not obscured by the sticky header: apply scroll offset equal to header height, per 2.4.11.
- On route change in a single-page implementation, focus moves to the `h1` or a route-announcement region; the document title updates. (If multi-page, the browser handles this.)

### 9.4 Keyboard interaction

| Element | Keys | Expected behaviour |
| --- | --- | --- |
| Skip link | Tab, Enter | Visible on focus, jumps to main |
| Nav disclosure button | Enter, Space | Toggles panel; state announced |
| Nav disclosure | Escape | Closes; focus returns to button |
| Nav links | Tab, Enter | Standard; panel closes on activation |
| Project card | Tab, Enter | Two stops: the title link, then the Repository button. The focus ring follows the focused link, not the whole card. |
| Form fields | Tab, Shift+Tab | Standard order; textarea supports Enter for new lines, form submits via the button |
| Error summary links | Tab, Enter | Move focus to the related field |
| Submit | Enter, Space | Submits once; disabled/busy during submission |

No keyboard trap anywhere. No drag-only interaction is planned (2.5.7 satisfied by design). Target size: minimum 24×24 CSS px (2.5.8); the design targets 44×44 for primary controls and 24×24 minimum for inline links.

### 9.5 Colour and contrast (measured)

Computed with the WCAG relative-luminance formula on the final tokens in §10.6. **Normal text requires 4.5:1; large text 3:1; non-text UI boundaries and focus indicators 3:1.**

| Pair | Ratio | Verdict |
| --- | --- | --- |
| Body ink `#171A1F` on paper `#FAF8F3` | **16.43:1** | Passes AA/AAA |
| Body ink on white surface | **17.44:1** | Passes AA/AAA |
| Muted text `#575F6A` on paper | **6.09:1** | Passes AA |
| Muted text on white | **6.46:1** | Passes AA |
| Accent link `#0B5D4B` on paper | **7.38:1** | Passes AA/AAA |
| Accent link on white | **7.83:1** | Passes AA/AAA |
| White text on accent button | **7.83:1** | Passes AA/AAA |
| Accent hover `#08483A` on paper | **9.90:1** | Passes |
| Focus `#1A5FD0` on paper | **5.51:1** | Passes non-text 3:1 |
| Focus on white | **5.85:1** | Passes non-text 3:1 |
| Accent text on accent tint `#E6F0EC` | **6.73:1** | Passes AA |
| Ink on tag fill `#EDE7DA` | **14.16:1** | Passes |
| Muted on tag fill | **5.24:1** | Passes |
| Form border `#767C86` vs paper | **3.96:1** | Passes non-text 3:1 |
| Chip border `#767C86` vs chip fill | **3.41:1** | Passes non-text 3:1 |
| Error `#B3261E` on white | **6.54:1** | Passes AA |
| Error on paper | **6.16:1** | Passes AA |
| Error text `#9B1C14` on error tint `#FDECEA` | **7.15:1** | Passes AA |
| Success `#146C43` on white | **6.45:1** | Passes AA |
| Warning text `#7A4A08` on warning tint `#FBF0DC` | **6.62:1** | Passes AA |
| Paper text on ink panel `#171A1F` | **16.43:1** | Passes |
| Muted panel text `#C9C4B8` on ink panel | **10.03:1** | Passes |
| Mint `#8FD3B6` on ink panel | **10.10:1** | Passes |
| Disabled text `#7A828C` on paper | **3.66:1** | Below 4.5; disabled text is exempt from 1.4.3, but must never carry essential information |
| Decorative divider `#D8D2C6` on paper | **1.42:1** | Acceptable **only** as decoration, never as the sole input border or state indicator |

Rules: colour never carries meaning alone (links are underlined in prose; current nav item uses weight and underline; errors use icon/text plus colour); no text over imagery without a measured overlay.

### 9.6 Forms

- Visible labels, programmatically associated; no placeholder-only fields.
- Error summary plus inline errors, with matching wording; focus moved to the summary on failed submit.
- `aria-invalid` only on invalid fields; error text referenced by the field.
- Success and server-error messages in a status/alert region; focus management as in §7.5.
- Values preserved on error.
- No time limits; no redundant entry (3.3.7) — the form asks for each piece of information once.
- Autocomplete tokens present so password managers and autofill work.

### 9.7 Motion

- Respect `prefers-reduced-motion: reduce`: remove transforms, parallax, smooth scrolling and staged reveals; keep opacity changes at ≤120 ms or remove them too.
- No auto-playing video, no carousels, no cycling text, no animated background.
- Micro-interactions (hover, focus, button press) are limited to colour, border and shadow changes of 120–180 ms.
- Nothing may flash more than three times per second.
- Scrolling is user-initiated; no scroll-jacking or scroll-triggered reveals that hide content until animated in.

### 9.8 Content and media accessibility

- Link text describes the destination ("View TournamentLab on GitHub", not "here"). If the visible text is short, add a programmatic clarification.
- External links to GitHub and LinkedIn open in a new tab (`target="_blank"` with `rel="noopener noreferrer"`) and announce that behaviour in the accessible name. `mailto:` and `tel:` links stay in the same context. Internal links never open a new tab.
- A visible or screen-reader-only indication accompanies every new-tab link. Consistency is required across all repository, GitHub and LinkedIn links.
- Images: meaningful `alt` for diagrams and screenshots; empty `alt` for decorative rules and textures; never a filename as alt.
- Terminal output shown as an image must have a text equivalent in the page body.
- The page language is declared; if any quoted content is in another language, it is marked.
- No text baked into images where it is the only copy.
- Abbreviations are expanded on first use.
- Time, dates and numbers use a consistent format; no ambiguous `03/04/2026`.

### 9.9 QA heuristics for this design

QA should be able to test these without judgement calls:

1. Tab from page load reaches skip link, then identity, then nav, then main content, in that order.
2. Every focus stop is visible against its background.
3. The mobile menu opens, closes with Escape, and returns focus.
4. Submitting an empty contact form moves focus to the error summary and links to each of the four fields (when the form is published).
5. The success state is announced and focus lands on its heading, and the wording does not claim delivery the server has not confirmed.
6. At 320 px width and 200% zoom, no horizontal scrolling occurs except inside code blocks.
7. Reduced-motion mode removes all non-essential movement.
8. No interactive element has a target smaller than 24×24 CSS px.
9. No page has more than one `h1` or a skipped heading level.
10. Contrast of every text and UI pair matches §9.5.
11. Each project card has exactly two focus stops: title, then GitHub repository; the repository link announces that it opens in a new tab.
12. Each card's repository `href` matches the approved URL exactly and resolves for a logged-out visitor.

---

## 10. Visual direction

Two directions are specified in full, plus one considered and rejected. All three are implementable with the same IA and component model; switching direction changes tokens, type and imagery, not structure.

### 10.1 Direction A — "Editorial Engineer" (recommended)

**Idea:** a well-set document. Warm paper, near-black ink, one deep green accent, a serif for display and a neutral sans for interface text. Typography does the work that project screenshots cannot.

**Why it fits this specific portfolio, not just personal taste:**

- None of the four publishable projects has verifiable imagery: three are terminal tools and one is a backend API. A media-independent layout is a functional requirement here, not an aesthetic preference.
- The strongest verified material is explanatory: fairness rules, SLA rules, validation rules, test suites. Display typography and generous prose measure support exactly that content.
- It reads as credible in a printed or PDF context and in a screenshot pasted into a hiring thread, both common recruiter behaviours.
- It avoids the "dark neon developer theme" cliché that many early-career portfolios share, which is a differentiation choice with a defensible rationale but still a judgement call. **[ASSUMPTION]**

**Mood:** calm, precise, slightly warm. Closer to a technical journal than a marketing site.

**Risks / trade-offs:**

- Restrained; may feel less immediately "impressive" in a five-second scan than a dark, animated site.
- Requires disciplined copywriting; weak copy is more visible in a typographic layout.
- Serif display faces need careful sizing and fallbacks; two families add a small font payload.

**Imagery:** typographic plates, cropped terminal output with a text equivalent, simple line diagrams. No stock photography, no abstract gradient art.

### 10.2 Direction B — "Systems Terminal"

**Idea:** the interface borrows from the tools being presented. Dark-first surfaces, monospaced labels, hairline rules, a mint accent, status-like tags.

**Why it could fit:** three verified projects are CLI tools; a terminal-adjacent aesthetic is coherent with the subject matter and immediately signals "developer". It is memorable.

**Risks / trade-offs:**

- Long-form reading on dark surfaces is harder for many people, and case studies are long-form.
- Without verified screenshots, dark cards can look empty; the look depends on visual texture the content cannot supply.
- Doubles QA and token maintenance if a light theme is also required; a single dark theme risks poor printing and poor projection.
- Strongly trend-linked; ages faster than Direction A.
- Higher risk of contrast regressions across many dark surface levels (three surface tones already needed).

### 10.3 Direction C — "Swiss Studio" (considered, not recommended)

White, cobalt accent, grotesque type, heavy grid. Clean and safe, but generic: it could belong to any developer, and it offers nothing that the verified content specifically supports. Keep as a fallback if the Director rejects both A and B.

### 10.4 Comparison

| Criterion | A Editorial | B Systems Terminal | C Swiss Studio |
| --- | --- | --- | --- |
| Readability of long case studies | High | Medium | High |
| Works with zero verified imagery | High | Medium | High |
| Differentiates from typical developer portfolios | Medium–high | High | Low |
| Distinctiveness tied to actual content | High | High | Low |
| Accessibility risk | Low (measured, single theme) | Medium (dark surfaces, more pairs) | Low |
| Implementation and QA cost | Low | Medium–high | Low |
| Longevity | High | Low–medium | Medium |
| Print / PDF / screenshot quality | High | Low | High |
| Risk if copy is weak | Medium | Low (texture carries it) | Medium |

### 10.5 Recommendation

**Adopt Direction A**, with two restrained borrowings from B:

1. Monospaced type for small metadata only — eyebrows, dates, tags, table figures — never for body copy.
2. A single dark "ink panel" used at most twice per site (Home hero background band and footer, or the Contact band), to add contrast without maintaining a second full theme.

This gives an ownable, content-led identity with the lowest accessibility and maintenance risk. **[DECISION REQUESTED — Director approves visual direction, `R10`]**

**What would change this recommendation:** if the Director has strong brand assets or a personal preference for dark-first; if a portrait and high-quality project screenshots become available (Direction A's typographic advantage weakens slightly, though it does not disappear); or if the audience decision shifts to clients, where warmth and legibility matter even more, which still favours A.

### 10.6 Design tokens

Tokens are named by role, not by appearance, so a visual direction change does not rename everything. Values below are Direction A.

#### Colour — semantic roles

| Token | Value | Role | Measured on |
| --- | --- | --- | --- |
| `color.bg` | `#FAF8F3` | Page background (warm paper) | — |
| `color.surface` | `#FFFFFF` | Cards, form fields, raised content | — |
| `color.ink` | `#171A1F` | Primary text | 16.43:1 on bg |
| `color.ink-muted` | `#575F6A` | Secondary text, helper text | 6.09:1 on bg |
| `color.ink-inverse` | `#FAF8F3` | Text on dark panel | 16.43:1 on panel |
| `color.ink-panel` | `#171A1F` | Dark band background | — |
| `color.ink-panel-muted` | `#C9C4B8` | Secondary text on dark band | 10.03:1 |
| `color.ink-panel-accent` | `#8FD3B6` | Accent text on dark band | 10.10:1 |
| `color.border-subtle` | `#D8D2C6` | Decorative dividers only | 1.42:1 — decoration only |
| `color.border-strong` | `#767C86` | Input borders, interactive boundaries | 3.96:1 on bg, 4.20:1 on white |
| `color.accent` | `#0B5D4B` | Links, primary button, focus-adjacent emphasis | 7.38:1 on bg |
| `color.accent-hover` | `#08483A` | Hover/pressed | 9.90:1 on bg |
| `color.accent-tint` | `#E6F0EC` | Selected/quiet emphasis background | accent text 6.73:1 |
| `color.on-accent` | `#FFFFFF` | Text on accent button | 7.83:1 |
| `color.focus` | `#1A5FD0` | Focus ring | 5.51:1 on bg, 5.85:1 on white |
| `color.error` | `#B3261E` | Error border/text | 6.54:1 on white |
| `color.error-strong` | `#9B1C14` | Error text on error tint | 7.15:1 on `#FDECEA` |
| `color.error-tint` | `#FDECEA` | Error message background | — |
| `color.success` | `#146C43` | Success text/border | 6.45:1 on white |
| `color.warning` | `#7A4A08` | Warning text | 6.62:1 on `#FBF0DC` |
| `color.chip-bg` | `#EDE7DA` | Tag fill | ink 14.16:1 |
| `color.disabled-text` | `#7A828C` | Disabled labels | 3.66:1 — exempt, never essential |

Rules: no hard-coded hex in components; components reference roles. Dark-panel variants are overrides, not a separate palette. If a dark theme is later approved, it redefines these roles and re-runs the contrast table.

#### Typography

| Token | Size (mobile → desktop) | Line height | Weight | Use |
| --- | --- | --- | --- | --- |
| `type.display` | 40 → 60 px (2.5 → 3.75 rem) | 1.05 | 600 | Home `h1` only |
| `type.heading-1` | 32 → 44 px (2 → 2.75 rem) | 1.1 | 600 | Page `h1` |
| `type.heading-2` | 26 → 32 px (1.625 → 2 rem) | 1.2 | 600 | Section headings |
| `type.heading-3` | 20 → 22 px (1.25 → 1.375 rem) | 1.3 | 600 | Card titles, sub-sections |
| `type.lead` | 18 → 21 px (1.125 → 1.3125 rem) | 1.5 | 400 | Intro paragraph |
| `type.body` | 16 → 17 px (1 → 1.0625 rem) | 1.6 | 400 | Prose |
| `type.body-sm` | 14 px (0.875 rem) | 1.55 | 400 | Helper text, meta |
| `type.label` | 14 → 15 px | 1.4 | 500 | Form labels, buttons |
| `type.mono` | 12 → 13 px (0.75 → 0.8125 rem) | 1.5 | 500, tracking 0.04em, uppercase | Eyebrows, tags, dates |
| `type.code` | 14 px | 1.6 | 400 | Code samples, terminal excerpts |

Typefaces: **display serif** and **body sans** from open licences (see §10.9). Suggested pairing: Source Serif 4 for display, Inter for interface and body, IBM Plex Mono for metadata and code. Fallback stacks must be specified so the layout does not break if fonts fail. Maximum two families plus one mono; no third decorative face.

Fluid sizing uses clamped ranges, not breakpoint jumps, for the display and heading-1 sizes. Body text stays at fixed sizes for readability.

#### Spacing

4 px base unit. Scale: `2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128`.

| Context | Mobile | Desktop |
| --- | --- | --- |
| Inline gap (icon + label) | 8 px | 8 px |
| Field stack | 20 px | 24 px |
| Card padding | 20 px | 24 px |
| Card grid gap | 16 px | 24–32 px |
| Section vertical rhythm | 56–64 px | 88–96 px |
| Hero top padding | 40 px | 96 px |
| Prose paragraph gap | 16 px | 20 px |
| Content max width | 100% | 720 px prose / 1180 px page |

#### Radius, elevation, motion

| Token | Value | Use |
| --- | --- | --- |
| `radius.sm` | 4 px | Inputs, small controls |
| `radius.md` | 8 px | Cards, panels |
| `radius.lg` | 12 px | Large surfaces, images |
| `radius.pill` | 999 px | Tags, status chips |
| `elevation.0` | none, 1 px border | Default; preferred over shadow |
| `elevation.1` | `0 1px 2px rgba(23,26,31,0.06), 0 1px 3px rgba(23,26,31,0.08)` | Cards on hover only |
| `motion.fast` | 120 ms, cubic-bezier(0.2, 0, 0, 1) | Hover, focus colour |
| `motion.base` | 180 ms, same easing | Panel open, state change |
| `motion.slow` | 240 ms, same easing | Page-level transitions, if any |
| `z.sticky` | 100 | Header |
| `z.nav-panel` | 200 | Mobile menu |
| `z.skip` | 300 | Skip link when focused |

No shadows on text, no glow, no `blur` effects, no gradients behind text. Elevation is conveyed by borders first.

#### Breakpoints as tokens

`bp.sm 480`, `bp.md 768`, `bp.lg 1024`, `bp.xl 1280`, `bp.2xl 1440`. Grid and container values per §8.1.

### 10.7 Component behaviour summary

| Component | States to design and build |
| --- | --- |
| Primary button | default, hover, active, focus, disabled, loading/busy |
| Secondary/text button | default, hover, active, focus, disabled |
| Inline link | default, hover, active, focus, visited (visited must remain readable) |
| Nav link | default, hover, focus, current (`aria-current`) |
| Project card | default, hover, focus-within, no-media, long-title |
| Tag | default only (non-interactive); if filters are added: unselected, selected, focus |
| Input / textarea | default, hover, focus, filled, invalid, disabled, read-only (if any) |
| Error summary | hidden on load; populated after failed submit |
| Status message | success, error, informational, busy |
| Disclosure nav | collapsed, expanded, reduced-motion variant |
| Skip link | hidden, focused |

For each: specify the visual change, the accessible state change, and the keyboard behaviour. Visual-only hover effects are not sufficient state definitions.

### 10.8 Iconography

- Line icons, 1.5–2 px stroke, 24 px box, from one open-licensed set used consistently.
- Icons that duplicate adjacent text are decorative and hidden from assistive technology.
- No emoji as UI icons; no icon-only buttons without an accessible name.
- The arrow on cards is decorative; the link's accessible name comes from the title.

### 10.9 Fonts and licensing

| Family | Licence | Use | Note |
| --- | --- | --- | --- |
| Source Serif 4 | SIL Open Font License 1.1 | Display, headings | Variable; self-host a subset |
| Inter | SIL Open Font License 1.1 | Body, interface | Variable; check the chosen version's licence file |
| IBM Plex Mono | SIL Open Font License 1.1 | Metadata, code | Self-host, subset |

Self-host rather than loading from a third-party CDN: it avoids a third-party request, a privacy disclosure and a render-blocking dependency. Confirm the exact version and licence text before implementation; do not assume a font is free because it is popular. **[VERIFICATION REQUIRED at implementation]**

Direction B uses the same sans and mono, with mono promoted to labels, and would need no serif.

---

## 11. Content design conventions

These exist so that whoever writes copy produces consistent, honest text.

| Rule | Example |
| --- | --- |
| Sentence case for headings, labels and buttons | "View projects", not "View Projects" |
| Concrete verbs, no filler adjectives | "Records support tickets and assigns them by priority" |
| No unsupported superlatives | Never "cutting-edge", "passionate", "world-class", "seamless" |
| Second person for actions, first person for statements | "Email me" / "I built the assignment and reporting modules" |
| Name the reader's next step in link text | "Read the TournamentLab case study" |
| Errors state what to do, not what went wrong internally | "Enter an email address in the correct format, like name@example.com" |
| Numbers only with a source | "64 unit tests (see the README)" |
| Team work is explicit | "Team project with one other engineer. My part: …" |
| Collaboration status is visible | "Collaborative" / "Solo" / "Unknown" — never inferred from a repository owner |
| Limits are stated plainly | "Backend only. No frontend is included in this repository." |
| Health data is described cautiously | "A Go API that records periods and symptoms" — never "diagnoses", "treats" or "guarantees" |
| Status badges are factual | "Work in progress" only when the repository is genuinely unfinished; never as a marketing device |
| No fake urgency or scarcity | No "limited slots", no countdowns |
| Dates unambiguous | "November 2026", not "11/26" |

**AI-assistance disclosure:** the CampusFlow README states that an AI assistant supplied some code. Whether the portfolio mentions this, and how, is a positioning decision for the Director (§13, B5). If it is mentioned, it should be one factual sentence in the project's "How it works" or "Context" section, not a badge or an apology. Do not draft this copy until the Director decides.

**Do not write** an About page that claims years of experience, employers, clients, awards, speaking, publications or user numbers unless the Director supplies and approves the exact facts.

---

## 12. Frontend handoff checklist

The frontend engineer should be able to start from this list without re-reading the whole document.

### Decisions that must land first

- [ ] Director approves a visual direction (A recommended).
- [ ] Director confirms audience and positioning (A1–A6, P1/P2).
- [ ] Coordinator confirms whether this document is Phase 1 input or the Phase 2 draft.
- [ ] Contact delivery provider, recipient, retention decided; privacy copy approved (D9/D10).
- [ ] Project content supplied or approved, including distinct positioning for the two CampusFlow repositories (Q2) and how PaddyCredit is handled (B1).
- [ ] **The five-card requirement versus the unverifiable PaddyCredit entry is resolved** (§13 B1); do not let the frontend guess.
- [ ] **Detail-page scope confirmed** (QA Q-01 / project plan §3.1): title-link → detail page, or repository-only cards.
- [ ] Architecture/stack approved, with routes agreed.

### Tokens and foundations

- [ ] Colour roles implemented as tokens, no raw hex in components.
- [ ] Contrast pairs match §9.5; any new pair is measured and recorded.
- [ ] Type scale, spacing scale, radii, elevation and motion tokens match §10.6.
- [ ] Fonts self-hosted, subset, licensed, with fallback stacks and `font-display` strategy.
- [ ] Focus ring token applied globally, including inside dark bands.
- [ ] Reduced-motion variant available for every transition.

### Templates

- [ ] Home: hero, featured work (0–3 items), approach, about teaser, contact band.
- [ ] About: intro, background, working approach, tools, contact.
- [ ] Projects index: grid 1/2/3, two-link card (title + Repository), collaboration label, empty state, no-media card, long-title card.
- [ ] Project detail: header with optional meta rows, optional sections in fixed order, limited-documentation variant, prev/next, 404.
- [ ] Contact: direct contact block (email, phone, GitHub, LinkedIn), four-field form, all states in §7.5, progressive enhancement.
- [ ] Global: header, mobile disclosure, footer, skip link, error pages.

### Behaviour and accessibility

- [ ] Heading order and landmarks per §9.2 on every template.
- [ ] Keyboard matrix per §9.4 verified manually.
- [ ] Error summary plus inline errors, matching wording, focus to summary.
- [ ] Success and error announcements via status/alert regions, focus managed.
- [ ] Mobile menu: Escape closes, focus returns, no trap, no scroll lock.
- [ ] Card has exactly two focus stops (title, Repository); ring is never on the container.
- [ ] Every repository/GitHub/LinkedIn link has `target="_blank"`, `rel="noopener noreferrer"` and an accessible new-tab indication.
- [ ] Honeypot is not focusable, not in the accessibility tree, and never produces a user-visible error.
- [ ] Current navigation item indicated by more than colour.
- [ ] 320 px reflow, 200% and 400% zoom, text-spacing override tested.
- [ ] Target sizes ≥24×24 px, 44 px on primary controls.
- [ ] Images have dimensions and appropriate alt text; terminal images have text equivalents.
- [ ] Page titles unique and descriptive; project page titles update correctly.
- [ ] No autoplay, no carousel, no scroll-jacking.

### Performance and metadata

- [ ] LCP, INP and CLS targets from `docs/architecture.md` §3.2 measured, not assumed.
- [ ] Fonts and images do not cause layout shift.
- [ ] Canonical URLs, Open Graph, sitemap and robots generated from the route list.
- [ ] Typographic OG image fallback for projects without imagery.

### Explicitly not to build yet

- [ ] No filters, search, blog, CMS, dark-mode toggle, animations beyond tokenised transitions, or analytics until approved.
- [ ] No contact form until delivery and retention are decided.
- [ ] No placeholder project copy; unpublished projects stay unpublished.
- [ ] Do not pad the grid to five with an unverified card, a "coming soon" tile or a dead repository link.

### Evidence to return

- [ ] Screenshots at 320, 360, 768, 1024 and 1440 px for each template.
- [ ] Keyboard walkthrough notes.
- [ ] Contrast check output for the implemented tokens.
- [ ] Automated accessibility check output, with known false positives explained.
- [ ] List of deviations from this spec, with reasons.

---

## 13. Open questions and decisions required

### 13.1 Blocking conflicts (Director decision required)

| ID | Conflict | Why design cannot resolve it | Options | Recommended |
| --- | --- | --- | --- | --- |
| **B1** | `docs/product/requirements.md` §3.2 and QA `AC-PROJ-01` require **exactly five project cards**; PaddyCredit is a 404 and QA `AC-PROJ-05` makes public reachability a P0 gate. | Satisfying "five cards" requires content that does not exist; satisfying "no unverified content" requires four cards. Both rules cannot hold. | (a) Make `tayande/paddycredit` public or supply the current URL plus approved copy → five cards. (b) Supply an approved description but no repository link → still fails the "GitHub button on every card" rule unless that requirement is amended. (c) Ship four cards → the "exactly five" requirement and QA criterion must be formally amended. (d) Hold the Projects page until resolved. | **(a)**. If (a) is impossible, **(d)**. Never ship a dead link or invented description. |
| **B2** | QA `Q-01` / A-04 assumes cards link **only to repositories** and that only four routes exist; `docs/project-plan.md` §3.1 lists project detail pages, and this brief requires a case-study model. | The card's primary link target and the route inventory depend on the answer. | (a) Detail pages in scope: title → `/projects/{slug}`, repository button separate. (b) Detail pages deferred: repository button only; no case-study routes at launch. | **(a)**, because the brief requires the case-study model. The card is designed so (b) needs no redesign. |
| **B3** | QA `Q-06` / architecture R6: is the contact **form** required, or is email-only acceptable? | The form cannot be published until delivery and retention are decidable. | (a) Form with an approved provider and retention policy. (b) Direct contact block only. | **(b)** until D9/D10 are answered; the page is complete without the form. |
| **B4** | `docs/product/requirements.md` §3.3 lists "verified description" among minimum fields; this design shows the short summary on cards and the full description on detail pages. | Card height and scannability change if full descriptions render on every card. | (a) Summary on card, description on detail (this spec). (b) Full description on card. | **(a)**. |
| **B5** | CampusFlow's README discloses AI-assistant use; whether the portfolio mentions it is undecided. | Copy depends on a positioning decision, not a design one. | (a) One factual sentence. (b) Omit. | No recommendation; Director's call. Do not imply either way until decided. |
| **B6** | The phone number must be published (`docs/product/requirements.md` §4.1), but its international `tel:` form is undecided (QA `Q-05`), and publishing a personal number carries a scraping risk already recorded as accepted. | Design cannot invent a dialling format or a risk acceptance. | (a) Publish `09160652443` exactly as supplied. (b) Add an international `tel:` value while displaying the local string. (c) Withhold the phone and use the form/email. | **(b)** if international callers matter; otherwise (a). |

### 13.2 Open questions

| ID | Question | Owner | Blocks | Default if unanswered |
| --- | --- | --- | --- | --- |
| Q1 | Who is the primary audience, and what is the success metric? (`R1`, `R2`, `R20`) | Director | Positioning, CTA order, case-study depth | Design assumes A1; no availability or seniority claims |
| Q2 | Should both campus-helpdesk repositories be featured, and with what distinct positioning? (D4) | Director | Projects index | Publish both as separate repositories with distinct labels; never imply one codebase |
| Q3 | What was Peace's role in CLI Campus Help Desk? (D2) | Director | Contribution claim | "Collaborative project. Individual contributions are not documented." |
| Q4 | Should Period Tracker be published as an in-progress, backend-only project? (D3) | Director | Fifth/sixth entry | Publish with "Backend only · Work in progress" or omit |
| Q5 | Licensing: only CLI Campus Help Desk declares MIT; the others declare none | Director | Reuse of code/assets, screenshots | Link to repositories as-is; do not reuse code or assets |
| Q6 | Are screenshots, diagrams or recordings available and licensed? (D6) | Director | Card media, case-study visuals | Typographic cards; no placeholder imagery |
| Q7 | Contact delivery provider and verified sending domain (D9) | Director | Form launch | Direct contact block only |
| Q8 | Is anything stored, and for how long? (D10) | Director | Privacy note, form launch | Default proposal: email delivery, no application storage; do not publish until confirmed |
| Q9 | Is a privacy notice required at launch? (`R16`) | Director | Footer, form | Assume yes if any data is processed |
| Q10 | Analytics or none? (`R12`) | Director | Consent UI, privacy notice | None; no banner |
| Q11 | Brand assets: logo, portrait, colours or type preferences? (`R10`) | Director | Visual direction finalisation | Text wordmark; Direction A tokens |
| Q12 | Should the site state availability for work, and in what words? | Director | Hero, Contact | No availability claim |
| Q13 | Response-time commitment (D12) | Director | Success copy | "I read every message"; no time promise |
| Q14 | Is a writing/blog section required? (`R8`) | Director | Routes, nav | Not in launch scope |
| Q15 | Is the public `onma77/peace-portfolio` repository related to this project? | Director / coordinator | Content reuse, duplicate effort | Assume unrelated; do not read or reuse it |
| Q16 | Browser/device support matrix (`R18`) | Director | QA scope | Evergreen browsers plus current iOS/Android |
| Q17 | Is dark mode required? | Director | Token scope, QA | Single light theme with two dark bands |
| Q18 | May collaborators be named on project pages? | Director + collaborators | Team credit | Name only where already public in the README, otherwise describe roles |
| Q19 | Single-language English at launch? (`R15`) | Director | IA, metadata | Yes |
| Q20 | What is the approved content source of record for project and About copy? (QA `Q-08`) | Director | All copy | `docs/projects/verified-project-inventory.md` drafts, after Director approval; nothing is published from a draft |
| Q21 | Is the brief's project order the display order? (QA `Q-02`) | Coordinator | Card order | Manual `order` field; do not rely on list position |
| Q22 | Are project detail pages in scope? | Director / coordinator | See B2 | See B2 |

**Resolved since v0.1.0:** WCAG 2.2 AA (recorded Director requirement); four contact fields; repository button on every card; new-tab external links; real contact details (email, phone, GitHub, LinkedIn). These are no longer open design questions.

**Nothing in this list may be resolved by an agent.** Each requires the Director or coordinator.

---

## 14. Risks in this design direction

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Content never arrives, so the site ships with lorem or invented copy | Credibility damage; violates project rules | Publication gate: no page without real content; limited-documentation pattern is the fallback |
| PaddyCredit cannot be verified while five cards are required | Launch blocked by a requirement conflict; one entry missing | Resolve B1 before build; never ship a dead link or invented card |
| Duplicate CampusFlow entries confuse readers | Looks padded or careless | Resolve Q2/D4 before build; distinct positioning and an explicit "separate repositories" note; never merge them |
| Detail-page scope stays ambiguous | Card links and route inventory disagree | Resolve B2 before implementation; the card supports either outcome |
| Direction A feels too quiet to the Director | Rework after build | Approve direction before implementation; the token system allows a palette/type swap without structural change |
| Contact form ships without retention policy | Privacy and legal exposure | No form until D9/D10 are answered; direct contact block is the complete fallback |
| Period Tracker's health data is described carelessly | Ethical harm; implied medical advice | Source-based copy only; no real user data; keep the code's disclaimer; Director copy review |
| Team contribution wording overclaims | Reputational and ethical risk | Required role line; evidence links; Director review of every project page |
| Unlicensed assets or fonts | Legal exposure | Verify licences before use; self-host OFL fonts only |
| Adding filters later without the documented path | Ad-hoc UI, inconsistent states | Follow the upgrade path in §5.4; filters are a documented change, not a redesign |

---

## 15. Change log

| Version | Date | Change | Author |
| --- | --- | --- | --- |
| 0.1.0 | 2026-12-02 | Initial Phase 1 design direction, IA, page specifications, responsive and accessibility requirements, token proposal, handoff checklist | ui-ux-designer |
| 0.2.0 | 2026-12-02 | Reconciled with Director-recorded product requirements and peer Phase 1 documents: four-field contact form, repository button on every card, new-tab external links, real contact details, confirmed WCAG 2.2 AA, distinct CampusFlow positioning, verified project facts, and blocking conflicts B1–B6 | ui-ux-designer |

---

## Appendix A — Screens to be produced in Phase 2

This document specifies structure and rules. The following screens and states are the minimum set for wireframes and high-fidelity design once the direction is approved:

1. Home — default, no-portrait, fewer-than-three-projects.
2. Home — mobile 320 px and 360 px.
3. Projects index — default (two-link card), empty, no-media card, long-title card, repository-only card variant (B2).
4. Project detail — rich, unclear-attribution, source-verified/undocumented, no-media, 404. No screen for PaddyCredit until B1 is resolved.
5. About — default, mobile.
6. Contact — direct contact block, idle, focus, validation error, submitting, success, server error, form-unavailable (B3).
7. Navigation — mobile collapsed and expanded; desktop current state.
8. System — skip link focused, error page, footer.

## Appendix B — Content request list for the Director

To move from this specification to a real site, the following are needed. Items are ordered by blocking severity.

1. A 1–2 sentence description of Peace's work and the role label to display.
2. Audience and positioning confirmation (Q1).
3. **PaddyCredit:** public URL or approved description, collaboration status, role and technologies — or a decision to ship four cards (B1).
4. **Detail-page scope:** confirm case-study routes (B2).
5. Resolution of the two CampusFlow repositories' positioning (Q2) and Peace's role in the CLI repository (Q3).
6. Period Tracker publication decision and approved wording (Q4), including the health-data note.
7. Per-project: Peace's documented contribution, dates, technologies, and permission to name collaborators.
8. Any screenshots or diagrams, with licence confirmation (Q6).
9. Contact delivery provider, recipient, retention period and approved privacy text (D9/D10).
10. Contact response expectation, if any (Q13).
11. Brand assets or explicit instruction to use the proposed direction (Q11).
12. Browser/device matrix confirmation (Q16) and project order confirmation (Q21).
13. Decision on the existing `onma77/peace-portfolio` repository (Q15).
