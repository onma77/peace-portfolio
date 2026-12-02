# Peace Portfolio — Phase 1 Acceptance Criteria and Test Plan

| Field | Value |
| --- | --- |
| Status | **DRAFT — planning only. No implementation, no test execution.** |
| Version | 0.2.0 |
| Owner | `qa-engineer` (subagent) |
| Accountable | Primary OpenCode coordinator |
| Approver | Peace (Project Director) for scope decisions; coordinator for acceptance of this document |
| Last updated | 2026-12-02 |
| Phase | Phase 1 — Discovery and architecture approval (backlog item P1-08) |
| Scope | Home, About, Projects, Contact, 404/error handling |
| Architecture status | **Not approved.** Every criterion below is written to be implementation-agnostic. |

> **No product tests have been run.** This document defines what must be true and how it will be verified.
> Nothing in it is evidence of working software. There is no application code, no approved stack and no
> installed test tooling in this repository as of this version. The only executions performed while writing
> it were read-only link checks, reported in §0.6 and clearly separated from product testing.

---

## 0. How to use this document

### 0.1 Identifier scheme

| Prefix | Meaning | Owner of the item |
| --- | --- | --- |
| `A-nn` | Assumption made where a source is silent or ambiguous | QA; to be confirmed by the coordinator |
| `Q-nn` | Open question requiring a coordinator or Director decision | Coordinator / Director |
| `F-nn` | Finding already observed during planning (read-only checks or document conflicts) | Coordinator to action |
| `BL-nn` | Test blocked until a dependency is resolved | Dependency owner |
| `AC-<AREA>-nn` | Acceptance criterion: an observable, testable outcome | Implementing engineer to satisfy |
| `TC-<AREA>-nn` | Planned test case verifying one or more `AC` items | `qa-engineer` |
| `S1`–`S4` | Defect severity | `qa-engineer` assigns; coordinator triages |

Areas: `GEN` (site-wide), `NAV`, `HOME`, `ABOUT`, `PROJ`, `CONT`, `ERR`, `A11Y`, `SEO`, `RESP`.

### 0.2 Priority scheme

| Priority | Meaning | Release impact |
| --- | --- | --- |
| **P0** | Release-blocking. Failure or an unverified status prevents a "ready" recommendation. | Hard gate |
| **P1** | Important quality or accessible-experience requirement. | Gate; needs written Director acceptance if unmet |
| **P2** | Polish, consistency, defensive checks. | Advisory; tracked as residual risk |
| **P3** | Future-proofing, non-public surfaces. | Not gated |

### 0.3 A criterion is only testable if all of these hold

1. The outcome is observable by a user, a browser, an HTTP client or an assistive technology.
2. It does not name a technology, library, file or CSS technique.
3. The expected value is either quoted exactly (URLs, names, contact details, metadata strings) or derived from a rule stated in the criterion.
4. It produces the same result on repeated runs against the same build.

Any criterion here that fails this test is a defect in **this document** and must be returned to QA. Any
requirement in an implementation brief that fails it must be returned to the coordinator **before**
implementation starts, because an untestable criterion cannot be accepted as done.

### 0.4 Assumptions (confirm or correct)

