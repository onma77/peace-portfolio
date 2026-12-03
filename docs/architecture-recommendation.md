# Phase 1 — Technical Architecture Recommendation

| Field | Value |
| --- | --- |
| Status | **APPROVED — v1.1 (Director, 2026-12-03)** |
| Version | 1.1.0 |
| Author | Primary OpenCode agent (coordinator) |
| Inputs | `docs/frontend/phase-1-frontend-plan.md`, `docs/backend/phase-1-contact-architecture.md`, `docs/design/phase-1-design-direction.md`, `docs/qa/phase-1-acceptance-criteria.md`, `docs/security/phase-1-security-review.md`, `docs/projects/verified-project-inventory.md` |
| Approver | Peace (Project Director) |
| Last updated | 2026-12-03 |

> **Status: approved v1.1 (Director, 2026-12-03).** The Director has answered the decision register (PD-01…PD-20); §10 records the answers. No package is installed and no application code has been created — this document remains advisory until the build phase opens.

## 1. Recommendation at a glance

| Concern | Recommendation | Confidence |
| --- | --- | --- |
| Architecture | **Option A — one modular Next.js application**, server-rendered pages plus same-app API route for contact | High, conditional on contact form being in scope |
| Framework | **Next.js App Router + TypeScript (strict)** | High; Astro is the runner-up if contact moves to a third-party form service |
| Styling | **CSS Modules + global design-token custom properties** (no CSS-in-JS runtime) | Medium-high; Tailwind is an acceptable alternative if the Director prefers it |
| Content | **Typed local content files in the repository**, schema-validated at build; no CMS | High for five projects; revisit if non-technical editing is required |
| Contact delivery | **`POST /api/contact` → validated server handler → transactional email API adapter (Resend recommended, Postmark alternative)** | High, conditional on provider/domain approval |
| Spam | Honeypot + signed time trap + strict validation + server rate limiting; CAPTCHA only as escalation | High; distributed rate-limit store requires approval |
| Deployment | **Vercel** (preview + production), custom domain, email DNS records | High; Netlify is the alternative |
| Accessibility | **WCAG 2.2 AA** | High; requires Director confirmation |
| Detail pages | Release 1: Home/About/Projects/Contact + optional `/projects/[slug]`; decision required | Medium |

This keeps the stack small: one repository, one deployable, two clear ownership zones (`src/app/**` vs `src/app/api/**` + `src/server/**`), and no database unless the Director approves one.

## 2. Requirements this architecture must satisfy

Verified from the Director's Phase 1 instruction and `docs/product/requirements.md`:

1. Four routes: Home, About, Projects, Contact, with Contact on its own accessible URL.
2. Five project cards, each with an exact GitHub link and a GitHub button; adding a sixth project must not require a redesign.
3. Real contact form: name, email, subject, message; validation; loading, success and error states; no fake success.
4. Clickable email, phone, GitHub and LinkedIn.
5. Mobile and desktop navigation; page titles and metadata.
6. No invented project content; collaborative vs independent work distinguishable.
7. No secrets in client code.
8. Tests before integration; QA and security gates.
9. No commit, push, deploy or deletion without approval.

## 3. Options considered

### 3.1 Architecture shape

| Option | Description | Strengths | Weaknesses | Verdict |
| --- | --- | --- | --- | --- |
| **A. Modular single app** | One Next.js app; pages server-rendered; contact handled by a Route Handler in the same deployable | One deploy, one repo, SEO-native, no CORS, simplest operations, matches existing `src/app` vs `src/app/api` ownership split | Frontend and backend share a release unit | **Recommended** |
| B. Static site + functions | Astro/static HTML with a separate function or third-party form service | Lowest JS, cheapest hosting, excellent performance | Contact needs an adapter or external service; weaker same-repo ownership story | Runner-up if form moves to Formspree and performance is prioritised |
| C. Split SPA + API | Separate React SPA and API service | Maximum separation and independent deploys | CORS, two deployments, two configs, overkill for four routes | Not recommended |

The site is content-led, has one dynamic write path, and is maintained by one Director with agent support. Option A has the best cost-to-complexity ratio. Option C solves a scaling problem this project does not have.

### 3.2 Framework

