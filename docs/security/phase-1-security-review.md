# Phase 1 Security Review — Peace Portfolio

| Field | Value |
| --- | --- |
| Status | Design-stage review complete — approve direction with conditions |
| Owner | security-reviewer (read-only subagent) |
| Persisted by | Primary OpenCode agent (security reviewer cannot write files) |
| Date | 2026-12-02 |
| Scope | Proposed public portfolio and contact form; no application code exists |
| Verdict | Approve direction with conditions |

> Review timing note: the security reviewer started before the specialist Phase 1 documents were written, so it reviewed `AGENTS.md`, `docs/architecture.md`, `docs/project-plan.md`, `docs/agent-workflow.md`, and the agent configuration. The coordinator requested a delta re-review after the design, frontend, backend, QA, and product documents were complete. This file records the original review; the delta review is recorded separately if performed.

---

**Task:** Phase 1 security review — proposed public portfolio and contact form (read-only)
**Owner:** security-reviewer (subagent)
**Status:** complete — design-stage review; no application code exists

## 1. Scope and assumptions

**Reviewed**
- `AGENTS.md`
- `docs/agent-workflow.md`
- `docs/architecture.md` (DRAFT — NOT APPROVED, lines 5–13)
- `docs/project-plan.md`
- `.opencode/agents/security-reviewer.md`
- `.opencode/opencode.json`
- Repository tree

**Not present / not reviewed**
- No Phase 1 documents existed under `docs/design`, `docs/frontend`, `docs/backend` or `docs/qa` at review time.
- No application code, package manifests, lockfiles, environment files, design specifications, API contracts, tests, CI/CD or deployment configuration exist.
- No source code, dependencies, hosting, DNS, email provider, CMS, admin/authentication or analytics configuration was available.
- No scanners, dependency audits, header checks or DNS checks were run. No shell commands were executed. No files were changed.

**Assumptions**
- The portfolio is a public, unauthenticated site with one public write endpoint (`/api/contact`) and no admin unless R5/R9 approve one.
- The Director is the sole operator and recipient of contact messages.
- The five linked GitHub repositories are public and owned by the Director's account; their URLs were not supplied, so link integrity was not verified.
- The contact details in the task brief are personal data. Values are withheld here and referenced only generically.
- Architecture Option A/B/C is not chosen; findings are stack-agnostic design requirements.

**Conflict / limitation note**
- The brief proposes a contact form with name, email, subject and message. `architecture.md:216` models `ContactMessage` with `name, email, message, createdAt, status, consent` — no `subject`. This is a contract inconsistency, recorded as L-01.
- This review does not authorize implementation. `AGENTS.md` §2 still requires Director architecture approval and explicit build authorization.

## 2. Threat model summary

### Assets
| Asset | Why it matters |
|---|---|
| Director's personal contact data (phone, personal email, social accounts) | Harassment, doxxing, social engineering, account recovery abuse |
| Inbound sender PII (name, email, message) | Privacy/legal exposure; stored in inbox, logs or DB |
| Email sending capability and domain reputation | Spam relay, phishing, provider suspension, deliverability |
| Provider API keys, deployment tokens, environment secrets | Sending email, altering site, cost abuse |
| Site content and availability | Brand trust, SEO, visitor confidence |
| GitHub/LinkedIn accounts and linked repositories | Link hijack, malicious content, reputation |
| Build pipeline and dependencies | Supply-chain compromise |
| DNS/domain and email authentication records | Domain impersonation and phishing |

### Actors
- Opportunistic scanners and spam bots
- SEO/backlink and email-harvesting bots
- Phishing/impersonation attackers targeting visitors or the Director
- Harassers, stalkers, doxxers
- Supply-chain attackers (npm packages, GitHub Actions, providers)
- Compromised email/hosting/DNS provider or account
- Curious visitors, researchers, AI crawlers
- Insider/misconfiguration by Director or agents

### Trust boundaries
1. Internet → edge/CDN (untrusted traffic)
2. Browser → contact API (untrusted input crosses into server)
3. Contact API → email provider (external processor)
4. Email provider → Director inbox (untrusted content)
5. Contact API → datastore (if approved)
6. Browser → CAPTCHA/analytics/font/CDN providers
7. Build/CI → hosting (supply chain)
8. Site → external links (GitHub, LinkedIn, `mailto:`, `tel:`)
9. Admin/CMS → content (only if approved)
10. DNS/domain → email authentication

