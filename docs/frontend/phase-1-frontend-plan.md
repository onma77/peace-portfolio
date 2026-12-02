# Peace Portfolio — Phase 1 Frontend Architecture and Implementation Plan

| Field | Value |
| --- | --- |
| Status | **DRAFT — for coordinator review and Director approval. Not an approval.** |
| Version | 0.1.1 |
| Owner | frontend-engineer (subagent) |
| Prepared for | Primary OpenCode coordinator → Project Director (Peace) |
| Phase | Phase 1 — Discovery and architecture approval |
| Approver | Peace (Project Director) |
| Last updated | 2026-12-02 |
| Scope | Frontend framework evaluation, routing, component architecture, content model, navigation, project integration, contact form, SEO, folder/test structure, phased plan |
| Explicitly excluded | No application code, scaffolding, dependency installation, configuration, package manifest or lockfile is created or proposed as final. No technology is approved by this document. |

---

## 0. How to read this document

This plan follows the fact/proposal/open-question discipline required by `docs/architecture.md`.

- **Verified facts** are labelled and cite how they were checked.
- **Proposals** are recommendations for the Director to accept, modify or reject.
- **Assumptions** are stated so they can be falsified. Assumptions are collected in §14.
- **Open questions** block or shape implementation and are collected in §14 with an owner.

Nothing in this document may be treated as an approved stack, contract or design. Per `AGENTS.md` §2 and §12, no portfolio interface may be built until the Director approves an architecture option and explicitly opens the build phase.

### Inputs read before writing

| Input | Purpose |
| --- | --- |
| `AGENTS.md` | Operating rules, ownership map, approval gates |
| `docs/agent-workflow.md` | Task brief contract, handoff format, review gates |
| `docs/architecture.md` | Architecture options (A/B/C), provisional repository layout, content/API proposals, open requirements R1–R20 |
| `docs/project-plan.md` | Phases 0–6, workstreams, risk register, definition of done |

No design specification, API contract, brand asset or content inventory exists yet (`docs/design/**`, `docs/research/**`, `docs/backend/**` were empty or absent when drafting). This plan therefore specifies **structure and behaviour**, not visual design, and treats all design-dependent values as pending.

Four sibling Phase 1 documents produced in parallel were read before finalising this plan, and this document is reconciled with them: `docs/product/requirements.md`, `docs/projects/verified-project-inventory.md`, `docs/backend/phase-1-contact-architecture.md` and `docs/qa/phase-1-acceptance-criteria.md`. Where they disagree with each other or with this plan, the disagreement is recorded in §1.5 rather than silently resolved.

---

## 1. Scope, constraints and boundaries

### 1.1 Required product surface (from the task brief)

| Route | Purpose |
| --- | --- |
| `/` | Home — positioning, featured work, primary next action |
| `/about` | About — background and context |
| `/projects` | Projects index — five project cards |
| `/projects/[slug]` | Project detail — verified description, links, media |
| `/contact` | Contact — dedicated, accessible route with direct contact methods and a form |

Plus 404 and error handling.

### 1.2 Supplied data (treated as Director-supplied source of truth)

Projects and exact repository URLs:

| # | Title | Repository URL (verbatim) |
| --- | --- | --- |
| 1 | PaddyCredit | `https://github.com/tayande/paddycredit` |
| 2 | CLI Campus Help Desk | `https://github.com/Cruiz222/cli-campus-help-desk` |
| 3 | TournamentLab | `https://github.com/onma77/Tournament-lab` |
| 4 | CampusFlow | `https://github.com/tayande/campusflow-pd` |
| 5 | Period Tracker | `https://github.com/onma77/period-tracker-app` |

Contact details:

| Field | Value (verbatim) |
| --- | --- |
| Name | Peace Onma Oigoga |
| Email | `peaceoigoga77@gmail.com` |
| Phone | `09160652443` |
| GitHub | `https://github.com/onma77` |
| LinkedIn | `https://www.linkedin.com/in/peace-oigoga-9b7ba3364/` |

URLs are reproduced exactly as supplied, including path case. The frontend will not normalise, "correct" or rewrite them.

### 1.3 Hard constraints

1. **No implementation in this task.** No scaffold, no dependencies, no components, no configuration.
2. **No fabricated content.** Technologies, features, achievements, roles, years and metrics are unknown and must not be rendered until the Director verifies them (§5).
3. **Stack is unapproved.** The framework section compares options and recommends one; it does not decide.
4. **Ownership is fixed by `AGENTS.md` §6.** Frontend may write only `apps/web/**`, `web/**`, `frontend/**`, `src/app/**` (except `src/app/api/**`), `src/components/**`, `src/features/**`, `src/hooks/**`, `src/styles/**`, `src/client/**`, `src/lib/client/**`, `src/ui/**`, `public/**`, `docs/frontend/**`.
5. **No server code in client bundles.** Frontend must never import `src/server/**`, `src/lib/server/**`, `src/db/**` or any module holding secrets.
6. **WCAG 2.2 AA** is the proposed accessibility target (`docs/architecture.md` §3.2, R19) and is assumed here.

### 1.4 Known boundary collisions — requests to the coordinator

These are not blockers for planning, but they must be resolved before implementation:

| Need | Why frontend cannot own it | Request |
| --- | --- | --- |
| `Project` type / content schema | `src/types/**` and `packages/shared/**` are coordinator-owned; `content/**` is coordinator-owned | Coordinator approves the contract in `src/types/content.ts` (or `packages/shared`), or assigns the exact file to frontend by task brief |
| Root tooling (`package.json`, `tsconfig.json`, `next.config.*`, `eslint.config.*`, test runner config) | Coordinator-owned | Coordinator adds tooling after stack approval |
| `content/projects/*` files | Coordinator-owned production content | Coordinator authors or assigns the content subtree; values must come from the Director |
| Design tokens and visual specs | Owned by `ui-ux-designer` (`docs/design/**`) | Design handoff required before visual implementation (Phase 2) |
| Contact endpoint | `src/app/api/**` is backend-owned | Backend freezes the `/api/contact` contract before frontend wires the form |
| `tests/unit/frontend/**` | Not listed in the frontend ownership map | Either confirm colocated tests inside `src/**` (proposed in §10) or assign the path explicitly |

### 1.5 Cross-document dependencies and conflicts

| ID | Observation | Impact on frontend | Action |
| --- | --- | --- | --- |
| X1 | `docs/product/requirements.md` §2 requires Contact as a real route, `aria-current`, skip link and an Escape-closing mobile menu — all adopted here. | Confirms §3, §6 | None; aligned |
| X2 | `docs/product/requirements.md` §3.3 lists the minimum project fields; this plan's model (§5) is a superset that also carries a verification record. | Adds a field the product doc does not require | Coordinator to confirm the extra field is acceptable |
| X3 | `docs/projects/verified-project-inventory.md` contains verified drafts for four of five projects and blocks PaddyCredit (404). | Project content is no longer "unknown" for four projects, but still requires Director approval before publish | §5.3 now points to the inventory; publish gate unchanged |
| X4 | `docs/backend/phase-1-contact-architecture.md` proposes a richer request/response contract than this plan's first draft (nested `error` object, `202`, `403`, `409`, `formStartedAt`, `clientRequestId`). | Frontend must code against the backend proposal, not its own guess | §8.4–§8.5 rewritten to match the backend proposal |
| X5 | `docs/qa/phase-1-acceptance-criteria.md` A-04 assumes cards link only to repositories and that no project detail routes exist; it flags this as Q-01 against `docs/project-plan.md` §3.1. | **This plan's brief requires project detail routes**, so the QA assumption is unsafe. If QA encodes A-04, it will assert the wrong destination. | Coordinator to resolve QA Q-01 before test authoring; §3.1 here treats detail routes as required |
| X6 | QA `AC-PROJ-01` requires **exactly five** cards; the content inventory cannot verify PaddyCredit. | With the publish gate on, four or zero cards would render. The two documents cannot both be satisfied without a Director decision. | Director decides: make PaddyCredit verifiable, or remove it from the launch set and update QA |
| X7 | Decision identifiers collide across documents (`D1`–`D7` in the inventory, `D1`–`D8` in the backend doc, `D8`–`D13` in the product doc). | Ambiguous references in later briefs | Quote decision IDs with their document name in every task brief |

---

## 2. Framework evaluation and recommendation

