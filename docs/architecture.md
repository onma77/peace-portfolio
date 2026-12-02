# Peace Portfolio — Initial Technical Architecture Proposal

| Field | Value |
| --- | --- |
| Status | **DRAFT — NOT APPROVED** |
| Version | 0.1.0 |
| Author | Primary OpenCode agent |
| Reviewers | ChatGPT (external lead engineer, advisory) |
| Approver | Peace (Project Director) |
| Last updated | 2026-12-02 |
| Scope | Initial architecture proposal, constraints, open decisions |

> **This document is a proposal. No technology, data model, hosting provider or product behavior is approved by this document.** Implementation must not start until the Director approves an architecture decision and opens the build phase.

---

## 1. Purpose

Define a professional engineering baseline for Peace Portfolio: how the product is structured, where responsibilities live, how agents can work in parallel without conflicts, and which requirements must be decided before implementation.

This proposal deliberately separates:

- **Known facts** — what is true now.
- **Proposals** — recommended options requiring approval.
- **Open requirements** — unknowns that must not be invented.

## 2. Current state

- Git repository initialized on branch `main`, no commits at project start.
- No application code, dependencies, build scripts, tests or deployment configuration exist.
- Agent infrastructure and governance documents are being established first.
- No product brief, content inventory, brand assets or target audience definition has been provided.

## 3. Requirements baseline

### 3.1 Known requirements

- Build a professional portfolio project called Peace Portfolio.
- Establish a multi-agent engineering workflow before building the interface.
- Keep frontend and backend work independently executable when tasks do not overlap.
- Keep the security reviewer read-only initially.
- Require tests before integration.
- Never push, deploy, delete files or make major architecture decisions without Director approval.

### 3.2 Proposed quality attributes

These are targets for discussion, not approved commitments.

| Attribute | Proposed target |
| --- | --- |
| Accessibility | WCAG 2.2 AA across all public pages |
| Performance | LCP < 2.5 s, INP < 200 ms, CLS < 0.1 on representative mobile connection |
| SEO | Server-rendered public pages, unique metadata, canonical URLs, Open Graph, sitemap, robots |
| Maintainability | TypeScript strict mode, linted and formatted code, small modules, documented contracts |
| Testability | Unit and integration tests in owning layers; automated critical-path e2e tests |
| Security | Validate all input, least privilege, secret-free source, security headers, dependency review |
| Privacy | Data minimization, explicit consent for non-essential analytics, documented retention |
| Portability | Avoid provider-specific lock-in in domain logic; keep integrations behind adapters |

### 3.3 Non-goals for Phase 0

- No portfolio UI implementation.
- No database schema committed.
- No vendor accounts or paid services.
- No deployment.
- No content authoring beyond research notes and specifications.

## 4. Architecture options

### Option A — Modular single application (recommended for evaluation)

A single server-rendered React application with clear client/server module boundaries, a content layer and optional API routes. One deployable, one repository, separate ownership zones for frontend and backend agents.

**Advantages:** simple operations, strong SEO, shared types, fast iteration, ideal for a portfolio of modest size.
**Trade-offs:** frontend and backend share a deployment unit; scaling and team autonomy are limited.

### Option B — Static-first site with serverless functions

A statically generated site with serverless endpoints for contact and any dynamic behavior.

**Advantages:** excellent performance, low cost, simple hosting.
**Trade-offs:** dynamic content and admin workflows need external services or rebuild triggers; less suitable if a CMS-driven portfolio is required.

### Option C — Split SPA and API service

Separate frontend application and backend API, independently deployable.

**Advantages:** maximum separation, independent release cycles, clean agent ownership.
**Trade-offs:** higher operational complexity, CORS/auth overhead, over-engineered for a typical portfolio.

### Comparison

| Criterion | A: Modular app | B: Static + functions | C: Split SPA/API |
| --- | --- | --- | --- |
| SEO | Strong | Strong | Needs SSR or prerender |
| Operational simplicity | High | High | Low |
| Dynamic content | Good | Limited | Strong |
| Agent parallelism | Good | Moderate | Strong |
| Cost | Low–moderate | Very low | Moderate |
| Fit for unknown scope | Best if content may grow | Best if content is static | Best only if platform-scale needs exist |

