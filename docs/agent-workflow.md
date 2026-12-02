# Agent Workflow — Peace Portfolio

| Field | Value |
| --- | --- |
| Status | Active |
| Version | 0.1.0 |
| Owner | Primary OpenCode coordinator |
| Applies to | All sessions and subagents in this repository |
| Last updated | 2026-12-02 |

---

## 1. Purpose

Define how work is requested, delegated, executed, reviewed and integrated so that multiple agents can work in parallel without conflicting edits, unverified changes or unapproved external side effects.

## 2. Operating model

```text
Project Director (Peace)
        │  decisions, approvals, product input
        ▼
Primary OpenCode coordinator (Build agent)
        │  task briefs, ownership, sequencing, review
        ├──────────────┬──────────────┬──────────────┬──────────────┐
        ▼              ▼              ▼              ▼              ▼
 frontend        backend         ui/ux           qa           security
 engineer        engineer        designer        engineer     reviewer
        │              │              │              │              │
        └──────────────┴──────────────┴──────────────┴──────────────┘
                     deliverables → coordinator review
```

- Only the primary agent delegates.
- Subagents execute one bounded task and report back.
- Subagents cannot launch subagents (`experimental.subagent_depth: 1` plus explicit deny rules).
- The coordinator is accountable for everything a subagent produces.

## 3. Agent catalog

| Agent ID | Mode | Primary responsibility | Write scope | Delegation |
| --- | --- | --- | --- | --- |
| `frontend-engineer` | subagent | UI implementation, client state, component tests | Frontend paths only | Cannot delegate |
| `backend-engineer` | subagent | APIs, domain logic, data, migrations, integrations | Backend paths only | Cannot delegate |
| `ui-ux-designer` | subagent | Research, IA, flows, visual specs, design tokens | Design docs/artifacts only | Cannot delegate |
| `qa-engineer` | subagent | Test strategy, e2e, acceptance, release gate | QA test paths only | Cannot delegate |
| `security-reviewer` | subagent | Read-only security review | None | Cannot delegate |

The exact path list is in `AGENTS.md` §6 and enforced by `.opencode/agents/*.md` permissions.

## 4. Before delegating

The coordinator must confirm:

1. The task is approved and inside the current phase.
2. The task does not require a Director decision that is still open.
3. The objective and acceptance criteria are testable.
4. Required design specifications, API contracts or content exist.
5. The write set is explicit and does not overlap another in-flight task.
6. The agent's permissions allow every required path.
7. Required test and verification commands are known or can be discovered safely.

If any item fails, do not delegate. Clarify, decide or escalate first.

## 5. Task brief template

Every delegation prompt must contain the following. Do not rely on the subagent inferring context; it starts with fresh context.

```markdown
## Task brief

**Task ID:** T-<phase>-<number>
**Title:**
**Owner:** <agent id>
**Phase / milestone:**
**Priority:** critical | high | normal | low
**Status on assignment:** ready

### Objective
<One paragraph. What outcome is required and why.>

### Context
<Relevant product, architecture, design or contract decisions. Link to docs and files.>

### Allowed write paths
- <exact path or glob>
- <exact path or glob>

### Forbidden write paths
- <paths owned by other agents or coordinator>
- Root config, lockfiles, governance files, secrets

### Inputs to read
- AGENTS.md
- docs/agent-workflow.md
- docs/architecture.md
- <design spec / API contract / source files>

### Acceptance criteria
- [ ] <observable, testable outcome>
- [ ] <observable, testable outcome>

### Required tests and checks
- <unit/integration/e2e/a11y/build commands or expectations>
- Evidence required: <test output, screenshots, report>

### Deliverable format
- Summary
- Files changed
- Tests run and results
- Acceptance criteria check
- Risks / limitations
- Open questions
- Recommended next action

### Boundaries and stop conditions
- Do not edit outside allowed paths.
- Do not launch subagents.
- Do not push, deploy, publish or delete without approval.
- Stop and report if <ambiguity/contract gap/dependency>.
```

A task brief is a contract. Changing scope mid-task requires an updated brief and coordinator approval.

## 6. Parallel execution

### 6.1 Allowed parallelism

Run tasks concurrently only when all are true:

- Write sets are disjoint.
- Neither task depends on the other's unmerged output.
- Shared contracts are already frozen.
- Each task has its own acceptance criteria and test plan.
- The coordinator can review both without sequencing conflicts.

### 6.2 Typical safe combinations

| Combination | Safe? | Condition |
| --- | --- | --- |
| Frontend UI + backend API | Yes | Contract frozen; disjoint paths |
| UI/UX design research + QA test strategy | Yes | Separate docs/test paths |
| Frontend unit tests + backend integration tests | Yes | Disjoint test paths |
| Two frontend tasks touching the same component | No | Serialize or split ownership |
| Backend schema change + frontend consuming new field | No | Contract and migration must land first |
| Security review + implementation | Usually | Review a frozen commit or snapshot; re-review after fixes |
| QA e2e + frontend refactor | No | Test target is moving |