### 2.1 Evaluation criteria

Weighted for a **content-led personal portfolio with a small, fixed page count, a contact form and an unapproved contact backend**:

| # | Criterion | Why it matters here |
| --- | --- | --- |
| C1 | SEO and crawlable HTML | Recruiters/clients arrive from search and shared links (R1, R2 open); server-rendered HTML and metadata are non-negotiable |
| C2 | Runtime performance / JS cost | Portfolio pages are mostly text and images; large client bundles are pure downside (LCP < 2.5 s target) |
| C3 | Typed content modelling | Five projects must be added without redesign; validation should fail the build on bad content |
| C4 | Contact-form integration fit | Destination undecided (R6); the lowest-friction path to a secure POST handler matters |
| C5 | Hosting flexibility and cost | Hosting/domain/budget undecided (R13); avoid premature vendor lock-in |
| C6 | Agent parallelism | Frontend and backend agents must work in disjoint paths (`docs/architecture.md` §5.2) |
| C7 | Operational complexity | One-person project; fewer moving parts is a feature |
| C8 | Longevity and maintainability | The site should be understandable in two years without the original agents |

Present-relative judgements in this section are architectural reasoning from documented framework capabilities, **not benchmarks run in this repository**. See §15.

### 2.2 Options

**Option 1 — Next.js App Router (React, server-rendered by default)**

- File-system routing with nested layouts; Server Components render content pages to HTML with little client JS.
- Route Handlers (`src/app/api/**`) provide the contact endpoint inside the same deployable — which maps exactly onto `docs/architecture.md` Option A and its frontend/backend path split.
- First-party support for `generateMetadata`, `sitemap.ts`, `robots.ts`, `not-found.tsx`, `error.tsx` and `next/image`.
- Client interactivity (mobile nav, contact form) is opt-in via `"use client"` islands.
- Cost: more framework surface area (RSC boundaries, caching semantics, server/client discipline) and a hosting model that couples to a Node/edge runtime unless statically exported.

**Option 2 — Astro (content-first, islands architecture)**

- Zero client JS by default; React/Vue/Svelte components can be hydrated only where needed.
- Content Collections provide schema-validated, type-safe local content out of the box — the strongest off-the-shelf answer to C3.
- Static output deploys to any static host; server endpoints/actions require an adapter (Node, Vercel, Netlify, Cloudflare) or an external form service.
- Cost: a second component model if React is used for islands; the contact endpoint needs a runtime adapter or a third-party service, which interacts with the still-undecided R6.

**Option 3 — React + Vite SPA**

- Simplest frontend mental model, fastest local dev, trivial static hosting.
- Cost: the delivered HTML is an empty shell, so SEO depends on prerendering or a separate renderer; the contact form requires a separate API service (that is `docs/architecture.md` Option C), adding CORS, deployment and secret-handling surface.
- Suitable only if the Director chooses a split SPA/API architecture or accepts weaker SEO.

### 2.3 Comparison (judgement, not measurement)

| Criterion | Next.js App Router | Astro | React + Vite SPA |
| --- | --- | --- | --- |
| C1 SEO / crawlability | Strong (SSR/SSG, metadata API) | Strong (static HTML) | Weak without extra prerender + hosting config |
| C2 Runtime performance | Good (RSC; JS only where interactive) | Excellent (zero-JS default) | Moderate (app shell + hydration) |
| C3 Typed content model | Good (MDX/JSON + schema, wired manually) | Excellent (Content Collections + schema) | Manual; no content pipeline |
| C4 Contact integration | Excellent (same-repo route handler) | Fair (adapter endpoint or external service) | Poor (separate API required) |
| C5 Hosting flexibility | Good (Node/edge, static export is limited) | Very good (static-first, many adapters) | Very good (static) |
| C6 Agent parallelism | Good (`src/app/**` vs `src/app/api/**`) | Good (pages vs endpoints) | Moderate (frontend and API live apart) |
| C7 Operational complexity | Moderate | Low | Low for the site, higher overall due to the second service |
| C8 Longevity / maintainability | Strong ecosystem; framework complexity is the cost | Strong; minimal moving parts | Strong for the SPA, but the split architecture is the cost |

### 2.4 Recommendation (for Director approval)

**Recommend Next.js App Router**, with Astro as the explicit runner-up.

Reasoning:

1. It is the only option that satisfies all four of SEO, typed content, same-deployable contact handling and the frontend/backend path ownership split without adding a second service. That split is already assumed by `docs/architecture.md` §5.2 and is what makes parallel frontend/backend agent work safe (`AGENTS.md` §7).
2. Content pages can be statically rendered, so the performance gap to Astro is limited to the interaction islands and framework baseline — measurable, and budgeted in §11.
3. The contact form is the one genuinely dynamic surface. Keeping it in the same repository avoids CORS, a second deployment and a cross-agent contract across repos while R6 is undecided.

**Recommendation is conditional:** if the Director decides that (a) contact is handled by a third-party form service, and (b) near-zero client JS is a priority above single-repo simplicity, **Astro becomes the better choice**. If the Director mandates a separately deployed API (Option C), **Next.js is still preferable to a Vite SPA** because SEO and metadata remain first-class.

### 2.5 Decision triggers

| If the Director decides… | Then choose… |
| --- | --- |
| Single deployable, contact handled in-repo | Next.js App Router (recommended) |
| Purely static site, contact via approved external form service | Astro |
| Separate API service is a firm requirement | Next.js App Router (SSR/SSG) — avoid a bare SPA |
| No contact form at all (mailto/tel only) | Astro becomes equally viable; choose on team familiarity |

### 2.6 Consequences of the recommendation

- Exact versions (framework, React, Node) must be pinned by the coordinator at Phase 3; this document deliberately asserts no version numbers because none were verified here.
- The frontend must respect the Server/Client Component boundary. Any module using hooks, browser APIs or event handlers is a `"use client"` island; the rest stays server-rendered.
- The contact endpoint remains backend-owned even though it lives in the same app.
- The content schema becomes a shared contract (§5) and must be coordinator-approved.

---

## 3. Routing and page structure

### 3.1 Route map (framework-agnostic)

| Path | Page | Rendering | Indexable | Notes |
| --- | --- | --- | --- | --- |
| `/` | Home | Static | Yes | Featured projects, entry points |
| `/about` | About | Static | Yes | Single `<h1>`; content from verified bio |
| `/projects` | Projects index | Static | Yes | Ordered card grid |
| `/projects/[slug]` | Project detail | Static per slug | Yes | Only `publishState: "published"` slugs are generated |
| `/contact` | Contact | Static shell + client form | Yes | Form is the only interactive surface |
| `/404` (rendered by router) | Not found | Static | No (`noindex`) | Useful links back |
| `/500` (rendered by error boundary) | Unexpected error | Client boundary | No (`noindex`) | No internals exposed |
| `/sitemap.xml`, `/robots.txt` | Generated | Static | n/a | §9 |
| `/api/contact` | Contact endpoint | Server | No | Backend-owned; disallowed in `robots.txt` |

### 3.2 Proposed Next.js file mapping (if Option 1 is approved)

```text
src/app/
├─ layout.tsx                  # <html lang>, SkipLink, SiteHeader, <main id="main">, SiteFooter
├─ page.tsx                    # Home
├─ about/page.tsx
├─ projects/
│  ├─ page.tsx                 # Index
│  └─ [slug]/
│     ├─ page.tsx              # generateStaticParams + generateMetadata + notFound()
│     └─ not-found.tsx         # Project-scoped 404 (optional, adds context)
├─ contact/page.tsx
├─ not-found.tsx               # Global 404
├─ error.tsx                   # Route error boundary ("use client")
├─ global-error.tsx            # Root failure fallback, self-contained markup
├─ sitemap.ts
├─ robots.ts
├─ opengraph-image.tsx         # Default OG image (pending brand assets)
└─ api/contact/route.ts        # BACKEND-OWNED — listed for completeness only
```

If Astro is chosen instead, the equivalent map is `src/pages/index.astro`, `about.astro`, `projects/index.astro`, `projects/[slug].astro`, `contact.astro`, `404.astro`, with content collections under `src/content/` (coordinator-owned). The route table and component responsibilities in this plan remain valid; only the file syntax changes.

### 3.3 Error and empty-state handling

