# Peace Portfolio — Audience and Positioning Synthesis (P2-D1)

| Field | Value |
| --- | --- |
| Status | Design planning document — Phase 2 (P2-D1) |
| Version | 1.0.0 |
| Owner | ui-ux-designer (subagent) |
| Approver | Peace (Project Director) via the primary OpenCode coordinator |
| Date | 2026-12-04 |
| Task | T-2-01 |
| Scope | Audience and positioning synthesis for Phase 2 design production. Builds on `docs/design/phase-1-design-direction.md` v0.2.0; does not replace it |
| Inputs | `AGENTS.md`, `docs/agent-workflow.md`, `docs/architecture-recommendation.md` v1.1, `docs/projects/verified-project-inventory.md` v1.1, `docs/design/phase-1-design-direction.md` v0.2.0, `docs/product/requirements.md` |
| Implementation | No framework, library, CMS, hosting, code, CSS, or HTML is assumed or chosen |

> **Relationship to `docs/design/phase-1-design-direction.md`:** the Phase 1 design direction is a comprehensive pre-decision draft (v0.2.0). It remains the source of record for sitemap, navigation model, page inventory, URL/metadata rules, responsive behaviour, accessibility requirements, visual direction options, design tokens, and component behaviour. This document does not re-derive any of that. Where it references an existing spec it links to it, e.g. §3.2 of the design direction. Where the existing spec had an assumption or open question that this task can resolve or reframe, the change is recorded explicitly in §6.

---

## 1. Confirmed audience

The Director has confirmed the portfolio's primary audience as **recruiters, potential employers, and collaborators** evaluating a software developer with interests in **backend engineering** and **AI engineering**. This is a Director-supplied statement, recorded in the T-2-01 task brief and `docs/project-plan.md` §7. It is treated as **confirmed**, not invented. It refines the A1 assumption in `docs/design/phase-1-design-direction.md` §2.1.

**Evidence and traceability:**

- `docs/design/phase-1-design-direction.md` §2.1 A1 (low–medium confidence, unverified) assumed a primary audience of hiring managers and technical interviewers screening an early-career developer, most often on a phone, in under two minutes. The Director's confirmed audience is the same reader class — recruiters and potential employers — but adds **collaborators** and adds a domain interest (**backend engineering and AI engineering**) that A1 did not state.
- `docs/design/phase-1-design-direction.md` §2.1 A2 assumed engineers and collaborators would open GitHub repositories; this is confirmed.
- `docs/design/phase-1-design-direction.md` §2.1 A3 assumed potential clients or mentors arriving from a shared link; the confirmed audience does **not** include clients or mentors. That portion of A3 is no longer a working assumption; it is recorded as a non-confirmed tertiary audience (see §5, open items).
- `docs/design/phase-1-design-direction.md` §2.1 A4, A5, and A6 (scanning behaviour, role focus, single-language English) are **not contradicted** by the confirmed audience and remain valid planning assumptions.

**Re-scoring of the A1–A6 assumptions** after the Director's audience confirmation:

| ID | Original framing | Re-scored status | Rationale |
| --- | --- | --- | --- |
| A1 | Hiring managers / technical interviewers, phone-first, under two minutes | **Confirmed — primary audience**; add collaborators and backend + AI engineering interest to the statement | The confirmed audience matches the hiring-manager reader class; collaborators are the addition. The phone-first, two-minute screen behaviour remains a reasonable assumption for recruiters reviewing candidates quickly. |
| A2 | Engineers / collaborators open GitHub repositories | **Confirmed — secondary audience** | The Director's "collaborators" are in this class. |
| A3 | Potential clients / mentors from a shared link | **Not confirmed** — remains an open tertiary assumption | The Director's statement did not name clients or mentors. The design should not assume them, but the existing Contact-page design (direct contact block before the form) already accommodates any arriving reader without changing. |
| A4 | Readers scan titles, summaries, and stack labels before prose | **Confirmed — planning assumption** | No reason to revise; still matches the two-minute screen behaviour. |
| A5 | Peace applies for software development roles, not selling design or product services | **Confirmed — planning assumption** | The confirmed interest is software development (backend + AI engineering), not services. |
| A6 | Site is single-language English at launch | **Confirmed — planning assumption** | No reason to revise. |