### 6.3 Shared files

Root config, lockfiles, shared contracts, `AGENTS.md`, `.opencode/**` and governance docs are coordinator-owned. If two tasks need them, serialize. An agent must request the change rather than edit around the boundary.

### 6.4 Large or overlapping changes

For large refactors that cannot be split cleanly:

1. Define a single owner and a single write set.
2. If isolation is needed, use a separate git worktree.
3. The coordinator merges deliberately and runs the full gate afterward.
4. Never merge overlapping edits without inspecting the combined diff.

## 7. Execution protocol

### Step 1 — Intake

Capture the request, requester, desired outcome and constraints. Identify whether it is product discovery, design, implementation, verification or security review.

### Step 2 — Classify

- **Discovery:** answer an open question; no code.
- **Design:** produce a spec; no code.
- **Implementation:** change code/tests within one ownership zone.
- **Verification:** test an integrated result; no production edits.
- **Security:** read-only review; no edits or shell.

### Step 3 — Freeze inputs

Confirm the design spec, API contract, content or architecture decision the task depends on. If the input is missing, stop.

### Step 4 — Assign ownership

Record the task ID, owner, allowed paths, forbidden paths and dependencies. Check against every in-flight task.

### Step 5 — Launch

Send the full task brief to exactly one subagent. For independent tasks, launch them in parallel. Do not launch two writers into the same write set.

### Step 6 — Monitor and unblock

A subagent runs in the background and reports when idle. The coordinator may:

- Answer a clarification with a follow-up brief.
- Stop a task that exceeds scope.
- Reassign after a blocked report.
- Request a narrower deliverable.

The coordinator must not silently edit a subagent's files while the task is running.

### Step 7 — Review

Use the review checklist in §9. Reject incomplete or unverified work with specific findings. Do not accept "should work" as evidence.

### Step 8 — Verify

Route integrated work to QA. Trigger security review when the change touches input handling, authentication, authorization, uploads, personal data, dependencies, configuration or deployment.

### Step 9 — Integrate

Accept the deliverable, update documentation, record decisions, and report to the Director. Do not push or deploy without approval.

## 8. Handoff report format

Every subagent returns:

```text
Task:
Owner:
Status: complete | blocked | partial

Summary:
<what changed and why>

Files changed:
- <path> — <change>

Tests run and results:
- <command> — <pass/fail, counts, relevant output>

Acceptance criteria check:
- [x] <criterion> — <evidence>
- [ ] <criterion> — <why not met>

Risks / limitations:
- <risk or limitation>

Open questions:
- <question for coordinator/Director>

Recommended next action:
<one concrete next step>
```

Rules:
- Report only what actually happened.
- Include failing checks, not just passing ones.
- Separate verified facts from assumptions.
- Link to files and line references for defects.
- Never include secret values.

## 9. Coordinator review checklist

### Scope and ownership

- [ ] Only allowed paths were modified.
- [ ] No governance, root config or shared contract file was touched without assignment.
- [ ] No unrelated refactor or feature was added.
- [ ] No dependency was added without approval.

### Correctness

- [ ] Acceptance criteria are actually met.
- [ ] Edge cases, empty states and error states are handled.
- [ ] API contracts and design specs are respected.
- [ ] No obvious regression in adjacent behavior.

### Quality

- [ ] Tests are meaningful, not tautological.
- [ ] Lint, type-check, tests and build pass as applicable.
- [ ] Accessibility semantics and keyboard behavior are covered.
- [ ] Performance impact is acceptable.
- [ ] Error messages are useful and do not leak internals.

### Security and privacy

- [ ] Input is validated at the boundary.
- [ ] Authorization is enforced server-side.
- [ ] No secret, token or personal data is exposed.
- [ ] Logging is appropriate and redacted.
- [ ] New dependency or integration has been reviewed.

### Documentation

- [ ] Affected docs are updated.
- [ ] Decisions and open questions are recorded.
- [ ] The handoff report is complete.

## 10. Quality gates

### Gate 1 — Engineering self-check

Owner runs format, lint, type-check, tests and build. Unit tests cover new logic. Component behavior is tested for UI changes.

### Gate 2 — Coordinator review

Coordinator reviews the diff, scope, boundaries and evidence. Returns specific findings if not acceptable.

### Gate 3 — QA verification

QA verifies acceptance criteria on the integrated result, runs regression and critical-path tests, and issues a release recommendation.

### Gate 4 — Security review

Required when a change touches authentication, authorization, user input, file upload, personal data, secrets, dependencies, headers, CORS, cookies, rate limiting, deployment or third-party integrations.