| Criterion | Next.js App Router | Astro | React + Vite SPA |
| --- | --- | --- | --- |
| Crawlable HTML and metadata | Strong | Strong | Weak without extra work |
| Client JS for text pages | Low (Server Components) | Lowest (zero by default) | High (app shell) |
| Typed content | Good, wired manually | Excellent (Content Collections) | Manual |
| Contact endpoint in same repo | Excellent | Needs adapter or service | Requires separate API |
| Hosting flexibility | Good | Very good | Very good |
| Agent ownership fit | Excellent (`src/app` vs `src/app/api`) | Good | Moderate |
| Operational complexity | Moderate | Low | Low site, higher total |

**Recommendation: Next.js App Router.** The deciding factor is not raw performance — Astro wins there — but that Next.js satisfies SEO, typed content, same-repo contact handling, and the established frontend/backend write split without a second service. The frontend specialist reached the same conclusion independently.

**Switch condition:** if the Director chooses a third-party form service and prioritises near-zero JavaScript above single-repo simplicity, choose Astro. That is a legitimate choice, not a downgrade.

**Version policy:** do not pin versions in this document. At implementation start, the coordinator pins current stable Node LTS, Next.js, React and TypeScript, records them in `package.json` and the lockfile, and verifies they are supported together. No version is asserted here because none was verified.

### 3.3 Styling

| Option | Strengths | Weaknesses |
| --- | --- | --- |
| **CSS Modules + token custom properties** | Native to Next.js, zero runtime, scoped classes, exact control over the design spec, tokens centralised | More CSS authored by hand; discipline required to avoid duplication |
| Tailwind CSS | Fast iteration, consistent spacing, small production CSS | Adds tooling and a dependency; markup becomes utility-heavy; design tokens still needed for theming |
| CSS-in-JS (styled-components/emotion) | Colocated styles | Runtime cost, RSC friction, extra dependency; unnecessary here |
| vanilla-extract | Type-safe, zero runtime | Additional build tooling and learning surface for a small site |

**Recommendation: CSS Modules plus a global token layer** (`src/styles/tokens.css`, `src/styles/globals.css`). The UI/UX specification already defines semantic tokens with measured contrast; implementing them as CSS custom properties keeps the design system explicit and avoids a styling dependency. Tailwind remains acceptable if the Director or frontend engineer prefers it, provided token values still come from the design spec and no hard-coded hex values appear in components.

### 3.4 Content management

| Option | Fit |
| --- | --- |
| **Typed local content (TypeScript/JSON) + schema validation** | **Recommended.** Five projects, one author, versioned in git, no runtime CMS, no auth surface, validated at build |
| MDX files with frontmatter | Good if long-form case studies are needed; can be added later per project without changing the index |
| Headless CMS | Adds account, API, auth, cost, privacy review; only justified if non-technical editing is required |
| Database-backed CMS/admin | Adds auth, migrations, backups, security surface; not justified for this scope |

**Recommendation:** `content/projects/*.ts` (or `.json`) typed against a shared `Project` interface, with a schema check in the build. Coordinator owns `content/**` and the shared type; frontend consumes it. Project fields are listed in `docs/projects/verified-project-inventory.md` §5. A sixth project = one new content file plus order entry.

No CMS or admin is recommended for launch. If the Director wants to edit content without git, that is a separate decision with auth and security consequences.

### 3.5 Contact delivery

| Option | Assessment |
| --- | --- |
| **Transactional email API from a server handler** | **Recommended.** Server-held key, deterministic success/failure, full validation and spam control, provider handles deliverability |
| Third-party form service (Formspree/Getform) | Fastest to ship, but weaker server validation/error semantics, vendor-branded flow risk, less control over spam and retention; viable if the form is dropped from scope |
| Direct SMTP from the app | More operational burden, deliverability risk, credential handling; no advantage at this scale |
| Self-hosted mail server | Not recommended: IP reputation, DKIM/SPF/DMARC, abuse handling, patching. Disproportionate for one contact form |

**Recommendation:** `POST /api/contact` in the same Next.js app, behind an `EmailDeliveryAdapter` interface, with Resend as the default provider and Postmark as the alternative if deliverability requirements justify it. The adapter keeps the provider replaceable and testable. Exact API contract, validation limits and failure semantics are in `docs/backend/phase-1-contact-architecture.md`; the coordinator will freeze the contract before frontend wiring.

**What must not happen:** provider keys in the browser, a success message before the provider accepts the message, user input in `From`/`To`/raw headers, or auto-replies that could be used for email bombing.