**Do not convert any of the confirmed audience statements into copy on the site.** "Backend engineering" and "AI engineering" are design planning terms; the role label, value statement, and hero copy on the home page remain [CONTENT REQUIRED] per `docs/design/phase-1-design-direction.md` §4.3.

---

## 2. Positioning synthesis

### 2.1 Restatement of the two options from `docs/design/phase-1-design-direction.md` §2.2

| Option | Home hero claim | Strength | Risk |
| --- | --- | --- | --- |
| **P1 — Evidence-first engineer** | "I build small, working software — and I can show you how it works." | Matches the verified material: four documented CLI systems, tests, design notes. Honest at an early career stage. | Undersells if the Director has stronger commercial experience not yet supplied. |
| **P2 — Craft and systems thinker** | "I care about the rules behind the interface — validation, fairness, state." | Differentiates through the actual content (fairness rules, SLA rules, state machines). | More abstract; weaker for non-technical screeners. |

### 2.2 What the verified inventory actually shows

`docs/projects/verified-project-inventory.md` v1.1 records five verified projects. The positioning recommendation must be grounded in what they actually demonstrate, not in what is hoped for.

| Project | Verified, demonstrable evidence |
| --- | --- |
| **PaddyCredit** | Live Python/Django micro-lending platform. Documented loan engine (applications, interest, penalties, limit growth). Test suite documented as over 330 tests (not independently run). Live application link; repository is private until the Director makes it public (PD-10). |
| **CLI Campus Help Desk** | Python CLI ticket manager with automatic priority, status workflow, SLA extension, 3 contributors. MIT licensed. |
| **TournamentLab** | Python CLI esports league manager. Round-robin scheduling, score validation, standings recomputed from results, 64 unit tests, standard library only. |
| **CampusFlow** | Python CLI ticket system with SLA deadlines, escalation, duplicate detection, metrics, 3 contributors, explicit design and process documentation. |
| **Period Tracker** | Go REST API. JWT authentication, cycle/ovulation calculation, in-memory storage, 13 commits, sole contributor. No tests. No frontend. |

The five projects demonstrate a consistent pattern: **small, complete, working systems with documented rules** — priority engines, fairness rules, SLA logic, validation constraints, test suites. The evidence is structural and verifiable; it is not testimonial, metric-driven, or commercial. No user numbers, revenue figures, deployment history, or employer names appear in the verified inventory.

### 2.3 Recommendation

**Recommendation: P1 (Evidence-first engineer) as the primary frame, with P2 (Craft and systems thinker) as the supporting frame in About and case-study sections.**

Justification grounded in the verified inventory:

1. The confirmed primary audience is recruiters and potential employers screening in under two minutes. P1's "I can show you how it works" maps directly to the verified evidence: every project has a public or verifiable description, documented design decisions, and test suites (for the four CLI projects). This gives a screener an immediate, concrete signal without requiring interpretation.
2. P2's "rules behind the interface" is strongly supported by TournamentLab (fairness, tie-breaker order, champion-when-all-fixtures-played) and CampusFlow (SLA deadlines by priority, one escalation record per cycle, duplicate detection). It is the right language for About-page depth and for the "How it works" sections of case studies, where a reader who has already committed time wants to understand the engineering decisions.
3. A pure P2 framing (abstract craft language as the primary hero claim) is weaker for the two-minute recruiter screen because it requires the reader to already know what the project is to appreciate the "rules" framing. P1 leads with the evidence; P2 provides the depth that a collaborator or technical interviewer will look for.
4. P1's risk ("undersells if the Director has stronger commercial experience not yet supplied") is a Director decision. This document does not invent commercial experience; it notes the gap.

**The blended framing is the recommendation, not a single-option choice.** P1 is the hero frame; P2 is the supporting frame. Both are fully supported by verified material. Neither requires invented claims.

**This resolves the `[DECISION REQUESTED]` mark in `docs/design/phase-1-design-direction.md` §2.2.** The Director may override; the default recommended is P1 + P2 blend.

---

## 3. Tone and register

The Director has stated the portfolio must look **professional, modern, and technically solid — not a generic beginner portfolio**. This is a design bar, not copy. It translates into concrete design terms as follows.