### Gate 5 — Director approval

Required for architecture, scope, budget, deployment, push, deletion and security risk acceptance.

No agent may waive a gate. The coordinator may accept a documented technical exception; only the Director may accept product, legal or security risk.

## 11. Escalation

Escalate to the coordinator when:

- A requirement is missing or contradictory.
- A file outside the ownership zone must change.
- A dependency or architectural change is needed.
- Tests cannot run or fail for environmental reasons.
- A security or privacy concern appears.
- The task cannot be completed within the brief.

Escalate to the Director when:

- A product, audience, content or brand decision is needed.
- Architecture, stack or hosting must be chosen or changed.
- Personal data handling or retention changes.
- A critical/high security risk needs acceptance.
- Push, deployment, publishing or deletion is requested.
- Scope, timeline or budget changes.

## 12. Prohibited actions

All agents must not:

- Push to GitHub, deploy, publish or change infrastructure without explicit approval.
- Delete project files without approval.
- Modify another agent's owned files while a task is running.
- Launch subagents (subagents only; the coordinator may delegate).
- Invent product requirements, content, metrics or testimonials.
- Commit secrets or personal data.
- Disable tests, validation or authorization to make a task pass.
- Claim unverified work as complete.
- Make architecture decisions reserved for the Director.

## 13. Invocation examples

Natural-language delegation from the coordinator:

```text
Use the frontend-engineer subagent to implement the approved project card
component. Follow the task brief T-4-03. Write only inside src/components and
src/features. Do not touch the API route or design docs.
```

```text
Use the ui-ux-designer subagent to produce the project detail page
specification. Research is allowed; do not write application code. Record
assumptions and open questions.
```

```text
Use the qa-engineer subagent to verify the contact form acceptance criteria on
the integrated build. Do not edit production code; report defects only.
```

```text
Use the security-reviewer subagent to review the contact endpoint for input
validation, rate limiting and data exposure. Read-only; no shell commands.
```

## 14. Configuration and verification

### Files

- Project config: `.opencode/opencode.json`
- Agent profiles: `.opencode/agents/*.md`
- Universal rules: `AGENTS.md`

### Reload

```sh
opencode reload
```

OpenCode reloads agents and config on save; `/reload` forces a full reload. A restart is not required for config changes.

### Verify discovery

```sh
opencode api agent.list --param "location[directory]=<absolute-project-path>"
```

Use the operation ID (`agent.list`). The CLI does not apply `--param` when the raw path form (`get /api/agent`) is used; it silently falls back to the server's default location.

On this Windows machine, if PowerShell blocks `.ps1` shims:

```powershell
& "$env:APPDATA\npm\opencode.cmd" api agent.list --param "location[directory]=C:\Users\HP 840 G7\Documents\peace-portfolio"
```

Confirm each expected agent ID appears with `"mode": "subagent"` and the intended permission rules. Immediately after a reload, the location may briefly serve stale agent data; retry after a moment if expected agents are missing.

### Troubleshooting

| Symptom | Check |
| --- | --- |
| Agent not listed | File is in `.opencode/agents/`, extension `.md`, valid YAML frontmatter, `mode: subagent`; run `opencode reload` |
| Agent cannot edit an allowed path | Permission glob mismatch; inspect merged rules and update the profile |
| Agent can edit too much | `edit "*" deny` must precede allow rules; last matching rule wins |
| Subagent tries to delegate | `subagent "*" deny` in its profile; `subagent_depth` is `1` |
| Coordinator cannot launch an agent | Check `agents.build.permissions` in `.opencode/opencode.json` |
| Permission prompt appears for push/deploy | Expected; ask the Director for explicit approval |

## 15. Known limitations

- Subagents have fresh context and do not share memory. The task brief must be self-contained.
- Subagent reports arrive when the child goes idle; the coordinator must not assume instant completion.
- Subagents inherit the parent session model unless a model is configured. Model selection for each role is an open decision.
- Permission rules match path/command patterns; they are a safety boundary, not a substitute for review.
- Concurrent edits are prevented by ownership rules, not by automatic merging. The coordinator must enforce disjoint write sets.
- Design and QA tooling (visual regression, screen readers, cross-browser devices) is not installed yet. Availability must be verified before those gates are promised.

## 16. Continuous improvement

After each phase, the coordinator reviews:

- Which ownership boundaries caused friction.
- Which briefs were ambiguous.
- Which gates caught real defects.
- Which checks were missing.
- Whether permissions should be tightened or clarified.

Update this document, `AGENTS.md` and agent profiles through the change-control process. Do not silently drift from the documented workflow.

## 17. Change log

| Version | Date | Change |
| --- | --- | --- |
| 0.1.0 | 2026-12-02 | Initial workflow created during Phase 0 |
