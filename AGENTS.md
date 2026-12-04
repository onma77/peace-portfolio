# AGENTS.md — Peace Portfolio

This file is the operating contract for every agent working in this repository. OpenCode loads it automatically. Read it before any task.

## 1. Project identity

- **Project:** Peace Portfolio
- **Owner / Project Director:** Peace (the human owner)
- **External Lead Engineer:** ChatGPT (architecture guidance, task decomposition, implementation strategy, review). Advisory only; the Director makes final decisions.
- **Primary agent:** OpenCode Build agent, acting as the central coordinator.
- **Specialized subagents:** frontend-engineer, backend-engineer, ui-ux-designer, qa-engineer, security-reviewer.

## 2. Current state and phase

- Phase 0: engineering workflow and agent infrastructure.
- The repository was empty at project start (git initialized, no commits).
- **No application stack has been approved.**
- **No portfolio interface may be built yet.** Do not scaffold an app, install product dependencies, create UI components, or start implementation until the Director approves the architecture proposal and explicitly opens the build phase.
- The architecture in `docs/architecture.md` is a proposal, not a decision.

## 3. Authority and decision rights

| Decision | Authority |
| --- | --- |
| Product scope, audience, content, brand, launch | Project Director |
| Architecture, stack, data model, hosting | Project Director, after proposal and review |
| Task decomposition, file ownership, sequencing | Primary agent |
| Implementation within an approved task | Owning subagent |
| Test strategy and release recommendation | QA agent |
| Security verdict and risk acceptance | Security reviewer recommends; Director accepts risk |
| External architecture advice | ChatGPT (advisory, non-binding) |

If instructions conflict, the order of precedence is: Director's explicit instruction → this file → `docs/architecture.md` (once approved) → task brief → subagent's own preferences.

## 4. Non-negotiable rules

1. **No GitHub push, deployment, publishing, or infrastructure change without explicit Director approval.** These actions are configured to ask for approval.
2. **No deletion of project files without explicit approval**, except files the agent created during its own uncommitted task and the task brief explicitly allows cleanup.
3. **No major architectural decision without Director approval.** Propose options with trade-offs; do not silently choose.
4. **No fabricated requirements.** If audience, content, data retention, legal, or product behavior is unknown, record it as an open question. Do not invent it.
5. **Tests before integration.** A task is not complete until its required tests pass and evidence is reported.
6. **One writer per file at a time.** Never let two agents edit the same file concurrently.
7. **No recursive delegation.** Subagents cannot launch subagents. Only the primary coordinator delegates. `experimental.subagent_depth` is set to `1`.
8. **No secrets in source, logs, reports, or fixtures.** Reference environment variable names only.
9. **No silent scope expansion.** Implement the brief, not adjacent ideas.
10. **Do not claim work is done or verified unless it was actually done and verified.**

## 5. Source-of-truth documents

| Document | Purpose |
| --- | --- |
| `AGENTS.md` | Universal operating rules and ownership |
| `docs/architecture.md` | Architecture proposal, constraints, open technical decisions |
| `docs/project-plan.md` | Phases, milestones, workstreams, risks, definition of done |
| `docs/agent-workflow.md` | Delegation protocol, task briefs, handoffs, review gates |
| `.opencode/opencode.json` | Project permissions, delegation depth, coordinator restrictions |
| `.opencode/agents/*.md` | Subagent roles, standards, and file boundaries |

Read the relevant documents before starting a task. Do not rely on memory of a previous conversation.

## 6. Agent roster and write ownership

This is the **approved ownership map for the Next.js App Router stack** (`docs/architecture-recommendation.md` v1.1, Director-approved 2026-12-03). The coordinator still confirms exact paths in each task brief.

| Agent | Mode | Owns (write) | Must not write |
| --- | --- | --- | --- |
| `frontend-engineer` | subagent | `src/app/**` (except `src/app/api/**`), `src/components/**`, `src/features/**`, `src/hooks/**`, `src/styles/**`, `src/ui/**`, `src/lib/client/**`, `public/**`, `docs/frontend/**` | Backend, shared contracts, design docs, e2e tests, root config, governance |
| `backend-engineer` | subagent | `src/app/api/**`, `src/server/**`, `src/lib/server/**`, `tests/integration/**`, `tests/unit/backend/**`, `docs/backend/**` | Frontend UI, styles, design docs, e2e tests, root config, governance |
| `ui-ux-designer` | subagent | `docs/design/**`, `docs/research/**`, `design/**`, `content/design-notes/**` | All application code, tests, configuration, governance |
| `qa-engineer` | subagent | `tests/e2e/**`, `tests/acceptance/**`, `tests/qa/**`, `tests/fixtures/**`, `qa/**`, `docs/qa/**`, `playwright.config.*` | Production source, backend logic, design specs, root config, governance |
| `security-reviewer` | subagent | Nothing — **read-only** | Everything; no edits, no shell commands |

### Shared and coordinator-owned files

These are owned by the primary coordinator and require explicit assignment before an agent edits them:

- `AGENTS.md`, `.opencode/**`
- `docs/architecture*.md` (including `docs/architecture-recommendation.md`), `docs/project-plan.md`, `docs/agent-workflow.md`
- Root configuration: `package.json`, lockfiles, `tsconfig.json`, `next.config.*`, `eslint.config.*`, `prettier.config.*`, CI workflows
- Shared contracts: `src/types/**`, `packages/shared/**`
- `content/**` production content (unless a task brief assigns a specific subtree)
- Governance files (this document and the other items in this list)