| Case | Behaviour | Requirement |
| --- | --- | --- |
| Unknown path | `not-found` page with the site shell, a short message, links to Home/Projects/Contact | Correct 404 status; `noindex` |
| Unknown project slug | `notFound()` from the detail page | Must not render an empty template |
| Zero published projects | Projects index renders an `EmptyState` with a link to Contact | Must not crash or show a blank grid |
| Route render failure | `error.tsx` with `reset()` retry and a link home | No stack trace, no internal identifiers in the UI |
| Root layout failure | `global-error.tsx` with inline styles only | Must not depend on layout, fonts or CSS that failed |
| Contact endpoint failure | Form-level alert with retry guidance (§8.4) | Never a success message |

Loading states: content pages are statically generated, so per-route spinners would add perceived latency with no benefit. A `loading.tsx` is added **only** if a route becomes data-fetching at request time.

### 3.4 URL policy

- Lowercase kebab-case slugs; ASCII only; no dates in URLs.
- One canonical form per page. No trailing-slash duplication; the chosen form must be enforced by configuration and reflected in canonicals and the sitemap.
- `/projects/[slug]` is the only parameterised route; no client-side query-string state is required for v1.
- No redirects are proposed. A `/work` → `/projects` redirect is added only if the Director wants that alias.

---

## 4. Component tree and ownership boundaries

### 4.1 Component tree

```text
RootLayout
├─ SkipLink                        → "#main"
├─ SiteHeader
│  ├─ BrandLink                    → "/"
│  ├─ PrimaryNav  (<nav aria-label="Primary">)
│  │  ├─ NavLink ×4                (/, /about, /projects, /contact; aria-current="page")
│  │  └─ MobileNav
│  │     ├─ MenuButton             (aria-expanded, aria-controls)
│  │     └─ MobileNavPanel         (hidden when closed; Escape closes; focus returns)
│  └─ RouteAnnouncer               (polite live region for client-side navigation)
├─ <main id="main" tabIndex={-1}>
│  └─ {page}
└─ SiteFooter
   ├─ ContactLinkList              (email, phone, GitHub, LinkedIn)
   └─ CopyrightNote

HomePage
├─ Hero                            (h1, one-sentence positioning, primary CTA)
├─ FeaturedProjects → ProjectCard ×N
└─ ContactCta

AboutPage
├─ PageHeader (h1)
├─ BioSection (verified biography only)
└─ ContactCta

ProjectsPage
├─ PageHeader (h1 + intro)
├─ ProjectGrid → ProjectCard ×5
└─ EmptyState (only when no published projects)

ProjectDetailPage
├─ ProjectHeader (h1, summary, repository link)
├─ ProjectMeta (contribution, year, collaboration status — only when present)
├─ ProjectMedia (hero image/video, explicit dimensions, alt text)
├─ ProjectDescription (verified body only)
├─ TechnologyList
├─ FeatureList (only verified features)
├─ RepositoryCta (external link)
└─ BackToProjectsLink

ContactPage
├─ PageHeader (h1)
├─ ContactDetails (email, phone, GitHub, LinkedIn)
└─ ContactForm
   ├─ FormErrorSummary        (on failed submit; links to fields)
   ├─ FormField → TextInput   (name)
   ├─ FormField → TextInput   (email, type=email, inputMode=email)
   ├─ FormField → TextInput   (subject)
   ├─ FormField → Textarea    (message)
   ├─ HoneypotField           (hidden from users and AT; ignored by keyboard)
   ├─ SubmitButton            (disabled only while in flight; aria-busy on form)
   └─ FormStatus              (polite live region: sending / success / error)

Shared UI (src/components/ui)
├─ Button / LinkButton
├─ ExternalLink              (target, rel, new-tab affordance)
├─ Card
├─ Badge / Tag
├─ Section / Prose
├─ Alert
├─ VisuallyHidden
└─ EmptyState
```

### 4.2 Ownership boundaries

| Area | Path | Owner | Notes |
| --- | --- | --- | --- |
| Routes, layouts, error/404 | `src/app/**` (except `api`) | frontend | Must not import server modules |
| Layout and navigation components | `src/components/layout/**`, `src/components/navigation/**` | frontend | |
| Project UI | `src/components/projects/**` | frontend | Pure presentation; no content literals |
| Contact UI | `src/components/contact/**` | frontend | Presentation + a11y |
| Shared presentational UI | `src/ui/**`, `src/components/ui/**` | frontend | No domain logic |
| Project view-model / content mapping | `src/features/projects/**` | frontend | Reads the approved content contract |
| Contact form state machine and client validation | `src/features/contact/**` | frontend | Calls only the documented endpoint |
| Client hooks | `src/hooks/**` | frontend | |
| Client utilities / env access | `src/lib/client/**`, `src/client/**` | frontend | No secrets; public env only |
| Styles and CSS variables | `src/styles/**` | frontend | Token **values** come from design specs |
| Public assets (icons, og image) | `public/**` | frontend | Licences must be recorded |
| Contact endpoint | `src/app/api/contact/**` | **backend** | Frontend consumes the contract only |
| Content files | `content/projects/**` | **coordinator** | Director-verified values only |
| Project/content types | `src/types/**` | **coordinator** | Shared contract |
| Design tokens/specs | `docs/design/**` | **ui-ux-designer** | Required input, not writable by frontend |
| E2E/acceptance tests | `tests/e2e/**`, `tests/acceptance/**` | **qa-engineer** | |
| Root config, lockfiles, CI | repo root | **coordinator** | |

Rules the frontend must enforce in its own code:

- No hard-coded project copy. Titles, summaries, technologies and features come from the content layer.
- No import of `src/server/**`, `src/lib/server/**`, `src/db/**`, or any file reading `process.env` secrets.
- No direct database access, ever.
- `src/app/api/**` is read-only from the frontend's perspective; the form talks to it over HTTP.

---

## 5. Typed project content model

This model is designed so that **adding a sixth project is a content-only change**. It is a proposal for the shared contract, not a schema committed to any file.

### 5.1 Proposed types

```ts
// PROPOSAL — location (src/types/content.ts) is coordinator-owned and must be approved.

export type Slug = string; // ^[a-z0-9]+(?:-[a-z0-9]+)*$

export type PublishState = "draft" | "published";

export type CollaborationStatus =
  | "solo"            // independently owned — label "Solo" / approved copy
  | "collaborative"   // built with others — label "Collaborative"
  | "unknown";        // default; MUST NOT render a claim
                      // (aligns with docs/projects/verified-project-inventory.md §5)

export interface VerificationRecord {
  /** Who confirmed the content, e.g. "Director". */
  verifiedBy: string;
  /** ISO date (YYYY-MM-DD). */
  verifiedAt: string;
  /** Source URLs or documents the facts came from. */
  sources: string[];
  /** Free-text note on anything intentionally omitted. */
  notes?: string;
}

export interface MediaAsset {
  kind: "image" | "video";
  src: string;                 // site-relative or absolute; no secrets, no tracking params
  alt: string;                 // required; meaningful, not the title repeated
  width: number;               // required — prevents CLS
  height: number;              // required — prevents CLS
  caption?: string;
  credit?: string;             // licence/attribution when required
  priority?: boolean;          // true for at most one LCP image per page
}

export interface ProjectLink {
  label: string;               // e.g. "Live demo"
  url: string;                 // http(s) only
  kind: "demo" | "writeup" | "other";
}

export interface ProjectStatus {
  code: string;                // stable identifier, e.g. "work-in-progress"
  label: string;               // approved display copy, e.g. "Work in progress"
}

export interface Technology {
  name: string;                // e.g. rendered as a tag
  /** Only true when the technology is evidenced by inspected source/manifest. */
  verified: boolean;
}

export interface Feature {
  id: Slug;
  label: string;               // short, user-facing
  detail?: string;             // one sentence, verified only
}

export interface Project {
  slug: Slug;                  // must equal the content file name
  title: string;
  summary: string;             // 1–2 sentences, card + meta description source
  description: string;         // detail body; plain text or Markdown
  repositoryUrl: string;       // exact approved https://github.com/... string
  links?: ProjectLink[];       // additional verified links only
  technologies: Technology[];  // may be empty
  features?: Feature[];        // optional (inventory §5)
  contribution?: string;       // documented role only; omit when undocumented
  collaboration: CollaborationStatus;
  status?: ProjectStatus;      // optional badge, e.g. "Work in progress"
  year?: number;               // omit unless evidenced
  media?: {
    hero?: MediaAsset;
    gallery?: MediaAsset[];
  };
  order: number;               // deterministic index ordering
  featured: boolean;           // show on Home
  publishState: PublishState;
  verification: VerificationRecord;
  seo?: {
    title?: string;            // override; otherwise derived from title
    description?: string;      // override; otherwise derived from summary
  };
}

export interface SiteSettings {
  name: string;                // "Peace Onma Oigoga"
  siteTitle: string;           // "Peace Portfolio"
  description: string;
  email: string;
  phone: { display: string; href: string }; // href scheme decided in §8.1
  socials: { github: string; linkedin: string };
}
```

