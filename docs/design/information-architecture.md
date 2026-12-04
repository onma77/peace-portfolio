# Peace Portfolio — Information Architecture and User Flows (P2-D2)

| Field | Value |
| --- | --- |
| Status | Design planning document — Phase 2 (P2-D2) |
| Version | 1.0.0 |
| Owner | ui-ux-designer (subagent) |
| Approver | Peace (Project Director) via the primary OpenCode coordinator |
| Date | 2026-12-04 |
| Task | T-2-01 |
| Scope | Route inventory, user flows, navigation model, component hierarchy, PaddyCredit dual-button layout (PD-10), two campus-helpdesk projects (PD-12), 404 and error states, growth rules |
| Inputs | `AGENTS.md`, `docs/agent-workflow.md`, `docs/architecture-recommendation.md` v1.1, `docs/projects/verified-project-inventory.md` v1.1, `docs/design/phase-1-design-direction.md` v0.2.0, `docs/design/audience-and-positioning.md` v1.0.0 (P2-D1), `docs/product/requirements.md` |
| Implementation | No framework, library, CMS, hosting, code, CSS, or HTML is assumed or chosen |

> **Relationship to `docs/design/phase-1-design-direction.md`:** the Phase 1 design direction is the source of record for the sitemap (§3.1), navigation model (§3.2), page inventory (§3.3), URL/metadata rules (§3.4), content hierarchy (§3.5), page structures (§4, §5, §6, §7), responsive behaviour (§8), and accessibility (§9). This document does not re-derive any of that. It adds: the route inventory with confirmation status, the four user flows required by the T-2-01 brief, the component hierarchy as a planning outline, the PaddyCredit dual-button specification (a new component variant not fully specified in the design direction), the two campus-helpdesk grid positioning rule, and the growth-rule confirmation. Where the design direction has a gap, this document fills it; where it is silent, this document records the gap as an open question.

---

## 1. Route inventory

The route inventory is the confirmed set from `docs/design/phase-1-design-direction.md` §3.1 and `docs/product/requirements.md` §2. The optional detail route is confirmed by PD-14 (`docs/architecture-recommendation.md` §10).

| Route | Status | Page | Notes |
| --- | --- | --- | --- |
| `/` | **Confirmed** | Home | Primary landing page. Hero, featured work, working approach, about teaser, contact band. Structure in `docs/design/phase-1-design-direction.md` §4. |
| `/about` | **Confirmed** | About | Background, working approach, tools and technologies, selected work link, contact. Structure in §4.6. |
| `/projects` | **Confirmed** | Projects index | Grid of project cards. Structure in §5. |
| `/projects/{slug}` | **Confirmed as optional** | Project detail / case study | PD-14 accepted the default: optional detail routes. If the Director defers them (scope shrink), the card's title link is removed and the repository button becomes the card's only action; no redesign is needed (§5.2 in the design direction). Structure in §6. |
| `/contact` | **Confirmed** | Contact | Dedicated, accessible route. Direct contact block above the form. Structure in §7. |
| `/privacy` | **Conditional** | Privacy notice | Required if the contact form is published (PD-19) or if any data is stored (PD-07). The form's privacy note (design direction §7.6) must name the provider and retention before the form is published. |
| `/404` | **Confirmed** | Not found | Custom 404 with the site shell, a short explanation, and links to Projects and Contact. Structure in §3.3 and §6.7. |
| `/error` | **Confirmed** | Unexpected error | Server error boundary. The design direction §3.3 lists it; §6.7 describes the user-facing recovery. |

**What is deliberately not in launch scope:** writing/blog (Q14, not in launch scope per PD-15 default), services, testimonials, résumé download (unless supplied), newsletter, search, admin. The growth rules in §8 confirm that adding any of these later does not require a redesign.

**Director-decision items affecting routes:**

- **Q-01 / B2 (detail pages in scope):** PD-14 accepted the default — detail routes are optional. The coordinator should confirm with the Director whether they are in scope for the build. The IA is designed to survive either outcome. If deferred, the card's title link is removed; no other layout change.
- **B3 (contact form vs. email-only):** PD-19 accepted the default — the form is required at launch, conditional on PD-05/PD-06/PD-07. The Contact page design in the design direction §7 covers both the form and the direct contact block fallback.

---

## 2. User flows

Each flow below is a numbered step with the route, the primary action on each page, and the exit or next step. The flows are grounded in the confirmed audience from `docs/design/audience-and-positioning.md` §1.

### 2.1 Flow 1 — Recruiter on the home page, wants to see evidence of backend engineering work

**Entry:** `/` (home page), landed on directly or via a shared link.

| Step | Route | Primary action | Exit / next step |
| --- | --- | --- | --- |
| 1 | `/` | Read the hero: role line + value statement. The role line communicates "backend engineering" interest (per P2-D1 O1/O4). The featured work section shows 3 project cards. | Primary CTA: **View projects**. |
| 2 | `/` (still on home) | Scan the featured work cards. The PaddyCredit card (Django micro-lending platform, live app link) and the Period Tracker card (Go REST API) are the most directly relevant to backend engineering. The "Working approach" section (3 short principles) differentiates without metrics. | Secondary CTA: **Contact me** (if the recruiter wants to reach out immediately). |
| 3 | `/projects` | Click **View projects** (primary CTA). The projects index shows all 5 cards in a 1/2/3-column grid. The PaddyCredit card has the dual-button layout (live app enabled, GitHub chip disabled or enabled per PD-10). The two campus-helpdesk cards are adjacent with a disambiguation note (§6 below). | Click the PaddyCredit card title to open the case study, or click the live app button to open the running application. |
| 4 | `/projects/paddycredit` (or the appropriate slug) | Read the case study: header, "What I built" (co-founder, loan engine), "How it works" (loan rules, interest, penalties, limit growth), "Testing and verification" (the test suite is documented as over 330 tests; not independently run), "Links" (live app + GitHub). | Prev/next navigation or **Contact me** CTA. |
| 5 | `/contact` | Click **Contact me** (from the detail page CTA or the header). Read the direct contact block (email, phone, GitHub, LinkedIn). If the form is published (PD-19), fill it out. | Submit the form, or email directly. |