### 3.6 Deployment

| Option | Assessment |
| --- | --- |
| **Vercel** | **Recommended.** Native Next.js support, preview deployments, environment scoping, simple DNS/TLS, free tier sufficient at portfolio scale |
| Netlify | Viable alternative; Next.js support is good but historically lags some features |
| Cloudflare Pages/Workers | Strong performance and cost; more configuration for Next.js runtime features |
| Self-hosted VPS | Full control, but patching, TLS, monitoring and deploy automation become the Director's responsibility |

Recommendation: Vercel with a custom domain, preview environments isolated from production email credentials, and a non-production test inbox. Hosting is subject to the Director's budget and domain decision (R13).

## 4. Proposed system shape

```text
Visitor
  │
  ├─ GET /, /about, /projects, /projects/[slug], /contact
  │     └─ Next.js server-rendered pages (static where possible)
  │           └─ typed local content (content/projects, content/site)
  │
  └─ POST /api/contact
        └─ Route Handler (server only)
              ├─ body size + content-type checks
              ├─ schema validation + normalization
              ├─ honeypot + signed time trap
              ├─ rate limit (distributed store)
              ├─ EmailDeliveryAdapter → Resend/Postmark
              └─ structured log (no PII) + result
```

Trust boundaries: browser input is untrusted; the route handler is the only code holding the provider key; the email provider is an external processor; the Director's inbox receives untrusted content and must render it as plain text.

## 5. Proposed routes, components and ownership

| Route | Rendering | Owner |
| --- | --- | --- |
| `/` | Server/static | frontend-engineer |
| `/about` | Server/static | frontend-engineer |
| `/projects` | Server/static | frontend-engineer |
| `/projects/[slug]` (if approved) | Static per published slug | frontend-engineer |
| `/contact` | Static shell + client form island | frontend-engineer |
| `/api/contact` | Server route handler | backend-engineer |
| `/sitemap.xml`, `/robots.txt` | Generated | frontend-engineer (metadata), coordinator review |
| 404 / error | Static / error boundary | frontend-engineer |

Proposed write boundaries under the recommended stack (to be confirmed in the task brief and `AGENTS.md` ownership map):

| Area | Owner |
| --- | --- |
| `src/app/**` except `src/app/api/**`, `src/components/**`, `src/features/**`, `src/hooks/**`, `src/styles/**`, `src/ui/**`, `public/**` | frontend-engineer |
| `src/app/api/**`, `src/server/**`, `src/lib/server/**`, `tests/integration/**`, `tests/unit/backend/**` | backend-engineer |
| `src/types/**`, `content/**`, root config, lockfile, `docs/architecture*` | coordinator |
| `docs/design/**`, `docs/research/**` | ui-ux-designer |
| `tests/e2e/**`, `tests/acceptance/**`, `tests/qa/**`, `qa/**` | qa-engineer |
| No writes | security-reviewer |

Shared contract rule: the `Project` type and the contact request/response schema live in coordinator-owned files. Neither engineer may change them unilaterally.

## 6. Content model (proposal)

Minimum viable `Project` record:

```ts
type Collaboration = "solo" | "collaborative" | "unknown";
type ProjectStatus = "complete" | "in-progress" | "backend-only";

interface Project {
  slug: string;
  title: string;
  summary: string;          // card-length, verified
  description: string;      // page-length, verified
  repositoryUrl: string;    // exact URL, must resolve before launch
  technologies: string[];   // verified only
  collaboration: Collaboration;
  contribution?: string;    // documented role only
  features?: string[];
  status?: ProjectStatus;
  year?: number;
  media?: { src: string; alt: string; width: number; height: number };
  order: number;
  publishState: "draft" | "published";
}
```

Rules:

- No rendered field is invented; empty optional fields are omitted, not filled with placeholders.
- `repositoryUrl` is validated by a build-time/scheduled link check before release.
- `publishState: "draft"` allows the site to ship with four verified projects while PaddyCredit is unresolved.
- Media requires real assets and alt text; no stock or generated project screenshots.

The contact contract is separate: `POST /api/contact` with `{ name, email, subject, message }` plus anti-spam fields, response `{ ok, status, requestId }`, and explicit error codes. See `docs/backend/phase-1-contact-architecture.md` §4. The `ContactMessage` sketch in `docs/architecture.md` §5.4 is outdated because it omits `subject`; this recommendation supersedes it.