### 5.2 Validation and publish rules (must be enforced and tested)

| Rule | Enforcement | Failure behaviour |
| --- | --- | --- |
| `slug` matches `^[a-z0-9]+(?:-[a-z0-9]+)*$` and equals the file name | Build-time schema validation | Build fails |
| `slug` uniqueness | Build-time check | Build fails |
| `publishState === "published"` requires a complete `VerificationRecord` | Build-time check | Build fails |
| `publishState === "published"` requires non-empty `summary` and `description` | Build-time check | Build fails |
| Any `Technology` rendered must have `verified: true` | Filter at mapping time **and** build-time warning for `verified: false` | Unverified tags are not rendered |
| Any `Feature` rendered must come from verified content | Publish gate (above) | Not rendered |
| `collaboration === "unknown"` renders no label | Mapping rule | Nothing shown |
| `repositoryUrl` must be `https://github.com/...` | Schema `.url()` + prefix check | Build fails |
| `repositoryUrl` must match the Director-approved allowlist (§7.1) | Test | Test fails |
| `alt` required for every `MediaAsset`; `width`/`height` > 0 | Schema | Build fails |
| At most one `priority: true` image per page | Build-time check | Build fails |
| `order` deterministic; ties broken by title | Sort function | Stable ordering test |
| No `undefined`/`null` leaking into rendered text | Mapping layer | Tests |

The publish gate is the primary defence against fabricated content: **an unverified project cannot reach production, and a verified project cannot render unverified fields.**

### 5.3 Verified-data ledger for the five projects

Status as of 2026-12-02. The **single source of truth for verified facts and draft descriptions** is `docs/projects/verified-project-inventory.md`; this table only records readiness and blockers and deliberately does not duplicate its content (duplicated copy drifts).

| Project | Slug | Repository URL | Link check | Verified facts / draft copy | Remaining blocker |
| --- | --- | --- | --- | --- | --- |
| PaddyCredit | `paddycredit` | `https://github.com/tayande/paddycredit` | **404 — see §7.2** | None. Repository inaccessible; nothing can be verified. | Inventory D1: make public / supply current URL / supply verified content / remove from launch set |
| CLI Campus Help Desk | `cli-campus-help-desk` | `https://github.com/Cruiz222/cli-campus-help-desk` | 200 | Draft description and verified feature list in inventory §3.2 (Python, MIT, 3 contributors, collaborative). | Inventory D2: Peace's documented role is not mapped; Director approval of copy |
| TournamentLab | `tournamentlab` | `https://github.com/onma77/Tournament-lab` | 200 | Draft description and verified features in inventory §3.3; contribution documented (teams, fixtures, storage). | Director approval of copy; no license declared |
| CampusFlow | `campusflow` | `https://github.com/tayande/campusflow-pd` | 200 | Draft description and verified features in inventory §3.4; first-sprint contribution documented. | Director approval of copy; AI-assistance disclosure wording |
| Period Tracker | `period-tracker` | `https://github.com/onma77/period-tracker-app` | 200 | Draft description in inventory §3.5 (Go REST API, backend only, in-memory storage, no README/tests, solo). | Inventory D3: whether to publish as in-progress/backend-only; health-claim wording |

**Consequences:**

1. With the publish gate in §5.2, **no project is published until a Director/coordinator-approved `VerificationRecord` exists**, even though four drafts are now available. The Projects index correctly renders `EmptyState` in that state.
2. PaddyCredit cannot be published at all on current evidence. QA criterion `AC-PROJ-01` expects exactly five cards, so either the Director resolves inventory D1, or PaddyCredit is explicitly removed from the launch set and QA's expectation is updated (conflict X6).
3. Draft copy is **not** approved copy. The coordinator's inventory is an inspection record; the Director still owns publication copy (inventory D5).
4. Nothing in the inventory authorises claims about Peace's contribution beyond what it explicitly documents. `contribution` must be omitted for CLI Campus Help Desk until D2 is answered.

### 5.4 Adding a project without redesign

1. Director supplies or approves title, summary, verified description, technologies, features, collaboration status, optional contribution/status/year and media.
2. Coordinator adds `content/projects/<slug>.mdx` (or `.json`) using the approved schema.
3. Build validates schema, slug rule, verification record and repository allowlist.
4. `generateStaticParams` produces `/projects/<slug>` automatically; the Projects index and Home "featured" list pick it up from `order`/`featured`.
5. If the project needs an image, a `MediaAsset` with dimensions and alt text is added; no component change.

No new component, route, style or test is required for a sixth project — only content and assets.

### 5.5 Media rules

- Explicit `width`/`height` always, to avoid layout shift.
- Responsive formats and modern codecs are served by the framework image pipeline; originals stay out of `public/` if they are large.
- Alt text describes the content, not the project name. Decorative images use `alt=""` with `aria-hidden` where appropriate.
- Usage rights recorded per asset (`credit`), per risk RK10.
- No remote images from unapproved third-party hosts (privacy and availability risk).

---

## 6. Navigation implementation plan

### 6.1 Markup and semantics

- One primary landmark: `<nav aria-label="Primary">`. Footer contact links are a **separate** `<nav aria-label="Contact">` or a plain list — never two navs with the same label.
- Links are real `<a href>` elements so they work without JavaScript, support middle-click and are crawlable.
- Lists use `<ul><li>`; no `role="menu"` (this is navigation, not an application menu).
- Exactly one `<h1>` per page; heading levels never skip.

### 6.2 Active state

- Current route link gets `aria-current="page"`.
- Visual treatment is **not colour alone**: underline/weight/indicator plus colour, with ≥3:1 non-text contrast against adjacent colours.
- `/projects/[slug]` marks `/projects` active (prefix match on path segments, not string `startsWith`).
- GitHub/LinkedIn/email/phone links are never marked current.

### 6.3 Desktop

- Horizontal list, visible at the `md`/`lg` breakpoint defined by design tokens (values pending Phase 2).
- Hover is an enhancement only; every affordance is reachable and visible on keyboard focus.
- Focus ring: visible, ≥3:1 against both the component and the page background, not clipped by overflow.

### 6.4 Mobile

Disclosure pattern (simplest accessible option):

| Behaviour | Requirement |
| --- | --- |
| Toggle | `<button type="button" aria-expanded="false|true" aria-controls="mobile-nav">` with an accessible name ("Menu"/"Close menu") |
| Panel | Rendered in DOM; `hidden` when closed so it is removed from the accessibility tree and tab order |
| Open | Focus stays on the toggle; panel follows it in DOM order |
| Close | Escape, toggle, or activating a link |
| Focus return | On Escape, focus returns to the toggle |
| Focus trap | **Not used** — non-modal disclosure; trapping focus would be incorrect here |
| Scroll lock | Not applied; no full-screen overlay |
| Motion | Open/close transition honours `prefers-reduced-motion: reduce` |
| Route change | Panel closes automatically |
| Touch targets | ≥24×24 CSS px minimum (WCAG 2.2), target 44×44 |
| Viewport | No horizontal scroll at 320 px width; nav wraps or collapses, never overlaps |

If design later requires a full-screen modal drawer, it must use `<dialog>`/`showModal()` with focus trapping, `aria-modal`, Escape, and focus restoration. That is a design decision, flagged as an open question (§14, Q9).

### 6.5 Accessible route changes

- App Router client navigation does not move focus. A `RouteAnnouncer` client component:
  - Watches the pathname.
  - On change (not initial load), moves focus to `<main id="main" tabIndex={-1}>` and announces the new page title in an `aria-live="polite"` visually hidden region.
  - Skips the initial render to avoid stealing focus on page load.