**Recommendation for Director review:** Option A. Revisit Option B if the final product is purely static, or Option C if independent backend deployment becomes a firm requirement.

## 5. Proposed architecture — Option A

### 5.1 System shape

```text
                      ┌──────────────────────┐
  Browser / crawler ─▶│  Public web surface  │
                      │  rendered pages/UI   │
                      └──────────┬───────────┘
                                 │
                      ┌──────────▼───────────┐
                      │  Frontend layer      │
                      │  routes, components, │
                      │  client state        │
                      └──────────┬───────────┘
                                 │ typed contracts
                      ┌──────────▼───────────┐
                      │  API / actions layer │
                      │  validation, auth,   │
                      │  errors, rate limits │
                      └──────────┬───────────┘
                                 │
          ┌──────────────────────┼──────────────────────┐
          ▼                      ▼                      ▼
 ┌────────────────┐    ┌────────────────┐    ┌────────────────┐
 │ Content source │    │ Domain services│    │ External APIs  │
 │ MDX / CMS      │    │ business rules │    │ email, media   │
 └────────┬───────┘    └────────┬───────┘    └────────┬───────┘
          └────────────────────┼────────────────────┘
                               ▼
                      ┌────────────────┐
                      │ Data storage   │
                      │ DB / object    │
                      │ storage        │
                      └────────────────┘
```

### 5.2 Proposed layers

| Layer | Responsibility | Primary owner |
| --- | --- | --- |
| Presentation | Pages, layouts, components, client state, accessibility | frontend-engineer |
| API / action | Request boundaries, validation, error mapping, rate limiting | backend-engineer |
| Domain | Portfolio rules, content assembly, contact workflow | backend-engineer |
| Content | Local MDX first, optional remote CMS adapter | coordinator + backend-engineer |
| Data access | Repository/ORM code, migrations, query safety | backend-engineer |
| Integration | Email, media, analytics adapters | backend-engineer for server-side; frontend for client-side after contract |
| Shared contracts | Request/response and domain types | coordinator |
| Design specification | Research, IA, tokens, component specs | ui-ux-designer |
| Verification | Test strategy, e2e, acceptance, release gate | qa-engineer |
| Security | Threat model and read-only review | security-reviewer |

### 5.3 Proposed repository layout

This layout is provisional and must be updated when the Director approves the stack.

```text
peace-portfolio/
├─ AGENTS.md
├─ .opencode/
│  ├─ opencode.json
│  └─ agents/
├─ docs/
│  ├─ architecture.md
│  ├─ project-plan.md
│  ├─ agent-workflow.md
│  ├─ design/                        UI/UX owner
│  ├─ research/                      UI/UX owner
│  ├─ qa/                            QA owner
│  ├─ frontend/                      frontend owner
│  └─ backend/                       backend owner
├─ src/
│  ├─ app/                           frontend routes/layouts
│  │  └─ api/                        backend route handlers
│  ├─ components/                    frontend
│  ├─ features/                      frontend
│  ├─ hooks/                         frontend
│  ├─ styles/                        frontend
│  ├─ client/                        frontend
│  ├─ ui/                            frontend
│  ├─ lib/
│  │  ├─ client/                     frontend
│  │  └─ server/                     backend
│  ├─ server/                        backend domain/services/data
│  ├─ api/                           backend contracts/adapters
│  ├─ db/                            backend data access
│  └─ types/                         coordinator-owned shared contracts
├─ public/                           frontend assets
├─ content/                          production content — coordinator-owned
├─ db/ or prisma/ or migrations/     backend schema/migrations
├─ tests/
│  ├─ e2e/                           QA owner
│  ├─ acceptance/                    QA owner
│  ├─ qa/                            QA owner
│  ├─ fixtures/                      QA owner
│  ├─ integration/                   backend owner
│  └─ unit/backend/                  backend owner
├─ qa/                               QA reports/artifacts
├─ design/                           UI/UX artifacts
└─ .github/workflows/                coordinator-owned
```

### 5.4 Content model proposal

