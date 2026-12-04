# Peace Portfolio — Project Plan

| Field | Value |
| --- | --- |
| Status | Phase 1 complete — Phase 2 (Design) is next |
| Version | 0.1.1 |
| Owner | Primary OpenCode coordinator |
| Approver | Peace (Project Director) |
| Last updated | 2026-12-03 |

---

## 1. Vision

A professional portfolio for Peace that presents selected work, communicates capability and credibility, and gives the right audience a clear next action.

**Vision statement is provisional.** Audience, positioning, content and success metrics are unresolved requirements (see `docs/architecture.md` §8).

## 2. Objectives

| ID | Objective | Measure | Status |
| --- | --- | --- | --- |
| O1 | Establish a safe, auditable multi-agent engineering workflow | Agent files verified; delegation rules documented; permissions enforced | In progress |
| O2 | Produce an approved technical architecture | Director approval recorded in `docs/architecture.md` | Not started |
| O3 | Define portfolio content and information architecture | Approved content inventory and sitemap | Not started |
| O4 | Build an accessible, performant portfolio | Quality gates and QA release recommendation | Not started |
| O5 | Launch with documented operations and security posture | Security review and launch checklist complete | Not started |

## 3. Scope

### 3.1 In scope (proposed)

- Public portfolio pages: home, project index, project detail, about, contact.
- Responsive, accessible design system.
- Content pipeline for projects and case studies.
- Contact workflow if approved.
- SEO, performance and analytics baseline if approved.
- Automated tests and release verification.

### 3.2 Out of scope (until approved)

- E-commerce, payments or subscriptions.
- Multi-tenant SaaS features.
- Native mobile applications.
- Complex CMS workflows unless required by R5.
- Custom authentication unless required by R9.
- Any deployment or GitHub push without Director approval.

## 4. Workstreams

| Workstream | Lead | Supporting | Output |
| --- | --- | --- | --- |
| W1 Product discovery | Director + coordinator | ui-ux-designer | Audience, scope, content inventory, success metrics |
| W2 Architecture | coordinator | backend-engineer, security-reviewer, ChatGPT | Approved architecture and ADRs |
| W3 Design | ui-ux-designer | Director, frontend-engineer | IA, flows, visual system, component specs |
| W4 Frontend build | frontend-engineer | ui-ux-designer, QA | Accessible UI implementation |
| W5 Backend build | backend-engineer | QA, security | APIs, data, integrations |
| W6 Quality | qa-engineer | all engineers | Test strategy, e2e, release gate |
| W7 Security | security-reviewer | backend-engineer, coordinator | Threat model, review reports, risk register |
| W8 Operations | coordinator | Director | Hosting, CI/CD, monitoring, launch |

## 5. Phase plan

### Phase 0 — Engineering workflow (current)

**Goal:** Establish agent infrastructure, governance and architecture proposal without building the interface.

**Deliverables:**
- Five subagent profiles with boundaries.
- Project OpenCode configuration with delegation limits.
- `AGENTS.md`.
- Architecture proposal.
- Project plan.
- Agent workflow.

**Exit criteria:**
- All files created and verified.
- Agents discoverable by OpenCode.
- No UI or product code created.
- Director briefed on configuration and open decisions.

**Status:** Complete — Director decisions required before Phase 1.

---

### Phase 1 — Discovery and architecture approval — **Complete (2026-12-03)**

**Goal:** Resolve product unknowns and approve architecture.

**Deliverables:**
- Audience and success metric decision.
- Content inventory with sources and licenses.
- Sitemap and page inventory.
- CMS/admin decision.
- Contact/privacy decision.
- Hosting/domain/budget decision.
- Approved architecture option and ADR.
- QA test strategy draft.
- Security threat model draft.

**Exit criteria:**
- Director signs the architecture approval checklist.
- No blocking requirement remains unresolved.
- File ownership map updated for the chosen stack.

**Gate:** No implementation starts before this phase is approved.

**Status: Complete — 2026-12-03.** The Director answered the full decision register (PD-01…PD-20) in `docs/architecture-recommendation.md` §10 and approved the recommendation; `AGENTS.md` §6 ownership map updated for Next.js App Router paths; the `Project` type and contact contract are frozen in coordinator-owned files.

---

### Phase 2 — Design specification