- The document `<title>` still changes per route (screen readers commonly announce it).
- Skip link is the first focusable element, visible on focus, jumping to `#main`.
- No client-side route guard or loading flash that interrupts a screen reader.

### 6.6 Keyboard matrix

| Control | Tab | Enter/Space | Escape | Arrow keys |
| --- | --- | --- | --- | --- |
| Nav links | Reachable in DOM order | Follow | n/a | Not intercepted (browser scrolling preserved) |
| Mobile toggle | Reachable | Toggles panel | Closes, returns focus | Not intercepted |
| Footer links | Reachable | Follow | n/a | Not intercepted |
| Form fields | Reachable | Native | n/a | Native |

No custom key handlers on link lists — hijacking arrow keys breaks expected browser behaviour.

---

## 7. Project card and detail integration

### 7.1 Exact repository links (single source of truth)

The mapping is frozen to the Director-supplied values. It lives in the content layer, not in components.

| Project | Title used in accessible name | Repository URL |
| --- | --- | --- |
| PaddyCredit | PaddyCredit | `https://github.com/tayande/paddycredit` |
| CLI Campus Help Desk | CLI Campus Help Desk | `https://github.com/Cruiz222/cli-campus-help-desk` |
| TournamentLab | TournamentLab | `https://github.com/onma77/Tournament-lab` |
| CampusFlow | CampusFlow | `https://github.com/tayande/campusflow-pd` |
| Period Tracker | Period Tracker | `https://github.com/onma77/period-tracker-app` |

A unit test asserts this exact set (count = 5, no extra GitHub links, no substitutions) so a refactor cannot silently change a URL.

### 7.2 Link verification result (verified fact — requires escalation)

Checked 2026-12-02 with HTTP `HEAD` requests via PowerShell `Invoke-WebRequest`:

| URL | Result |
| --- | --- |
| `https://github.com/tayande/paddycredit` | **404 Not Found** (repeated 3×, including 2 retries) |
| `https://github.com/Cruiz222/cli-campus-help-desk` | 200 |
| `https://github.com/onma77/Tournament-lab` | 200 |
| `https://github.com/tayande/campusflow-pd` | 200 |
| `https://github.com/onma77/period-tracker-app` | 200 |
| `https://github.com/onma77` | 200 |
| `https://www.linkedin.com/in/peace-oigoga-9b7ba3364/` | Automated check inconclusive (LinkedIn returns 405 for `HEAD` and 999 for `GET` to non-browser clients) |

**This is not corrected here.** The PaddyCredit URL may point to a private repository, a renamed repository, or contain a typo. The Director must confirm the correct public URL before launch. The frontend will implement the supplied string verbatim and add a launch gate check; it will not guess an alternative. A dead "Repository" link on a portfolio is a credibility defect, so this is escalated rather than worked around.

### 7.3 Card composition

- **One internal link** to `/projects/[slug]`, wrapping the title (or a stretched-link overlay on a non-interactive surface).
- **One external repository link**, visually distinct, with an accessible name that includes the project name, e.g. visible "Repository" + `sr-only` " for PaddyCredit (opens in a new tab)".
- No nested interactive elements: no `<a>` inside `<a>`, no button inside a link.
- Card shows only verified fields: title, verified summary, up to N verified technology tags, collaboration label **only if verified**. Missing data is omitted, never placeholder text.
- Media (if present) uses fixed aspect ratio and explicit dimensions.
- The whole card must not be a giant link if it also contains the external repository link — that creates ambiguous activation and fails label-in-name expectations.

### 7.4 External link handling

```tsx
<a href={url} target="_blank" rel="noopener noreferrer">
  Repository
  <span className="sr-only"> for {title} (opens in a new tab)</span>
  <ExternalIcon aria-hidden="true" />
</a>
```

Rules:

- `target="_blank"` + `rel="noopener noreferrer"` for repository, GitHub profile and LinkedIn links.
- The new-tab behaviour is communicated in text, not by icon alone.
- The accessible name starts with the visible label (WCAG 2.5.3 Label in Name) — hence the `sr-only` suffix rather than a replacing `aria-label`.
- `mailto:` and `tel:` links do **not** use `target="_blank"`.
- URLs are rendered as provided; no query parameters or tracking suffixes are appended.
- No `rel="nofollow"` on the owner's own repositories — these are first-party links; adding nofollow would be misleading SEO practice. (Director may override.)
- Link safety: `href` comes from validated content (`https:` only). Never from user input. Never `javascript:`.

### 7.5 Detail page composition

| Section | Source | Render rule |
| --- | --- | --- |
| `<h1>` | `title` | Always |
| Summary | `summary` | Only when verified (publish gate guarantees it) |
| Repository CTA | `repositoryUrl` | Always (a published project always has a verified repository) |
| Description | `description` | Verified only |
| Technologies | `technologies[].verified === true` | Hidden when empty |
| Features | `features[]` | Hidden when empty |
| Contribution / Year | `contribution`, `year` | Omitted when absent |
| Collaboration | `collaboration` | Omitted when `unknown` |
| Media | `media.hero`, `media.gallery` | Optional |
| Back to projects | internal link | Always |

No "coming soon", lorem ipsum or invented achievement copy in production. If a field is missing, the section is absent.

### 7.6 Content-safety test expectations

- Snapshot/unit test: a project with `collaboration: "unknown"` renders no collaboration text.
- Unit test: unverified technology is filtered out.
- Unit test: every repository link has `target="_blank"` and `rel` containing `noopener` and `noreferrer`.
- Unit test: exactly five cards, titles and URLs matching §7.1.
- Content validation test: `publishState: "published"` without `VerificationRecord` fails.

---

## 8. Contact page plan

### 8.1 Direct contact methods (always available)

| Method | Visible text | `href` | Link attributes |
| --- | --- | --- | --- |
| Email | `peaceoigoga77@gmail.com` | `mailto:peaceoigoga77@gmail.com` | None (no new tab) |
| Phone | `09160652443` | `tel:09160652443` | None |
| GitHub | `github.com/onma77` | `https://github.com/onma77` | `target="_blank" rel="noopener noreferrer"` |
| LinkedIn | `linkedin.com/in/peace-oigoga-9b7ba3364` | `https://www.linkedin.com/in/peace-oigoga-9b7ba3364/` | `target="_blank" rel="noopener noreferrer"` |

Decisions and flags:

- **Phone format:** `tel:09160652443` is used verbatim. An international `+234…` form is **not** inferred — the country code was not supplied. Director to confirm E.164 (Q3).
- **Email exposure:** a plain `mailto:` address is scrapeable. The Director supplied it for publication, so it is shown. Obfuscation is not added unless requested (Q4).
- **LinkedIn display:** the visible text is shortened for layout (e.g. `linkedin.com/in/peace-oigoga`), which is still a prefix of the destination URL. Keep additional `sr-only` context ("LinkedIn profile") so the link is unambiguous out of context. Because the visible label is not identical to the full URL, do not wrap the visible text in an `aria-label` that replaces it.

These links remain usable if the form endpoint is unavailable — the page never depends on the form working.

### 8.2 Form fields

| Field | Control | Required | Constraints | Autocomplete | Notes |
| --- | --- | --- | --- | --- | --- |
| Name | `<input type="text">` | Yes | trim, 2–80 chars | `name` | |
| Email | `<input type="email" inputmode="email">` | Yes | ≤254 chars, single address, pragmatic regex | `email` | Never echo back in errors or logs |
| Subject | `<input type="text">` | Yes (recommended — Q5) | 3–120 chars | `off` | |
| Message | `<textarea rows≈6>` | Yes | 10–2,000 chars, optional counter | `off` | Counter is non-essential and not a live region |
| Honeypot | visually hidden text input | n/a | must be empty | `off` | `tabIndex={-1}`, `aria-hidden="true"`, no label rendered to AT; backend must treat non-empty as spam |

Labels are always visible above the control. Placeholders are never the only label. `autocomplete` values follow WCAG 1.3.5 where applicable.

Two values are sent but never shown to users:

- `formStartedAt` — epoch milliseconds captured when the form mounts, used by the server's time-trap. Generated on mount, not on submit, so a genuine slow completion is not penalised.
- `clientRequestId` — UUID v4 generated per submit attempt, used by the server for idempotency/deduplication.

Both are generated client-side but validated server-side; a request that omits them must still receive a usable response and must never be treated as success by the frontend. The honeypot is excluded from the tab order and from the accessibility tree, is never marked required to assistive technology, and must not be populated by browser autofill.