Illustrative only. Fields must be confirmed against the real portfolio content.

| Entity | Purpose | Key fields (proposed) |
| --- | --- | --- |
| `Project` | Public case study | id, slug, title, summary, role, year, tags, cover image, order, status |
| `CaseStudySection` | Structured narrative | id, projectId, heading, body, media, order |
| `MediaAsset` | Reusable image/video metadata | id, url, alt, width, height, mime, credit |
| `Tag` | Filtering and taxonomy | id, slug, label |
| `ContactMessage` | Inbound contact record, only if approved | id, name, email, message, createdAt, status, consent |
| `SiteSettings` | Editable site metadata | id, siteTitle, description, socialLinks, seoDefaults |
| `User` | Admin access, only if admin is approved | id, email, role, createdAt |

**Open decisions:** whether messages are stored, retention period, whether admin login exists, and whether content is local files or a CMS.

### 5.5 API surface proposal

| Endpoint | Method | Purpose | Notes |
| --- | --- | --- | --- |
| `/api/projects` | GET | List published projects | Public, paginated or filtered |
| `/api/projects/:slug` | GET | Single project detail | Public, cacheable |
| `/api/contact` | POST | Submit contact form | Requires validation, rate limit, spam control, approved delivery destination |
| `/api/health` | GET | Basic health check | No secrets |
| `/api/admin/*` | various | Content administration | Only if CMS/admin is approved |

All contracts must be documented before frontend integration. Breaking contract changes require coordinator approval.

### 5.6 Security and privacy baseline

- Validate all input at the API boundary with a schema.
- Use parameterized queries or the approved ORM.
- Enforce least-privilege access for admin routes and data stores.
- Apply security headers: CSP, HSTS where applicable, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- Use `HttpOnly`, `Secure`, `SameSite` cookies for sessions where applicable.
- Never commit secrets; use environment variables and secret managers.
- Add rate limiting and spam controls to public write endpoints.
- Log operational errors only; redact personal data and credentials.
- Define retention for contact messages before storing them.
- Use privacy-friendly analytics or none, subject to Director decision.
- Review dependencies before adding them and keep them updated.

### 5.7 Accessibility, performance and SEO

- Accessible semantics and keyboard interaction designed before implementation.
- Contrast and focus states specified in design tokens.
- Images with meaningful alt text, explicit dimensions and responsive formats.
- Server-rendered public pages for crawlability.
- Unique title/description per page, canonical URL, Open Graph tags, sitemap and `robots.txt`.
- Performance budgets measured in CI or local checks after tooling is chosen.

### 5.8 Testing strategy

| Level | Owner | Scope |
| --- | --- | --- |
| Unit | frontend/backend engineers | Pure logic and utilities in owned directories |
| Component | frontend-engineer | Component behavior and accessibility semantics |
| Integration | backend-engineer | API handlers, validation, data access, migrations |
| End-to-end / acceptance | qa-engineer | Critical user journeys against integrated build |
| Accessibility | qa-engineer with design spec | Keyboard, semantics, contrast, responsive behavior |
| Security review | security-reviewer | Read-only threat model and code review |

No integration occurs before the owning engineer's tests pass.

### 5.9 Deployment and operations (future)

Options for Director decision: Vercel, Netlify, Cloudflare Pages, or self-hosted. Proposed baseline:

- Separate preview and production environments.
- Branch previews for review.
- Build and test gates before deployment.
- Explicit Director approval before any production deployment.
- Environment variables documented by name, never committed by value.
- Basic uptime/error monitoring and privacy-respecting analytics if approved.

## 6. Decision record process

Architecture decisions will be recorded as lightweight ADRs in `docs/architecture.md` or a future `docs/adr/` directory.

| Field | Description |
| --- | --- |
| Context | Why the decision is needed |
| Options | Alternatives considered |
| Decision | What the Director approved |
| Consequences | Positive and negative effects |
| Status | proposed, accepted, superseded |
| Owner | Responsible agent or person |
| Date | Approval date |

No ADR is accepted until the Director approves it.