**Goal:** Produce an implementation-ready design system and page specifications.

**Deliverables:**
- Research synthesis and assumptions log.
- Information architecture and user flows.
- Wireframes for all agreed pages and states.
- Visual design specification and design tokens.
- Component specifications with interaction and accessibility states.
- Content guidelines and asset list.
- Usability test plan.

**Exit criteria:**
- Design handoff checklist complete.
- Accessibility contrast and keyboard semantics verified.
- Director approves visual direction.

---

### Phase 3 — Foundation

**Goal:** Establish the technical foundation without building full features.

**Deliverables:**
- Project scaffold and dependency manifest (approved stack only).
- Formatting, linting, type-checking and test harness.
- CI pipeline with build/test gates.
- Shared contracts and folder ownership alignment.
- Environment variable documentation.
- Base layout, error boundaries and health check.
- Security headers baseline.

**Exit criteria:**
- Clean install, lint, type-check, test and build pass.
- CI runs on a pull request or local equivalent.
- No secrets committed.
- QA smoke test passes.

---

### Phase 4 — Feature implementation

**Goal:** Build approved portfolio features in small, independently reviewable tasks.

**Sequence:**
1. Content pipeline and project data.
2. Project index and project detail pages.
3. Home page and about page.
4. Contact workflow (if approved).
5. SEO, analytics and performance refinements.
6. Admin/CMS (only if approved).

**Exit criteria per feature:**
- Acceptance criteria met.
- Unit/integration tests pass.
- Coordinator review complete.
- QA verifies on integrated build.
- Security review triggered where the feature touches input, auth, uploads or personal data.

---

### Phase 5 — QA and hardening

**Goal:** Validate the product end to end and close release-blocking gaps.

**Deliverables:**
- Full regression pass.
- Accessibility audit against WCAG 2.2 AA target.
- Performance and SEO validation.
- Security review and remediation verification.
- Cross-browser/device results.
- Release readiness report and residual risk list.

**Exit criteria:**
- No open critical/high defects.
- No unresolved critical/high security findings without documented Director acceptance.
- Legal pages ready if required.
- Director approves launch.

---

### Phase 6 — Launch and operate

**Goal:** Deploy with an approved, reversible process and monitor the result.

**Deliverables:**
- Production deployment approved and executed.
- Domain, TLS and redirects verified.
- Monitoring and analytics verified.
- Rollback plan documented.
- Post-launch checklist and owner.
- Handover documentation.

**Exit criteria:**
- Production smoke tests pass.
- Director confirms launch.
- No unapproved external side effects.

## 6. Milestones

| Milestone | Phase | Evidence | Status |
| --- | --- | --- | --- |
| M0 Workflow established | 0 | Agent files verified, docs complete | Complete |
| M1 Architecture approved | 1 | Director approval recorded in `docs/architecture-recommendation.md` v1.1 (2026-12-03) | Complete, 2026-12-03 |
| M2 Design approved | 2 | Design handoff + Director approval | Not started |
| M3 Foundation green | 3 | `npm run build` passes; TypeScript strict mode; `src/app/**`, `src/components/**`, `src/styles/**` scaffolded; design tokens landed in `src/styles/tokens.css` | In progress (scaffold complete, design tokens pending) |
| M4 Feature complete | 4 | Acceptance criteria and QA pass | Not started |
| M5 Release ready | 5 | QA recommendation + security sign-off | Not started |
| M6 Live | 6 | Production verification | Not started |

## 7. Current sprint — Phase 4 — Feature implementation (in progress)

Phase 3 foundation is substantially complete: the Next.js 16.5.0 scaffold is committed (`2635934`), design tokens are in `src/styles/tokens.css` (committed in `aae2e17` as part of T-4-01), and the global layout (Navigation, Footer, skip link) + Home page are committed (`aae2e17`). The `frontend-engineer` is implementing the three remaining routes (`/projects`, `/about`, `/contact`) as T-4-02.

**Director decisions for T-4-02 (recorded 2026-12-04):**
- Project detail pages (`/projects/{slug}`) are **out of scope** this task. Card title links are stripped; the repository button is the card's only interactive target.
- About Background section is a **[CONTENT REQUIRED] placeholder** (Director to supply education, training, experience).
- Contact form is a **visual placeholder** with `maxLength` attributes from design direction §7.3 (pending Director confirmation, QA Q-04). Submit button is disabled.