### 8.3 Client-side validation

- Baseline: native constraints (`required`, `type="email"`, `minLength`, `maxLength`) for semantics and mobile keyboards, with `noValidate` on the form so custom messages are consistent and accessible.
- Timing: validate on blur (first pass), re-validate on change after an error exists, validate all on submit. Do not show errors while the user is still typing the first time.
- Error display:
  - Field: message directly below the control, referenced by `aria-describedby`, with `aria-invalid="true"` on the control.
  - Summary: on submit failure, an error summary above the form with a heading and a list of links to each invalid field; focus moves to the summary. The summary container is `role="alert"` (or `aria-live="assertive"`).
  - Focus moves to the first invalid field after the summary is announced, or to the summary then the field on the next Tab — pick one and test it. **Proposal:** focus the summary, then the first invalid field is the first link in it.
- Messages are specific and actionable ("Enter your email address", "Enter a valid email address such as name@example.com"), not "Invalid input".
- Validation is duplicated server-side; client validation is convenience only and must never be trusted.
- After a failed submit, values are preserved.

### 8.4 Submission states

| State | UI | Accessibility | Guard |
| --- | --- | --- | --- |
| Idle | Submit enabled | — | — |
| Submitting | Button text "Sending…", spinner, disabled | Form `aria-busy="true"`; polite live region announces "Sending your message" once | Double-submit blocked; `AbortController` timeout ~15 s |
| Success | Confirmation panel replaces or precedes the form; values cleared | `role="status"` polite; focus moves to the confirmation heading | **Only after a 2xx response** |
| Validation error (400) | Summary + field errors; server messages mapped to fields | Summary `role="alert"` | Values preserved |
| Rate limited (429) | "Too many messages. Try again later." (+ retry seconds if provided) | `role="alert"` | No retry loop |
| Network/timeout | "Couldn't send. Check your connection and try again." | `role="alert"` | Manual retry only |
| Server error (5xx) | Generic message + email/phone fallback | `role="alert"` | No internals, no stack trace |

**No fake success state.** The success panel is derived from the parsed API response. A client-only timer, optimistic success, or `console.log`-and-pretend is prohibited. If the endpoint does not exist yet, the form is either disabled behind a public feature flag with an explanatory message and mailto CTA, or not rendered at all. Which of those two is used is a Director/coordinator decision (Q6), but a fake submit is not an option.

### 8.5 API contract assumptions (must be frozen by backend before wiring)

These are **assumptions proposed by frontend**, not an approved contract:

```http
POST /api/contact
Content-Type: application/json
Accept: application/json

{ "name": "...", "email": "...", "subject": "...", "message": "...", "website": "" }
```

| Status | Body | Frontend behaviour |
| --- | --- | --- |
| 200 | `{ "ok": true }` | Success panel |
| 400 | `{ "ok": false, "code": "validation", "fields": { "email": "..." } }` | Map messages to fields + summary |
| 429 | `{ "ok": false, "code": "rate_limited", "retryAfterSeconds": 60 }` | Rate-limit message |
| 500 | `{ "ok": false, "code": "server_error" }` | Generic error + fallback contacts |
| Non-JSON / network | — | Generic error, never success |

Assumptions to confirm with the backend engineer and coordinator:

1. Same-origin only; no CORS needed.
2. No authentication, no cookies → low CSRF exposure. If a CSRF token or cookie is introduced, the contract must include it and the frontend must fetch it.
3. Server re-validates with the shared schema; response `fields` keys match frontend field names.
4. No personal data in URLs or query strings.
5. Request size limit and rate limit are configured server-side; the frontend only handles the response.
6. Duplicate-submission protection (idempotency) is a backend decision; if required, the contract needs an idempotency key.
7. Email delivery provider is chosen by the Director (R6). Frontend never sees provider credentials.
8. Retention policy (R7) is decided before the endpoint stores anything. If nothing is stored, the privacy notice is simpler.
9. Timeout behaviour: what the server does if delivery fails — frontend only sees 5xx.

Frontend must not implement the endpoint, invent the contract, or bypass it with a third-party form action.

### 8.6 Privacy and security notes for contact

- The form collects personal data; a privacy notice is required before launch if R7 requires one (R16).
- No analytics or tracking on form fields.
- No PII in `console`, error messages, URLs, or client storage.
- The honeypot is a deterrent, not a security control — server-side rate limiting and spam filtering are mandatory.
- The endpoint is excluded from indexing via `robots.txt` and sends `noindex` headers if backend supports it.
- A `Content-Security-Policy` must allow the form's `connect-src` to `'self'` only.

---

## 9. SEO and metadata plan

### 9.1 Per-page metadata

Titles and descriptions use only verified facts (name, sections, repository presence). No metric, employer or skill claims are invented.

| Route | `<title>` | Meta description | Canonical | OG type |
| --- | --- | --- | --- | --- |
| `/` | `Peace Onma Oigoga — Portfolio` | `Projects and background for Peace Onma Oigoga.` | `${SITE_URL}/` | `website` |
| `/about` | `About — Peace Onma Oigoga` | `About Peace Onma Oigoga.` | `${SITE_URL}/about` | `website` |
| `/projects` | `Projects — Peace Onma Oigoga` | `Selected projects by Peace Onma Oigoga, with links to each repository.` | `${SITE_URL}/projects` | `website` |
| `/projects/[slug]` | `${title} — Peace Onma Oigoga` | `summary` (verified) | `${SITE_URL}/projects/${slug}` | `article` |
| `/contact` | `Contact — Peace Onma Oigoga` | `Contact Peace Onma Oigoga by email, phone, GitHub or LinkedIn.` | `${SITE_URL}/contact` | `website` |
| 404 | `Page not found — Peace Onma Oigoga` | — | — | `noindex` |
| Error | `Something went wrong — Peace Onma Oigoga` | — | — | `noindex` |

Notes:

- Project detail description falls back to `summary` only; because the publish gate requires a verified summary, there is no scenario where a blank or fabricated description ships.
- A per-project `seo.title`/`seo.description` override exists in the model for future use.
- Titles are kept short enough to avoid truncation (~60 chars) and descriptions ~150–160 chars.

### 9.2 Canonical URLs and site URL

- A single `SITE_URL` value (public env var, name to be approved; never a secret) backs `metadataBase`, canonicals, Open Graph URLs and the sitemap.
- The production domain is **undecided** (R13). Until it is set, canonicals must not be hard-coded to a fake or placeholder domain that could be indexed. Proposal: omit `metadataBase`-derived canonicals in preview builds, or set the env var per environment.
- No trailing-slash duplication; canonical form matches the routing policy in §3.4.

### 9.3 Open Graph and social

| Tag | Value |
| --- | --- |
| `og:site_name` | `Peace Portfolio` |
| `og:title`, `og:description` | From the page metadata |
| `og:url` | Canonical |
| `og:type` | `website` (pages), `article` (project detail) |
| `og:image` | Default 1200×630 image; per-project hero if available |
| `og:image:alt` | Descriptive |
| `og:locale` | `en_US` pending language decision (R15) |
| `twitter:card` | `summary_large_image`; `twitter:site` only if a handle exists (unknown — Q8) |

**Dependency:** the default OG image and favicon require brand assets that do not exist (R10). Until then, `opengraph-image` is a generated placeholder that is clearly a placeholder — or OG image tags are omitted rather than shipping an unbranded default. Flagged, not invented.

### 9.4 Sitemap and robots

`sitemap.xml`:

- Includes `/`, `/about`, `/projects`, `/contact`, plus one entry per `publishState: "published"` project.
- `lastModified` derived from content `verifiedAt` (or build time if no content dates; do not fabricate update dates).
- Excludes `/api/**`, 404 and error pages.

`robots.txt`:

```text
User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
```

- Preview/staging deployments set `Disallow: /` and `X-Robots-Tag: noindex` to prevent indexing.
- `robots.txt` is not a security control; the contact endpoint protects itself.

### 9.5 Document head basics

- `<html lang="en">` (single language assumed — R15).
- Viewport meta via framework defaults; no `user-scalable=no`.
- Theme colour and icons from brand assets when available.
- No render-blocking third-party scripts. Analytics, if approved (R12), loads after interaction/consent and is a separate task.

### 9.6 Structured data (optional, only if verified)