## 7. Security baseline

The security review returned **approve direction with conditions**. Non-negotiable controls for this architecture:

1. Fixed `To` (Director alias) and verified `From`; visitor address only in `Reply-To`; reject CR/LF/NUL in all fields.
2. Server-side schema validation with identical limits on client and server; body-size cap.
3. Honeypot + signed time trap + distributed rate limiting; CAPTCHA only as escalation after privacy/accessibility review.
4. Success shown only after provider acceptance; failure shown honestly with a fallback email; no auto-reply.
5. No database storage by default; if storage is approved, TTL, minimization, access control and a privacy notice are required.
6. Secrets only in server environment variables; no provider key in client bundles; separate preview/production keys.
7. SPF, DKIM and DMARC configured and monitored before launch.
8. CSP with `form-action 'self'`, `frame-ancestors 'none'`, `base-uri 'none'`, `object-src 'none'`; `Referrer-Policy`, `X-Content-Type-Options`, HSTS after DNS readiness.
9. All external links use `https` and `rel="noopener noreferrer"`; no open redirects; link integrity checked.
10. No session replay or form-field capture; analytics optional and privacy-respecting.

The public phone number and personal email are a **high-risk exposure** per the security review. The Director's instruction explicitly requires them, so this is recorded as a decision requiring risk acceptance, not silently changed. Recommended mitigation: keep both as required, but exclude the phone from metadata/structured data and analytics, and consider a role alias for email.

## 8. Testing and quality gates

- QA owns acceptance criteria in `docs/qa/phase-1-acceptance-criteria.md`; the highest-risk items are fake success, silent delivery failure, broken/dead repository links, keyboard traps, and inaccessible form errors.
- Critical paths to automate: four routes resolve; five cards with exact URLs; external-link attributes; form validation; loading/success/error; no success on provider failure; mobile menu; metadata; 320 px reflow.
- Accessibility: automated scan **plus** manual keyboard and screen-reader checks. Automated tooling alone is not sufficient evidence.
- Security re-review at Gate 4 with code, configuration and test evidence; no launch with unresolved high findings without documented Director risk acceptance.
- Delivery must be verified end-to-end in a non-production environment with real receipt evidence before release.

## 9. Risks specific to this recommendation

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Contact form in scope but provider/domain undecided | Blocks contact implementation and launch | Decide provider/domain early; ship email-only contact as fallback |
| PaddyCredit cannot be verified | Broken card or missing fifth project | Publish four verified projects; keep PaddyCredit draft until resolved |
| Two campus-helpdesk repositories look duplicative | Credibility damage | Distinct positioning or one combined entry; Director decision |
| Next.js complexity for a small site | Slower delivery, RSC mistakes | Keep pages server-first; only nav and form are client islands; pin versions |
| Provider lock-in | Migration cost | `EmailDeliveryAdapter` boundary; no provider types in shared contracts |
| Rate limiting on serverless | Bypass or cost abuse | Distributed store (e.g. Upstash Redis) or edge firewall; global cap; monitoring |
| Public PII exposure | Harassment, scraping | Director risk acceptance; metadata exclusion; role alias option |
| Over-custom design system | Accessibility regressions | Use the measured token set; QA contrast/focus checks |
| Agent write conflicts | Lost work | Contract frozen by coordinator; disjoint write sets; one writer per file |

## 10. Decision register

Every item below requires the Director. Defaults are what the coordinator will do **if the Director does not decide**, and they are conservative: no form, no PaddyCredit, no analytics, no admin.