| Task | Owner | Status | Notes |
| --- | --- | --- | --- |
| P3-F1 Next.js scaffold + root config + lockfile | coordinator | Complete | Committed `2635934`. |
| P3-F2 `src/app/` layout + "Coming Soon" page | coordinator | Complete | Superseded by T-4-01 (global layout + Home). |
| P3-F3 `src/components/` + `src/styles/` placeholders | frontend-engineer (T-3-01) | Complete | Committed `2635934`. |
| P3-F4 Design tokens (CSS custom properties) | frontend-engineer (T-4-01) | Complete | `src/styles/tokens.css` committed `aae2e17`. |
| P3-F5 Shared contracts: `src/types/project.ts` + contact schema | coordinator | Not started | The `Project` interface and contact request/response schema, per `docs/architecture-recommendation.md` §6. |
| P3-F6 CI pipeline (build + lint + type-check gates) | coordinator | Not started | GitHub Actions workflow in `.github/workflows/`. No push until Director approves. |
| P3-F7 Environment variable documentation | coordinator | Not started | `.env.example` with documented variable names (no values). |
| P4-01 Global layout + Home page | frontend-engineer (T-4-01) | Complete | Navigation, Footer, Hero, FeaturedWork, WorkingApproach, AboutTeaser, ContactBand. Committed `aae2e17`. |
| P4-02 `/projects`, `/about`, `/contact` pages | frontend-engineer (T-4-02) | In progress | Three routes + `ProjectCard` title-link removal. |

Phase 2 design tasks P2-D1 and P2-D2 are complete. P2-D3 (wireframes) and P2-D4 (visual system) are partially satisfied by the committed Home page (tokens + responsive layout). P2-D5 (component specs) and P2-D6 (handoff checklist) remain in the Phase 2 backlog.

### Phase 0 tasks (all complete)

| Task | Owner | Status |
| --- | --- | --- |
| Inspect repository state | coordinator | Complete |
| Read OpenCode V2 agent documentation | coordinator | Complete |
| Create five agent profiles | coordinator | Complete |
| Create project OpenCode config | coordinator | Complete |
| Create `AGENTS.md` | coordinator | Complete |
| Create architecture proposal | coordinator | Complete |
| Create project plan | coordinator | Complete |
| Create agent workflow | coordinator | Complete |
| Verify agent discovery and permissions | coordinator | Complete |
| Report to Director and request decisions | coordinator | Complete |

### Phase 0 verification evidence

Verified on 2026-12-02 against OpenCode v2.4.3:

- `opencode reload` returned `Configuration reloaded`.
- `GET /api/agent` for the project location returned the five project agents plus the built-in `build` agent.
- All five project agents have `"mode": "subagent"`.
- `build` has subagent rules denying `*` and allowing only the five project agents plus the read-only `explore` agent.
- Every worker agent has `subagent "*"` = `deny`.
- `security-reviewer` has `edit "*"` = `deny` and `shell "*"` = `deny`.
- The project config parsed with `experimental.subagent_depth = 1`.
- The global/project config sources were loaded from `.opencode/opencode.json` and the five files in `.opencode/agents/`.
- PowerShell blocks the `opencode.ps1` shim on this machine; `opencode.cmd` works and is documented as the fallback.

## 8. Backlog (not started)

These tasks are candidates for Phase 1 and require Director approval before assignment.

| ID | Task | Proposed owner | Depends on | Notes |
| --- | --- | --- | --- | --- |
| P1-01 | Audience and positioning workshop | ui-ux-designer | Director input | No invented personas |
| P1-02 | Content inventory and asset audit | ui-ux-designer | Director input | Record source and license |
| P1-03 | Sitemap and page inventory | ui-ux-designer | P1-01, P1-02 | Include error/empty states |
| P1-04 | CMS vs local content evaluation | backend-engineer | P1-02 | Recommend after inventory |
| P1-05 | Contact/privacy requirements brief | backend-engineer | Director input | Retention and consent |
| P1-06 | Hosting and cost comparison | coordinator | Director constraints | No accounts created |
| P1-07 | Architecture decision record | coordinator | P1-01–P1-06 | Director approval |
| P1-08 | Test strategy draft | qa-engineer | P1-03, P1-07 | Risk-based |
| P1-09 | Threat model draft | security-reviewer | P1-07 | Read-only |
| P2-01 | Design research synthesis | ui-ux-designer | P1-01 | Cite sources |
| P2-02 | Wireframes and flows | ui-ux-designer | P2-01 | All states |
| P2-03 | Visual system and tokens | ui-ux-designer | P2-02 | Accessibility contrast |
| P2-04 | Component specifications | ui-ux-designer | P2-03 | Handoff checklist |