| ID | Assumption | Basis | Risk if wrong |
| --- | --- | --- | --- |
| A-01 | The five cards are published on the Projects route; Home may additionally feature a subset. | `docs/product/requirements.md` §3.2 specifies cards on the Projects page; the frontend plan adds a `featured` flag. | Tests assert on the wrong surface or miss duplicated content. |
| A-02 | All four form fields (`name`, `email`, `subject`, `message`) are required. | `docs/product/requirements.md` §4.2 ("all required unless stated"). The frontend plan hedges `subject` as "Yes (recommended)" — see F-03. | Required-field expectations wrong for `subject`. |
| A-03 | The brief's project order is the intended default display order, and `order` is the authoritative sort key. | `docs/projects/verified-project-inventory.md` §5 makes `order` required; the display sequence is not confirmed. | Ordering assertions encode a guess. |
| A-04 | A project card's required outbound action is the repository link. An internal link to a project detail page is **not** in the required route set. | Task brief lists four routes; `docs/product/requirements.md` §2 matches. Conflicts with F-02. | If detail pages ship, a whole sub-surface is untested. |
| A-05 | The content source of record is `docs/projects/verified-project-inventory.md`, with its draft descriptions **pending Director approval** (that document's D5). | Requirement "no invented content"; the inventory explicitly marks drafts unapproved. | Content-accuracy tests would be judged against unapproved copy. |
| A-06 | Spam protection is a layered baseline: honeypot + submission-age check + server rate limiting, without CAPTCHA unless separately approved. | `docs/product/requirements.md` §4.2; backend proposal §6. | Criteria could endorse a technique the Director rejects. |
| A-07 | The contact form is required; the delivery provider is not chosen. | `docs/product/requirements.md` §4.2 defines the form; provider decision open. | Form section wrongly marked optional. |
| A-08 | `09160652443` is the approved display string; the international `tel:` value is undecided. | Brief and `requirements.md` §4.1 (D8). | `tel:` link may be undialable internationally. |
| A-09 | Site language is English, single locale. | Open requirement R15; no other language supplied. | `lang`/routing assertions wrong. |
| A-10 | Analytics and consent are out of scope for these routes. | Open requirement R12. | Consent-gated behaviour untested. |
| A-11 | Metadata values will come from the approved metadata table; the frontend plan's §9.1 table is a proposal, not the expected value. | `docs/frontend/phase-1-frontend-plan.md` §9.1 is marked proposed. | Tests fail against approved copy. |

### 0.5 Peer documents reviewed, and conflicts found

This plan cannot be written in isolation; five Phase 1 documents now exist. Their status matters, because two
of them describe behaviour that the others do not.

| Document | Status as stated in the document | Weight for QA |
| --- | --- | --- |
| `docs/product/requirements.md` | "Recorded from Director instruction — technical implementation not approved" | Highest product authority available. Treated as the product requirement baseline. |
| `docs/projects/verified-project-inventory.md` | "Research complete — descriptions require Director confirmation" | Evidence for content claims. Drafts are **not** approved copy. |
| `docs/frontend/phase-1-frontend-plan.md` | "DRAFT — for coordinator review and Director approval. Not an approval." | Useful behavioural detail; not binding. |
| `docs/backend/phase-1-contact-architecture.md` | "DRAFT — NOT APPROVED" | Useful contract detail; not binding. |
| `docs/architecture.md` | "DRAFT — NOT APPROVED" | Constraints only (R1–R20). |

**Findings from this comparison.** Each is reported to the coordinator; none is fixed here.

| ID | Finding | Impact on testing | Action needed |
| --- | --- | --- | --- |
| **F-01** | `https://github.com/tayande/paddycredit` returns **HTTP 404** to anonymous clients. Confirmed independently on 2026-12-02 by QA (repeated web requests; the GitHub REST API was rate-limited during QA's check and could not confirm), by the coordinator inventory §3.1 (API, raw, web and `git clone`), and by the frontend plan §7.2 (repeated HEAD). The `tayande` account itself returns 200, so this is repository-level, not account-level. GitHub returns 404 for both missing **and private** repositories, so the cause cannot be determined externally. | The PaddyCredit card cannot pass `TC-PRJ-12`. Under the current brief, the released set is five cards, so this blocks `AC-PROJ-05`. | Director must confirm: make public, supply the correct URL, or remove from the launch set (inventory D1). QA will not relax the criterion. |
| **F-02** | **Route-set conflict.** The brief and `requirements.md` §2 define four routes plus 404. `docs/project-plan.md` §3.1 and `docs/frontend/phase-1-frontend-plan.md` §1.1/§3.1 add `/projects/[slug]` detail pages. | Detail pages would need their own acceptance criteria, metadata, link and a11y tests; the card would then carry an internal link as well as the repository link. Untested surface if shipped. | Coordinator to reconcile the documents and tell QA which route set is in scope. QA's current scope follows the brief: four routes + 404. |
| **F-03** | **Contact-contract mismatch.** The backend proposal (§4) requires success only on `200/202` **and** `ok: true` **and** `status: "accepted"`, with errors nested as `{ ok:false, error:{ code, fields } }` and additional statuses `403`, `409`, `413`, `502/503`. The frontend plan (§8.5) assumes success on `{ ok:true }` alone and errors as `{ ok:false, code, fields }`. The frontend plan also hedges `subject` as recommended-only, while `requirements.md` makes all four fields required. | Success/error mapping tests cannot be written against an unstable contract. A 202 with `ok:true` but no `status` would be ambiguous; a validation error nested one level deeper would not populate field errors. | Coordinator to freeze one contract in a coordinator-owned shared type, then QA tests the frozen contract. Tracked as `BL-10`. |
| **F-04** | **Publish-gate consequence.** All five projects are currently `draft`/unverified (frontend plan §5.3). Under the proposed publish gate, the Projects index correctly renders an empty state, so "exactly five cards" is unreachable until the Director verifies content. | `AC-PROJ-01` needs an explicit precondition; an empty state needs its own criterion so it is not mistaken for a bug. | Director to verify the five project entries. QA adds `AC-PROJ-16` (empty state) so both states are specified. |
| **F-05** | **Decision-ID collision.** Both `docs/product/requirements.md` (D1–D13) and `docs/backend/phase-1-contact-architecture.md` (§13, D1–D8) and `docs/projects/verified-project-inventory.md` (D1–D7) use `D1`, `D2`, … with different meanings. | A rule like "blocked on D10" is ambiguous across documents. | Coordinator to namespace decision IDs per document (e.g. `REQ-D10`, `BE-D4`, `INV-D1`). This document therefore cites decisions as `<document> D<n>` rather than a bare ID. |

### 0.6 Read-only checks performed while writing this plan

These are **not** product tests. They are informal link checks whose results are reported as findings. No
application, build, environment or provider was tested.

| Check | Method | Result |
| --- | --- | --- |
| Five repository URLs | `GET` from a clean session, no credentials, 2026-12-02 | 4 × `200`; `tayande/paddycredit` → **`404`** (repeated) |
| GitHub account | `GET https://github.com/tayande` | `200` — account exists, so the 404 is repository-level |
| GitHub profile link | `GET https://github.com/onma77` | `200` |
| LinkedIn profile link | `GET` | `999` (LinkedIn blocks non-browser clients; also `405` on `HEAD` per the frontend plan) — **inconclusive, requires a manual browser check** |
| Contact email and phone | Static review only | No network check; `mailto:`/`tel:` are verified by inspection at test time, not by sending mail or calls |

---

## 1. Scope, risk and test levels

### 1.1 In scope

- Four public routes: `/` (Home), `/about`, `/projects`, `/contact`, plus the not-found surface.
- Global navigation, mobile navigation and footer contact links.
- Five project cards (once content is verified), their exact repository links, external-link safety, and the empty state.
- Contact details (email, phone, GitHub, LinkedIn) and the full contact-form lifecycle.
- 404 and error surfaces, including the unknown-route status code.
- Accessibility: WCAG 2.2 AA as the nominal target, keyboard, screen-reader semantics, contrast, focus, motion, zoom.
- Responsive behaviour across the agreed breakpoint matrix.
- SEO and metadata: titles, descriptions, canonical, Open Graph, Twitter card, `robots.txt`, `sitemap.xml`, status codes.
- Link integrity across internal and external links.

### 1.2 Out of scope

| Item | Reason |
| --- | --- |
| Unit, component and integration tests colocated with source | Owned by the implementing engineers. QA reviews coverage and raises defects; it does not author or rewrite them. |
| Backend API contract tests, migration tests | Owned by `backend-engineer` (`tests/integration/**`). |
| Threat modelling, secret scanning, header/CSP policy | Owned by `security-reviewer`; QA consumes the verdict. |
| Visual design adjudication | Owned by `ui-ux-designer`; QA tests against the approved spec. |
| Performance optimisation | QA measures against approved budgets only (currently unapproved). |
| Content authoring | Director-owned. QA tests that content matches approved copy. |
| Deployment, DNS, TLS, hosting configuration | Coordinator/Director. QA tests reachable, nominated environments only. |
| Project detail pages | Not in the brief's route set — see F-02. |
| Admin/CMS, blog, analytics, localisation | Undecided (R5, R8, R9, R12, R15). |

### 1.3 Risk assessment

Ranked by user harm × likelihood × difficulty of detection. This ordering drives coverage priority.

| ID | Risk | L | I | Detection | Pri | Primary verification |
| --- | --- | --- | --- | --- | --- | --- |
| R-A | Contact form reports success but the message is never delivered ("fake success") | M | **High** | **Hard** — only the recipient would notice | **P0** | `TC-CONT-30..38` with delivery evidence |
| R-B | Contact form silently fails for real users: no error, no delivery | M | High | Hard | **P0** | `TC-CONT-35..42` |
| R-C | A required route is unreachable, 404s or renders empty | M | High | Easy | **P0** | `TC-NAV-01..08` |
| R-D | A project card links to the wrong or dead repository | **High** | High | Easy once checked | **P0** | `TC-PRJ-10..13`; **F-01** |
| R-E | A publicly linked repository is private/unavailable to anonymous visitors | **High** for PaddyCredit | High | Easy | **P0** | `TC-PRJ-12` |
| R-F | Mobile navigation cannot be closed or strands keyboard focus | M | High | Medium | **P0** | `TC-NAV-20..30`, `TC-A11Y-20..26` |
| R-G | Form errors are not programmatically associated, so screen-reader users cannot recover | M | High | Medium | **P0** | `TC-A11Y-40..48` |
| R-H | Invented or unverifiable project claims reach a public portfolio | M | High | **Hard** — needs approved copy | P1 | `TC-PRJ-20..26` |
| R-I | Five identical "GitHub"/"Repository" labels are indistinguishable to screen-reader and voice-control users | **High** | M | Easy | **P0** | `TC-A11Y-30..33` |
| R-J | Spam protection blocks legitimate users (keyboard, AT, autofill) while bots get through | M | M | Medium | P1 | `TC-CONT-50..58` |
| R-K | Frontend and backend disagree on the contact response shape → wrong success or unhandled error | **High** | High | Medium | **P0** | **F-03**, `BL-10`, `TC-CONT-30..38` |
| R-L | Content stays unverified, so the site ships an empty Projects page or unapproved copy | **High** | High | Easy | **P0** | **F-04**, `AC-PROJ-01`, `TC-PRJ-17` |
| R-M | Missing/duplicate metadata, or placeholder share images, degrade search and shared links | M | M | Easy | P1 | `TC-SEO-01..16` |
| R-N | Layout breaks or content is unreachable at 320 px or 200–400% zoom | M | M | Easy | P1 | `TC-RESP-01..11` |
| R-O | Content model hardcodes five projects; a sixth needs presentation changes | M | M | Medium | P1 | `TC-PRJ-30..36` |
| R-P | Contrast or focus failures on brand colours chosen before an accessibility check | M | M | Medium | P1 | `TC-A11Y-01..15` |
| R-Q | Reduced-motion preference ignored | M | M | Medium | P1 | `TC-A11Y-60..64` |
| R-R | Contact endpoint abused → mailbox flooding, provider cost, sender reputation damage | M | M | Hard | P1 | `TC-CONT-50..58` + security review |
| R-S | PII stored, logged or retained without an approved policy | M | **High** | Hard | **P0** | `BL-04` (security-owned) |
| R-T | Stack chosen after this plan → criteria need re-validation | **High** | M | Easy | P1 | §10.4 re-validation trigger |
| R-U | Tests are flaky (external hosts, animation timing, email latency) → false confidence | M | M | Medium | P1 | §1.6 determinism rules |

Legend: L = likelihood, I = impact. Both qualitative planning estimates, not measurements.

### 1.4 Test levels and ownership

| Level | Owner | Scope | QA involvement |
| --- | --- | --- | --- |
| Static/content validation | `qa-engineer` | Exactness of project data, contact strings, metadata values, forbidden placeholder strings | Author and run |
| Unit | Implementing engineer | Pure functions, validation, formatters, sorting | Review coverage only |
| Component | `frontend-engineer` | Card rendering, menu toggle, field error association, state machine | Review coverage; raise defects |
| Integration | `backend-engineer` | Endpoint validation, spam controls, delivery mapping, statuses | Review coverage; verify observable outcome |
| Contract | Coordinator + backend | Frozen contact contract; content schema | Verify both sides agree (F-03) |
| End-to-end / acceptance | `qa-engineer` | Critical user journeys on an integrated build | Author and run |
| Accessibility | `qa-engineer` (+ design spec) | Automated scan, keyboard, screen reader, contrast, motion, zoom | Author and run |
| Responsive / cross-browser | `qa-engineer` | Breakpoint and browser matrices | Author and run |
| Manual / exploratory | `qa-engineer` | Time-boxed charters: navigation, form abuse, share previews, content truthfulness | Run |
| SEO | `qa-engineer` | Metadata, canonical, OG, robots, sitemap, status codes, structured data | Author and run |
| Security | `security-reviewer` | Input handling, PII, secrets, headers, rate limiting | Supply observations; never adjudicate |
| Regression | `qa-engineer` | Re-run P0/P1 suite after any fix | Run before a release recommendation |

### 1.5 Coverage priorities

1. **P0 — the user cannot be misled and cannot be blocked.** Truthful contact state, reachable routes, correct repository links, keyboard operability, form error recovery, contract agreement.
2. **P1 — every journey completable on the user's device and with their tools.** Responsive, cross-browser, AA accessibility, SEO, content accuracy, content-model extensibility.
3. **P2 — polish.** Metadata length guidance, ordering stability, micro-copy.
4. **P3 — future surfaces.** Admin, CMS, blog, analytics, localisation, detail pages (pending F-02).

### 1.6 Determinism and environment rules

- No arbitrary sleeps. Wait on observable conditions: response received, live-region text present, URL changed, `aria-expanded` toggled, element stable.
- External hosts (GitHub, LinkedIn) are checked by HTTP status and final URL with bounded retry, and are **quarantined** from the blocking suite. A third-party outage is an `S3` observation, not a release block — **except** when the URL is wrong (`S2`) or inaccessible to anonymous visitors (`S2`, and attack-surface for `S1` on the PaddyCredit card while the brief still requires it).
- Test data is unique per run (a run token in `subject`), so a delivery assertion cannot match an earlier run.
- No real personal data. Test identities use reserved example domains.
- No destructive test against production. Execution only in a local, preview or staging environment nominated by the coordinator.
- An unwritten rule in every test: if it passes with delivery mocked, it proves only the UI. It does not prove the message arrived.
- Every failure captures: build identifier, environment, viewport, browser/AT version, exact steps, expected vs actual, and a screenshot, HAR or log excerpt.
- A test that could not run is reported **blocked**, never passed and never silently skipped.

---

## 2. Acceptance criteria

### 2.1 Global / site-wide

| ID | Criterion (observable) | Pri | Level |
| --- | --- | --- | --- |
| AC-GEN-01 | Each required route responds `200` at its canonical URL: `/`, `/about`, `/projects`, `/contact`. | P0 | e2e |
| AC-GEN-02 | Every page is reachable by direct URL entry, not only through in-app navigation. | P0 | e2e |
| AC-GEN-03 | Every page has exactly one `<h1>` naming its purpose, and heading levels descend without skipping. | P1 | a11y |
| AC-GEN-04 | No page renders unfinished text: `lorem ipsum`, `TODO`, `TBD`, `Coming soon`, `[insert`, `Your Name Here`, `Project 1`, or an obviously synthetic sentence. | P1 | static + e2e |
| AC-GEN-05 | No page exposes stack traces, internal file paths, framework versions, provider names, environment-variable names, secret-shaped strings or raw exception text. | P0 | e2e + manual |
| AC-GEN-06 | All four routes are usable at 320 CSS px with no horizontal scrolling and no clipped content. | P1 | responsive |
| AC-GEN-07 | No visible string claims a metric, client, award, employer, technology, date or personal contribution absent from the approved content source. | P1 | manual |
| AC-GEN-08 | Every link and button has a non-empty accessible name; no icon-only control is unnamed. | P0 | a11y |
| AC-GEN-09 | Any link that opens a new browsing context is announced as such in text (visible or assistive-technology-only); `mailto:` and `tel:` links do not open a new context. | P1 | a11y |
| AC-GEN-10 | The page is usable without JavaScript to the extent the approved architecture promises; any JavaScript requirement for core content is documented, not implicit. | P2 | manual — **BL-06** |
| AC-GEN-11 | A skip link is the first focusable element and moves focus to the main content region. | P1 | a11y |
| AC-GEN-12 | Landmark regions are distinguishable: one main landmark, and navigation landmarks with unique accessible names. | P1 | a11y |
| AC-GEN-13 | On client-side navigation the document title updates and focus is moved somewhere meaningful; focus is not left on the previous page's control. | P1 | a11y |

### 2.2 Home

| ID | Criterion (observable) | Pri | Level |
| --- | --- | --- | --- |
| AC-HOME-01 | The first viewport states who Peace is and what he does, in approved copy, without requiring scroll. | P1 | manual |
| AC-HOME-02 | At least one primary call to action leads to a working destination (Projects or Contact, per the approved design), and its label names the destination. | P1 | e2e |
| AC-HOME-03 | Every Home call to action and content link resolves to `200`. | P0 | e2e |
| AC-HOME-04 | Any project summary on Home links to the exact repository URL in §4.1 and presents the same title and ordering as the Projects page. | P1 | e2e |
| AC-HOME-05 | No auto-playing audio, and no motion lasting more than five seconds that cannot be paused — unless it is essential and exempt. | P1 | a11y |
| AC-HOME-06 | Home and About do not duplicate one another's body copy. | P2 | manual |
| AC-HOME-07 | Home carries its own title, description, canonical and social metadata (§8). | P1 | seo |

### 2.3 About

| ID | Criterion (observable) | Pri | Level |
| --- | --- | --- | --- |
| AC-ABOUT-01 | The page presents approved biography copy with no invented roles, employers, dates, qualifications or skills. | P1 | manual + static |
| AC-ABOUT-02 | The displayed name matches the approved form exactly: `Peace Onma Oigoga`. | P1 | static |
| AC-ABOUT-03 | At least one route to contact exists: a working link to `/contact` or an approved contact channel. | P1 | e2e |
| AC-ABOUT-04 | Any portrait or supporting image has approved alt text, or is explicitly decorative and excluded from the accessibility tree. | P1 | a11y |
| AC-ABOUT-05 | Long-form copy reflows at 320 px and at 400% zoom without clipping, overlap or horizontal scroll. | P1 | responsive |

### 2.4 Projects

| ID | Criterion (observable) | Pri | Level |
| --- | --- | --- | --- |
| AC-PROJ-01 | **Precondition: the five approved entries are published.** The page then renders exactly five project cards. | P0 | e2e |
| AC-PROJ-02 | Each card has a distinct, project-specific presentation: project title, project-specific summary, and a repository action. No two cards share body copy. | P0 | e2e |
| AC-PROJ-03 | Each card links to the exact repository URL in §4.1 — exact host, owner, repository and letter case; no trailing slash, no query string, no redirect to another target. | P0 | e2e |
| AC-PROJ-04 | Every card has a repository action whose accessible name distinguishes it from the other four (the project name is included). | P0 | a11y |
| AC-PROJ-05 | Every repository link is reachable and publicly visible to an anonymous, logged-out visitor. | P0 | e2e + manual |
| AC-PROJ-06 | Repository, GitHub-profile and LinkedIn links open in a new tab with `rel="noopener noreferrer"`; no opened page can script the opener. | P1 | manual + code review |
| AC-PROJ-07 | New-tab behaviour is communicated in text, not by an icon alone, and the accessible name begins with the visible label. | P1 | a11y |
| AC-PROJ-08 | Titles match the approved display strings exactly, including `CLI Campus Help Desk`, `TournamentLab`, `CampusFlow`, `Period Tracker`, `PaddyCredit`. | P1 | static |
| AC-PROJ-09 | No card claims a technology, feature, metric, duration or collaboration status that is not verified. Unverified fields are omitted, never rendered as placeholder. | P1 | manual |
| AC-PROJ-10 | Card layout holds at every breakpoint in §7: no overlap, no clipped titles, no orphaned action, no horizontal scroll. | P1 | responsive |
| AC-PROJ-11 | Cards are keyboard reachable in reading order; focus is visible on every link and action. | P0 | a11y |
| AC-PROJ-12 | Adding a sixth verified project renders a sixth card with the correct URL and requires no presentation-code change. | P1 | contract + e2e (fixture) |
| AC-PROJ-13 | Card order is deterministic across reloads and identical between Home and the Projects page. | P2 | e2e |
| AC-PROJ-14 | A project entry missing a required field fails content validation with a clear message; no card renders with an empty or `undefined` link. | P1 | contract |
| AC-PROJ-15 | Collaborative and solo projects are distinguishable by a visible, accurate label; an unverified collaboration status renders no label at all. | P1 | e2e |
| AC-PROJ-16 | With zero published projects, the page renders an honest empty state with a route to contact — not a blank grid, a crash or placeholder cards. | P1 | e2e |
| AC-PROJ-17 | A card remains readable and complete when the project has no image, no role and no features: no empty media frame, no dangling label, no broken alignment. | P1 | e2e |

### 2.5 Contact

| ID | Criterion (observable) | Pri | Level |
| --- | --- | --- | --- |
| AC-CONT-01 | The page displays the approved name `Peace Onma Oigoga`. | P1 | static |
| AC-CONT-02 | An email link exists with `href="mailto:peaceoigoga77@gmail.com"` and a visible label showing the same address as selectable text. | P0 | e2e |
| AC-CONT-03 | A telephone link exists whose `href` dials `09160652443`, with an approved human-readable label. | P0 | e2e — **Q-03** |
| AC-CONT-04 | A GitHub link points to exactly `https://github.com/onma77`. | P0 | e2e |
| AC-CONT-05 | A LinkedIn link points to exactly `https://www.linkedin.com/in/peace-oigoga-9b7ba3364/`. | P0 | e2e |
| AC-CONT-06 | All contact links are keyboard reachable, visibly focused, and named so the destination is clear out of context. | P0 | a11y |
| AC-CONT-07 | The form contains exactly `name`, `email`, `subject`, `message` (plus approved anti-abuse fields that users never see), each with a **visible** label. All four are required. | P0 | e2e |
| AC-CONT-08 | Every label is programmatically associated with its control; a placeholder is never the only label. | P0 | a11y |
| AC-CONT-09 | `name` and `email` expose the correct autofill purposes; email uses an email keyboard on mobile. | P1 | a11y |
| AC-CONT-10 | Submitting empty shows an error for each required field, moves focus to the error summary or first invalid field, and never reports success. | P0 | e2e |
| AC-CONT-11 | An invalid email is rejected with a specific message; a valid address with `+` tagging, a subdomain and a two-part country TLD is accepted. | P0 | e2e |
| AC-CONT-12 | Field limits are enforced client-side as convenience and server-side as authority, are identical on both sides, are discoverable before submission, and never truncate silently. Proposed limits: name 2–80, subject 3–120, message 10–2 000, email ≤254 characters after trimming. | P1 | e2e + integration — **Q-04** |
| AC-CONT-13 | Whitespace-only input is treated as empty for every field. | P1 | e2e |
| AC-CONT-14 | Normalisation is limited to the approved rules (trim, whitespace collapse, line-break normalisation); no printable character is silently removed, and what is delivered matches what the user was told was sent. | P1 | integration |
| AC-CONT-15 | Human-readable text is preserved in the delivered message, including emoji and non-Latin scripts, and is never rendered as executable markup anywhere it is displayed. | P1 | integration + security |
| AC-CONT-16 | While a submission is in flight, the UI shows an unambiguous, announced loading state, marks the form busy, and prevents a second submission. | P0 | e2e |
| AC-CONT-17 | The loading state persists until the delivery attempt resolves; success is never displayed optimistically or on dispatch. | P0 | e2e |
| AC-CONT-18 | **Success is shown only when the server confirms acceptance per the frozen contract.** A success state with no corresponding delivered message is a release blocker. | P0 | e2e + delivery evidence |
| AC-CONT-19 | The success state is announced to assistive technology, is reachable by focus, and states what happens next without promising a response time that was not approved. | P1 | a11y |
| AC-CONT-20 | On failure the UI shows an error, never success, preserves everything the user typed, and offers a retry that succeeds when the cause was transient. | P0 | e2e |
| AC-CONT-21 | Validation errors, rate-limit errors and delivery errors are distinguishable from one another, visually and programmatically. | P1 | a11y |
| AC-CONT-22 | Error text is actionable and leaks nothing internal (no stack trace, provider name, bare status code, or internal identifier). | P0 | e2e |
| AC-CONT-23 | Spam controls reject automated submissions without delivering them. A deliberately generic accepted response may be returned to a bot **only** if it is unreachable by a legitimate user and never causes a real message to be lost. | P0 | integration |
| AC-CONT-24 | Spam controls are invisible and unreachable to keyboard and screen-reader users, and are not filled by browser autofill. | P0 | a11y |
| AC-CONT-25 | A legitimately slow completion is not penalised: a submission after an extended pause still succeeds. | P1 | manual |
| AC-CONT-26 | The form does not transmit message contents in a URL, fragment or client-side log, and does not store PII client-side beyond an approved policy. | P0 | manual + security |
| AC-CONT-27 | With no delivery backend configured, the page must not present a working-looking form that pretends to succeed. It is absent, disabled with an explanation plus a direct contact method, or shows an honest error. | P0 | manual |
| AC-CONT-28 | A privacy notice near the form states what is collected, why, and where it is sent, and states retention once that is decided. | P1 | static — **BL-04** |
| AC-CONT-29 | Rate limiting produces a specific, actionable message with retry guidance; it never reports success and never presents as a generic crash. | P1 | e2e — **BL-03** |
| AC-CONT-30 | A request timeout resolves to an explicit "couldn't send / try again" error, never a stuck spinner and never success. | P0 | e2e |
| AC-CONT-31 | Direct contact methods (email, phone, GitHub, LinkedIn) remain fully usable when the form endpoint is unavailable. | P1 | e2e |

### 2.6 404 and error handling

| ID | Criterion (observable) | Pri | Level |
| --- | --- | --- | --- |
| AC-ERR-01 | An unknown route returns HTTP `404`, not `200` with a not-found body. | P0 | e2e |
| AC-ERR-02 | The not-found page has its own `<h1>`, a plain-language explanation, and working links to Home and Projects (and Contact if the design includes it). | P1 | e2e |
| AC-ERR-03 | The not-found page uses the site shell and is fully keyboard operable. | P1 | a11y |
| AC-ERR-04 | The not-found page exposes no internal detail and does not echo the requested path as executable markup. | P0 | manual |
| AC-ERR-05 | A server-side failure shows a generic, human-readable surface that keeps navigation available and exposes no internals. | P0 | e2e — **BL-07** |
| AC-ERR-06 | A component or route failure does not blank the whole page where the approved architecture defines an error boundary; a retry affordance exists. | P2 | manual — **BL-07** |
| AC-ERR-07 | The not-found page is excluded from `sitemap.xml` and is not treated as an indexable duplicate of a real page. | P2 | seo |
| AC-ERR-08 | Alternate forms of a required route (`/home`, `/contact/`, `/projects/`) either resolve to the canonical URL or return `404`; no duplicate indexable page exists at two URLs. | P2 | seo — **Q-02** |
| AC-ERR-09 | An unknown project path (if detail routes ever ship) returns `404`, not an empty template. | P3 | e2e — pending F-02 |

---

## 3. Navigation tests

**Charter:** every navigation affordance resolves, is distinguishable when current, and works with a keyboard
and without a pointer, at every breakpoint.

### 3.1 Structure and link integrity

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-NAV-01 | Request each of `/`, `/about`, `/projects`, `/contact` directly. | `200` each; distinct title; correct `h1`. | P0 |
| TC-NAV-02 | Crawl every internal `href` reachable from the four routes. | No `4xx`/`5xx`; no `href="#"`, empty `href`, `javascript:` or unresolved placeholder. | P0 |
| TC-NAV-03 | Click each header nav item from every page. | Destination loads; exactly one nav item is current. | P0 |
| TC-NAV-04 | Verify the current-page state. | Visible indicator that is not colour-only **and** a programmatic current state. | P1 |
| TC-NAV-05 | Click the brand/site name from every page. | Returns to `/`. | P1 |
| TC-NAV-06 | Verify footer navigation (if present). | Every link resolves; no duplicate landmarks with identical accessible names. | P1 |
| TC-NAV-07 | Verify all external links on every page against §4.1 and §5.1. | Exact match; no redirect to a different repository; no dead target. | P0 |
| TC-NAV-08 | Verify `mailto:` and `tel:` href syntax. | `mailto:` is the approved address exactly; `tel:` contains only digits and an optional leading `+`. | P0 |
| TC-NAV-09 | List every landmark and its accessible name. | One `main`; navigation landmarks uniquely named; no duplicate unlabelled `nav`. | P1 |
| TC-NAV-10 | Check `lang` on the document element and title on the document. | `lang="en"` (per A-09); a non-empty, descriptive title. | P1 |

### 3.2 Keyboard and focus

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-NAV-11 | From load, `Tab` through the entire page. | Focus order matches visual/reading order; visible focus on every interactive element; focus never drops to `body`. | P0 |
| TC-NAV-12 | First `Tab` press on each page. | Skip link appears and, when activated, moves focus to main content. | P1 |
| TC-NAV-13 | Activate every nav and content link with `Enter`. | Navigation occurs; nothing requires a pointer. | P0 |
| TC-NAV-14 | Navigate Home → About by keyboard on a client-rendered build. | Focus lands on main content or the page heading; title updates; no announcement of the old page. | P1 |
| TC-NAV-15 | Browser Back and Forward after navigation. | Content and current-page state are correct; no stale or duplicated page. | P1 |
| TC-NAV-16 | Tab past the last visible control while a menu is closed. | Focus never enters visually hidden, closed navigation. | P0 |

### 3.3 Mobile navigation

Current proposal (frontend plan §6.4) is a **non-modal disclosure**, not a modal drawer. If the design changes
to a modal, the modal branch of each test applies instead. Either way the outcomes below must hold.

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-NAV-20 | At mobile width, locate the menu trigger. | Visible; non-empty accessible name that reflects state ("Menu"/"Close menu" or equivalent); collapsed state exposed programmatically. | P0 |
| TC-NAV-21 | Activate the trigger with `Enter`, then `Space`. | Opens both times; state attribute updates; the panel becomes available. | P0 |
| TC-NAV-22 | Verify the open panel's contents. | All four destinations present and resolving. | P0 |
| TC-NAV-23 | Press `Escape` while open. | Closes; focus returns to the trigger. | P0 |
| TC-NAV-24 | Activate a link inside the panel. | Panel closes; destination loads; trigger state resets. | P1 |
| TC-NAV-25 | `Tab` through the open panel. | Focus order follows DOM order; focus is not trapped in a non-modal disclosure; if modal, `Escape` always exits. | P0 |
| TC-NAV-26 | Open the menu, then resize/rotate to desktop width. | No stuck overlay; desktop navigation usable; state consistent. | P1 |
| TC-NAV-27 | Scroll with the menu open. | No background scroll bleed, no stacked scrollbars, no unreachable content. | P2 |
| TC-NAV-28 | Tap outside the open panel on touch. | Matches the approved spec (close, or no-op) without leaving an unusable overlay. | P2 |
| TC-NAV-29 | Repeat the menu tests at 320×568, 360×640, 375×667 and 390×844. | Same results; targets ≥24×24 CSS px with adequate spacing. | P1 |
| TC-NAV-30 | Screen reader: open, navigate and close the menu. | Trigger announces name, role and expanded/collapsed state; items announce as links; closed content is silent. | P1 — **BL-01** |

---

## 4. Project card tests

**Canonical project data.** The single source of truth for every assertion below; strings are quoted exactly.

| # | Display title | Required repository URL | Owner | Collaboration (verified) |
| --- | --- | --- | --- | --- |
| 1 | PaddyCredit | `https://github.com/tayande/paddycredit` | tayande | Unknown — **F-01** |
| 2 | CLI Campus Help Desk | `https://github.com/Cruiz222/cli-campus-help-desk` | Cruiz222 | Collaborative (3 contributors) |
| 3 | TournamentLab | `https://github.com/onma77/Tournament-lab` | onma77 | Collaborative (2 contributors) |
| 4 | CampusFlow | `https://github.com/tayande/campusflow-pd` | tayande | Collaborative (3 contributors) |
| 5 | Period Tracker | `https://github.com/onma77/period-tracker-app` | onma77 | Solo |

Collaboration and contribution facts above come from `docs/projects/verified-project-inventory.md` §2–§3 and are
**research results, not approved copy**. They are used here to know what a card *must not* contradict.

### 4.1 Count and presence

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-PRJ-01 | With the five approved entries published, load `/projects` and count cards. | Exactly 5. | P0 |
| TC-PRJ-02 | Assert no sixth card, no "more coming" card and no empty placeholder card is rendered as a project. | 5 only. | P0 |
| TC-PRJ-03 | Compare the rendered title set to §4.1. | Exact match, no duplicates, no extra entries. | P0 |
| TC-PRJ-04 | Confirm each card exposes a title, a summary and a repository action. | Present on all five. | P0 |

### 4.2 Dedicated presentation

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-PRJ-05 | Compare the five summaries pairwise. | No identical or near-identical copy; each describes its own project. | P0 |
| TC-PRJ-06 | Compare visible copy to the approved content record. | Matches approved copy; nothing added, nothing embellished. | P1 — **A-05** |
| TC-PRJ-07 | Check card titles are programmatically identifiable as headings in a consistent pattern. | Consistent, correctly levelled. | P1 |
| TC-PRJ-08 | Check card images for approved alt text or explicit decorative treatment. | No missing alt, no filename-derived alt, no repeated-title alt. | P1 |
| TC-PRJ-09 | Screen-reader read of each card. | Title, summary and a uniquely named repository action announced in a sensible order. | P0 — **BL-01** |
| TC-PRJ-17 | Render a card with no image, no role and no features. | No empty frame, no dangling separators, no `undefined`/`null`, alignment intact. | P1 |

### 4.3 Repository links

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-PRJ-10 | Read each repository `href` from the DOM. | Exact character-for-character match to §4.1. | P0 |
| TC-PRJ-11 | Follow each link and observe redirects. | Lands on the same repository; no rename redirect, no user-profile redirect, no shortener. | P0 |
| TC-PRJ-12 | Request each URL **anonymously**, clean session, no credentials. | `200` and repository content visible to a logged-out visitor. | P0 |
| TC-PRJ-13 | Verify link attributes and opener isolation. | External links open with the approved new-tab policy and `rel` containing `noopener` and `noreferrer`; `window.opener` is `null` in the opened tab. | P1 |
| TC-PRJ-14 | Keyboard: `Tab` to each repository action and press `Enter`. | Visible focus; exactly one navigation per activation. | P0 |
| TC-PRJ-15 | Verify the accessible name contains the visible label and the project name. | Label-in-name satisfied; five links distinguishable out of context. | P0 |
| TC-PRJ-16 | Re-run after any refactor of the card component. | The five URLs are unchanged; no card silently gains or loses a link. | P1 |

### 4.4 Content-model extensibility (sixth project)

Field names and required/optional status follow `docs/projects/verified-project-inventory.md` §5 and must be
frozen in the coordinator-owned contract before these tests can run.

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-PRJ-30 | Inspect the content contract. | Documented required fields (title, summary/description, repository URL, collaboration, technologies, order) with validation. | P1 — **BL-05** |
| TC-PRJ-31 | Add a sixth fixture entry in a test dataset only (unique title and URL). | Build succeeds with **no presentation-code change**. | P1 — **BL-05** |
| TC-PRJ-32 | Render with six entries. | Six cards; the sixth shows its own title, summary and URL. | P1 |
| TC-PRJ-33 | Render the six-card set at every breakpoint in §7. | No overflow, overlap or broken grid. | P1 |
| TC-PRJ-34 | Render with one entry, and with zero entries. | One card renders correctly; zero renders the honest empty state (`AC-PROJ-16`). | P1 |
| TC-PRJ-35 | Remove `repositoryUrl` from one fixture entry. | Validation fails with a clear message; no card renders an empty or `undefined` link. | P1 |
| TC-PRJ-36 | Verify the released dataset is restored after fixture runs. | 5 approved cards; no fixture content ships. | P0 |
| TC-PRJ-37 | Add an entry with `collaboration: unverified`. | No collaboration label is rendered — not "Unknown", not a blank badge. | P1 |
| TC-PRJ-38 | Add an entry with an unverified technology or feature. | It is not rendered; verified ones still are. | P1 |

### 4.5 Content truthfulness

These tests need the approved copy. Until the Director approves the descriptions, they are **partially
blocked**: structural checks pass, content assertions cannot be certified.

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-PRJ-20 | Source-check every claim on every card against the approved record. | Every claim traceable; any unreferenced claim is `S2`. | P1 |
| TC-PRJ-21 | Search rendered output for placeholders (`lorem`, `TODO`, `TBD`, `sample`, `dummy`, `Project 1`, `example.com` in body copy). | None. | P1 |
| TC-PRJ-22 | Check for fabricated social proof (stars, users, ratings, "used by", awards, client names). | Absent unless approved and verifiable. | P1 |
| TC-PRJ-23 | Check each card's collaboration label against §4.1. | `Period Tracker` solo; the other three collaborative; PaddyCredit labelled only if verified. | P1 |
| TC-PRJ-24 | Verify CLI Campus Help Desk and CampusFlow are presented as two distinct projects. | No implication that they are one codebase or one product; both readable as separate cards. | P1 |
| TC-PRJ-25 | Verify first-person contribution claims. | Limited to documented responsibilities: TournamentLab (teams, fixtures, storage) and CampusFlow (assignment, status workflow, work queue, reporting in sprint one). CLI Campus Help Desk makes no named-module claim. PaddyCredit makes none. | P1 |
| TC-PRJ-26 | Verify no claim conflicts with documented AI assistance or joint authorship. | No "built entirely by me" phrasing where the record documents collaboration or AI-assisted parts. | P1 |
| TC-PRJ-27 | Verify Period Tracker copy does not imply medical advice, clinical validity or production readiness. | Descriptive only; status ("work in progress", "backend only") used only if approved. | P1 |
| TC-PRJ-28 | Verify no unlicensed third-party logo, badge or screenshot is used. | None, or a recorded licence. | P2 |

---

## 5. Contact interaction tests

### 5.1 Canonical contact data

| Field | Approved value | Presentation |
| --- | --- | --- |
| Name | `Peace Onma Oigoga` | Visible text |
| Email | `peaceoigoga77@gmail.com` | `mailto:` link, same string visible |
| Phone | `09160652443` | `tel:` link, human-readable label |
| GitHub | `https://github.com/onma77` | New tab, `rel` per §2.4 |
| LinkedIn | `https://www.linkedin.com/in/peace-oigoga-9b7ba3364/` | New tab, `rel` per §2.4 |

### 5.2 Contact detail links

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-CONT-01 | Inspect each `href`. | Exact values above; no tracking parameters, shortener or redirector. | P0 |
| TC-CONT-02 | Activate the email link. | Mail client opens with the exact address; visible text copies as the same address. | P0 |
| TC-CONT-03 | Activate the phone link on a telephony-capable device. | Dialler receives the intended number; digits only. Confirm the international form with the Director. | P0 — **Q-03** |
| TC-CONT-04 | Activate GitHub and LinkedIn links. | Correct destination; new tab; LinkedIn may require login (expected, not a defect). | P0 |
| TC-CONT-05 | Keyboard-only select and copy the email address. | Yields the exact address; nothing image-based or obfuscated breaks copy. | P1 |
| TC-CONT-06 | Screen-reader read of the contact block. | Each link announces destination and purpose; no bare unlabelled URL. | P1 — **BL-01** |
| TC-CONT-07 | Disable or fail the form endpoint, then use the contact links. | All four still work; the page does not depend on the form. | P1 |

### 5.3 Fields and validation

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-CONT-10 | Inspect each control. | `name`, `email`, `subject`, `message` present; no unlabelled input; no extra required field beyond the approved set. | P0 |
| TC-CONT-11 | Verify label association programmatically. | Each control's accessible name equals its visible label. | P0 |
| TC-CONT-12 | Check autofill purposes and input types. | `name` and `email` expose standard purposes; email triggers an email keyboard; no `user-scalable` blocking. | P1 |
| TC-CONT-13 | Submit the empty form. | Four field errors; no success; focus moves to the summary or first invalid field. | P0 |
| TC-CONT-14 | Submit one valid field at a time, others empty. | Only the genuinely invalid fields are flagged. | P1 |
| TC-CONT-15 | Submit email values `peace`, `peace@`, `peace@example`, `peace@example.`, `@example.com`, `peace@@example.com`, `peace@example.com ` (trailing space), `"Name" <peace@example.com>`. | All rejected with a specific message; nothing delivered. | P0 |
| TC-CONT-16 | Submit `peace+portfolio@example.com`, `peace.oigoga@mail.example.co.uk`, `peace_oigoga@example.travel`. | All accepted. | P0 |
| TC-CONT-17 | Paste long values into every field. | Paste is not blocked; values preserved. | P1 |
| TC-CONT-18 | Submit whitespace-only values. | Treated as empty; required errors shown. | P1 |
| TC-CONT-19 | Boundary values, per proposed limits: name 1/2/80/81; subject 2/3/120/121; message 9/10/2 000/2 001; email 254/255. | Inside limits accepted; outside rejected with a message naming the limit; no silent truncation. | P1 — **Q-04** |
| TC-CONT-20 | Submit a message exactly at the maximum. | Accepted and delivered intact (character count verified in the inbox). | P1 — **Q-04** |
| TC-CONT-21 | Submit `<script>alert(1)</script>` and `<img src=x onerror=alert(1)>` in `message`. | Delivered as literal text; no execution; no reflection that executes. | P0 |
| TC-CONT-22 | Submit the same payloads in `name` and `subject`. | Rejected with a validation message, or stored literally — never silently stripped, never executed, never allowed to inject mail headers. | P0 |
| TC-CONT-23 | Submit emoji and non-Latin script (`Ẹ káàbọ̀`, `नमस्ते`, `🙂`) in `message`. | Delivered without mojibake or substitution. | P1 |
| TC-CONT-24 | Submit a message with CR/LF and header-like content (`Bcc: x@example.com`). | No extra recipients; no header injection; content treated as body text. | P0 |
| TC-CONT-25 | Press `Enter` in a single-line field. | Behaviour matches the approved spec; never an unvalidated silent submit. | P2 |
| TC-CONT-26 | Fill the form, deliberately break one field, submit. | Errors appear while valid values are preserved; no page reload loses data. | P1 |

### 5.4 Loading, success and failure — the truthfulness gate

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-CONT-30 | Submit a valid message and observe the in-flight state. | Explicit loading state; form marked busy; submit disabled; values preserved. | P0 |
| TC-CONT-31 | Throttle the network so the response takes several seconds. | Loading persists for the whole wait; success never appears before the response. | P0 |
| TC-CONT-32 | Double-click submit; press `Enter` repeatedly. | Exactly one message delivered for the run token. | P0 |
| TC-CONT-33 | On success, inspect the UI and the announcement. | Confirmation describes what happened; announced; focus reaches it; no unapproved response-time promise. | P1 |
| TC-CONT-34 | **Delivery proof.** Put a unique run token in `subject`, submit, then check the nominated test inbox **and** the provider log within a bounded wait. | Exactly one message, matching name, email, subject (with token) and body. **Without this, the success state is unverified, not passed.** | P0 |
| TC-CONT-35 | Force a delivery failure using the approved test mode or failure injection. | Error state; no success; content preserved; message actionable. | P0 — **BL-02** |
| TC-CONT-36 | Remove the transient cause and retry. | Retry succeeds and delivers exactly once; no duplicate from the failed attempt. | P0 |
| TC-CONT-37 | Submit with the network offline after page load. | Explicit network error; no success; content preserved; retry after reconnection works. | P1 |
| TC-CONT-38 | Inspect failure text. | Actionable; no stack trace, provider name, bare status code, request ID exposed to the user, or internal identifier. | P0 |
| TC-CONT-39 | Compare validation, rate-limit and delivery error presentations. | All three distinguishable; none resembles success. | P1 |
| TC-CONT-40 | Inspect the submission request. | No message content in a URL; same-origin or approved origin; HTTPS; no credentials in the payload. | P0 |
| TC-CONT-41 | Leave the page after typing, then return; then inspect client storage. | No PII persisted client-side beyond the approved policy. | P1 — **BL-04** |
| TC-CONT-42 | Load the form with the endpoint unconfigured (pre-integration build). | No fake success path exists — absent, disabled with explanation, or honest error. | P0 |
| TC-CONT-43 | Trigger the rate limit with the configured threshold. | Specific message with retry guidance; no success; no crash; the first legitimate message is not lost. | P1 — **BL-03** |
| TC-CONT-44 | Force a slow response beyond the client timeout. | Timeout error appears; the form is not stuck; a retry is possible; no duplicate delivery if the server actually sent. | P0 |
| TC-CONT-45 | Force a server error (5xx). | Generic error plus working direct contact methods; no internals. | P0 |
| TC-CONT-46 | Verify the privacy notice near the form. | Present, readable, states what is collected, why, and where it goes; retention stated once decided. | P1 — **BL-04** |

### 5.5 Spam protection

Baseline per `requirements.md` §4.2: honeypot + submission-age check + server rate limiting. CAPTCHA only if
separately approved.

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-CONT-50 | Enumerate the form's tab order. | Only real controls receive focus; no hidden field is reachable. | P0 |
| TC-CONT-51 | Screen-reader browse of the form. | No hidden field is announced, described or marked required; no extra noise. | P0 — **BL-01** |
| TC-CONT-52 | Autofill the form, then submit. | The trap is not autofilled; the submission is not rejected as spam. | P0 |
| TC-CONT-53 | Synthetically fill the trap field directly over HTTP. | Nothing delivered; no 500; if a generic accepted response is returned, it is by design and cannot be produced by a real user. | P0 |
| TC-CONT-54 | Submit 20 times in rapid succession. | Documented behaviour: throttled or rejected with a clear message; no crash; the first legitimate message survives. | P1 — **BL-03** |
| TC-CONT-55 | Fill the form, leave the tab for several minutes, return and submit. | Accepted (the age check tolerates slow humans). | P1 |
| TC-CONT-56 | Submit with a manipulated or missing age signal. | Handled per the frozen contract: treated as spam without delivering, or rejected with an error — never a 500 and never a fake success for a human. | P1 |
| TC-CONT-57 | If a challenge/CAPTCHA is enabled: complete it by keyboard only. | Fully operable without a pointer; accessible name and instructions; a documented alternative exists. | P0 — **A-06** |
| TC-CONT-58 | Inspect what is retained about rejected spam. | No message body or email retained beyond the approved policy; no PII in logs. | P1 — security |
| TC-CONT-59 | Disable JavaScript and attempt to submit (if the approved architecture supports no-JS). | An approved non-JS path, or an honest "requires JavaScript" message. Never a silent fake success. | P2 — **BL-06** |

---

## 6. Accessibility tests

**Target:** WCAG 2.2 Level AA on all four routes plus the not-found page. `requirements.md` §6 confirms AA as the
target; R19 remains formally open until the Director records it.

### 6.1 Applicable success criteria and verification method

| SC | Level | Verification | Pri |
| --- | --- | --- | --- |
| 1.1.1 Non-text content | A | Manual alt review; decorative images excluded | P1 |
| 1.3.1 Info and relationships | A | Landmarks, headings, lists, form grouping | P1 |
| 1.3.2 Meaningful sequence | A | DOM order vs visual order, mobile and desktop | P1 |
| 1.3.4 Orientation | AA | No orientation lock | P2 |
| 1.3.5 Identify input purpose | AA | Autofill purposes on `name`/`email` | P1 |
| 1.4.1 Use of colour | A | Links, errors, current state and required fields identifiable without colour | P1 |
| 1.4.3 Contrast (minimum) | AA | 4.5:1 body text, 3:1 large text | P0 |
| 1.4.4 Resize text | AA | 200% zoom without loss of content or function | P1 |
| 1.4.10 Reflow | AA | 320 CSS px without two-dimensional scrolling | P1 |
| 1.4.11 Non-text contrast | AA | 3:1 for boundaries, focus rings, icons | P1 |
| 1.4.12 Text spacing | AA | Spacing overrides without clipping | P2 |
| 1.4.13 Content on hover/focus | AA | Dismissible, hoverable, persistent where such content exists | P2 |
| 2.1.1 Keyboard | A | Every function operable by keyboard | P0 |
| 2.1.2 No keyboard trap | A | Menu, form, error summary, any modal | P0 |
| 2.1.4 Character key shortcuts | A | None, or remappable | P3 |
| 2.2.1 / 2.2.2 Timing and motion | A | No timing limits on the form; motion > 5 s pausable | P1 |
| 2.4.1 Bypass blocks | A | Skip link | P1 |
| 2.4.2 Page titled | A | Unique, descriptive title per route | P1 |
| 2.4.3 Focus order | A | Logical order in nav, cards and form | P1 |
| 2.4.4 Link purpose (in context) | A | Five repository links uniquely identifiable | P0 |
| 2.4.6 Headings and labels | AA | Descriptive | P1 |
| 2.4.7 Focus visible | AA | Visible on every focusable element | P0 |
| 2.4.11 Focus not obscured (minimum) | AA | Sticky header/overlays never cover the focused element | P1 |
| 2.5.1 Pointer gestures | A | No path-based or multi-point gesture required | P2 |
| 2.5.3 Label in name | A | Visible label text contained in the accessible name | P1 |
| 2.5.7 Dragging movements | AA | No drag-only interaction | P2 |
| 2.5.8 Target size (minimum) | AA | ≥24×24 CSS px, or adequate spacing | P1 |
| 3.1.1 Language of page | A | Correct `lang` | P1 |
| 3.2.1 / 3.2.2 On focus / on input | A | No unexpected context change while typing or focusing | P1 |
| 3.2.6 Consistent help | A | Contact affordance in a consistent location | P2 |
| 3.3.1 Error identification | A | Errors described in text and tied to the field | P0 |
| 3.3.2 Labels or instructions | A | Required fields and format expectations stated before submission | P1 |
| 3.3.3 Error suggestion | AA | Correction guidance provided where known | P1 |
| 3.3.7 Redundant entry | A | No re-entry of information already supplied in the same process | P2 |
| 3.3.8 Accessible authentication | AA | Not applicable — no authentication in scope (recorded as N/A) | — |
| 4.1.2 Name, role, value | A | Custom controls expose correct semantics | P0 |
| 4.1.3 Status messages | AA | Loading, success, errors and counts announced without moving focus unexpectedly | P0 |

### 6.2 Test cases

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-A11Y-01 | Automated scan of all five surfaces. | Zero AA-rule violations; every automated finding triaged manually. A clean scan is **not** conformance. | P1 |
| TC-A11Y-05 | Measure contrast of body, muted, link, button, border, focus-ring, error and success colours. | Meets 1.4.3 and 1.4.11 in default and focus states. | P0 |
| TC-A11Y-06 | Check colour is not the only signal for links, errors, current nav, required fields and disabled state. | Additional indicator present. | P1 |
| TC-A11Y-07 | Zoom to 200% and 400% at 1280 px. | Content reflows; nothing clipped; all functions reachable. | P1 |
| TC-A11Y-08 | Apply text-spacing overrides. | No overlap or truncation. | P2 |
| TC-A11Y-09 | Force high-contrast/forced-colours mode. | Text readable, focus visible, no information carried only by background images. | P2 |
| TC-A11Y-10 | Keyboard-only walkthrough of each route. | Every action completable; nothing pointer-only. | P0 |
| TC-A11Y-11 | Verify focus indication on every context it appears in (header, cards, form, error summary, footer). | Visible and ≥3:1 against adjacent colours. | P0 |
| TC-A11Y-12 | Focus the first and last nav item with a sticky header present. | Focused element fully visible, not obscured. | P1 |
| TC-A11Y-15 | Screen-reader landmark and heading navigation. | One `main`, one `h1`, named navigation landmarks, outline matches structure. | P1 — **BL-01** |
| TC-A11Y-16 | Screen-reader form completion: invalid submit, fix, valid submit. | Labels, required state, error text and success announced in a useful order; errors re-readable on demand. | P0 — **BL-01** |
| TC-A11Y-17 | Programmatic error association. | Each invalid control's accessible description contains its own error; invalid state is exposed. | P0 — **BL-01** |
| TC-A11Y-18 | Error summary behaviour. | Focus moves to the summary; each error links to its field and moves focus there. | P1 |
| TC-A11Y-19 | Verify required-field indication. | Not colour- or asterisk-only; present in the accessible name or description. | P1 |
| TC-A11Y-20 | Closed mobile menu, inspected and read by AT. | Removed from the accessibility tree and from the tab order. | P0 |
| TC-A11Y-21 | Open the menu with a screen reader. | Panel is announced as available; expanded state announced on the trigger. | P1 — **BL-01** |
| TC-A11Y-22 | `Escape` from anywhere in the open menu. | Closes; focus returns to the trigger; state announced. | P0 |
| TC-A11Y-23 | Screen-reader link list on `/projects`. | Five distinct repository links, each named with its project. | P0 — **BL-01** |
| TC-A11Y-24 | Voice-control spot check (e.g. "click Repository"). | The visible label activates the intended control (label-in-name). | P2 |
| TC-A11Y-30 | Enumerate links with identical visible text. | No two distinct destinations share identical context-free link text. | P0 |
| TC-A11Y-31 | Verify the repository action's accessible name begins with its visible label. | 2.5.3 satisfied. | P1 |
| TC-A11Y-32 | Verify new-tab links announce that behaviour. | Assistive-technology text present, not icon-only. | P1 |
| TC-A11Y-40 | Verify live-region usage for loading, success, errors and counts. | One announcement per state change; no duplicate, none missing; no focus theft. | P0 — **BL-01** |
| TC-A11Y-41 | Verify the form does not re-announce errors on every keystroke. | Announcements occur on submit/blur per the approved timing. | P1 |
| TC-A11Y-45 | Screen-reader read of the not-found page. | Heading, explanation and recovery links announced sensibly. | P1 |
| TC-A11Y-50 | Verify focus after a client-side route change. | Focus moves to main content or the heading; the new page title is announced. | P1 — **BL-01** |
| TC-A11Y-60 | Emulate `prefers-reduced-motion: reduce` on every route. | No non-essential animation, reveal-on-scroll, parallax or auto-rotation; all content visible. | P1 |
| TC-A11Y-61 | With reduced motion, open the menu and submit the form. | State changes remain understandable without transitions. | P1 |
| TC-A11Y-62 | With motion enabled, check for large-area zoom/pan or rapid flashing. | None, or reduced on request. | P2 |
| TC-A11Y-70 | Run with `prefers-color-scheme: dark` if a dark theme exists. | Readable, focus visible, no invisible text. | P2 |
| TC-A11Y-71 | Verify images have explicit dimensions and do not shift layout while loading. | No visible jump that moves the user's target. | P2 |

### 6.3 Assistive-technology coverage (`BL-01`)

| Combination | Purpose | Status |
| --- | --- | --- |
| NVDA + Firefox (Windows) | Primary desktop screen reader | Not available |
| NVDA + Chrome (Windows) | Cursor and keyboard differences | Not available |
| VoiceOver + Safari (macOS/iOS) | WebKit and mobile | Not available until device access is confirmed |
| Keyboard only, no AT | Focus, order, traps | Available |
| Zoom 200% / 400%, forced colours | Reflow and contrast resilience | Available |

No combination has been executed. Until `BL-01` is resolved, no screen-reader claim may be made, and
accessibility cannot be certified — only "not yet verified".

---

## 7. Responsive test matrix

### 7.1 Viewports

`requirements.md` §7 mandates 320, 375, 768, 1024 and 1440. Those five are the minimum gate; the others are
additional coverage.

| ID | Width × height | Represents | Mandatory | Navigation | Cards | Form |
| --- | --- | --- | --- | --- | --- | --- |
| VP-1 | 320 × 568 | Smallest supported phone | Yes | Collapsed; no horizontal scroll | Single column | Full-width fields; no clipped labels |
| VP-2 | 360 × 640 | Common Android | No | Collapsed | Single column | Full width |
| VP-3 | 375 × 667 | Common iPhone | Yes | Collapsed | Single column | Full width |
| VP-4 | 390 × 844 | Modern iPhone | No | Collapsed | Single column | Full width |
| VP-5 | 414 × 896 | Large phone | No | Collapsed | Single column | Full width |
| VP-6 | 768 × 1024 | Tablet portrait | Yes | Mode must match the approved breakpoint spec exactly | Per spec | Comfortable max width |
| VP-7 | 1024 × 768 | Tablet landscape / small laptop | Yes | Full nav | Per spec | Max width respected |
| VP-8 | 1280 × 800 | Laptop | No | Full nav | Grid per spec | Max width respected |
| VP-9 | 1440 × 900 | Desktop | Yes | Full nav | Grid per spec | Max width respected |
| VP-10 | 1920 × 1080 | Large desktop | No | Full nav | Grid per spec; line length capped | Max width respected |

### 7.2 Test cases

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-RESP-01 | Load each route at each viewport. | No horizontal scrollbar; no element wider than the viewport; text readable without zoom. | P1 |
| TC-RESP-02 | Compare navigation mode at each width to the approved breakpoint spec. | Mode switches exactly at the specified breakpoint; no width where both or neither nav is usable. | P1 |
| TC-RESP-03 | Verify target sizes for nav, menu trigger, card actions and submit. | ≥24×24 CSS px with spacing; no accidental overlap. | P1 |
| TC-RESP-04 | Verify readable line length for long-form About copy on wide screens. | Capped measure per approved spec. | P2 |
| TC-RESP-05 | Verify card grid at 1, 5 and 6 projects at each viewport. | No orphan artefacts or broken alignment. | P1 |
| TC-RESP-06 | Display all form error states simultaneously at each viewport. | Errors stay associated and readable; no clipping or overlap. | P0 |
| TC-RESP-07 | Verify success and failure states at VP-1 and VP-10. | Visible where the user expects them; announced; not hidden below an unnoticed scroll position. | P1 |
| TC-RESP-08 | Rotate portrait↔landscape with the menu open and the form half-filled. | No data loss; no stuck overlay; layout adapts. | P1 |
| TC-RESP-09 | Verify sticky headers and toasts do not cover focused content at VP-1 and VP-6. | 2.4.11 satisfied. | P1 |
| TC-RESP-10 | Verify images scale without distortion and reserve space. | No distortion; no layout shift that moves a target. | P2 |
| TC-RESP-11 | On a physical phone, focus each field with the on-screen keyboard open. | Field and submit remain reachable; nothing hidden behind the keyboard. | P1 — device required |

### 7.3 Browser matrix (provisional — R18 open)

| Browser | Version | Priority |
| --- | --- | --- |
| Chrome desktop (Windows) | Current + previous | P0 |
| Firefox desktop (Windows) | Current + previous | P0 |
| Edge desktop (Windows) | Current | P1 |
| Safari desktop | Current + previous, if macOS access exists | P1 |
| Safari iOS | Current + previous, if device or emulator access exists | P1 |
| Chrome Android | Current | P1 |

Legacy support is not assumed. Any requirement for older browsers must be raised with the Director before
testing begins, and it will change this matrix.

---

## 8. SEO and metadata checks

Expected metadata strings come from the **approved** metadata table. The frontend plan §9.1 table is a
proposal (A-11) and must not be treated as the expected value until approved.

| ID | Test | Expected | Pri |
| --- | --- | --- | --- |
| TC-SEO-01 | Collect titles from all four routes and the not-found page. | Unique per route; descriptive; consistent pattern; site name present. | P1 |
| TC-SEO-02 | Collect meta descriptions. | Unique per route; summarises that page; roughly 50–160 characters (guideline, not a hard gate). | P1 |
| TC-SEO-03 | Verify canonical on each route. | Self-referencing, absolute, `https`, correct production host, no query or tracking parameters, matches the canonical URL form. | P1 — **BL-08** |
| TC-SEO-04 | Verify Open Graph tags. | `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:image:alt`, `og:site_name` present and consistent with the page. | P1 — **BL-08** |
| TC-SEO-05 | Request the OG image URL anonymously. | `200`, correct content type, sensible dimensions, and **not a visible placeholder** in a public build. If no approved asset exists, the tags are omitted by decision and that decision is recorded — not silently broken. | P1 — R10 |
| TC-SEO-06 | Verify Twitter card metadata. | Present per the approved decision, with an image matching `TC-SEO-05`. | P2 |
| TC-SEO-07 | Verify `/robots.txt`. | `200`; public routes not blocked; sitemap referenced; preview/staging disallows indexing. | P1 — **BL-08** |
| TC-SEO-08 | Verify `/sitemap.xml`. | `200`; lists the four routes with absolute `https` URLs; excludes not-found, error and API paths; no duplicates. | P1 — **BL-08** |
| TC-SEO-09 | Verify indexability of public routes and of staging. | Public routes indexable; staging/preview `noindex`. | P1 — **BL-08** |
| TC-SEO-10 | Verify status codes. | Required routes `200`; unknown route `404`; no soft 404. | P0 |
| TC-SEO-11 | Verify `lang` and `h1` per route. | Correct and unique. | P1 |
| TC-SEO-12 | Verify heading outline. | No skipped levels, no second `h1`. | P1 |
| TC-SEO-13 | Verify metadata is present in the initial HTML response for an anonymous crawler. | Present per the approved rendering strategy. | P1 — **BL-08** |
| TC-SEO-14 | Check share preview with a platform preview tool for Home and Projects. | Title, description and image render correctly; no truncation artefacts or missing image. | P2 — external |
| TC-SEO-15 | Request trailing-slash and case variants of every route. | Exactly one indexable form; variants redirect or 404. | P2 — **Q-02** |
| TC-SEO-16 | If structured data is present, validate it and compare fields to visible content. | Valid; every claim matches what a user sees; no `programmingLanguage`, role or employer that is unverified. | P2 |
| TC-SEO-17 | Verify no analytics or tracking script is injected on form fields. | None, pending the R12 decision. | P1 |

---

## 9. Test data, environment and blocked coverage

### 9.1 Test data

| Data set | Contents | Constraints |
| --- | --- | --- |
| Canonical project data | The five entries in §4.1, exact strings | Immutable fixture. A mismatch is a defect against the content source, never fixed by editing the fixture. |
| Sixth-project fixture | One synthetic entry with a unique title, URL and order | Test dataset or build mode only; never ships |
| Missing-field fixture | One entry missing `repositoryUrl` | Must fail validation, not render |
| Empty dataset | Zero published projects | Must render the honest empty state |
| Unverified-field fixture | Entry with unverified collaboration, technology and feature | Must render none of them |
| Contact identity | Name and email on reserved example domains | No real third-party addresses |
| Run token | Unique per execution, embedded in `subject` | Enables exactly-once delivery assertions |
| Email corpus | Valid: `+` tag, subdomain, two-part TLD. Invalid: see `TC-CONT-15` | Expected results documented |
| Boundary strings | Empty, whitespace-only, limit−1, limit, limit+1, 10 000 characters | Values driven by the approved limits (**Q-04**) |
| Markup payloads | `<script>`, `<img onerror>`, `<svg onload>`, quote breaks, CRLF headers | Literal handling; no execution; no header injection |
| Motion/zoom profiles | `prefers-reduced-motion: reduce`, 200% and 400% zoom, forced colours | Emulated in the browser where possible |

### 9.2 Environment requirements

| Requirement | Status | Owner |
| --- | --- | --- |
| Approved architecture and stack (M1) | Not approved — blocks all execution | Director |
| Approved route set (four routes + 404 vs detail pages — **F-02**) | Conflict unresolved | Coordinator |
| Five Director-verified project entries (**F-04**) | Not supplied | Director |
| Approved content record (copy, alt text, metadata strings) | Not supplied (inventory drafts await approval) | Director + coordinator |
| Design specification with all states and tokens | Not produced (Phase 2) | `ui-ux-designer` |
| Frozen contact contract (**F-03**) | Two incompatible proposals | Coordinator |
| Non-production environment reachable by QA | Does not exist | Coordinator |
| Contact delivery sandbox and readable test inbox | Not selected | Coordinator + `backend-engineer` |
| Failure-injection or test mode for delivery | Not designed | `backend-engineer` |
| Browser automation tooling | Not installed (`docs/agent-workflow.md` §15) | Coordinator |
| Accessibility scanning tooling | Not installed | Coordinator |
| Screen readers | Availability unverified | Coordinator |
| Production domain for canonical and OG checks | Undecided (R13) | Director |
| Physical mobile device for keyboard/viewport checks | Unverified | Coordinator |

Secrets: only environment-variable **names** appear in documents. No values, tokens or API keys are to be stored
in the repository, fixtures, screenshots or reports.

### 9.3 Blocked tests

| ID | Blocked item | Blocks | Unblock condition | Owner |
| --- | --- | --- | --- | --- |
| BL-01 | No screen reader or AT combinations available | All `TC-A11Y-15..23`, `40`, `50`; `TC-NAV-30`; `TC-CONT-06`, `51` | Install/confirm NVDA and a macOS/iOS path | Coordinator |
| BL-02 | No delivery sandbox or failure injection | `TC-CONT-34..37` (the truthfulness gate) | Documented test mode or an approved staging provider key | `backend-engineer` |
| BL-03 | No approved rate-limit thresholds | `TC-CONT-43`, `54` exact expectations | Thresholds recorded (backend proposal §6; `requirements.md` D-decisions) | `backend-engineer` + Director |
| BL-04 | Retention/privacy policy undecided | `TC-CONT-41`, `46`; privacy-notice content; `AC-CONT-28` | Director decision (backend D4, `requirements.md` D10/D13) | Director |
| BL-05 | Content model and schema not frozen | `TC-PRJ-30..38` | Coordinator freezes the contract after stack approval | Coordinator |
| BL-06 | JavaScript requirement undecided | `AC-GEN-10`, `TC-CONT-59` | Architecture records the no-JS stance | Director |
| BL-07 | No server/error-boundary strategy | `AC-ERR-05..06` | Foundation task defines error surfaces | Coordinator |
| BL-08 | No production domain or rendering strategy | `TC-SEO-03..09`, `13` | Hosting/domain decision (R13) and rendering decision | Director |
| BL-09 | No approved performance budgets | Performance measurement | Budgets confirmed or dropped | Director |
| BL-10 | Contact contract not frozen (**F-03**) | `AC-CONT-18`, `20..22`, `29`; `TC-CONT-30..45` | One coordinator-approved contract in a shared type | Coordinator |
| BL-11 | Project content unverified (**F-04**) | `AC-PROJ-01`, `05`; `TC-PRJ-01..07`, `20..27` | Five verified entries, PaddyCredit URL resolved (**F-01**) | Director |

### 9.4 Not testable until architecture or providers are approved

| Area | Why blocked | Provisional approach |
| --- | --- | --- |
| Real message delivery | No email provider (R6) | Manual receipt verification in a nominated sandbox |
| Spam controls | Mechanism unapproved | Behavioural criteria only; no technique endorsed |
| Security headers, CSP, HSTS | Hosting undecided | Security review at the foundation gate |
| Canonical/OG rendering | Rendering strategy unknown | Assert against the raw HTML response regardless of strategy |
| Sitemap generation | Build strategy unknown | Validate the emitted file, not the generator |
| Cookie/consent behaviour | Analytics undecided | Out of scope until decided |
| Redirect and trailing-slash policy | Hosting unknown | Assert that exactly one canonical form exists |
| Performance budgets | Framework/hosting unknown | Measure later against approved budgets |
| Unit/component/integration coverage | Stack and runners unknown | QA reviews coverage in each implementing task |
| Accessibility statement and legal pages | Undecided (R16) | Launch dependency if PII is processed |
| Multi-language routing | Undecided (R15) | Single-language assumption |

---

## 10. Entry/exit criteria, severity and release rules

### 10.1 Entry criteria (per cycle)

A cycle may not start until **all** are true. Otherwise QA reports blocked and names the missing item.

1. Architecture approved and recorded (M1), including rendering strategy and content source.
2. Route set approved and consistent across documents (**F-02** resolved).
3. Design specification approved, covering default, hover, focus, active, loading, success, error, empty and not-found states, plus contrast and motion tokens.
4. Contact decision recorded: form required, provider selected, retention policy, spam approach, CAPTCHA posture.
5. Contact contract frozen and shared between frontend and backend (**F-03** resolved).
6. Five project entries verified and published; PaddyCredit link resolved (**F-01**, **F-04**).
7. A non-production environment is reachable, with a build identifier QA can quote.
8. Content frozen: final copy, alt text and metadata strings.
9. Tooling installed: browsers, automation, scanning; AT availability known.
10. Delivery test mode or sandbox available, plus a test inbox QA can read.
11. Each engineer reports its feature-level Definition of Done with no undisclosed `S1`/`S2`.

### 10.2 Exit criteria (per cycle and for release)

1. Every `P0` acceptance criterion verified with captured evidence.
2. Every `P1` criterion verified, or explicitly accepted by the Director with a named risk owner and review date.
3. The automated critical-path suite is green on the final build for **three consecutive runs**, evidencing determinism.
4. Accessibility audit complete: automated scan plus manual keyboard plus screen-reader pass — or a documented AT gap with accepted residual risk.
5. Responsive matrix complete for all mandatory viewports on at least Chrome and Firefox; other browsers per §7.3.
6. SEO checks complete, including raw-HTML metadata parity and status codes.
7. Contact delivery verified end-to-end with real receipt evidence in a non-production environment.
8. No open `S1` or `S2`.
9. No unresolved critical/high security finding without documented Director acceptance.
10. Defect log, coverage report, residual-risk list and release recommendation delivered.

### 10.3 Defect severity

| Severity | Definition | Examples | Release effect |
| --- | --- | --- | --- |
| **S1 Critical** | Data loss, security or privacy exposure, deception of the user, or a required journey unusable across all supported browsers. | Contact form shows success without delivery; message silently discarded; secret or PII exposed; injected script executes; every route fails. | Blocks release. QA will not waive it; Director risk acceptance still yields "not ready". |
| **S2 High** | A required route or core action is broken for a defined subset (one browser, breakpoint or AT), or mandatory content is wrong. | Projects page 404s; wrong or private repository URL; keyboard trap; unlabelled form field; missing not-found page; duplicate metadata; unapproved/invented project claim. | Blocks release unless the Director accepts the risk in writing with a fix date. |
| **S3 Medium** | Degraded but usable; a workaround exists; accessibility or metadata quality issue. | Focus ring below 3:1 on one surface; description outside length guidance; vague error copy; awkward spacing at one viewport. | Does not block; must be logged and scheduled. |
| **S4 Low** | Cosmetic or editorial. | Typo, inconsistent separator, slightly uneven gap. | Does not block; tracked only. |

Severity is assigned by user impact, not by fix effort. QA assigns; the coordinator may re-prioritise with a
written rationale but **may not downgrade an S1**. Any `S1`/`S2` downgrade requires Director acceptance and is
recorded in the release report. "Flaky" is not a severity; a flaky P0 test is itself a defect in the test suite.

### 10.4 Release recommendation rules

QA issues exactly one recommendation. A green build, a completed feature or a passing CI run never substitutes
for it.

**READY** — all of:

- All `P0` criteria verified with evidence; all `P1` verified or formally accepted.
- Zero open `S1`/`S2`.
- Contact delivery proven end-to-end, including inbox receipt, if the form ships.
- Accessibility audit complete with AT coverage, or an accepted, documented AT gap.
- Responsive, browser and SEO matrices complete for the agreed scope.
- No unresolved critical/high security finding.
- Privacy/retention decision recorded, with the required notice present, if any personal data is processed.
- Repository links all resolve anonymously.

**READY WITH KNOWN RISKS** — all of:

- All `P0` criteria verified.
- Zero open `S1`.
- Open `S2` items only where the Director accepted the risk in writing, each with an owner and a date.
- Every `P1` gap listed in the residual-risk section with a user-impact statement.
- No unverified `P0` anywhere. "Not tested" is never an acceptable known risk for a `P0`.

**NOT READY** — any of:

- Any open `S1`, or an `S2` without written Director acceptance.
- Any `P0` unverified, blocked, or verified only against a mock.
- A success state shown without delivery evidence.
- Accessibility never audited with assistive technology, or a keyboard trap outstanding.
- A required route missing, or a required repository URL wrong/inaccessible (**F-01**).
- A required route set in dispute (**F-02**), so scope cannot be confirmed.
- A critical/high security finding outstanding without Director acceptance.
- Personal data collected with no retention/privacy decision.
- No reproducible build identifier for the tested artifact.

**Re-validation trigger.** If the stack, framework version, rendering strategy, hosting or content source
changes after this plan is accepted, the affected criteria are re-reviewed and re-executed. This document is not
evidence about any later build.

---

## 11. Traceability and residual risk

### 11.1 Requirement → criterion → test map

| Source requirement | Criteria | Tests |
| --- | --- | --- |
| Four routes + not-found (`requirements.md` §2) | AC-GEN-01..02, AC-ERR-01..04 | TC-NAV-01, TC-SEO-10 |
| Current page identifiable, programmatically (`§2`) | AC-GEN-12 (landmarks), nav current state | TC-NAV-03..04 |
| Skip link (`§2`) | AC-GEN-11 | TC-NAV-12, TC-A11Y-10 |
| Mobile nav: same destinations, Escape, focus return (`§2`) | AC-GEN-08, AC-GEN-11 | TC-NAV-20..30, TC-A11Y-20..22 |
| Five cards with exact repos (`§3.1`) | AC-PROJ-01..05, AC-PROJ-08 | TC-PRJ-01..03, TC-PRJ-10..12 |
| Dedicated presentation (`§3.2`) | AC-PROJ-02, AC-PROJ-09 | TC-PRJ-05..09 |
| GitHub button per card (`§3.2`) | AC-PROJ-04 | TC-PRJ-04, TC-PRJ-15, TC-A11Y-23 |
| External link safety + new-tab announcement (`§3.2`) | AC-PROJ-06..07, AC-GEN-09 | TC-PRJ-13, TC-PRJ-15, TC-A11Y-32 |
| No invented content / contribution (`§3.2`) | AC-GEN-07, AC-PROJ-09 | TC-PRJ-20..28 |
| Collaborative vs solo distinguishable (`§3.2`) | AC-PROJ-15 | TC-PRJ-23, TC-PRJ-37 |
| Readable without image or contribution (`§3.2`) | AC-PROJ-17 | TC-PRJ-17 |
| Sixth project = content entry only (`§3.2`) | AC-PROJ-12, AC-PROJ-14 | TC-PRJ-30..38 |
| Broken link caught before launch (`§3.2`) | AC-PROJ-05 | TC-PRJ-11..12; **F-01** |
| Contact details as copyable text (`§4.1`) | AC-CONT-01..06 | TC-CONT-01..06 |
| Form fields, labels, limits (`§4.2`) | AC-CONT-07..09, AC-CONT-12 | TC-CONT-10..12, TC-CONT-19..20 |
| Validation, server authoritative (`§4.2`) | AC-CONT-10..14 | TC-CONT-13..24 |
| Loading, success only on confirmation, error + retry (`§4.2`) | AC-CONT-16..22, AC-CONT-30 | TC-CONT-30..45 |
| No fake success (`§4.2`) | AC-CONT-17..18, AC-CONT-27 | TC-CONT-31, TC-CONT-34, TC-CONT-42 |
| Duplicate-submission prevention (`§4.2`) | AC-CONT-16 | TC-CONT-32 |
| Spam strategy (`§4.2`) | AC-CONT-23..25, AC-CONT-29 | TC-CONT-50..59 |
| Privacy notice (`§4.2`) | AC-CONT-28 | TC-CONT-46 |
| No secrets client-side (`§4.2`) | AC-GEN-05 | TC-CONT-40 + security review |
| Metadata, OG, Twitter, sitemap, robots (`§5`) | AC-HOME-07, AC-ERR-07, §8 | TC-SEO-01..17 |
| Structured data honesty (`§5`) | AC-GEN-07 | TC-SEO-16 |
| WCAG 2.2 AA (`§6`) | AC-GEN-03, 08, 11, 12; AC-PROJ-04, 11; AC-CONT-06, 19, 21, 24; §6.1 | TC-A11Y-01..71 |
| Reduced motion (`§6`) | AC-HOME-05 | TC-A11Y-60..62 |
| Responsive from 320 px, no h-scroll (`§7`) | AC-GEN-06, AC-PROJ-10, AC-ABOUT-05 | TC-RESP-01..11 |
| On-screen keyboard usability (`§7`) | AC-CONT-09 | TC-RESP-11 |

### 11.2 Coverage gaps declared at this stage

| Gap | Reason | Impact |
| --- | --- | --- |
| No executable tests | Planning deliverable; build phase not open | 0% automated coverage; nothing here is evidence |
| Unit/component/integration coverage | Owned by engineers; stack unknown | QA cannot state a coverage number |
| Screen-reader conformance | Tooling unavailable (`BL-01`) | Accessibility cannot be certified |
| Real delivery behaviour | No provider (`BL-02`) | The highest-risk journey is entirely unverified |
| Server-side validation | No backend (`BL-05`) | Client-only validation would be `S1`; unconfirmable today |
| Contact response mapping | Contract conflict (`F-03`) | Success/error correctness unverifiable |
| Project content accuracy | Copy unapproved, PaddyCredit unresolved (`BL-11`) | Only structural checks possible |
| Detail pages | Route set contested (`F-02`) | Untested surface if they ship |
| Performance | Budgets unapproved (`BL-09`) | No pass/fail statement |
| Headers, TLS, DNS | Hosting undecided (`BL-08`) | Phase 5/6 scope |
| Localisation, analytics, admin | Out of scope or undecided | Not evaluated |

### 11.3 Residual risk if the site ships as described

Even with every criterion met, these remain and must appear in the release report: third-party repository
availability (a public repo can be made private at any time), external link rot, email deliverability and sender
reputation, spam false positives and false negatives, content accuracy bounded by Director-supplied sources,
accessibility conformance bounded by audit sampling rather than exhaustive proof, and the published email and
phone number being available to scrapers (an accepted product decision per `requirements.md` §8).

---

## 12. Open questions requiring a decision

| ID | Question | Blocks | Owner | QA recommendation |
| --- | --- | --- | --- | --- |
| Q-01 | PaddyCredit: is the repository private, renamed or removed? What is the correct public URL? (**F-01**, inventory D1) | `AC-PROJ-05`, the whole Projects claim | Director | Make public, supply the correct URL, or remove it from the launch set. Do not ship a 404 on a public card. |
| Q-02 | Trailing-slash and case-variant policy for the four routes. | `TC-SEO-15`, AC-ERR-08 | Coordinator (after hosting) | One canonical form; variants redirect or 404. |
| Q-03 | Should `tel:` use an international value (e.g. `+234…`) while the visible label keeps the approved local string? (`requirements.md` D8) | `AC-CONT-03`, `TC-CONT-03` | Director | Display what was approved; use an international `tel:` if international callers matter. |
| Q-04 | Confirm the proposed limits: name 2–80, subject 3–120, message 10–2 000, email ≤254, all after trimming. | `TC-CONT-19..20`, `AC-CONT-12` | Director + coordinator | Confirm or change; publish once; enforce identically on both sides. |
| Q-05 | Is `subject` required (requirements) or recommended (frontend plan hedge)? (**F-03**) | `AC-CONT-07`, `TC-CONT-13` | Coordinator | Required, as the product requirement states. Make the docs agree. |
| Q-06 | Which route set is authoritative: four routes + 404, or four plus `/projects/[slug]`? (**F-02**) | Whole scope; new ACs needed if detail pages ship | Coordinator → Director | Four routes + 404 for release 1; detail pages as a later increment with their own criteria. |
| Q-07 | Is the contact form required for launch, and is email-only an acceptable fallback? (`requirements.md` D9) | The delivery gate | Director | If the form ships it must provably deliver; a non-delivering form is worse than none. |
| Q-08 | Contact retention, consent and privacy-notice content (`requirements.md` D10/D13, backend D4). | `BL-04`, `AC-CONT-28` | Director | No storage unless needed; notice near the form either way. |
| Q-09 | Who approves final project copy, and from which record? (inventory D5) | `TC-PRJ-20..27` | Director | One versioned approved record: title, summary, description, technologies, collaboration, alt text. |
| Q-10 | Browser and device support matrix (R18). | §7.3 scope | Director | Evergreen Chrome/Edge/Firefox/Safari, iOS Safari, Android Chrome; no legacy. |
| Q-11 | Is any JavaScript-free experience promised? | `BL-06`, `TC-CONT-59` | Director with architecture | Not promised; record the stance explicitly. |
| Q-12 | Is CAPTCHA acceptable if abuse appears? (privacy and accessibility cost) (`requirements.md` D11) | `TC-CONT-57` branch | Director | Keep it off at launch; require approval before enabling. |
| Q-13 | Are the two campus-helpdesk repositories both featured, and with what distinct positioning? (inventory D4) | `TC-PRJ-24` | Director | Feature both with clearly distinct copy; never imply one codebase. |

---

## 13. Change log

| Version | Date | Change |
| --- | --- | --- |
| 0.1.0 | 2026-12-02 | Initial acceptance criteria and test plan for Phase 1. |
| 0.2.0 | 2026-12-02 | Aligned to the four peer Phase 1 documents that landed during writing: added F-01..F-05 findings, contract-freeze and publish-gate blockers, form limits, spam-baseline behaviour, collaboration/content-truthfulness criteria, empty-state coverage, decision-ID collision note. Still planning only; no tests executed. |

---

### Document boundaries

Written by `qa-engineer` inside `docs/qa/` only. Contains no production code, test code, configuration or
secrets. Approves no release. Asserts nothing about behaviour that was not observed.