**Exit:** The recruiter has seen evidence of backend engineering work (PaddyCredit: Django + PostgreSQL + Cloudinary + Brevo; Period Tracker: Go + JWT + bcrypt). The contact page is one interaction away from any page (design direction §2.3 signal 3).

**Success signal 5 check (P2-D1 §4):** After step 1, the recruiter should be able to identify "backend engineering" from the role line and the featured work cards in under 30 seconds. QA should verify this with a test user.

### 2.2 Flow 2 — Potential collaborator on the projects page, wants to compare the two campus-helpdesk projects

**Entry:** `/projects` (projects index), landed on directly or via the header nav.

| Step | Route | Primary action | Exit / next step |
| --- | --- | --- | --- |
| 1 | `/projects` | Read the intro: one or two sentences explaining selection criteria. The two campus-helpdesk cards are adjacent in the grid (§6 ordering rule below). Each card has its own title, summary, tags, and GitHub link. A short disambiguation note appears on each card (e.g., "Separate project — same campus-support domain as CLI Campus Help Desk"). | Read both cards side by side. |
| 2 | `/projects` | Compare the two cards: **CLI Campus Help Desk** (`Cruiz222/cli-campus-help-desk`) — base `campusflow` ticket manager, MIT licensed, collaborative, no license restrictions noted on other repositories. **CampusFlow** (`tayande/campusflow-pd`) — extended campus-helpdesk system with SLA deadlines, escalation, duplicate detection, metrics and an append-only history, collaborative, no license declared. The disambiguation note makes the relationship explicit: separate repositories, same domain. | Click the CLI Campus Help Desk title to open its case study. |
| 3 | `/projects/cli-campus-help-desk` | Read the case study: "What I built" (Engineer B, collaborative wording per PD-11 — no named modules), "How it works" (ticket creation, automatic priority, status workflow, work queue, reports, JSON persistence; the `campusflow_pro` extension is mentioned as part of the repository without assigning it to any individual), "Testing and verification" (unittest suite), "Links" (GitHub). | Prev/next or **Contact me** CTA. |
| 4 | `/projects/campusflow` | Click the CampusFlow title (from the projects index or the prev/next navigation). Read the case study: "What I built" (Engineer B, first sprint — assignment, status workflow, work queue, reports per the README), "How it works" (SLA deadlines by priority, escalation, duplicate detection, metrics, append-only history), "Testing and verification" (unittest suite per module), "Links" (GitHub). | **Contact me** CTA. |
| 5 | `/contact` | Click **Contact me** (from the detail page CTA or the header). The collaborator reaches the contact page. | Submit the form or email directly. |

**Exit:** The collaborator has compared the two projects and understands they are separate repositories in the same domain, with distinct roles and feature depth (PD-12). The disambiguation note prevents the confusion of implying one codebase.

### 2.3 Flow 3 — Visitor arrives via a shared contact link, wants to reach the contact page

**Entry:** `/contact` (contact page), landed on directly via a shared URL (e.g., a LinkedIn profile link, an email signature, or a QR code).

| Step | Route | Primary action | Exit / next step |
| --- | --- | --- | --- |
| 1 | `/contact` | Read the `h1` and the one-sentence invitation. The direct contact block is visible above the form: email (mailto:), phone (tel:), GitHub (new tab), LinkedIn (new tab). All four are selectable text, never images. | If the visitor wants to email directly, click the mailto: link. If they want to use the form, scroll to it. |
| 2 | `/contact` (if the form is published, PD-19) | Fill out the four fields: Name, Email address, Subject, Message. The privacy note above the submit button states what is collected, why, where it is sent, and how long it is kept. | Click **Send message**. |
| 3 | `/contact` | The form transitions to the **Submitting** state: button label changes to "Sending…", button is disabled and marked busy, a polite status message says the message is being sent. | Wait for the response. |
| 4 | `/contact` | The form transitions to the **Success** state: the form is replaced by a confirmation panel: "Thanks — your message has been received." plus what happens next and the email fallback. The heading receives focus; the panel is announced. | The visitor's task is complete. |
| 4a | `/contact` (if validation error) | The error summary appears at the top of `<main>`, above the `h1`. Focus moves to it. Each invalid field has an inline message. The page title becomes "Error: Contact — Peace Onma Oigoga." | The visitor corrects the fields and resubmits. |
| 4b | `/contact` (if server error) | "Your message could not be sent." plus "Try again, or email peaceoigoga77@gmail.com directly." Form values are retained; retry is available. | The visitor retries or emails directly. |
| 4c | `/contact` (if rate limited) | "Too many messages have been sent from this connection. Try again in a few minutes, or email peaceoigoga77@gmail.com directly." | The visitor retries later or emails directly. |

**Exit:** The visitor has either submitted the form successfully or used the email fallback. The direct contact block is always available as a fallback, even if the form is unavailable (B3) or the JavaScript is disabled (progressive enhancement).

### 2.4 Flow 4 — Visitor arrives at a dead link or unknown URL

**Entry:** Any URL that does not match a confirmed route (e.g., `/projects/unknown-slug`, `/blog`, `/about/me`).