- `Person` on `/` and `/about` with `name`, `url`, `sameAs` (GitHub, LinkedIn). No `jobTitle`, `alumniOf` or `knowsAbout` unless verified.
- `SoftwareSourceCode` / `CreativeWork` on project pages with `name`, `description` (verified), `codeRepository` (verified URL). No `programmingLanguage` unless technologies are verified.
- JSON-LD is serialized with `JSON.stringify` and `<` escaped to prevent script-context injection.
- Invalid or speculative structured data is worse than none; QA validates with a schema checker at Phase 5.

---

## 10. Proposed folder and test structure

### 10.1 Application folders (Next.js variant)

```text
src/
├─ app/                          # frontend-owned (except api/)
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ about/page.tsx
│  ├─ projects/page.tsx
│  ├─ projects/[slug]/page.tsx
│  ├─ contact/page.tsx
│  ├─ not-found.tsx
│  ├─ error.tsx
│  ├─ global-error.tsx
│  ├─ sitemap.ts
│  ├─ robots.ts
│  └─ api/contact/route.ts       # BACKEND-OWNED
├─ components/
│  ├─ layout/                    # SiteHeader, SiteFooter, SkipLink, RouteAnnouncer
│  ├─ navigation/                # PrimaryNav, NavLink, MobileNav
│  ├─ projects/                  # ProjectCard, ProjectGrid, ProjectMeta, TechnologyList
│  ├─ contact/                   # ContactForm, FormField, FormStatus, ContactDetails
│  └─ ui/                        # Button, ExternalLink, Card, Badge, Alert, VisuallyHidden, EmptyState
├─ features/
│  ├─ projects/                  # sorting, filtering, view-model mapping, content access
│  └─ contact/                   # form state machine, validation rules, submit client
├─ hooks/                        # useMediaQuery, useRouteAnnouncement, useFormStatus helpers
├─ lib/client/                   # env (public only), cn(), external-link helpers
├─ styles/                       # globals.css, tokens.css (values from design spec)
└─ types/                        # COORDINATOR-OWNED shared contract
content/
└─ projects/*.mdx                # COORDINATOR-OWNED, Director-verified
public/
├─ icons/
└─ og/
```

### 10.2 Test structure

