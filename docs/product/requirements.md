# Peace Portfolio — Phase 1 Product Requirements

| Field | Value |
| --- | --- |
| Status | Recorded from Director instruction — technical implementation not approved |
| Version | 1.0.0 |
| Author | Primary OpenCode agent (coordinator) |
| Source | Director's Phase 1 instruction, 2026-12-02 |
| Last updated | 2026-12-02 |

> This document records **what the Director asked for**. It does not approve a framework, provider, or hosting choice. Where the instruction leaves a detail open, the gap is marked as a decision, not filled silently.

## 1. Product scope

A professional public portfolio for **Peace Onma Oigoga** with four top-level sections: Home, About, Projects, Contact. Five named projects must be integrated. The site must present verified project information, provide a real contact channel, and be structured so more projects can be added without redesign.

## 2. Navigation and routing

| Route | Page | Required |
| --- | --- | --- |
| `/` | Home | Yes |
| `/about` | About | Yes |
| `/projects` | Projects index | Yes |
| `/contact` | Contact (dedicated, accessible route) | Yes |
| any unmatched path | 404 / not-found | Yes |

Requirements:

- Contact must be a real route with its own URL, title, and metadata — not a modal or an anchor on another page.
- Every navigation link must resolve; there must be no placeholder `href="#"`.
- Navigation must work with keyboard only and on mobile and desktop.
- The current page must be identifiable visually and programmatically (`aria-current="page"`).
- Mobile navigation must expose the same destinations, trap focus appropriately when modal, close on Escape, and restore focus to the trigger.
- A skip link to main content is required.

## 3. Projects requirements

### 3.1 Project set

| Project | Exact repository URL |
| --- | --- |
| PaddyCredit | https://github.com/tayande/paddycredit |
| CLI Campus Help Desk | https://github.com/Cruiz222/cli-campus-help-desk |
| TournamentLab | https://github.com/onma77/Tournament-lab |
| CampusFlow | https://github.com/tayande/campusflow-pd |
| Period Tracker | https://github.com/onma77/period-tracker-app |

Verified facts, draft descriptions, and unresolved attribution questions are in `docs/projects/verified-project-inventory.md`.

### 3.2 Card requirements

- Each project has a dedicated presentation/card on the Projects page.
- Every card includes a **GitHub repository button** linking to the exact URL above.
- External links open safely: `target="_blank"` with `rel="noopener noreferrer"`, and an accessible indication that the link opens in a new tab (visible text or screen-reader text).
- No invented technologies, features, achievements, metrics, or individual contributions.
- Collaborative and independently owned projects must be distinguishable (for example a "Collaborative" or "Solo" label).
- Cards must remain readable when a project has no image and no documented contribution.
- Adding a sixth project must require only a content entry, not a component redesign.
- A broken or inaccessible repository link must be caught before launch (see D1).

### 3.3 Project card content fields

Minimum: title, summary, verified description, repository URL, collaboration status, technologies.
Optional: features, documented contribution, status badge ("Work in progress", "Backend only"), media, year, order.

## 4. Contact page requirements

### 4.1 Verified contact details (Director-supplied)

| Channel | Value | Link scheme |
| --- | --- | --- |
| Name | Peace Onma Oigoga | display only |
| Email | peaceoigoga77@gmail.com | `mailto:peaceoigoga77@gmail.com` |
| Phone | 09160652443 | `tel:` — see D8 |
| GitHub | https://github.com/onma77 | external link |
| LinkedIn | https://www.linkedin.com/in/peace-oigoga-9b7ba3364/ | external link |

Requirements:

- Email must be a working `mailto:` link.
- Phone must be a working `tel:` link.
- LinkedIn and GitHub links must point to the exact profile URLs and open safely.
- Contact details must be selectable/copyable text, not images.

### 4.2 Contact form

Fields (all required unless stated):

| Field | Type | Notes |
| --- | --- | --- |
| Name | text | 2–80 characters after trimming (proposed limit) |
| Email | email | must be syntactically valid; server re-validates; max 254 characters |
| Subject | text | 3–120 characters after trimming (proposed limit) |
| Message | textarea | 10–2,000 characters after trimming (proposed limit) |

The exact limits are a proposal from the backend architecture document and require Director confirmation. Limits must be identical on client and server.

Required behavior:

- Visible, programmatically associated labels for every field (not placeholder-only).
- Client-side validation with inline error messages linked via `aria-describedby` and `aria-invalid`.
- Server-side validation is authoritative; client validation is an enhancement.
- Loading state: submit control disabled with an accessible busy indication.
- Success state shown **only after the server confirms delivery was accepted**. A simulated or optimistic success state is prohibited.
- Error state: specific, non-sensitive message with a retry path; the user's input is preserved.
- Duplicate submission prevention while a request is in flight.
- Spam protection: documented layered strategy (at minimum honeypot plus a timing check; rate limiting server-side). A honeypot hit may return a deliberately generic response to the bot, but that must never be used for a legitimate submission. CAPTCHA only if approved, because of privacy and accessibility costs.
- No secret or API key in client code. Email delivery happens server-side.
- Privacy notice near the form stating what is collected, why, where it is sent, and how long it is kept.

### 4.3 Contact form decisions still open

| ID | Decision |
| --- | --- |
| D9 | Email delivery provider and verified sending domain |
| D10 | Whether messages are stored at all; if stored, retention period and deletion process |
| D11 | CAPTCHA/Turnstile use and the resulting privacy/consent text |
| D12 | Recipient inbox and response-time expectation |
| D13 | Whether the form requires a consent checkbox or an informational notice only |

## 5. Metadata and SEO

- Unique `<title>` and meta description per page.
- Canonical URL per page.
- Open Graph and Twitter card metadata with a real share image (or a documented fallback if no asset exists).
- `sitemap.xml` and `robots.txt`.
- Semantic heading order (one `h1` per page).
- Project pages/cards must not fabricate structured data; if `Person`/`CreativeWork` structured data is added, it must match visible content.

## 6. Accessibility target

- WCAG 2.2 AA.
- Keyboard-operable navigation, menu, links, and form.
- Visible focus indicators with sufficient contrast.
- Form errors announced and associated with their fields.
- Colour is never the only indicator.
- `prefers-reduced-motion` respected.
- Text contrast ≥ 4.5:1; large text and UI components ≥ 3:1.
- Accessible names for icon-only controls.
- External-link behavior announced to assistive technology.

## 7. Responsive target

- Mobile-first layout, usable from 320 px width upward.
- No horizontal scrolling at 320 px, 375 px, 768 px, 1024 px, 1440 px.
- Project cards reflow to one column on small screens.
- Contact form remains usable with an on-screen keyboard; inputs use appropriate `type`, `autocomplete`, and `inputmode`.

## 8. Privacy and personal-information note

Publishing a personal email address and phone number is an explicit Director requirement. It also makes both available to scrapers and unsolicited contact. This is recorded as a **known, accepted product decision** unless the Director chooses otherwise. Mitigations available: keep the form as the primary channel, avoid putting the phone number in metadata or structured data, and avoid exposing either detail in client-side analytics payloads.

## 9. Out of scope for Phase 1

- Application implementation, dependency installation, scaffolding.
- CMS/admin build.
- Analytics integration.
- Deployment, domain purchase, or DNS changes.
- Writing final marketing copy without Director approval.
- Any claim about a project that is not verified in the repository inspection.