## 7. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Product scope undefined | Rework, wrong features | Resolve open requirements in Phase 1 |
| Architecture chosen before content known | Wrong data model | Keep content model illustrative; decide after inventory |
| Premature UI build | Rework and wasted effort | Hard Phase 0 gate in `AGENTS.md` |
| Parallel agents edit shared files | Conflicts and lost work | Explicit ownership and one-writer rule |
| Unapproved deployment or push | External side effects | Permission rules require approval |
| Security reviewer made writable | Uncontrolled changes | Read-only agent permissions |
| Unverified tests | False confidence | Evidence-based handoff reports and QA gate |
| Fabricated portfolio content | Credibility/legal risk | Director-supplied source material only |

## 8. Unresolved product requirements

These are unknowns. They are **not** decided by this document.

| ID | Open requirement | Why it matters | Options / recommendation | Blocking phase |
| --- | --- | --- | --- | --- |
| R1 | Primary audience and portfolio goal | Determines IA, content depth and success metric | Jobs, clients, speaking, mixed; recommend choosing a primary audience | Phase 1 |
| R2 | Target employer/client profile and hiring geography | Influences case studies, SEO and CTA | Director to define | Phase 1 |
| R3 | Content inventory: projects, writing, talks, media | Sets data model and page count | Provide existing resume, project list, assets | Phase 1 |
| R4 | Case study depth and allowed detail | Confidentiality and narrative structure | Public summary only vs detailed case studies | Phase 1 |
| R5 | CMS/admin requirement | Determines content pipeline and auth | Recommend local MDX first unless non-technical editing is required | Phase 1 |
| R6 | Contact mechanism destination | Determines email integration and storage | Email provider vs form service vs no form; recommend email provider with spam control | Phase 2 |
| R7 | Contact data retention/privacy | Legal and storage implications | Recommend no storage unless explicitly needed | Phase 2 |
| R8 | Blog/writing section | Affects routes and taxonomy | Required / optional / later | Phase 1 |
| R9 | Authentication/admin roles | Security surface and complexity | Avoid admin until R5 requires it | Phase 1 |
| R10 | Brand assets: logo, colors, type, voice | Visual direction and asset licensing | Director supplies or designer proposes options from evidence | Phase 2 |
| R11 | Image/video assets and usage rights | Media pipeline and legal risk | Inventory with source and license | Phase 1 |
| R12 | Analytics and cookie consent | Privacy and technical integration | Recommend privacy-friendly analytics or none pending decision | Phase 2 |
| R13 | Hosting, domain and budget | Deployment architecture and cost | Director decision | Phase 1 |
| R14 | Launch date and release criteria | Planning and QA depth | Director decision | Phase 1 |
| R15 | Localization/languages | Routing and content model | Recommend single language unless required | Phase 1 |
| R16 | Legal pages: privacy, terms, accessibility statement | Launch readiness | Required if collecting data or analytics | Phase 5 |
| R17 | External integrations: GitHub, LinkedIn, calendar, newsletter | Scope and third-party risk | Director to list approved services | Phase 1 |
| R18 | Browser/device support matrix | Test scope | Recommend evergreen browsers + mobile; confirm legacy needs | Phase 2 |
| R19 | Accessibility target | Design and QA gate | Recommend WCAG 2.2 AA | Phase 1 |
| R20 | Success metrics | Validation of the finished product | Director to define qualitative/quantitative measures | Phase 1 |

## 9. Approval checklist

The Director must confirm or decide:

- [ ] Architecture option (A/B/C) or a different direction.
- [ ] Frontend/backend framework and language versions (pin after approval).
- [ ] Content source: local files, CMS, or both.
- [ ] Need for admin/authentication.
- [ ] Contact workflow and data retention.
- [ ] Analytics and consent approach.
- [ ] Hosting, domain and budget.
- [ ] Accessibility target.
- [ ] Launch date and release criteria.
- [ ] Authorization to begin Phase 2 design work.
- [ ] Authorization to begin implementation/UI work.

Until these boxes are checked, agents may produce research, plans and proposals only.

## 10. Change log

| Version | Date | Change |
| --- | --- | --- |
| 0.1.0 | 2026-12-02 | Initial draft created during Phase 0 workflow setup |