### 3.1 What "professional, modern, technically solid" means in design

| Design term | What it means in this portfolio |
| --- | --- |
| **Professional** | No emoji, no auto-rotating carousels, no animated counters, no logo walls, no skill percentage bars, no testimonial quotes. The visual direction (Direction A "Editorial Engineer" in `docs/design/phase-1-design-direction.md` §10.1) already codifies this: warm paper, near-black ink, one deep green accent, serif display type, mono for metadata. The tone must match the restraint. |
| **Modern** | Responsive mobile-first layout with no horizontal scroll at 320 px. Current-page indication via `aria-current="page"` plus non-colour indicator. No deprecated patterns (hover-only content, click handlers on non-interactive elements). |
| **Technically solid** | The portfolio's content itself is the evidence. No fabricated metrics, no invented availability statements, no employer names, no "cutting-edge" or "seamless" language. Claims must be traceable to `docs/projects/verified-project-inventory.md` v1.1 or a Director-recorded decision. |
| **Not a generic beginner portfolio** | No placeholder copy, no lorem ipsum, no "coming soon" tiles, no dashed placeholder boxes for missing media. The design direction's §4.5 explicitly lists what must not be added. |

### 3.2 Language rules (from `docs/design/phase-1-design-direction.md` §11)

The content design conventions in §11 are the baseline. The following rules are the tone bar for this portfolio:

- **Concrete verbs, no filler adjectives.** "Records support tickets and assigns them by priority." Never "cutting-edge," "passionate," "world-class," "seamless."
- **Second person for actions, first person for statements.** "Email me" / "I built the assignment and reporting modules."
- **Name the reader's next step in link text.** "Read the TournamentLab case study." Not "here."
- **Errors state what to do, not what went wrong internally.** "Enter an email address in the correct format, like name@example.com."
- **Numbers only with a source.** "64 unit tests (see the README)." No numbers without a traceable source.
- **Team work is explicit.** "Team project with one other engineer. My part: …"
- **Collaboration status is visible.** "Collaborative" / "Solo" / "Unknown" — never inferred from a repository owner.
- **Limits are stated plainly.** "Backend only. No frontend is included in this repository."
- **Health data is described cautiously.** "A Go API that records periods and symptoms" — never "diagnoses," "treats," or "guarantees."
- **Status badges are factual.** "Work in progress" only when the repository is genuinely unfinished; never as a marketing device.
- **No fake urgency or scarcity.** No "limited slots," no countdowns.
- **Dates unambiguous.** "November 2026," not "11/26."

### 3.3 What to avoid

- Invented years of experience, employer names, client names, awards, speaking, publications, or user numbers. These are [CONTENT REQUIRED] and must be supplied by the Director.
- Availability statements ("available for work," "open to opportunities") unless the Director supplies exact wording. The default is no availability claim (§13 Q12 in the design direction).
- Response-time promises ("I usually reply within 24 hours") unless the Director supplies a real commitment. Default: "I read every message."
- "The Challenge / The Solution / Impact" section headings on project detail pages. Use plain, specific headings: "The problem," "What I built," "How it works," "Testing and verification," "What I'd do next."

### 3.4 Differentiation from a typical early-career developer site

The differentiation is structural, not superficial:

1. **Evidence-first positioning.** The hero claim is about showing how things work, not about passion or ambition. The projects are the evidence; the copy is thin and verifiable.
2. **No fabricated content.** Every project fact is traceable to `docs/projects/verified-project-inventory.md` v1.1. The PaddyCredit card uses the dual-button pattern (PD-10) rather than a dead link. The CLI Campus Help Desk card uses collaborative wording (PD-11) rather than an unverified personal claim.
3. **Type-only visual direction.** Direction A (warm paper, serif display, mono metadata) differentiates from the dark-neon or gradient-art cliché common in early-career developer sites. It works because the verified content has no screenshots; typography carries the layout.
4. **Case-study model, not résumé bullets.** Project detail pages use a fixed section model (problem → what I built → how it works → verification → what's next) with explicit rules for what is required and what is optional. This is a structural choice that distinguishes the portfolio from a bullet-point résumé.

---

## 4. Success signals

`docs/design/phase-1-design-direction.md` §2.3 defines four success signals that are QA-checkable without user analytics. The confirmed audience does not invalidate any of them. The following table confirms each signal and adds one new signal that the confirmed audience adds.

| # | Signal | Status under confirmed audience | Notes |
| --- | --- | --- | --- |
| 1 | A first-time visitor can name what Peace does and reach a project in one interaction. | **Holds.** | The hero CTA is "View projects" (primary) and "Contact me" (secondary). One interaction from the hero reaches the projects index. |
| 2 | A visitor can tell, from a project page, what Peace personally built. | **Holds.** | Each project detail page must state Peace's documented contribution, or state "Collaborative project. Individual contributions are not documented" where attribution is unclear. This is the "What I built" section (required for team projects). |
| 3 | A visitor can contact Peace from any page in at most two interactions. | **Holds.** | Contact is in the header on every page (primary button style). One click reaches `/contact`. The direct contact block (email, phone, GitHub, LinkedIn) is above the form on the Contact page. |
| 4 | No page requires horizontal scrolling at 320 CSS px width. | **Holds.** | Responsive spec in `docs/design/phase-1-design-direction.md` §8.6 requires reflow to 320 px without horizontal scrolling. |
| 5 (new) | A recruiter can identify the developer's backend engineering interest from the home page in under 30 seconds. | **New — added by confirmed audience.** | The confirmed audience explicitly includes "backend engineering interest." The home page must make this observable: the hero role line, the featured work section (showing PaddyCredit, a Django backend project, and Period Tracker, a Go REST API), and the "Working approach" section should collectively communicate backend/AI engineering focus. The role line is [CONTENT REQUIRED]; the design must reserve the space and the layout must not obscure it. This signal is QA-checkable: a test user given 30 seconds on the home page should be able to name "backend engineering" or "API work" or "Go/Python backend" as the developer's stated focus. |

Signal 5 is new and is tied to the confirmed audience. It does not change the layout; it changes the QA check. The QA engineer should record whether a test user can identify the backend/AI engineering focus from the home page in under 30 seconds, and whether the role line is legible and unobstructed at all breakpoints.

---

## 5. Open items that remain Director-only

The following positioning questions cannot be resolved by this document and require Director input. They are recorded here, not answered.

| ID | Open item | Why it is Director-only | Existing reference |
| --- | --- | --- | --- |
| **O1** | Exact role label for the hero (e.g., "Software Developer," "Backend Engineer," "Full-stack Developer," "AI/ML Engineer"). | The Director knows which label accurately reflects his positioning. The confirmed audience includes "backend engineering" and "AI engineering"; the label is a product decision, not a design one. | `docs/design/phase-1-design-direction.md` §4.3 [CONTENT REQUIRED] |
| **O2** | Whether to state availability for work, and in what words. | Availability is a personal and professional statement that only the Director can make. | `docs/design/phase-1-design-direction.md` §13 Q12 |
| **O3** | Response-time commitment, if any. | Only the Director can commit to a response time. Default: "I read every message." | `docs/design/phase-1-design-direction.md` §13 Q13 |
| **O4** | Whether the confirmed "AI engineering" interest is reflected in the role line, the About page, or a separate section. The verified inventory has no AI/ML project; the interest is stated by the Director but not evidenced by the five projects. | The Director must decide how (or whether) to bridge the gap between the stated interest and the verified project set. This document does not invent an AI project. | `docs/projects/verified-project-inventory.md` (no AI/ML project in the five verified) |
| **O5** | Whether collaborators (A2) are a sufficient secondary audience, or whether the Director wants to add a specific collaborator class (e.g., open-source maintainers, academic collaborators). | The confirmed audience names "collaborators" without further specification. The design currently treats A2 as the collaborator class; the Director may narrow or broaden it. | `docs/design/phase-1-design-direction.md` §2.1 A2 |
| **O6** | Whether the tertiary audience (clients/mentors) should be formally dropped from the planning assumptions. The confirmed audience did not include them. The existing design already accommodates any arriving reader via the Contact page. | The Director may want to explicitly close A3 to avoid design decisions being driven by an unconfirmed audience, or may keep it as a low-confidence assumption. | `docs/design/phase-1-design-direction.md` §2.1 A3 |
| **O7** | The exact hero value statement (1–2 sentences, ≤220 characters). | Copy is [CONTENT REQUIRED]. The design direction specifies the structure and length limits; the words are the Director's. | `docs/design/phase-1-design-direction.md` §4.3 |

These open items do not block the P2-D1 deliverable. They are recorded so the coordinator can surface them at the next Director review.

---

## 6. Changes to existing open questions

This task resolves or reframes the following items from `docs/design/phase-1-design-direction.md` §13:

| Existing ID | Resolution in this document | Owner if still open |
| --- | --- | --- |
| **Q1** (primary audience and success metric) | **Resolved.** The Director confirmed the primary audience (recruiters, potential employers, collaborators; backend + AI engineering). The success metric is the set of QA-checkable success signals in §4 above, including the new signal 5. The Director may define a quantitative metric later; the design does not require one. | Director (if a quantitative metric is added) |
| **Q2** (both campus-helpdesk repositories featured, with distinct positioning) | **Resolved by PD-12.** The Director's decision (recorded in `docs/architecture-recommendation.md` §10 PD-12) confirms two separate projects in the same campus-support domain, presented with clearly distinct names, roles, and feature depth. This document's positioning recommendation (P1 + P2 blend) is consistent with that decision: both projects are evidence, and the "How it works" sections of their case studies will use P2 language (SLA rules, escalation logic). | Coordinator (for grid ordering and disambiguation note — see `docs/design/information-architecture.md` §6) |
| **Q3** (Peace's role in CLI Campus Help Desk) | **Resolved by PD-11.** The Director confirmed Peace was Engineer B; the card uses collaborative wording and does not name specific modules. | Closed |
| **Q4** (Period Tracker publication as in-progress, backend-only) | **Resolved by PD-13.** The Director accepted the default: publish as backend-only, in-progress. The "Backend only · Work in progress" status label is the factual badge. | Closed |
| **Q5** (licensing) | **Not resolved.** Only CLI Campus Help Desk declares MIT; the others declare none. This is a Director decision. The design does not reuse code or assets from unlicensed repositories. | Director |
| **Q6** (screenshots, diagrams, recordings) | **Not resolved.** The design uses typographic cards and no placeholder imagery. The Director may supply real assets. | Director |
| **Q7** (contact delivery provider) | **Not resolved.** The architecture recommendation (PD-05, PD-06) accepted the default: Resend as the default provider, Postmark as the alternative. The exact sending domain and recipient inbox are Director-supplied. | Director |
| **Q8** (data storage and retention) | **Not resolved.** PD-07 accepted the default: no database storage; documented mailbox retention. The privacy note on the Contact page must state this exactly. | Director |
| **Q9** (privacy notice at launch) | **Not resolved.** PD-07 and PD-15 imply a privacy notice is required if any data is processed. The form's privacy note (design direction §7.6) requires the provider name and retention statement before the form is published. | Director |
| **Q10** (analytics) | **Resolved by PD-15.** No analytics at launch. No consent UI, no banner. | Closed |
| **Q11** (brand assets: logo, portrait, colours, type) | **Not resolved.** The design direction recommends Direction A (Editorial Engineer) with typographic wordmark and no portrait. The Director may supply brand assets. | Director |
| **Q12** (availability statement) | **Not resolved.** See O2 above. | Director |
| **Q13** (response-time commitment) | **Not resolved.** See O3 above. | Director |
| **Q14** (writing/blog section) | **Not resolved.** Not in launch scope per PD-15 default. The IA document in `docs/design/information-architecture.md` §8 confirms the growth rule: a blog would be a new route, not a redesign. | Director |
| **Q15** (existing `onma77/peace-portfolio` repository) | **Not resolved.** The coordinator and Director must confirm whether this repository is related to this project. The design direction's default: assume unrelated; do not read or reuse it. | Director / coordinator |
| **Q16** (browser/device support matrix) | **Resolved by PD-18.** Evergreen + current iOS/Android. | Closed |
| **Q17** (dark mode) | **Not resolved.** The design direction recommends a single light theme with two dark bands. The Director may approve a dark theme later; the token system allows a palette swap without structural change. | Director |
| **Q18** (naming collaborators on project pages) | **Not resolved.** The design direction's default: name only where already public in the README, otherwise describe roles. The Director and collaborators must confirm. | Director + collaborators |
| **Q19** (single-language English) | **Confirmed.** No reason to revise. | Closed |
| **Q20** (approved content source of record) | **Resolved.** `docs/projects/verified-project-inventory.md` v1.1 is the source of record for project facts. The Director's confirmed audience statement (recorded in the T-2-01 brief) is the source of record for audience. The inventory drafts are the content source after Director approval. | Coordinator (for copy approval) |
| **Q21** (project display order) | **Not resolved.** Manual `order` field per the content model. The IA document in `docs/design/information-architecture.md` §6 specifies the ordering rule for the two campus-helpdesk projects. | Coordinator |
| **Q22** (project detail pages in scope) | **Resolved by PD-14.** The Director accepted the default: optional `/projects/[slug]` routes. The IA document in `docs/design/information-architecture.md` §1 confirms the route inventory. | Closed |

**Blocking conflicts B1–B6 from `docs/design/phase-1-design-direction.md` §13.1:**

- **B1 (five cards vs. unverifiable PaddyCredit):** Resolved by PD-10. PaddyCredit is published with the live application link as the primary button and a disabled "Repository private" chip as the secondary button, which flips to an active GitHub button when the repository is made public. No broken link ships. The five-card requirement is satisfied; the "no unverified content" rule is respected because the PaddyCredit card uses the ZIP-verified description from the inventory.
- **B2 (detail pages in scope):** Resolved by PD-14 (accepted default: optional `/projects/[slug]`). The IA document in `docs/design/information-architecture.md` §1 confirms the route inventory.
- **B3 (contact form required or email-only):** Resolved by PD-19 (accepted default: form required at launch, conditional on PD-05/PD-06/PD-07). The Contact page design in `docs/design/phase-1-design-direction.md` §7 is the spec.
- **B4 (card vs. detail page content split):** Resolved by the design direction's recommendation (a): summary on card, full description on detail. PD-14 confirms detail pages are optional; if deferred, the card shows the summary and the repository button is the only action.
- **B5 (CampusFlow AI-assistance disclosure):** Not resolved. The Director has not decided whether to mention it. The design direction's rule: if mentioned, one factual sentence in "How it works" or "Context," not a badge or apology. Do not draft this copy until the Director decides.
- **B6 (phone number international `tel:` form):** Not resolved. QA `Q-05` tracks the international dialling form. The Director must confirm the `tel:` value.

---

## 7. Evidence base

| Source | Used for |
| --- | --- |
| `docs/design/phase-1-design-direction.md` v0.2.0 §2.1–§2.3 | A1–A6 assumptions, P1/P2 positioning options, success signals |
| `docs/projects/verified-project-inventory.md` v1.1 | Verified project facts, contribution attribution, licensing, D1/D2 decisions; PD-10/PD-11/PD-12 decisions from `docs/architecture-recommendation.md` §10 |
| `docs/architecture-recommendation.md` v1.1 §10 | PD-01…PD-20 decision register, including PD-10 (dual-button), PD-11 (Engineer B), PD-12 (distinct campus-helpdesk positioning), PD-13 (Period Tracker), PD-14 (detail pages), PD-15 (no analytics), PD-19 (contact form) |
| `docs/product/requirements.md` | Director-recorded product requirements: four routes, five projects, contact fields, contact details, WCAG 2.2 AA |
| `docs/design/phase-1-design-direction.md` §11 | Content design conventions (baseline for tone and register) |
| `docs/design/phase-1-design-direction.md` §10.1 | Direction A "Editorial Engineer" (visual direction) |
| `docs/design/phase-1-design-direction.md` §13 | Open questions B1–B6, Q1–Q22 |

No third-party research was conducted for this document. No external sources are cited. All claims are traceable to the documents above.

---

## 8. Accessibility notes

This document does not specify accessibility requirements; it confirms the target and the success signals that QA will verify. The accessibility baseline is WCAG 2.2 AA, recorded in `docs/product/requirements.md` §6 and confirmed by PD-17. The existing accessibility specification in `docs/design/phase-1-design-direction.md` §9 remains the source of record.

**Contrast:** All contrast ratios in the design direction §9.5 are measured, not assumed. No new contrast pairs are introduced by this document.

**Focus order:** The success signals in §4 are QA-checkable and include keyboard-operable navigation (signal 1: reach a project in one interaction; signal 3: contact in at most two interactions). These are compatible with the keyboard matrix in `docs/design/phase-1-design-direction.md` §9.4.

**Landmarks:** The confirmed audience does not change the landmark structure (banner, nav, main, contentinfo). The IA document in `docs/design/information-architecture.md` §3 confirms the navigation model.

**Motion:** The success signals do not introduce motion. The design direction's `prefers-reduced-motion` requirement (§9.7) remains unchanged.

**Reading order:** The confirmed audience does not change the reading order. The content hierarchy principle (`docs/design/phase-1-design-direction.md` §3.5: claim → evidence → action) remains the baseline.

---

## 9. Frontend handoff checklist

The following items from this document are relevant to the frontend handoff (P2-D6) and to the frontend engineer's task briefs:

- [ ] Role label for the hero is confirmed by the Director (O1). Until then, the hero uses a placeholder role line marked [CONTENT REQUIRED].
- [ ] Hero value statement is confirmed by the Director (O7). Until then, the hero uses a placeholder paragraph marked [CONTENT REQUIRED].
- [ ] The "backend engineering" and "AI engineering" interest is reflected in the hero role line, the featured work section, and/or the About page, as decided by the Director (O4).
- [ ] Availability statement is confirmed by the Director (O2). Default: no availability claim.
- [ ] Response-time commitment is confirmed by the Director (O3). Default: "I read every message."
- [ ] The P2-D1 success signal 5 (recruiter can identify backend/AI engineering interest in under 30 seconds from the home page) is added to the QA acceptance criteria.
- [ ] The P1 + P2 blended framing is used in the About page and case-study "How it works" sections, per the recommendation in §2.3.
- [ ] Content design conventions in `docs/design/phase-1-design-direction.md` §11 are the baseline for all copy.

---

## 10. Open questions (consolidated for the Director)

The following questions require Director input and are not resolved by this document. They are listed here for the coordinator to surface at the next Director review.

1. **O1:** What is the exact role label for the hero? (e.g., "Software Developer," "Backend Engineer," "AI/ML Engineer," "Full-stack Developer")
2. **O2:** Should the site state availability for work, and in what words?
3. **O3:** Is there a response-time commitment to state on the Contact page?
4. **O4:** How should the confirmed "AI engineering" interest be reflected, given that the verified project set has no AI/ML project? Should the About page, the hero, or a separate section address it?
5. **O5:** Is the collaborator class (A2) sufficient as the secondary audience, or should it be narrowed or broadened?
6. **O6:** Should the tertiary audience (clients/mentors, A3) be formally dropped from the planning assumptions?
7. **O7:** What is the exact hero value statement (1–2 sentences, ≤220 characters)?

---

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| The confirmed "AI engineering" interest has no verified project evidence | A recruiter may note the gap; the portfolio may oversell AI capability | The Director must decide how to address O4. This document does not invent an AI project. The P1 + P2 framing is grounded in the verified set; AI engineering is a stated interest, not a demonstrated capability. |
| The role label (O1) is not confirmed before the build | The hero is incomplete; QA cannot verify signal 5 | The coordinator must confirm O1 before the P2-D3 wireframes task. |
| The P1 + P2 blend is overridden by the Director to a pure P2 framing | The two-minute recruiter screen may be weaker | The Director may override; the design direction §2.2 documents both options and their risks. This document's recommendation is the default, not a lock. |
| Content design conventions are not applied consistently across pages | Tone drift; "generic beginner portfolio" risk | The conventions in `docs/design/phase-1-design-direction.md` §11 are the baseline; the frontend engineer must apply them to all copy. QA should check for filler adjectives and invented claims. |

---

## 12. Change log

| Version | Date | Change | Author |
| --- | --- | --- | --- |
| 1.0.0 | 2026-12-04 | Initial P2-D1 audience and positioning synthesis: confirmed audience, P1+P2 blended recommendation, tone and register, success signals, Director-only open items, resolution status of existing open questions | ui-ux-designer |