### Data flow
```text
Visitor browser
  ├─ GET contact page ──▶ edge/CDN ──▶ HTML + optional third-party scripts
  └─ POST /api/contact ─▶ edge/WAF ─▶ validation ─▶ spam/rate checks
                                      ├─▶ email provider API ─▶ Director inbox
                                      ├─▶ optional DB (ContactMessage)
                                      └─▶ logs / analytics / error tracker
Provider webhooks (bounce/complaint) ─▶ API (if used)
Visitor clicks external link ─▶ GitHub / LinkedIn / mail client / phone handler
CI/CD ─▶ install deps ─▶ build ─▶ deploy with secrets
```

### Likely abuse cases
- Flood `/api/contact` to exhaust provider quota, bury real messages, or cause cost/DoS.
- Inject CRLF or extra recipients through `subject`, `name`, `email` or `Reply-To`; turn the form into a relay.
- Use the form to send phishing or spam from the portfolio domain, especially via auto-replies.
- Inject HTML/links into the notification email to phish the Director.
- Scrape public email/phone and use them for spam, harassment or social engineering.
- Impersonate the portfolio domain to phish visitors.
- Compromise the email/hosting/GitHub account and abuse trust.
- Use preview deployments to send real email or expose secrets.
- XSS via reflected form values, URL parameters or unsanitized CMS content.
- CSRF/cross-site posting to amplify spam; rate-limit bypass via spoofed `X-Forwarded-For`.
- Capture form data through analytics/session replay or error trackers.
- Reverse tabnabbing or open redirect via external links/return URLs.
- Hijack a linked GitHub repo/account or exploit a compromised dependency/action.

## 3. Findings

**Status legend**
- **Confirmed** — the gap or inconsistency is present in the reviewed documents.
- **Theoretical** — risk depends on an implementation choice not yet made; no code exists to verify.
- **No confirmed exploitable vulnerability exists** because there is no application code, configuration or deployment to test.

### Critical
None confirmed. There is no implemented attack surface yet.

### High

#### H-01 — Public personal mobile number and personal email create harassment and social-engineering risk
**Evidence:** Task brief contact block (values withheld); `architecture.md:331` (R16 legal pages); `AGENTS.md:162` (personal-data approval gate). No design document specifies aliasing, masking, consent or removal.
**Status:** Confirmed design risk; not a code vulnerability.
**Impact:** Automated harvesting, spam, phishing, harassment, SIM-swap/social-engineering, doxxing, permanent copies in search caches/archives, and correlation with other accounts. A public mobile number is the highest-risk item because it enables voice/SMS/WhatsApp abuse and is difficult to rotate. Publishing the personal Gmail address also exposes the account identity used for recovery and other services.
**Likelihood:** High once indexed or scraped.
**Remediation:** Remove the personal mobile number from public pages. Publish a role alias on the portfolio domain (for example `contact@` or `hello@`) that forwards to the personal inbox; keep the personal Gmail private. If a phone number is a hard requirement, use a separate business/VoIP number, publish only after documented Director risk acceptance, and never use the personal number for account recovery or 2FA. Do not add WhatsApp links. Audit GitHub/LinkedIn profiles for the same data. Add a privacy notice at the point of collection.
**Verification:** Render the site and inspect HTML, metadata and JSON-LD for the personal address/number; confirm alias forwarding; confirm no phone number in Open Graph or structured data; request search-engine cache removal if previously published.

#### H-02 — `/api/contact` anti-abuse design is unspecified
**Evidence:** `architecture.md:228` requires "validation, rate limit, spam control, approved delivery destination"; `architecture.md:242` says "Add rate limiting and spam controls"; `project-plan.md:159` lists the contact workflow without security acceptance criteria. No thresholds, trusted-IP model, CAPTCHA policy, alerting or kill switch are defined.
**Status:** Confirmed documentation gap; exploit theoretical until implemented.
**Impact:** Spam floods, provider quota exhaustion/cost, real messages buried, domain-reputation damage, denial of service, and email bombing if auto-replies are added.
**Likelihood:** High for any public form.
**Remediation:** Write a contact-security ADR before implementation. Specify field schema and limits, body-size cap, trusted client-IP source, per-IP/per-email/global rate limits, `429` + `Retry-After`, honeypot, signed time trap, provider spam filtering, CAPTCHA escalation, no auto-reply, idempotency, alerting, a disable/kill switch, and a fallback contact alias.
**Verification:** Integration tests for `429`, oversize body, invalid fields and honeypot; multi-instance test proving limits are shared; provider quota alert test; manual abuse simulation.