| Step | Route | Primary action | Exit / next step |
| --- | --- | --- | --- |
| 1 | `/404` | The custom 404 page renders with the site shell (header, footer). The `h1` is "Page not found" (or the Director's preferred copy). A short explanation: "The page you're looking for doesn't exist or may have moved." | Two primary links: **View projects** and **Contact**. |
| 2 | `/projects` | Click **View projects**. The projects index renders normally. | Click a project card to open its case study, or click the header nav. |
| 2a | `/contact` | Alternatively, click **Contact**. The contact page renders normally. | Submit the form or email directly. |
| 2b | `/` | Or click the site identity (header wordmark) to return to the home page. | Follow Flow 1 or 3 from there. |

**Exit:** The visitor has recovered to a live page without a broken experience. The 404 page has the correct HTTP status code (404). The header and footer are present, so the visitor is never stranded.

**Edge cases:**

- **Unknown project slug** (`/projects/unknown-slug`): the 404 page renders. The design direction §6.7 specifies: "Custom 404 with the site shell, a short explanation, links to Projects and Contact. Correct HTTP status." The draft/unpublished project rule applies: unpublished projects return 404 to the public, not a partial page.
- **Typo in a route** (`/projcts`): the 404 page renders. The visitor can correct the URL or navigate from the header.
- **Deep link to a removed or renamed slug**: the 404 page renders. The design direction §3.4 notes that renaming a live slug requires a redirect; this is a frontend/coordinator concern, recorded in the handoff.

---

## 3. Navigation model

The navigation model is specified in `docs/design/phase-1-design-direction.md` §3.2. This section confirms that no changes are required by the confirmed audience from P2-D1.

**Header (all pages):**

- **Identity:** the name "Peace Onma Oigoga" (or a wordmark) linking to `/`. On mobile, the name must not be truncated to an unreadable string.
- **Primary links, in this order:** About · Projects · Contact.
- **Contact** is visually emphasised (primary button style) but remains a normal link in the same landmark. It is the required dedicated route.
- **Current page:** `aria-current="page"` **and** a non-colour indicator (weight change plus a 2 px underline). Colour alone fails WCAG 1.4.1.
- **No "Home" item:** the identity link is the home affordance. Screen-reader users get an accessible name of "Peace Onma Oigoga — home."

**Footer (all pages):**

- **Contact email** `peaceoigoga77@gmail.com` as a `mailto:` link (the fallback when the form fails).
- **Telephone** `09160652443` as a `tel:` link with a human-readable visible label. The international dialling form is unresolved (QA `Q-05`, B6).
- **GitHub** `https://github.com/onma77` and **LinkedIn** `https://www.linkedin.com/in/peace-oigoga-9b7ba3364/`, both with `target="_blank"` and `rel="noopener noreferrer"`, both announced as opening in a new tab.
- **Repeat of the four primary destinations** (About, Projects, Contact, Home via the identity link).
- **Privacy notice link** when it exists.
- **"Last updated" date** for the site or the page, if the content pipeline can supply it. Do not fake recency.
- **All contact details are selectable text, never images.**
- **No newsletter signup, no social widgets, no third-party embeds.**
- **The phone number and email must not be placed in metadata, structured data, or analytics payloads** (accepted-risk mitigation in `docs/product/requirements.md` §8).

**Consistent help (WCAG 3.2.6, Level A):** contact details appear in the same relative position in the footer on every page, and Contact is always in the same header position. This is a conformance requirement, not a preference.

**Mobile navigation (< 1024 px):** disclosure menu, not a modal drawer. A button labelled "Menu" with an expanded/collapsed state, controlling a panel that appears directly beneath the header. Focus is not trapped; Escape closes the panel and returns focus to the button. The panel pushes content down; it does not overlay it. Full specification in `docs/design/phase-1-design-direction.md` §8.3.

**Desktop navigation (≥ 1024 px):** links in a single row, 16 px gap minimum, current page marked with `aria-current="page"` plus weight and underline. Contact rendered as the primary button. No dropdowns, no mega-menus, no hover-only content.

**Sticky header:** allowed, but must not hide focused content (WCAG 2.4.11). Set a scroll offset equal to header height on all in-page targets. Do not auto-hide the header on scroll.

**No changes required by the confirmed audience.** The P2-D1 confirmed audience (recruiters, potential employers, collaborators; backend + AI engineering) does not add, remove, or reorder any navigation item. The Contact emphasis in the header is already appropriate for all three audience classes: recruiters who want to reach out, employers who want to verify, and collaborators who want to propose work.

---

## 4. Component hierarchy

The following is a planning outline of the component tree needed to support the layout. It is not a code structure; the frontend engineer chooses the mechanism. The component list is derived from the design direction's templates (§12) and the route inventory in §1 above.

### 4.1 Page-level components

| Component | Route(s) | Child components | Data consumed |
| --- | --- | --- | --- |
| **SiteLayout** | All | Header, Footer, SkipLink, main content region | Site metadata (title, description, canonical URL, OG tags) |
| **Header** | All | SiteIdentity (wordmark/name link to `/`), PrimaryNav (About, Projects, Contact), MobileDisclosure (< 1024 px) | Current route (for `aria-current`), nav configuration |
| **Footer** | All | ContactBlock (email, phone, GitHub, LinkedIn), NavLinks (repeat of primary destinations), PrivacyLink, LastUpdated (if supplied) | Contact details from `docs/product/requirements.md` §4.1, privacy notice URL (when published) |
| **SkipLink** | All | — | `main` element ID |
| **ErrorBoundary** | All (server error) | — | Error state |

### 4.2 Page-specific components

| Component | Route | Child components | Data consumed |
| --- | --- | --- | --- |
| **Hero** | `/` | Eyebrow (mono role label), H1 (name or positioning sentence), ValueStatement (≤2 sentences, ≤220 chars), CtaRow (View projects, Contact me), MetadataLine (mono, optional — only if Director confirms every item) | Role label [CONTENT REQUIRED], value statement [CONTENT REQUIRED], metadata items [CONTENT REQUIRED] |
| **FeaturedWork** | `/` | ProjectCard × 3 (featured projects) | 3 project records with `featured: true` |
| **WorkingApproach** | `/` | 3 short principles, each ≤20 words [CONTENT REQUIRED] | — |
| **AboutTeaser** | `/` | 2–4 sentences + link to `/about` [CONTENT REQUIRED] | — |
| **ContactBand** | `/` | One sentence + email + link to `/contact` | Contact details |
| **AboutPage** | `/about` | Intro (2–4 sentences), Background (factual dates [CONTENT REQUIRED]), WorkingApproach (3–5 principles), ToolsAndTechnologies (grouped list, verified only), SelectedWorkLink (→ `/projects`), Contact (email + link) | About content [CONTENT REQUIRED], tools list (verified from projects) |
| **ProjectsIndex** | `/projects` | Intro (1–2 sentences, selection criteria), ProjectsGrid, (optional filter row — not at launch, §5.4 design direction) | All published project records, `order` field |
| **ProjectsGrid** | `/projects` | ProjectCard × N | N project records |
| **ProjectCard** | `/projects`, `/` (featured) | CardMedia (optional, 3:2 or 16:10, fixed aspect ratio), MetaLine (collaboration label, optional status badge, optional year), Title (h3, link to `/projects/{slug}`), Summary (≤160 chars, 3 lines max), Tags (1–3, non-interactive at launch), ButtonRow (see §5 below for PaddyCredit variant; standard variant has one repository button) | Project record (§6.3 design direction content model) |
| **ProjectDetail** | `/projects/{slug}` | BreadcrumbBackLink ("Projects"), H1 (project title), LeadParagraph (summary or first paragraph of verified description), MetaList (Collaboration, Status, Role, Year, Technologies — only populated rows render), LinkRow (repository links with visible labels), Sections (Context, What I Built, How It Works, Verification, What I Learned, Links — fixed order, optional per project), PrevNextNav, ContactCta | Project record, section content [CONTENT REQUIRED per project] |
| **ContactPage** | `/contact` | H1, Invitation (one sentence), DirectContactBlock (email, phone, GitHub, LinkedIn — all selectable text), ContactForm (if published, PD-19), PrivacyNote, ResponseExpectation (if Director supplies one) | Contact details, form field configuration, provider name (when approved), retention statement (when approved) |
| **ContactForm** | `/contact` | FieldGroup × 4 (Name, Email, Subject, Message), Honeypot (aria-hidden, inert, tabindex="-1"), SubmitButton, ErrorSummary (hidden on load, populated after failed submit), StatusRegion (success/error/submitting) | Field limits (from `docs/product/requirements.md` §4.2), provider name, retention period |
| **NotFound404** | `/404` | H1 ("Page not found"), Explanation (short), ActionLinks (View projects, Contact) | — |
| **ServerError** | `/error` | H1, Explanation (non-technical), ActionLinks (View projects, Contact) | — |

### 4.3 Component data rules

- All project data comes from one project record (the `Project` interface in `docs/architecture-recommendation.md` §6). No bespoke layout per project.
- A project with zero media, zero tags, or a missing year renders correctly; the component omits the missing zone without a gap.
- The `ProjectCard` has exactly two interactive targets in the standard variant: the title link (internal, to `/projects/{slug}`) and the repository button (external, to the GitHub URL). The card container is not clickable and is not a link. This is required by `docs/product/requirements.md` §3.2.
- The PaddyCredit variant has a ButtonRow with two buttons; see §5 below.
- Tags are non-interactive at launch. If filters are added later (trigger conditions in `docs/design/phase-1-design-direction.md` §5.4), the tag component gains a filter variant; the card, grid, and page header do not change.

---

## 5. Project Card dual-button layout (PaddyCredit, PD-10)

The PaddyCredit card is a **new component variant** of `ProjectCard`: a `ProjectCard` with two buttons in a button row, where the second button's enabled/disabled state is data-driven. This is specified by PD-10 in `docs/architecture-recommendation.md` §10 and the Director decision D1 in `docs/projects/verified-project-inventory.md` §3.1.

### 5.1 Data model

The PaddyCredit project record has two link fields:

| Field | Value | Always present? |
| --- | --- | --- |
| `liveAppUrl` | `https://paddycredit.onrender.com` | Yes — the live application is always linked. |
| `repositoryUrl` | `https://github.com/tayande/paddycredit` | Yes — the URL is known; its public visibility is the variable. |
| `repositoryIsPublic` | boolean (config flag) | No — set by a link-check. When the repository is made public, a config flag flips this to `true`. |

The `repositoryIsPublic` flag is the data source for the GitHub button state. It is determined by a link-check that confirms `https://github.com/tayande/paddycredit` resolves publicly (i.e., does not return 404 to an anonymous request). Until the flag is `true`, the GitHub button renders as a disabled chip.

### 5.2 The three states

**State (a): Both buttons enabled** — `repositoryIsPublic === true`

| Element | Visible label | Accessible name | Behaviour |
| --- | --- | --- | --- |
| Live app button | "Live app" | "PaddyCredit live application (opens in a new tab)" | Enabled. Links to `https://paddycredit.onrender.com`. `target="_blank"`, `rel="noopener noreferrer"`. Opens in a new tab. |
| GitHub button | "GitHub repository" | "GitHub repository for PaddyCredit (opens in a new tab)" | Enabled. Links to `https://github.com/tayande/paddycredit`. `target="_blank"`, `rel="noopener noreferrer"`. Opens in a new tab. |

Both buttons are in a horizontal ButtonRow. The live app button is the primary button (accent fill, white text). The GitHub button is the secondary button (outline or text style, same visual weight in terms of height and padding). No visual hierarchy implies that one is more important; they are peers.

**State (b): Live enabled + GitHub disabled chip** — `repositoryIsPublic === false` (current state)

| Element | Visible label | Accessible name | Behaviour |
| --- | --- | --- | --- |
| Live app button | "Live app" | "PaddyCredit live application (opens in a new tab)" | Enabled. Links to `https://paddycredit.onrender.com`. `target="_blank"`, `rel="noopener noreferrer"`. |
| GitHub chip | "Repository private" | "PaddyCredit GitHub repository (private — not available)" | **Disabled.** Rendered as a chip (pill shape, `radius.pill` token) with the same visual weight as the live app button (same height, same padding, same font size). The chip fill is `color.chip-bg` (`#EDE7DA`), text is `color.ink` (`#171A1F`). The chip is not focusable; it has `aria-disabled="true"` and is not in the tab order. It does not carry an `href`. It is a `<span>` with `role="none"` (decorative) or a `<button>` with `disabled` — the accessible name is "PaddyCredit GitHub repository (private — not available)" so a screen reader user understands the link is intentionally unavailable, not broken. |

The chip must have the **same visual weight** as the live app button: same height, same padding, same font size, same border radius. The difference is the fill (chip: `color.chip-bg`; live button: `color.accent`) and the label ("Repository private" vs. "Live app"). No greyed-out disabled button that looks broken; a deliberate chip that looks intentional.

**State (c): Both buttons disabled** — should not occur

The live app button is always enabled. The live application URL `https://paddycredit.onrender.com` is a Director-supplied fact (`docs/projects/verified-project-inventory.md` §3.1). There is no data state in which the live app is unavailable. If the live app URL ever changes or goes down, that is a content update, not a component state: the Director or coordinator updates the `liveAppUrl` field in the project record. The component does not render a "both disabled" state.

**If the live app is ever down** (edge case, not a designed state): the live app button would remain enabled (the URL is in the content record); the visitor would encounter a dead link. This is a QA check: the link-check that sets `repositoryIsPublic` should also verify `liveAppUrl` resolves. If `liveAppUrl` does not resolve, the coordinator must update the content record before launch. No broken link ships (PD-10 rule).

### 5.3 Transition from state (b) to state (a)

When the repository is made public:

1. A link-check (build-time or scheduled, per `docs/architecture-recommendation.md` §6: "`repositoryUrl` is validated by a build-time/scheduled link check before release") confirms `https://github.com/tayande/paddycredit` resolves publicly.
2. The `repositoryIsPublic` config flag is set to `true`.
3. The GitHub chip is replaced by the GitHub button. The chip is removed from the DOM; the button is rendered with the same position, size, and visual weight as the chip had.
4. No layout shift: the button occupies the same space the chip did. The ButtonRow height does not change.
5. The accessible name changes from "PaddyCredit GitHub repository (private — not available)" to "GitHub repository for PaddyCredit (opens in a new tab)."

### 5.4 Accessibility notes for the dual-button layout

- **Focus order:** In state (a), the focus order is: Live app button, then GitHub button (left to right). In state (b), the focus order is: Live app button only (the chip is not focusable). The chip is skipped in the tab order.
- **Keyboard:** Enter or Space activates the Live app button. In state (a), the GitHub button is also keyboard-activatable. In state (b), the GitHub chip is not keyboard-reachable; the user cannot activate it because it is not a link or a button.
- **Screen reader:** In state (b), the chip's accessible name "PaddyCredit GitHub repository (private — not available)" communicates that the repository exists but is not publicly accessible. This is honest: the repository is private, not missing. The user is not told the link is broken; they are told it is intentionally unavailable.
- **No broken link ships:** In state (b), the chip has no `href`. It is not a broken link. The live app button is the only actionable link. This satisfies the PD-10 rule and the QA `AC-PROJ-05` gate (public reachability as a P0 gate for repository links).
- **Contrast:** The chip text `color.ink` (`#171A1F`) on chip fill `color.chip-bg` (`#EDE7DA`) measures **14.16:1** (from `docs/design/phase-1-design-direction.md` §9.5). Passes AA. The live app button text `color.on-accent` (`#FFFFFF`) on `color.accent` (`#0B5D4B`) measures **7.83:1**. Passes AA.

---

## 6. Two campus-helpdesk projects side-by-side (PD-12)

PD-12 (`docs/architecture-recommendation.md` §10) confirms: **distinct positioning for CLI Campus Help Desk vs CampusFlow — two separate projects in the same campus-support domain, presented with clearly distinct names, roles, and feature depth.**

### 6.1 What must be true

- They are **separate repositories** in the same domain. They must not be implied to be one codebase or one product.
- Each card has its **own title, summary, tags, and GitHub link**.
- A **short disambiguation note** on each card or in the grid makes the relationship explicit without merging them.
- The **ordering rule** keeps them visually associated but distinct.

### 6.2 Disambiguation note

Each of the two cards carries a short note in the MetaLine zone (zone 2, mono, 12–13 px, muted — see `docs/design/phase-1-design-direction.md` §5.2):

| Project | Disambiguation note (MetaLine) |
| --- | --- |
| **CLI Campus Help Desk** | "Separate project — same campus-support domain as CampusFlow" |
| **CampusFlow** | "Separate project — same campus-support domain as CLI Campus Help Desk" |

The note is a single line, mono, muted. It does not link to the other project (no cross-link at the card level; the cross-reference happens on the detail pages via the prev/next navigation). The note makes the relationship explicit: these are two distinct repositories that happen to work in the same problem space.

**Why the note is on both cards, not one:** if only one card said "same domain as X," the reader who sees the second card without the note would not know the relationship. Both cards carry the note so the association is symmetric.

### 6.3 Ordering rule

**Recommendation: the two campus-helpdesk projects are adjacent in the grid, not separated.**

Rationale:

- They are in the same domain; a reader comparing them (Flow 2) benefits from seeing them side by side.
- The disambiguation note on each card makes the "separate repositories" point explicit; adjacency does not imply sameness because the note is present.
- Separating them (e.g., interleaving with other projects) would hide the relationship and force the reader to scan the whole grid to find the pair.
- Adjacent placement with distinct titles, distinct summaries, distinct tags, and distinct GitHub links keeps them visually associated but clearly distinct.

**Ordering within the pair:** CLI Campus Help Desk comes before CampusFlow. Rationale: CLI Campus Help Desk is the base tool (MIT licensed, the `campusflow` package); CampusFlow is the extended version (the `campusflow-pd` repository with SLA/escalation/duplicate-detection additions). Presenting the base before the extension mirrors the feature-depth progression. The `order` field in the content model (design direction §6.3) controls this; the coordinator sets the values.

**Grid position:** In a 3-column desktop grid with 5 projects, the two campus-helpdesk cards occupy two adjacent cells in the same row. In a 2-column tablet grid, they occupy two adjacent cells in the same row. In a 1-column mobile grid, they are consecutive. The grid wraps; no fixed column count, no hand-positioned cards (design direction §5.6).

### 6.4 What must not happen

- Do not merge the two projects into one card with two repository links. This would misrepresent two distinct repositories and their authors (design direction §1.3).
- Do not present one as a later version of the other. They are parallel projects in the same domain with different contributor mixes.
- Do not use the same title for both. The titles are "CLI Campus Help Desk" and "CampusFlow" — distinct, exact, from the repository names.
- Do not imply a shared codebase. The `campusflow_pro` subtree in the CLI repository is a feature extension within that repository; it is not the CampusFlow `tayande/campusflow-pd` repository. The card's summary (from the verified inventory) states the `campusflow_pro` extension "is part of the repository" without assigning it to the other repository.

---

## 7. 404 and error states

### 7.1 404 page

The 404 page structure is specified in `docs/design/phase-1-design-direction.md` §3.3 (page inventory row: `/404` — "Not found (system)") and §6.7 (detail page states: "Unknown slug — Custom 404 with the site shell, a short explanation, links to Projects and Contact. Correct HTTP status.").

**Structure:**

| Element | Content | Notes |
| --- | --- | --- |
| Site shell | Header (full nav), Footer (full contact block, nav repeat, privacy link) | The visitor is never stranded; the header and footer are present. |
| `h1` | "Page not found" | The page's real title, not the site name. |
| Explanation | "The page you're looking for doesn't exist or may have moved." | One sentence. No technical detail (no HTTP status codes, no URL echo). |
| Action links | **View projects** (primary, → `/projects`), **Contact** (secondary, → `/contact`) | Two links. The visitor can recover to a live page or reach the contact page. |
| HTTP status | 404 | Correct status code. The page is server-rendered; the status is set by the server, not the client. |

**Reading order:** Header → `h1` → explanation → action links → Footer. The `h1` is the first content element after the header; the skip link targets the `h1` (or the main region containing it).

**No decorative imagery, no search box, no "most popular pages" list.** The 404 page is a recovery page, not a navigation page. The header and footer already provide full navigation.

### 7.2 Server error page (`/error`)

The design direction §3.3 lists `/error` as a system route. The structure is:

| Element | Content | Notes |
| --- | --- | --- |
| Site shell | Header, Footer | Present. |
| `h1` | "Something went wrong" | Plain. No technical detail. |
| Explanation | "Please try again in a few minutes." | One sentence. |
| Action links | **View projects**, **Contact** | Two links. |
| HTTP status | 500 (or the relevant 5xx code) | Set by the server. |

**What the error page must not do:** expose stack traces, status codes, or internal identifiers. The visitor is not a debugger. The error is specific enough to tell them what to do (try again, or contact), not so specific that it reveals implementation detail.

### 7.3 404 and error recovery path

The recovery path is identical for both: the visitor can reach `/projects` or `/contact` in one click from the 404 or error page. The header nav is also available, so the visitor can navigate to any of the four primary routes. The footer provides the full contact block as a fallback.

**User flow 4 (§2.4 above)** walks through the dead-link flow step by step.

### 7.4 Draft/unpublished project slugs

If a project slug is unpublished (`publishState: "draft"` in the content model), the route `/projects/{slug}` returns a **404 to the public**, not a partial page (design direction §6.7: "Draft/unpublished project — Returns 404 to the public, not a partial page."). The 404 page renders with the standard structure. The unpublished project is not in the projects index grid (the index only renders published projects).

---

## 8. Growth rules

The design direction §5.6 specifies: "Adding a sixth project must be possible by adding one content record and one optional image, with no changes to card, grid, index, or navigation." This document confirms that the rule still holds under the confirmed audience and the PaddyCredit dual-button variant.

### 8.1 Project growth

- **Card count is unbounded.** The grid wraps. No fixed column count, no hand-positioned cards. A sixth, seventh, or tenth project adds a card to the grid; the grid adapts.
- **All content comes from one project record.** No bespoke layout per project. The `Project` interface (architecture recommendation §6) is the single data source.
- **Project order is data, not markup.** The `order` field controls display position. Adding a project does not require reordering existing projects unless the Director wants to.
- **A project with zero media, zero tags, or a missing year still renders correctly.** The component omits the missing zone without a gap.
- **Case-study sections are optional per project** (design direction §6). Adding a section to one project does not require adding it to all.
- **The slug is the only route parameter.** New projects need no new routes or components. The `/projects/{slug}` route is parameterised; a new slug is a new content record, not a new route.

**Acceptance test for project growth:** adding a sixth project requires one new content file (`content/projects/sixth-project.ts`) and one optional image. No changes to `ProjectCard`, `ProjectsGrid`, `ProjectsIndex`, `Header`, `Footer`, or `SiteLayout`. No new route. No new component.

### 8.2 The PaddyCredit dual-button variant does not break the growth rule

The dual-button variant is a **data-driven state of the `ProjectCard` ButtonRow**, not a separate component. The `ButtonRow` component renders:

- Standard variant (default): one repository button.
- Dual-button variant (PaddyCredit): a live app button + a GitHub button/chip.

The variant is selected by the presence of the `liveAppUrl` field in the project record. If a future project also has a live app and a gated repository, it uses the same dual-button variant without a new component. The `repositoryIsPublic` flag drives the chip/button transition. No new component is required for a future dual-button project.

### 8.3 Route growth

- **New top-level route (e.g., `/blog`):** requires adding the route to the header nav (one new link), a footer link repeat, a new page component, and a new content source. The existing `Header`, `Footer`, `SiteLayout`, `ProjectCard`, `ProjectsGrid`, `ContactPage`, and `NotFound404` components do not change. The nav is data-driven: the link list is a configuration array; adding "Blog" is one array entry. No redesign.
- **New detail route variant (e.g., `/projects/{slug}/writeup`):** requires a new page component and a new route. The `ProjectDetail` component does not change; the new route is a sibling. No redesign of existing components.
- **New component (e.g., a filter row):** the design direction §5.4 pre-defines the upgrade path: convert tags into a single-select filter row of toggle buttons above the grid. Cards, grid, and page header do not change. The filter row is a new component; it is not a redesign of existing ones.

### 8.4 The blog growth rule confirmed

The design direction §3.1 states: "Deliberately not in launch scope: writing/blog (R8 unresolved)." The growth rule in §5.6 and this §8.3 confirm that adding a blog later requires:

1. A new `/blog` route (or `/writing`).
2. A new `BlogIndex` page component and `BlogPost` detail component.
3. A new "Blog" link in the header nav and footer.
4. A new content source (`content/blog/`).
5. No changes to `ProjectCard`, `ProjectsGrid`, `Hero`, `ContactPage`, `NotFound404`, or any existing component.

The grid, card, and detail page components are project-specific; they do not need to know about blog posts. The nav is the only shared component that changes, and it changes by one array entry. No redesign.

### 8.5 What would require a redesign

The following changes **would** require a redesign and are not supported by the growth rules:

- Changing the card anatomy (adding a new required zone to every card). The current card has 6 zones; adding a 7th zone to every card is a redesign, not a growth.
- Changing the ButtonRow to support more than two buttons. The dual-button variant is designed for exactly two buttons (live app + GitHub). A three-button variant would be a new component.
- Changing the navigation from a flat link list to a nested menu (dropdowns, mega-menus). The design direction §8.3 explicitly prohibits dropdowns and mega-menus at launch.
- Adding a dark-mode toggle. The design direction §10.5 recommends a single light theme with two dark bands. A dark-mode toggle would require a new token set and re-running the contrast table. It is not a growth; it is a visual direction change.

---

## 9. Accessibility notes (IA-specific)

This section records the accessibility implications specific to the IA and flows above. The full accessibility specification is in `docs/design/phase-1-design-direction.md` §9.

- **Landmarks:** Every page uses `header` (banner), `nav` (labelled "Primary"), `main` (one `h1`), and `footer` (contentinfo). The 404 and error pages use the full site shell, so the landmarks are present.
- **Focus order:** Skip link → identity → nav → main content → footer. On the 404 page, the skip link targets the `h1` in `main`. The PaddyCredit dual-button chip is not focusable (state b); the focus order skips it.
- **`aria-current="page"`:** The header nav marks the current route. On `/projects/paddycredit`, the "Projects" nav item is current (the detail page is under the Projects section).
- **`aria-disabled` on the chip:** In state (b) of the PaddyCard, the GitHub chip uses `aria-disabled="true"` (if implemented as a button) or is a non-interactive `<span>` with an accessible name. It is not in the tab order. The screen reader announces it as unavailable, not broken.
- **404 HTTP status:** The 404 page must return a 404 status code. A soft 404 (200 status with a 404-looking page) fails WCAG 2.4.4 (Link Purpose) expectations and confuses screen reader users who navigate by heading.
- **No horizontal scroll at 320 px:** The 404 page, error page, and all project detail pages must reflow to 320 px without horizontal scrolling. Code samples (if any) scroll inside their own container, not the page.
- **Reduced motion:** No new motion is introduced by the IA or flows. The chip-to-button transition in §5.3 is a content update, not an animation. No staggered reveals, no slide-ins.
- **Consistent help (3.2.6):** Contact details appear in the same relative position in the footer on every page, including the 404 and error pages. The Contact nav item is always in the same header position.

---

## 10. Open questions (IA-specific)

The following questions are not resolved by this document and require Director or coordinator input:

| ID | Question | Owner | Notes |
| --- | --- | --- | --- |
| **IA-1** | Confirm whether `/projects/{slug}` detail pages are in scope for the build. PD-14 accepted the default (optional); the coordinator should confirm the Director's decision. If deferred, the card's title link is removed; no other layout change. | Coordinator / Director | Affects the `ProjectCard` title link and the `ProjectDetail` component. |
| **IA-2** | Confirm the PaddyCredit `repositoryIsPublic` link-check mechanism: build-time, scheduled cron, or on-demand. The architecture recommendation §6 says "build-time/scheduled link check before release." The exact mechanism is a backend/coordinator decision. | Backend-engineer / coordinator | Affects the `repositoryIsPublic` flag and the QA gate for the PaddyCredit card. |
| **IA-3** | Confirm the international `tel:` format for the phone number (QA `Q-05`, B6). The design direction default: publish `09160652443` exactly as supplied. If international callers matter, add an international `tel:` value while displaying the local string. | Director | Affects the footer and Contact page phone link. |
| **IA-4** | Confirm whether the `/privacy` route is published at launch. PD-07 (no database storage) and PD-19 (form required) imply a privacy notice is needed if the form is published. The exact privacy copy is a Director/coordinator decision. | Director / coordinator | Affects the footer privacy link and the Contact page privacy note. |
| **IA-5** | Confirm the "Last updated" date source for the footer. The design direction §3.2 says "if the content pipeline can supply it. Do not fake recency." If no content pipeline supplies a date, the footer omits the line. | Coordinator | Affects the footer. |

These open questions do not block the P2-D2 deliverable. They are recorded for the coordinator to surface at the next review.

---

## 11. Evidence base

| Source | Used for |
| --- | --- |
| `docs/design/phase-1-design-direction.md` v0.2.0 §3.1–§3.5 | Sitemap, navigation model, page inventory, URL/metadata rules, content hierarchy |
| `docs/design/phase-1-design-direction.md` v0.2.0 §4–§7 | Page structures: Home, About, Projects index, Project detail, Contact |
| `docs/design/phase-1-design-direction.md` v0.2.0 §5.2, §5.4, §5.6 | Card anatomy, filtering decision, growth rules |
| `docs/design/phase-1-design-direction.md` v0.2.0 §6.3, §6.7 | Project content model, detail page states (404, draft) |
| `docs/design/phase-1-design-direction.md` v0.2.0 §8 | Responsive behaviour, navigation behaviour |
| `docs/design/phase-1-design-direction.md` v0.2.0 §9 | Accessibility requirements |
| `docs/projects/verified-project-inventory.md` v1.1 §3.1, §3.2, §3.4 | PaddyCredit verified facts (live app URL, dual-button D1), CLI Campus Help Desk facts, CampusFlow facts, disambiguation note |
| `docs/architecture-recommendation.md` v1.1 §6, §10 | `Project` interface, PD-10 (dual-button), PD-11 (Engineer B), PD-12 (distinct campus-helpdesk positioning), PD-13 (Period Tracker), PD-14 (detail pages optional), PD-19 (contact form) |
| `docs/product/requirements.md` §2, §3, §4 | Four routes, five projects, card requirements, contact details |
| `docs/design/audience-and-positioning.md` v1.0.0 (P2-D1) | Confirmed audience, success signals, tone and register |

No third-party research was conducted for this document. No external sources are cited. All claims are traceable to the documents above.

---

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| PaddyCredit repository is never made public; the GitHub chip is permanently disabled | The card always shows a disabled chip; the live app is the only actionable link | This is by design (PD-10). The chip is intentional, not a defect. QA should verify the chip is not focusable and the live app link resolves. If the Director later makes the repository public, the link-check flips the flag and the chip becomes a button. |
| The two campus-helpdesk projects are confused by a reader despite the disambiguation note | Credibility damage; looks like padding | The disambiguation note is on both cards. The ordering rule keeps them adjacent. The detail pages have distinct "What I built" sections with documented roles. QA should verify the note is visible at all breakpoints and that the two cards have distinct titles, summaries, tags, and GitHub links. |
| The PaddyCredit dual-button variant is implemented as a separate component rather than a data-driven state of `ProjectCard` | Duplicates the card logic; harder to maintain; breaks the growth rule for future dual-button projects | The `ButtonRow` component is a single component with a `variant` prop: `"standard"` (one button) or `"dual"` (live app + GitHub). The variant is selected by the presence of `liveAppUrl` in the project record. No separate component for PaddyCredit. |
| The 404 page does not return a 404 HTTP status | Screen reader users and crawlers misidentify the page | The 404 page is server-rendered; the status code is set by the server. QA should verify the HTTP status with a headless browser or curl. |
| A future project uses a three-button layout (live app + GitHub + demo video) | The `ButtonRow` component does not support three buttons | The `ButtonRow` is designed for exactly two buttons. A three-button layout would be a new component or a redesign of `ButtonRow`. This is not anticipated by the current inventory; it is recorded as a design limitation, not a bug. |
| The `/privacy` route is not published but the Contact form is | The form's privacy note cannot be completed truthfully (design direction §7.6) | The form is not published until the privacy note is complete (PD-07, PD-19). The direct contact block is the fallback. The 404 and error pages do not reference the privacy route. |

---

## 13. Change log

| Version | Date | Change | Author |
| --- | --- | --- | --- |
| 1.0.0 | 2026-12-04 | Initial P2-D2 information architecture and user flows: route inventory, four user flows, navigation model confirmation, component hierarchy, PaddyCredit dual-button specification (PD-10), two campus-helpdesk grid positioning (PD-12), 404 and error states, growth rules, IA-specific accessibility notes, open questions, risks | ui-ux-designer |