## 9. RACI

| Activity | Director | Coordinator | Frontend | Backend | UI/UX | QA | Security |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Product scope | A/R | C | I | I | C | I | I |
| Architecture | A | R | C | C | I | C | C |
| Design direction | A | C | C | I | R | C | I |
| Frontend implementation | I | A | R | C | C | C | I |
| Backend implementation | I | A | C | R | I | C | C |
| Test strategy | I | A | C | C | C | R | C |
| Security review | A | C | C | C | I | C | R |
| Release approval | A/R | R | I | I | I | C | C |

Legend: R = responsible, A = accountable, C = consulted, I = informed.

## 10. Definition of Ready

A task can be assigned only when:

- Objective and business value are clear.
- Acceptance criteria are testable.
- Dependencies are identified.
- File ownership is explicit.
- Required design or contract inputs exist.
- Required environment access exists.
- Estimated size is small enough for one focused agent session.

## 11. Definition of Done

- Acceptance criteria met and evidenced.
- Required tests written and passing.
- Applicable quality gates pass.
- No unowned files modified.
- No secrets or sensitive data introduced.
- Documentation updated.
- Handoff report complete.
- Coordinator review accepted.
- QA verification complete for integrated features.
- Security review complete when triggered.

## 12. Risk register

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
| --- | --- | --- | --- | --- | --- |
| RK1 | Scope undefined causes rework | High | High | Resolve Phase 1 requirements before build | Director |
| RK2 | Architecture chosen too early | Medium | High | Keep proposal status; decide after content inventory | Coordinator |
| RK3 | Parallel agent file conflicts | Medium | High | Ownership map + one-writer rule + serialized shared files | Coordinator |
| RK4 | Unverified or flaky tests | Medium | Medium | Deterministic tests, QA gate, evidence requirement | QA |
| RK5 | Security defect reaches production | Medium | High | Threat model, read-only review, remediation verification | Security |
| RK6 | Accessibility gaps discovered late | Medium | Medium | Design-time specs and QA audit | UI/UX + QA |
| RK7 | Secret or personal data leak | Low | High | No secrets in source; redaction; review | All |
| RK8 | Unapproved push/deploy | Low | High | Permission asks, approval gates | Coordinator |
| RK9 | Agent exceeds ownership boundary | Medium | Medium | Permission rules + coordinator review | Coordinator |
| RK10 | Content licensing issue | Medium | Medium | Asset inventory with license | UI/UX + Director |

## 13. Communication and reporting

- The coordinator reports to the Director at phase boundaries and after any blocked or high-risk event.
- Subagents report to the coordinator only.
- External lead engineer (ChatGPT) may review plans and architecture when the Director requests it.
- Reports must follow the template in `docs/agent-workflow.md`.
- Decisions are recorded in this plan or the architecture decision log.

## 14. Change control

Any change to scope, architecture, timeline, budget or agent permissions requires:

1. A written proposal with rationale and impact.
2. Coordinator review.
3. Director approval.
4. Documentation update.
5. A new version entry.

Emergency security fixes may proceed only far enough to contain the issue, then require immediate Director notification.

## 15. Change log

| Version | Date | Change |
| --- | --- | --- |
| 0.1.0 | 2026-12-02 | Initial plan created during Phase 0 |
| 0.1.1 | 2026-12-03 | Phase 1 closed: §5 Phase 1 marked complete (2026-12-03); M1 architecture approval complete; §7 retitled "Phase 2 — Design (next)" with design handoff backlog added |
| 0.2.0 | 2026-12-04 | Phase 3 foundation started: Next.js 16.5.0 scaffold created (Director-approved stack: App Router + TypeScript + CSS Modules + npm); §7 retitled "Phase 3 — Foundation (in progress)" with P3-F1…P3-F7 task table; M3 milestone updated; P2-D1/P2-D2 recorded as complete |