#### H-03 — Email header injection and relay abuse if notification email is built from user input
**Evidence:** Brief requires `name`, `email`, `subject`, `message`; `architecture.md:228` says only "validation". No email-construction contract exists. If implementation concatenates user input into `To`, `From`, `Subject`, `Reply-To` or raw SMTP headers, CRLF injection and recipient injection are possible (CWE-93, CWE-441).
**Status:** Theoretical; high if naive SMTP/header concatenation is used, low if a provider SDK receives structured JSON and the recipient is fixed.
**Impact:** Spam/phishing sent from the portfolio domain, domain blocklisting, relay abuse, impersonation, delivery to unintended recipients.
**Likelihood:** Medium — a common implementation mistake, especially with raw SMTP or `mail()`-style APIs.
**Remediation:** Never accept recipient or `From` from the user. Use a transactional provider SDK with structured fields. Fix `To` to the Director's alias, `From` to a verified domain address, and `Reply-To` to one strictly validated visitor address. Prefer a fixed subject enum or a short sanitized subject. Reject CR/LF/NUL in all fields; enforce maximum lengths; use a strict email parser; send plain text or fully escaped HTML; no user HTML; no attachments.
**Verification:** Unit tests with `\r\nBcc:`, `%0a`, multiple addresses, display-name injection and very long strings; inspect generated MIME; confirm provider acceptance/rejection; confirm SPF/DKIM pass.

#### H-04 — No SPF/DKIM/DMARC plan for the portfolio domain
**Evidence:** `architecture.md:236–246` lists web security headers but no email authentication. R6/R7 are unresolved (`architecture.md:321–322`). No DNS configuration exists.
**Status:** Confirmed gap.
**Impact:** Visitors and recruiters can be phished using the portfolio domain; legitimate contact notifications may land in spam; domain reputation can be damaged; no visibility into forgery.
**Likelihood:** Medium; impersonation is opportunistic and increases with site visibility.
**Remediation:** Before launch, configure SPF authorizing only the sending provider (`-all`, under 10 DNS lookups), DKIM signing (2048-bit, aligned), and DMARC (`p=none` with `rua` monitoring first, then `p=quarantine`/`p=reject`, `sp=reject`, strict alignment). Use a dedicated sending subdomain if the provider recommends it. Monitor DMARC aggregate reports. Publish a security contact. Ensure the visible `From` domain aligns.
**Verification:** DNS checks for SPF, DKIM selector and DMARC; send tests to Gmail/Outlook and inspect `Authentication-Results`; confirm DMARC reports arrive; confirm an unauthorized sender fails DMARC.

#### H-05 — Contact-message PII, logging and retention are undefined
**Evidence:** `architecture.md:216` stores `name, email, message, consent` but defines no retention; `architecture.md:322` (R7) is unresolved and recommends "no storage unless explicitly needed"; `architecture.md:243–244` says redact personal data and define retention. No privacy notice or data map exists.
**Status:** Confirmed gap.
**Impact:** Third-party sender PII stored indefinitely in a database, mailbox or logs; breach exposure; inability to honor access/deletion requests; legal non-compliance (NDPA/GDPR); sensitive message content captured by error trackers or analytics.
**Likelihood:** Medium-high if defaults are used.
**Remediation:** Default to no database storage; email-only delivery with a documented mailbox retention period. If storage is required, minimize fields, encrypt at rest, restrict access, add TTL/auto-delete, record consent version, provide a privacy notice at collection, document the lawful basis, sign processor DPAs, and define access/deletion procedures. Never log message bodies, email addresses or IPs beyond a short abuse-triage window; redact error-tracker payloads. Define retention for rate-limit logs (for example 24–72 hours) and hash IPs where possible.
**Verification:** Review schema/migrations for TTL; inspect log samples for PII; test the deletion job; confirm the privacy notice is linked; confirm the DPA list is complete; test a data-subject request.

### Medium