Colocated tests inside frontend-owned paths (per the role's "colocated with the code you own" rule and because `tests/unit/frontend/**` is not in the current ownership map):

```text
src/components/**/*.test.tsx
src/features/**/*.test.ts
src/lib/client/**/*.test.ts
```

| Level | Tooling proposal (needs coordinator approval — root config) | Covers |
| --- | --- | --- |
| Unit | Vitest | Slug/URL validation, sorting, filtering unverified fields, form validators, metadata builders |
| Component | Vitest + React Testing Library + `@testing-library/user-event` | Nav toggle, active state, card links, form errors/loading/success, external link attributes |
| Accessibility | `vitest-axe` (or `jest-axe`) per component | Landmarks, labels, heading order, accessible names |
| E2E / acceptance | Playwright — **qa-engineer owns** `tests/e2e/**` | Full journeys, route titles, keyboard-only nav, form happy/error paths |
| Visual | Deferred to Phase 2/5; tooling not installed | Breakpoints, focus states |

Test rules:

- Component tests assert **accessible behaviour** (role, name, state), not CSS classes or DOM structure.
- No test may hit the real network. The contact submit client is tested with a mocked `fetch`; E2E intercepts `/api/contact`. This also avoids flaky third-party checks (LinkedIn returns 999 to automated clients, as observed in §7.2).
- Content tests validate the repository allowlist and publish gate against the real content files.
- Tests must not contain secrets or real personal data beyond the public contact details already approved for display.

### 10.3 Naming and code standards (to be confirmed against repo conventions at Phase 3)

- TypeScript strict; no `any` without a documented reason (role standard).
- Components `PascalCase.tsx`, hooks `useX.ts`, utilities `kebab` or `camelCase` per repo convention — decided when tooling lands.
- No `console.log` in production code; no `dangerouslySetInnerHTML` for content (Markdown is rendered through a safe pipeline).
- Server-only modules never imported into client components; enforced by lint rule and review.

---

## 11. Implementation phases and task breakdown

Sequencing follows `docs/project-plan.md` Phases 3–5. **Every task below is blocked until the Director approves the stack and opens the build phase.**

### Phase 3 — Foundation (after approval)

| ID | Task | Owner | Depends on | Acceptance |
| --- | --- | --- | --- | --- |
| F0-1 | Approve/pin stack and tooling; create root config | coordinator | Director approval | `format`, `lint`, `type-check`, `test`, `build` all runnable and green on a trivial app |
| F0-2 | `RootLayout`, landmarks, skip link, base metadata | frontend | F0-1, design tokens | Single `main`, skip link works, `<html lang>` set |
| F0-3 | Design tokens → CSS variables | frontend | design spec | Contrast and focus tokens documented and applied |
| F0-4 | `SiteHeader`/`SiteFooter`/`PrimaryNav` + `RouteAnnouncer` | frontend | F0-2, F0-3 | Keyboard + mobile disclosure tests pass; active state via `aria-current` |
| F0-5 | `not-found`, `error`, `global-error` | frontend | F0-2 | Correct status codes; no internals; retry works |
| F0-6 | Content contract approved + schema validation test harness | coordinator + frontend | Director content rules | Invalid content fails build |

### Phase 4 — Features (in order)

| ID | Task | Owner | Depends on | Acceptance |
| --- | --- | --- | --- | --- |
| F1-1 | Content loader + project view-model (sort, featured, filter unverified) | frontend | F0-6 | Unit tests for ordering/filtering; no content literals |
| F1-2 | `ProjectCard`, `ProjectGrid`, `EmptyState` | frontend | F1-1, F0-3 | 5 cards when published; empty state when none; exact URLs; external-link attrs |
| F1-3 | `/projects` index | frontend | F1-2 | Static render, metadata, one `h1` |
| F1-4 | `/projects/[slug]` + `generateStaticParams` + `generateMetadata` + `notFound()` | frontend | F1-2 | Static pages for published slugs; unknown slug → 404; verified-only sections |
| F2-1 | `/` home (hero, featured, CTA) | frontend | F1-2 | One `h1`; LCP image budget; no invented claims |
| F2-2 | `/about` | frontend | content | Verified bio only; metadata |
| F3-1 | `/contact` static shell + direct links | frontend | F0-3 | All four contact methods correct; keyboard accessible |
| F3-2 | Contact form UI, client validation, states | frontend | F3-1, **frozen API contract** | Tests for each state; no success without 2xx; a11y error association |
| F3-3 | Contact endpoint | **backend** | contract + provider (R6) | Validation, rate limit, spam control, no PII leakage |
| F3-4 | Wire form to endpoint (flag-gated) | frontend | F3-2, F3-3 | Real 200/400/429/500 handling verified with mocks + E2E intercept |
| F4-1 | SEO: metadata, canonicals, OG, sitemap, robots, JSON-LD | frontend | SITE_URL decision | Per-page metadata tests; sitemap lists published routes only |
| F4-2 | Asset pipeline: images, OG image, icons | frontend | brand assets (R10) | Dimensions, alt text, LCP priority, no CLS |
| F5-1 | Accessibility + performance hardening | frontend + QA | all above | WCAG 2.2 AA audit, keyboard-only pass, budgets met |

### Performance budgets (proposal for QA/Director)

| Budget | Target |
| --- | --- |
| Per-route JS (content pages, gzip) | ≤ 100 KB initial; ≤ 150 KB including form route |
| LCP | < 2.5 s on mobile profile |
| INP | < 200 ms |
| CLS | < 0.1 |
| LCP image | ≤ 200 KB, explicit dimensions, modern format |
| Web fonts | ≤ 2 families, `woff2`, `font-display: swap`, self-hosted |
| Third-party scripts | 0 on content pages |

Budgets are proposals consistent with `docs/architecture.md` §3.2 and must be confirmed.

---

## 12. Acceptance checks

The plan is correctly implemented when:

1. All four routes plus 404/error exist and render server-side HTML with unique titles, descriptions and canonicals.
2. Every page has exactly one `h1`, logical heading order, landmarks and a working skip link.
3. Navigation: desktop and mobile are fully keyboard operable; `aria-current="page"` is correct including project detail → Projects; Escape closes mobile nav and returns focus; focus is announced/visible on route change.
4. Projects index renders five cards with the exact titles and repository URLs in §7.1; no invented technology, feature or description text appears anywhere.
5. A published project without a verification record fails the build; an unverified technology/collaboration claim is never rendered.
6. Repository, GitHub and LinkedIn links open in a new tab with `rel="noopener noreferrer"` and an announced new-tab affordance; `mailto:`/`tel:` links do not.
7. Contact page shows email, phone, GitHub and LinkedIn; the form validates name/email/subject/message client-side with accessible error association.
8. Contact form success appears **only** after a 2xx response; 400/429/5xx and network failures show distinct, non-leaking messages; values persist on failure.
9. No `console.log`, secret, token or fabricated content in the bundle or source.
10. Lint, type-check, unit/component tests and build pass; budgets are measured; visual evidence captured at mobile/tablet/desktop and for focus/error states.
11. PaddyCredit link status resolved by the Director before launch; no dead repository link ships.

---

## 13. Risks and mitigations

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
| --- | --- | --- | --- | --- | --- |
| FR1 | Stack chosen before content/contact decisions | High | High | This plan keeps the content model and components framework-agnostic; approval gated | Director |
| FR2 | Fabricated project content damages credibility | Medium | High | Verification gate, verified-only rendering, tests, Director-authored content | Coordinator + Director |
| FR3 | PaddyCredit URL is dead (verified 404) | High | Medium | Escalated in §7.2; launch gate re-check; no guessed replacement | Director |
| FR4 | Contact destination (R6) undecided blocks the form | High | Medium | Direct detail links work without a form; form is flag-gated; no fake submit | Director + backend |
| FR5 | API contract drift between agents | Medium | High | Freeze contract before wiring; typed shared contract; contract tests | Coordinator |
| FR6 | Accessibility defects found late | Medium | Medium | Semantics and keyboard specified up front; component a11y tests; Phase 5 audit | Frontend + QA |
| FR7 | Client bundle creep from interactivity | Medium | Medium | Server-first components; JS budgets; per-route measurement | Frontend |
| FR8 | Domain unknown → wrong canonicals/OG indexed | Medium | Medium | `SITE_URL` env; no placeholder domain in production; preview `noindex` | Coordinator |
| FR9 | Ownership collision on `src/types`/`content` | Medium | High | Boundary requests in §1.4; one writer per file | Coordinator |
| FR10 | Third-party link checks flaky (LinkedIn 999) | High | Low | Tests assert `href` attributes, never network reachability | QA |
| FR11 | Missing brand assets block OG images/visual work | High | Medium | Placeholder policy stated; asset request in Phase 2 | Director + UI/UX |
| FR12 | Framework surface complexity (RSC boundaries) slows implementation | Medium | Medium | Small islands; explicit server/client rule; lint enforcement | Frontend |

---

## 14. Assumptions and open questions

### 14.1 Assumptions (falsifiable)

| ID | Assumption | If false |
| --- | --- | --- |
| A1 | Single language (English) | Routing/i18n and `lang` handling change |
| A2 | Five projects, no blog/writing section required at launch | Add content types and routes |
| A3 | Contact is delivered by email; storage not required | Storage, retention and privacy work expand |
| A4 | Repository URLs are public except as flagged | Private repos → 404; link must change or be labelled |
| A5 | WCAG 2.2 AA is the target | Lower target reduces test scope but is not recommended |
| A6 | One deployable (Option A/B) | Split API changes framework weighting (§2.5) |
| A7 | "Collaboration status" means whether the project was solo or team-built, plus whether contributions are welcome | Model `collaboration` shape changes |
| A8 | Subject field is required | Validation and copy change |
| A9 | Reduced-motion support is required | Remove motion alternatives |

### 14.2 Open questions (blocking or shaping)

| ID | Question | Owner | Blocks |
| --- | --- | --- | --- |
| Q1 | Which framework/architecture option is approved? | Director | All implementation |
| Q2 | Is the PaddyCredit URL correct/public? If not, what is the right URL? | Director | Project 1 publication, launch gate |
| Q3 | Should the phone be published in E.164 (`+234…`) form? | Director | `tel:` href |
| Q4 | Is a plain, scrapeable email acceptable, or is obfuscation wanted? | Director | Contact markup |
| Q5 | Must "subject" be required? What message length limits are acceptable? | Director | Form validation |
| Q6 | If the endpoint is not ready, should the form be hidden or disabled-with-explanation? | Coordinator | Contact page build |
| Q7 | What is the production domain (`SITE_URL`)? | Director | Canonicals, OG, sitemap |
| Q8 | Is there an X/Twitter handle or other social profile for `twitter:site`? | Director | Social metadata |
| Q9 | Is the mobile nav a disclosure or a full-screen modal drawer? | UI/UX + Director | Navigation implementation |
| Q10 | Are project descriptions allowed to be full case studies or summaries only (R4)? | Director | Content depth, page length |
| Q11 | What is the exact definition of "collaboration status"? | Director | Content model (§5.1, A7) |
| Q12 | Contact data retention and privacy notice requirement (R7, R16)? | Director + security | Form privacy copy, endpoint storage |
| Q13 | Is analytics required? Which provider and consent model (R12)? | Director | Scripts, CSP, consent UI |
| Q14 | Where do design tokens and visual specs land? | UI/UX | Visual implementation |
| Q15 | Is `tests/unit/frontend/**` assigned to frontend, or are colocated tests preferred? | Coordinator | Test layout |

### 14.3 Facts that are *not* established

- No performance benchmark was run; framework performance statements are architectural judgement.
- No accessibility audit was run (no UI exists).
- No dependency, version or licence review was performed.
- Project content beyond titles and repository URLs is unknown and unverified.
- The LinkedIn URL could not be verified automatically (anti-bot responses); manual check required.

---

## 15. Verification performed and gaps

### 15.1 What was actually verified

| Check | Method | Result |
| --- | --- | --- |
| Read governance and architecture documents | File reads | Complete |
| `docs/frontend` directory state | Directory listing | Did not exist; created by this task |
| Repository state | Directory listing | Only `.git`, `.opencode`, `docs`, `AGENTS.md`; `docs/backend` empty |
| Five repository URLs | HTTP `HEAD` via `Invoke-WebRequest`, repeated | 4 × 200; **PaddyCredit 404** |
| GitHub profile URL | HTTP `HEAD` | 200 |
| LinkedIn profile URL | HTTP `HEAD`/`GET` | Inconclusive (405/999 anti-bot) |
| Contact details | Taken verbatim from the task brief | Recorded in §1.2 |

### 15.2 What was not verified (and why)

| Not verified | Reason |
| --- | --- |
| Lint / type-check / tests / build | No application code, tooling or dependencies exist; prohibited in this phase |
| Framework behaviour in this repo | Stack unapproved; running a scaffold would violate the task brief |
| Visual/accessibility checks | No UI, no design specification, no tooling installed |
| Content accuracy (summaries, technologies, features) | Not supplied; must not be invented |
| Hosting, domain, cost | Director decisions pending (R13) |
| Browser/device matrix | Not decided (R18) |
| Dependency security/licence | No dependencies chosen |
| LinkedIn profile liveness | Automated requests blocked; needs manual click |

---

## 16. Approval checklist (for the Director)

- [ ] Approve the frontend framework recommendation (Next.js App Router) or select Astro / React + Vite SPA.
- [ ] Confirm architecture option (A/B/C) and that the build phase may open.
- [ ] Confirm the project content model in §5, including the collaboration-status definition (Q11).
- [ ] Supply verified content for all five projects (summary, description, technologies, features, collaboration, optional role/year/media).
- [ ] Resolve the PaddyCredit repository URL (verified 404).
- [ ] Decide contact mechanism (R6), retention (R7) and privacy notice (R16).
- [ ] Provide or approve brand assets, default OG image and favicon (R10).
- [ ] Confirm the production domain and `SITE_URL` strategy (R13, Q7).
- [ ] Confirm the accessibility target (WCAG 2.2 AA) and browser/device matrix (R19, R18).
- [ ] Decide whether a blog/writing section is in scope (R8).
- [ ] Authorize Phase 2 design work and Phase 3 foundation work.

---

## 17. Change log

| Version | Date | Change |
| --- | --- | --- |
| 0.1.0 | 2026-12-02 | Initial frontend architecture and implementation plan for Phase 1 review |