If an agent needs a shared file changed, it must request the change from the coordinator with the exact diff or requirement.

## 7. Delegation model

Only the primary coordinator delegates. The coordinator:

1. Confirms the task is approved and in scope.
2. Writes a task brief using the template in `docs/agent-workflow.md`.
3. Assigns file ownership explicitly.
4. Checks that parallel tasks have disjoint write sets.
5. Launches at most one writer per file set.
6. Reviews the deliverable against acceptance criteria.
7. Routes QA and security review when required.
8. Integrates and reports to the Director.

Subagents:
- Start with fresh context and do not share memory with each other.
- Must read `AGENTS.md` and the relevant docs.
- Must not launch further subagents.
- Must stop and report when a requirement is missing or a boundary is reached.

### Safe parallelism

Parallel work is allowed only when write sets are disjoint and the tasks do not depend on each other's unmerged output. Example: frontend UI work and backend API work can run concurrently after the contract is frozen. Design research and QA strategy can run concurrently because they write to separate documentation areas.

If two tasks need the same file, serialize them. If a large refactor overlaps, use separate worktrees and let the coordinator merge, but never merge overlapping edits blindly.

## 8. Task lifecycle

1. **Intake** — Director request or approved backlog item.
2. **Clarify** — coordinator resolves scope, unknowns, and acceptance criteria. Escalate product questions.
3. **Brief** — write objective, owner, allowed paths, forbidden paths, dependencies, acceptance criteria, tests, deliverable format.
4. **Assign** — launch exactly one owner per write set.
5. **Implement** — owner follows standards, writes tests, self-reviews.
6. **Deliver** — owner reports files, tests, results, risks, open questions.
7. **Review** — coordinator checks scope, correctness, boundaries, and evidence.
8. **Verify** — QA tests the integrated result; security reviews when triggered.
9. **Integrate** — coordinator accepts or returns with specific findings.
10. **Report** — update project docs and report to the Director.

## 9. Quality gates

Every implementation task must pass the applicable gates:

- **Frontend:** format, lint, type-check, unit/component tests, build, accessibility check, visual evidence.
- **Backend:** format, lint, type-check, unit/integration tests, migration check, build, contract check.
- **Design:** accessibility contrast and semantics, state coverage, breakpoint coverage, labeled assumptions, frontend handoff completeness.
- **QA:** acceptance criteria verified, critical paths automated where practical, defects reproducible, residual risk stated.
- **Security:** no unresolved critical/high findings without documented Director risk acceptance.
- **Documentation:** affected docs updated in the same task, or a follow-up is explicitly recorded.

A gate cannot be waived by the implementing agent. Only the coordinator can accept a documented exception, and only the Director can accept security risk.

## 10. Reporting standard

Every agent handoff must include:

```text
Task:
Owner:
Status: complete | blocked | partial
Summary:
Files changed:
Tests run and results:
Acceptance criteria check:
Risks / limitations:
Open questions:
Recommended next action:
```

Reports must be factual. Separate what was verified from what is assumed. Include commands and outcomes for checks. Never omit a failed check.

## 11. Approval gates requiring the Director

Ask the Director before:

- Choosing or changing the technology stack, hosting, database, or auth provider.
- Adding a paid service, external API, or data processor.
- Changing scope, timeline, or launch criteria.
- Handling personal data in a new way, or changing retention.
- Accepting a critical or high security risk.
- Pushing to GitHub, deploying, publishing, or deleting project files.
- Starting the portfolio interface build.

## 12. Current open decisions

The architecture proposal lists unresolved requirements. At minimum, the Director must decide:

1. Primary audience and success metric for the portfolio.
2. Content inventory and whether a CMS/admin is required.
3. Contact handling and email provider.
4. Blog/writing section: required or not.
5. Analytics, privacy, and consent requirements.
6. Brand assets and visual direction.
7. Hosting, domain, and budget.
8. Launch timeline.

Until these are answered, agents may research and document options but must not lock in implementation choices.

## 13. Commands and environment

- OpenCode config: `.opencode/opencode.json`; agent files: `.opencode/agents/*.md`.
- Reload after config changes: `opencode reload`.
- Verify agent discovery: `opencode api agent.list --param "location[directory]=<absolute-project-path>"`. Use the operation ID (`agent.list`), not the raw path, for `--param` to be applied.
- Node.js: 20.20.2 at `~/.local/node/bin/node` (prebuilt binary, no system install). Add `~/.local/node/bin` to `PATH` in any new shell before running npm commands.
- Build: `npm run build` (TypeScript check + static generation).
- Dev server: `npm run dev` (Turbopack).
- Start: `npm start` (serves the built app).
- Lint: `npm run lint` (ESLint).
- The application commands above were recorded when the stack was approved (Phase 3, 2026-12-04). If the stack changes, update this section and the quality-gate commands accordingly.

## 14. Definition of done

A task is done only when:

- Acceptance criteria are met.
- Required tests are written and passing.
- Relevant quality gates pass.
- No unowned files were modified.
- No secrets or sensitive data were introduced.
- Documentation is updated.
- The handoff report is complete and honest.
- The coordinator has reviewed and accepted the deliverable.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