| ID | Finding | Evidence / status | Impact & likelihood | Remediation | Verification |
|---|---|---|---|---|---|
| M-01 | Preview/staging environments can send real email or expose secrets | `architecture.md:272–279` requires preview/prod separation but not email-key isolation, preview auth or `noindex`; **confirmed gap** | Spam from production domain, secret exposure, indexed previews, abuse of preview form; **medium** | Separate provider keys and destinations per environment; disable sending in preview or route to a test inbox; protect preview URLs with auth; `X-Robots-Tag: noindex`; no production secrets in preview | Deploy preview, submit form, confirm no production send; inspect headers; verify env scoping; secret scan |
| M-02 | Analytics/session replay can capture contact-form PII | R12 unresolved (`architecture.md:327`); `architecture.md:245` only says privacy-friendly analytics; **confirmed gap** | Session replay/autocapture may record name, email, message, IP and keystrokes; third-party leakage; consent violations; **medium-high** | Prohibit session replay on the contact page or mask all form inputs; no autocapture of form fields; no PII in event properties/URLs; privacy-friendly analytics; consent gating; DPA; document data flows | Inspect network requests on the contact page; confirm no field values sent; review analytics config; test consent |
| M-03 | Security-header/CSP baseline is incomplete | `architecture.md:239` lists CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` but omits `form-action`, `frame-ancestors`, `base-uri`, `object-src`, nonce strategy and COOP/CORP; **confirmed gap** | Weaker XSS containment; form hijacking to an attacker origin; clickjacking; base-tag injection; **medium** | Define full CSP with nonces: `default-src 'self'`, `script-src` nonce, `form-action 'self'`, `frame-ancestors 'none'`, `base-uri 'none'`, `object-src 'none'`, `connect-src`/`frame-src` restricted to approved providers; HSTS after subdomain readiness; COOP/CORP; test in report-only first | Header scan; CSP evaluator; browser console; confirm cross-origin form submission is blocked |
| M-04 | CSRF/CORS/Origin policy is undefined | `architecture.md:228` and `:240`; no CORS/CSRF policy; admin not approved; **confirmed gap** | Cross-site posting can amplify spam; if admin/CMS is added, CSRF could change content; wildcard CORS with credentials could leak data; **medium** | Same-origin only; validate `Origin`/`Referer`; require JSON content type; no wildcard CORS; if admin, CSRF tokens + `SameSite` cookies + re-authentication. Do not rely on CSRF tokens as bot defense | Cross-origin POST test rejected; CORS preflight test; admin CSRF test if applicable |
| M-05 | Error handling and log hygiene are unspecified | `architecture.md:243`; `agent-workflow.md:272` requires no internal leakage; no error contract; **confirmed gap** | Stack traces, provider errors or secret fragments exposed; log injection; PII in logs; **medium** | Generic client errors + correlation ID; structured server logs; redact secrets/PII; encode log values; remove `X-Powered-By`; custom error pages; test 404/500 | Force 500/provider failure; inspect response and logs; fuzz newlines in fields |
| M-06 | XSS/output-encoding risk for CMS content and reflected values | No code; React escapes by default (`architecture.md:72`), but CMS/MDX may use raw HTML and success pages may reflect values; **theoretical** | Stored/reflected XSS if `dangerouslySetInnerHTML`, unsanitized markdown or URL-param reflection is used; admin compromise if admin is added; **medium** | Avoid raw HTML; sanitize CMS markdown with an allowlist (`rehype-sanitize`/DOMPurify); never render user messages as HTML; encode URL parameters; CSP as defense-in-depth | XSS payloads in form/URL/CMS; DOM inspection; CSP report; sanitizer unit tests |
| M-07 | CAPTCHA choice has unresolved privacy and accessibility implications | Brief requires spam protection; R12/R17 unresolved (`architecture.md:327–332`); **confirmed open decision** | Third-party script sends visitor IP/browser data; consent/DPA issues; CAPTCHA can block disabled users; visual-only challenges; **medium** | Prefer honeypot + time trap + rate limit first; use CAPTCHA only as escalation; choose a provider with accessibility support and documented processing; load only on interaction; disclose in the privacy notice; provide an accessible alternative/fallback contact; test with screen reader and keyboard | Accessibility test; network inspection; privacy-notice review; DPA |
| M-08 | External-link handling and link integrity are unspecified | Brief: five GitHub repo cards plus GitHub/LinkedIn/`mailto:`/`tel:` links; no link policy; URLs not supplied; **confirmed gap** | Reverse tabnabbing on legacy browsers; referrer leakage; phishing via compromised GitHub account/repo transfer; link rot; open redirect if a return URL is used; **medium** | Add `rel="noopener noreferrer"` to all `target="_blank"` links (or use same-tab); allowlist `https`/`mailto`/`tel`; validate hrefs at build; use canonical URLs; strip tracking params; enable 2FA on GitHub/LinkedIn; monitor repos; run a link checker; no `?redirect=`; hard-code the success route; ensure visible text matches destination | HTML inspection; link checker; tabnabbing test; redirect-parameter fuzz; GitHub 2FA check |
| M-09 | Rate-limit bypass and token-caching risks are unaddressed | `architecture.md:242` requires rate limiting but defines no trusted-IP model or token storage; **confirmed gap** | Spoofed `X-Forwarded-For`, IPv6 rotation, in-memory counters resetting across instances, shared CDN-cached CSRF/time-trap tokens; **medium** | Trust only the platform-provided client IP; document the proxy chain; use IPv6 `/64` buckets; use a distributed store; add a global cap and provider quota; generate signed tokens per request with `Cache-Control: no-store`; do not rely on user-agent/fingerprint alone | Send spoofed XFF from an untrusted client; verify bucket; multi-instance test; IPv6 test; inspect cache headers |
| M-10 | Success state must reflect real delivery, not optimistic UI | Brief requires real success/error states and "no fake success"; `architecture.md:228`; **confirmed requirement, implementation risk theoretical** | Lost messages when the provider fails or times out; duplicate sends on retry; trust damage; **medium** | Show success only after provider `2xx` or durable queueing; use an idempotency key; define timeout/retry policy; show an error with a fallback alias; do not reflect user data; `noindex` the thank-you page. For honeypot hits, a generic bot response is an acceptable documented exception | Mock provider 500/timeout; e2e test; duplicate submit; inspect network |
| M-11 | Supply-chain controls are not defined | `architecture.md:246` says review dependencies; `project-plan.md:137–141`; no manifest/lockfile/CI; **confirmed gap** | Compromised dependency or GitHub Action; secret exfiltration; malicious install scripts; outdated packages; **medium** | Commit the lockfile and use `npm ci`/frozen lockfile; enable Dependabot/Renovate; run `npm audit`/OSV; pin Actions by full commit SHA; least-privilege `GITHUB_TOKEN`; no `pull_request_target` with secrets; enable secret scanning; generate an SBOM; review new dependencies and install scripts | CI config review; audit/OSV report; lockfile diff; Action SHA check; secret scan |
| M-12 | Email/hosting/GitHub provider account takeover and key scope are unaddressed | `architecture.md:241` says use environment variables/secret managers; no key-scope or MFA policy; **confirmed gap** | Attacker sends phishing from the domain, reads mail, exhausts quota, or alters the site; **medium** | Use a send-only scoped email key; separate keys per environment; require MFA/hardware keys on email, hosting, DNS and GitHub; store secrets in a manager; rotate; enable audit logs and volume alerts; avoid personal Gmail SMTP app passwords; use least-privilege deploy tokens | Key-scope review; MFA status; rotation drill; audit-log check; canary send |
| M-13 | Auto-reply/confirmation email could turn the form into an email-bombing vector | Brief does not require auto-reply; architecture does not mention it; **theoretical** | Attacker submits a victim's email; the form sends confirmations, causing email bombing/backscatter and reputation damage; **medium** | Do not auto-reply by default. If confirmation is required, use double opt-in, rate-limit per recipient, avoid user-controlled content in the email, and provide unsubscribe | Submit with a third-party email; confirm no send or a single opt-in; rate-limit test |
| M-14 | No incident-response/abuse runbook | `project-plan.md` Phase 6 ops; `AGENTS.md` escalation rules; no runbook; **confirmed gap** | Slow response to spam floods, provider compromise, domain impersonation or data breach; delayed legal notification; **medium** | Document runbooks for contact abuse, provider compromise, domain impersonation, data breach and outage; name contacts; define a kill switch, evidence preservation and notification timelines; run a tabletop exercise | Tabletop exercise; runbook review; alert test |
| M-15 | Public GitHub repos may expose the personal email in commit metadata | Five public repos linked; no repo audit in workspace; **theoretical/likely** | Personal email harvesting even if the site hides it; correlation; spam; **medium** | Set GitHub email privacy to the `noreply` address; rewrite history if needed; audit all linked repos for secrets/PII; enable secret scanning; enable 2FA | `git log --format='%ae'` per repo; GitHub profile email setting; secret-scan report |
| M-16 | Client bundle could leak server-side API keys | No stack; `architecture.md:72` proposes React; no env policy; **theoretical** | Provider key in client bundle enables spam/cost abuse; secret disclosure; **medium** | Use server-only modules (`server-only`), expose only genuinely public values (`NEXT_PUBLIC_`/`VITE_`), add a CI secret-pattern scan and bundle analyzer, rotate any leaked key, never put provider keys in client code | Build and grep the bundle for secret patterns; inspect source maps; secret scan |

### Low

| ID | Finding | Evidence / status | Impact | Remediation | Verification |
|---|---|---|---|---|---|
| L-01 | Contract drift: `subject` missing from `ContactMessage`; `consent` in model but not in proposed form; storage default conflicts with R7 | `architecture.md:216` vs brief; **confirmed inconsistency** | Implementation mismatch, missing privacy control, migration churn | Update the contract before build; use a subject enum; add a privacy notice/consent decision; decide storage explicitly | Contract review; schema diff |
| L-02 | Enumeration/timing leakage | Form is write-only; **theoretical** | Attackers could infer whether an email/message exists; low | Return generic success; do not check email existence; keep response timing broadly consistent | Response comparison; code review |
| L-03 | Log injection | Structured logging unspecified; **theoretical** | Forged log entries; low | Encode CR/LF and control characters; use structured JSON; validate log fields | Fuzz newlines; inspect logs |
| L-04 | Email obfuscation is not a security control | Public email proposal; **theoretical** | False sense of protection; accessibility/copy-paste harm; scrapers still harvest | Prefer a role alias and form-only path; if obfuscating, provide an accessible alternative; do not rely on `robots.txt` | Manual scraping test; accessibility check |
| L-05 | Link rot / broken external links | Five external repos; **theoretical** | Broken UX; outdated destinations; low | Scheduled link checker; redirect map; monitor repo availability | Link-check report |
| L-06 | `mailto:`/`tel:` handler behavior | Brief includes both; **theoretical** | Unexpected app launch; phone exposure; low | Avoid `target="_blank"` on these; encode values; remove the personal phone | Manual click test on desktop/mobile |
| L-07 | DNS/subdomain takeover | No DNS config; **theoretical** | Dangling DNS could be claimed; phishing; low-medium | Registrar lock, 2FA, DNSSEC, CAA; remove dangling records; monitor certificate transparency | DNS audit; takeover scan |
| L-08 | Honeypot/time-trap accessibility | Anti-spam design unspecified; **theoretical** | Hidden fields can trap screen readers/keyboards; time traps can reject slow users; low-medium | Honeypot: `aria-hidden="true"`, `tabindex="-1"`, `autocomplete="off"`, off-screen CSS; time trap: generous threshold, no hard block for slow users, handle bfcache restore; test with assistive tech | Keyboard/screen-reader test; slow-submit test |
| L-09 | Source maps/build metadata exposure | No build config; **theoretical** | Source disclosure; low | Disable public source maps or restrict them; ensure no secrets in build metadata | Build inspection |
| L-10 | Open redirect via return URL | No redirect design; **theoretical** | Phishing via trusted domain; low | No `returnTo`/`redirect` parameters; hard-code the success route; allowlist if ever added | Redirect fuzz |

### Informational
- **I-01 — Review is design-stage only.** No Phase 1 design docs or code existed. A full Gate 4 security review with code, configuration and test evidence is required before launch (`agent-workflow.md:302–304`).
- **I-02 — Jurisdiction/legal review needed.** The supplied mobile number format is consistent with a Nigerian line; confirm jurisdiction. NDPA 2023 and, if EU/UK visitors are targeted, GDPR may apply. Legal review is required for privacy notice, lawful basis, processor DPAs, cross-border transfer and breach notification. This report is not legal advice.
- **I-03 — No active testing performed.** No scanners, dependency audits, header checks or DNS checks were run. Proposed commands are listed in §9 and require coordinator approval and shell permissions.
- **Positive observations:** The architecture already names validation, parameterized queries, least privilege, security headers, secret-free source, rate limiting, redaction and retention (`architecture.md:236–246`). The security-reviewer profile correctly denies edit, shell and subagent actions (`.opencode/agents/security-reviewer.md:5–17`). No secrets were found in the reviewed files.

## 4. Personal-information exposure assessment

| Data item | Proposed exposure | Risk | Recommendation |
|---|---|---|---|
| Personal mobile number | Public `tel:` link | High — spam, harassment, SIM-swap/social engineering, doxxing, permanence | Remove. If required, use a separate business/VoIP number and document Director risk acceptance. Never use it for account recovery/2FA |
| Personal Gmail address | Public `mailto:` link | High — scraping, phishing, account correlation | Do not publish. Use a role alias on the portfolio domain that forwards to the personal inbox; rotate if abused |
| GitHub profile/repos | Public links | Medium — account takeover, repo transfer, commit-email leakage | Enable 2FA, set `noreply` commit email, audit repos/history for secrets and PII, monitor links |
| LinkedIn profile | Public link | Low-medium — scraping, tracking parameters | Use canonical URL, strip tracking, audit profile for personal contact data |
| Contact-form data | Name, email, subject, message | High — third-party PII; retention/logging exposure | Minimize, publish a privacy notice, define retention, no body logging, restrict access, honor deletion |
| Analytics data | Undecided (R12) | Medium — IP/behavior leakage; session replay | Prefer privacy-friendly analytics or none; no session replay on the contact page; consent if required |

**Trade-offs**
- **Public details:** Maximum accessibility and recruiter convenience, but scraped, abused and effectively permanent.
- **Form-only contact:** More control and privacy, but adds friction, excludes no-JS users, can feel less trustworthy, and still needs spam controls.
- **Obfuscation:** Mild resistance to naive scrapers, but not a security control, harms accessibility and copy-paste, and creates a false sense of protection.

**Recommendation:** Form as the primary path; publish a role alias email if a public address is required; do not publish the personal mobile number. If the Director insists on a public phone, use a business line and record explicit risk acceptance. Do not rely on obfuscation.

## 5. Spam and abuse assessment

**Layered controls (recommended order)**
1. **Edge/WAF:** body-size limit, bot score, coarse rate limit.
2. **Form traps:** honeypot field + signed time trap. Privacy-friendly and cheap.
3. **Server validation:** strict schema, length caps, control-character rejection, content-type check.
4. **Rate limiting:** per IP, per normalized email, per session (if any) and global; distributed store; `429` + `Retry-After`; IPv6 `/64` bucketing.
5. **Provider filtering:** transactional provider spam scoring, suppression lists, bounce/complaint handling.
6. **CAPTCHA escalation:** only after suspicious behavior; server-side verification; do not trust client-side success.
7. **Monitoring/response:** alert on volume spikes, quota usage, error rates; blocklist; kill switch; fallback alias.

**CAPTCHA privacy/accessibility**
- Third-party CAPTCHA sends visitor IP/browser data to the provider; disclose it, sign a DPA, and consider consent obligations.
- Prefer a provider with documented accessibility support; provide an alternative/fallback contact; test with screen reader and keyboard.
- Do not make CAPTCHA the only control; it is not a substitute for rate limiting.

**No fake success**
- For legitimate submissions, show success only after the provider accepts the message or it is durably queued. Do not mask provider failure.
- For honeypot hits, a generic success response is a defensible anti-bot measure; document it as an exception so it is not confused with faking success for real users.

**Rate-limit bypass**
- Do not trust arbitrary `X-Forwarded-For`; use the platform-provided client IP and document the trusted proxy chain.
- Use a shared store, not in-memory counters, on serverless/multi-instance hosting.
- Normalize IPv6 to a `/64` bucket; add a global cap and provider spend alerts.
- Normalize plus-addressing/Gmail dots carefully; do not over-block legitimate aliases.

**Enumeration**
- The form is write-only; do not reveal whether an email is already known. Use generic success and broadly consistent timing.

**Email bombing**
- Do not add visitor auto-replies by default. If confirmations are required, use double opt-in and per-recipient rate limits.

## 6. External-link assessment

| Link type | Risk | Control |
|---|---|---|
| Five GitHub repo cards | Repo/account takeover, repo transfer, link rot, malicious content | `rel="noopener noreferrer"`; canonical URLs; 2FA; audit repos/history; scheduled link checker; monitor ownership |
| GitHub profile | Account takeover, commit-email leakage | 2FA; `noreply` commit email; audit public profile |
| LinkedIn profile | Scraping, tracking parameters, account takeover | Canonical URL; strip `?trk=`; 2FA; audit profile data |
| `mailto:` | Address harvesting, header injection if user input is placed in the href | Static subject; no user-controlled values; role alias |
| `tel:` | Personal number exposure, accidental dialing | Remove personal number; use business line only if approved |
| Any future `returnTo`/`redirect` | Open redirect/phishing | No redirect parameters; hard-code success route; allowlist if unavoidable |

**Tabnabbing:** Modern browsers imply `noopener` for `target="_blank"`, but add `rel="noopener noreferrer"` explicitly for defense-in-depth and older clients. `noreferrer` also hides the referrer; accept the loss of referral analytics if privacy is the priority.

**Link verification:** Do not fetch user-supplied URLs at runtime (SSRF risk). Run a build-time or scheduled link checker against a static allowlist; handle GitHub rate limits; fail on unexpected redirects/domains.

**Untrusted destinations:** GitHub/LinkedIn links are controlled by the Director's accounts. Account compromise or repo transfer can turn a trusted link into a malicious destination. Enable 2FA, monitor, and keep a redirect map.

## 7. Required Director decisions

1. **R6 — Contact mechanism/provider:** form + transactional email provider, form service, or `mailto:` only. Select the provider and approve it as a data processor.
2. **R7 — Retention/storage:** no database storage vs stored messages with TTL; mailbox retention; log retention; deletion process.
3. **Public contact data:** remove the phone or accept the risk; personal email vs role alias; form-only vs public email.
4. **R12 — Analytics/consent:** none vs privacy-friendly analytics; explicitly prohibit session replay on the contact page.
5. **R13 — Hosting/domain/budget:** hosting provider, domain, sending domain/subdomain, TLS/DNS ownership.
6. **R16 — Legal pages:** privacy notice, cookie notice, accessibility statement; lawful basis and DSAR process.
7. **R17 — External integrations/data processors:** email provider, CAPTCHA, analytics, hosting; DPAs and cross-border transfer.
8. **Risk acceptance:** if the personal phone or personal email remains public, documented Director acceptance under `AGENTS.md:163`.
9. **Operational ownership:** MFA/recovery for email, hosting, DNS, GitHub and LinkedIn; incident-response owner and breach-notification process.
10. **R5/R9 — Admin/CMS:** if approved, a separate authentication/authorization/CSRF review is required before build.

## 8. Residual risks

- Spam will never be eliminated; layered controls will produce some false positives and false negatives.
- Email deliverability depends on provider reputation; DMARC enforcement can reject legitimate mail if misconfigured.
- CAPTCHA improves abuse resistance but introduces privacy/accessibility trade-offs and can block some users.
- Public GitHub/LinkedIn profiles and linked repos remain exposed to account takeover, repo transfer and scraping.
- Contact messages will reside in an email inbox or provider system; provider compromise and retention are residual risks.
- Legal compliance (NDPA/GDPR) is unresolved until jurisdiction, lawful basis, notices and DPAs are confirmed.
- A solo operator has limited monitoring/response capacity; alerting and a runbook are essential.
- Link rot and external repo changes are outside the site's control.
- If the static Option B is chosen, server-side rate limiting may be weaker; rely on edge/provider controls.
- No code exists yet; these risks may change once the stack and implementation are known.

## 9. Deferred verification commands (not run)

These require coordinator approval and shell permissions, and only make sense after the stack/domain exist:

```sh
npm audit --omit=dev            # or pnpm audit / yarn audit
npx osv-scanner --lockfile=./package-lock.json
npx gitleaks detect --source .
curl -sI https://<domain>       # inspect security headers
dig +short TXT <domain>         # SPF / DMARC
dig +short TXT <selector>._domainkey.<domain>
npx lychee --no-progress 'https://<domain>/**'
```

## 10. Verdict

**Approve direction with conditions.**

The proposed direction — a public portfolio with a real contact form, validation, spam protection and external project links — is reasonable and the architecture already names several correct controls. There is no implemented attack surface, so there are no confirmed exploitable vulnerabilities and no basis to block the proposal outright.

**Conditions precedent to build/launch**
1. Director decides R6, R7 and the public-contact-data policy (phone/email) before design freeze.
2. Remove the public personal mobile number; use a role alias for email; keep the personal Gmail private.
3. Write a contact-security ADR covering validation, field limits, fixed recipient/From, CRLF rejection, rate limits, trusted IP, honeypot, time trap, CAPTCHA escalation, no auto-reply, idempotency, alerting and kill switch.
4. Define SPF/DKIM/DMARC with monitored `rua` and `p=reject` before launch.
5. Define PII minimization, no body logging, retention, privacy notice, DPAs and deletion procedures.
6. Define CSP/security headers (`form-action`, `frame-ancestors`, `base-uri`, `object-src`), CORS/Origin policy, error handling, secret management, preview isolation and supply-chain controls.
7. Define the external-link policy (`rel`, scheme allowlist, link checker, 2FA, no open redirects).
8. Re-review the implemented contact endpoint at Gate 4 with code, configuration and test evidence. No launch with unresolved high findings without documented Director risk acceptance (`AGENTS.md:163`, `project-plan.md:186`).

This verdict approves the security direction only. It does not approve the stack, the architecture or the build phase.