| ID | Decision | Recommendation | Default if undecided | Blocks | Director answer (2026-12-03) |
| --- | --- | --- | --- | --- | --- |
| PD-01 | Architecture shape | Option A, modular Next.js app | No build | Everything | **Accepted default** |
| PD-02 | Framework and versions | Next.js App Router + TypeScript; pin stable versions at implementation | No build | Implementation | **Accepted default** |
| PD-03 | Styling | CSS Modules + design tokens | No build | Frontend | **Accepted default** |
| PD-04 | Content source | Local typed content, no CMS | No build | Content/frontend | **Accepted default** |
| PD-05 | Contact delivery | Same-app handler + transactional email adapter (Resend default) | Email-only contact | Contact implementation | **Accepted default** |
| PD-06 | Sending domain and recipient inbox | Director supplies verified domain and destination | Email-only contact | Contact launch | **Accepted default** |
| PD-07 | Retention/storage | No database storage; documented mailbox retention | No storage | Privacy notice, form | **Accepted default** |
| PD-08 | Spam baseline and CAPTCHA | Honeypot + time trap + rate limit; CAPTCHA only if abused | Baseline only | Contact implementation | **Accepted default** |
| PD-09 | Public phone/email exposure | Required by Director; accept risk or use alias/business line | Publish as instructed, with metadata exclusions | Privacy/security sign-off | **Accepted default** |
| PD-10 | PaddyCredit | Confirm public URL/description or omit | Keep as draft, publish four | Project set | **Non-default (Director):** publish PaddyCredit with the **live application link** (https://paddycredit.onrender.com) and a **private-repo label**. Dual-button card design: the Live app button is always enabled; the GitHub button (https://github.com/tayande/paddycredit) is enabled only when a link-check confirms the repository resolves publicly — until then it renders as a disabled "Repository private" chip with the same visual weight, and a config flag flips it to an active button when the repo is made public. No broken link ships. Verified facts in `docs/projects/verified-project-inventory.md` §3.1. |
| PD-11 | Peace's role in CLI Campus Help Desk | Director confirms; otherwise neutral "collaborative" wording | Neutral wording | Project copy | **Non-default (Director):** Peace was **Engineer B**; the card uses collaborative wording and does **not** name specific modules. |
| PD-12 | Duplicate campus-helpdesk positioning | Distinct positioning or one entry with two repo links | Distinct, neutral positioning | Projects IA/copy | **Non-default (Director):** distinct positioning for CLI Campus Help Desk vs CampusFlow — two separate projects in the same campus-support domain, presented with clearly distinct names, roles and feature depth. |
| PD-13 | Period Tracker publication | Publish as backend-only, in-progress | Draft/omit | Project set | **Accepted default** |
| PD-14 | Project detail pages | Optional `/projects/[slug]`; defer if scope must shrink | Cards only, repo links | Route inventory | **Accepted default** |
| PD-15 | Analytics/consent | None at launch | None | Privacy notice | **Accepted default** |
| PD-16 | Hosting/domain/budget | Vercel + custom domain | No deploy | Deployment | **Accepted default** |
| PD-17 | Accessibility target | WCAG 2.2 AA | AA assumed for planning | QA gate | **Accepted default** |
| PD-18 | Browser/device matrix | Evergreen + current iOS/Android | Evergreen + mobile | QA scope | **Accepted default** |
| PD-19 | Contact form required at launch? | Yes, if PD-05/06/07 are approved; otherwise email-only | Email-only | Contact scope | **Accepted default** |
| PD-20 | Build authorization | Explicit Director approval after PD-01–PD-19 | No build | Phase 2/3 | **Accepted default** |

Additional content/design decisions (audience, brand, availability statement, blog, AI disclosure, dark mode, collaborator naming) are listed in `docs/design/phase-1-design-direction.md` §13 and `docs/product/requirements.md` §4.3. They shape copy and visual direction but do not change the architecture.

## 11. Conditions for leaving Phase 1

Phase 1 can close when:

- [x] PD-01 to PD-20 are answered or explicitly deferred with a recorded default.
- [x] The `Project` type and contact contract are frozen in coordinator-owned files. (Frozen as the normative definitions in `docs/architecture-recommendation.md` §6 and `docs/backend/phase-1-contact-architecture.md` §4; physical `src/types/**` / `content/**` files will be created at Phase 3 start.)
- [x] The ownership map in `AGENTS.md` §6 is updated for `src/app/**` / `src/app/api/**`.
- [x] A local commit is approved (no push).
- [x] The Director explicitly authorizes Phase 2 design production and/or Phase 3 implementation.

All conditions satisfied on 2026-12-03. Phase 1 is closed; no application code may be created until the build phase opens.

## 12. Change log

| Version | Date | Change |
| --- | --- | --- |
| 1.0.0 | 2026-12-02 | Integrated recommendation from five specialist reports and repository verification |
| 1.1.0 | 2026-12-03 | **APPROVED** by the Director: §10 decision register records Director answers for PD-01…PD-20 (accepted defaults except PD-10, PD-11, PD-12); §11 Phase 1 exit conditions all satisfied; Phase 1 closed |
