# Phase 1 — Contact Form Backend Architecture (Proposal)

| Field | Value |
| --- | --- |
| Status | **DRAFT — NOT APPROVED** |
| Phase | 1 — Architecture evaluation / planning |
| Owner | backend-engineer (subagent) |
| Last updated | 2026-12-02 |
| Scope | Contact form backend architecture recommendation only; no implementation |

> **Proposal only.** No application stack, provider, hosting, data retention policy, or contact workflow is approved by this document. Do not implement until the Director approves the architecture and explicitly opens the build phase. This document follows `AGENTS.md`, `docs/agent-workflow.md`, `docs/architecture.md`, and `docs/project-plan.md`.

## 1. Task summary

**Objective:** Recommend a backend/contact-delivery architecture for a Peace Portfolio contact form with required fields `name`, `email`, `subject`, and `message`, real validation/loading/success/error behavior, no fake success, no frontend secrets, and required spam protection.

**Known context (from brief):**
- Required fields: `name`, `email`, `subject`, `message`.
- Real validation, loading, success, and error states required; fake success prohibited.
- Business contact details provided for context: `peaceoigoga77@gmail.com`, `09160652443`, `https://github.com/onma77`, `https://www.linkedin.com/in/peace-oigoga-9b7ba3364/`.
- Architecture/stack not approved.
- No secrets/API keys in frontend code.
- Spam protection required.

**Non-goals:** No route handler, dependency install, package/config changes, provider account setup, deployment, or storage implementation.

## 2. Delivery options and trade-offs

| Option | How it works | Advantages | Trade-offs / risks | Fit for content-led portfolio |
| --- | --- | --- | --- | --- |
| **A. Transactional email API via server endpoint/serverless function (recommended)** | Browser submits to a same-origin server endpoint. Server validates, applies anti-spam/rate limits, and calls a transactional email provider API using a secret API key. | Secrets stay server-side; strong control over validation, errors, spam controls, observability, and response semantics; easy to swap provider behind adapter; supports verified sender/domain and reply-to; no mail server ops. | Requires server/runtime capability; provider account/config/domain verification; cost/limits; must handle delivery failures and abuse. | **Best fit.** Matches a content-led portfolio needing a small trusted backend boundary. |
| **B. Form backend service (Formspree/Getform/etc.)** | Browser posts directly to third-party form endpoint, or via lightweight proxy. Service handles inbox/storage/spam features depending on plan. | Fastest setup; minimal backend code; provider dashboard may include submissions/export/spam tools. | Less control over contract and error semantics; vendor lock-in; privacy/data processing concerns; client-exposed endpoint/config; plan limits; harder custom validation/idempotency; may store PII by default. | Acceptable for MVP if Director accepts third-party processing and limited control; weaker long-term fit. |
| **C. Direct SMTP from a server** | Server endpoint validates and sends mail through SMTP using provider credentials. | Standard protocol; portable across SMTP providers; can work with existing mail infrastructure. | Credential handling; more operational complexity than HTTP API; slower/failure modes harder to normalize; connection/TLS/cert issues; still needs anti-abuse; deliverability depends on SPF/DKIM/DMARC setup. | Viable if team already has SMTP ops maturity; usually second to transactional API. |
| **D. Self-hosted mail server** | Own mail transfer agent sends/receives mail directly. | Maximum control in theory. | **Usually not recommended.** High operational burden: DNS, SPF/DKIM/DMARC, PTR/rDNS, IP reputation, TLS, queue management, bounce handling, abuse prevention, monitoring, patching, blacklist recovery. Poor deliverability risk for low-volume portfolio. Security/compliance burden disproportionate. | Poor fit for a small portfolio. Avoid unless there is a strong, approved operational reason. |

### Evaluation summary

- **Best control/security/UX contract:** Option A.
- **Fastest no-backend MVP:** Option B, with explicit privacy/vendor trade-off acceptance.
- **Avoid:** Option D for this project scale.

## 3. Recommended architecture

### Recommendation

Use **Option A: transactional email API behind a same-origin server endpoint/serverless function**, implemented as a small backend adapter behind a stable contact contract.

**Why:** It keeps secrets and anti-spam decisions server-side, gives the frontend deterministic success/error responses, supports provider replacement, and fits all likely frontend deployment models (Next.js server route, Astro server endpoint/adapter, React+Vite with separate serverless/API). It avoids mail-server operations and avoids making a third-party form service the system of record by default.

### Request flow

```text
[User Browser]
  | 1. Fill form (name,email,subject,message + anti-spam fields)
  | 2. Client-side UX validation (non-authoritative)
  v
[Frontend Contact Form]
  | 3. POST /api/contact (JSON, same origin preferred)
  v
[Trusted Server Boundary: Contact Endpoint]
  | 4. Parse + schema validate + normalize
  | 5. Honeypot/time-trap checks
  | 6. Rate limit / abuse checks
  | 7. Optional CAPTCHA verification (server-side)
  | 8. Build sanitized email payload
  | 9. Call EmailProvider adapter (server secret)
  v
[Transactional Email Provider API]
  | 10. Accept/reject delivery request
  v
[Provider / Mail Infrastructure]
  | 11. Deliver to approved inbox
  v
[Portfolio Owner Inbox]
```

**Response flow:** Provider/API outcome -> server maps to stable API response -> frontend renders success or specific error state. The frontend must only show success after a `2xx` success response from the server contract.

### Trust boundaries

| Boundary | Trusted? | Responsibilities | Must not do |
| --- | --- | --- | --- |
| Browser / client | Untrusted | Collect input, basic UX validation, render states, send request | Hold secrets, decide delivery success, bypass server validation |
| Contact endpoint/serverless function | Trusted application boundary | Validate/normalize input, enforce spam/rate limits, secrets, logging redaction, provider calls, response mapping | Trust client data, expose secrets/stack traces, log raw PII unnecessarily |
| Email provider | Third-party processor | Accept API request, send email, provide delivery/webhook signals depending on plan | Become hidden source of truth without Director-approved data terms |
| Owner inbox/mailbox provider | External recipient system | Receive notification | Expose mailbox credentials to app |

### What remains server-side

- All secret API keys/tokens/CAPTCHA secrets.
- Authoritative input validation and normalization.
- Rate limiting and abuse detection decisions.
- Email composition, header safety, sender identity selection.
- Provider adapter and error mapping.
- Structured logs/metrics with redaction.
- Optional idempotency/deduplication state (if implemented).

## 4. API contract

### Endpoint

| Field | Value |
| --- | --- |
| Method | `POST` |
| Path | `/api/contact` |
| Content-Type | `application/json; charset=utf-8` |
| Auth | None (public endpoint), protected by anti-abuse controls |
| CORS | Same-origin preferred; do not allow arbitrary origins |

### Request schema

```json
{
  "name": "string, required",
  "email": "string, required",
  "subject": "string, required",
  "message": "string, required",
  "website": "string, optional honeypot; must be empty",
  "formStartedAt": "number|string, optional time-trap timestamp issued/rendered by client",
  "captchaToken": "string, optional/required depending on approved CAPTCHA",
  "clientRequestId": "string, optional UUID for idempotency/dedup"
}
```

### Field validation rules

| Field | Type | Required | Normalization | Validation | Reject behavior |
| --- | --- | ---: | --- | --- | --- |
| `name` | string | Yes | Trim; collapse internal whitespace; strip control chars | Min 2, max 80 chars; allow letters, spaces, apostrophes, hyphens, periods; reject CR/LF/header-injection chars | `400 VALIDATION_ERROR` with field error |
| `email` | string | Yes | Trim; lowercase domain; Unicode NFC if supported | Max 254 chars; valid email syntax; no display name; reject CR/LF | `400 VALIDATION_ERROR` |
| `subject` | string | Yes | Trim; collapse whitespace; strip control chars | Min 3, max 120 chars; reject CR/LF/header-injection chars | `400 VALIDATION_ERROR` |
| `message` | string | Yes | Trim ends; preserve internal line breaks; normalize CRLF to LF; strip unsafe control chars | Min 10, max 2000 chars (proposal); no HTML required; reject null bytes | `400 VALIDATION_ERROR` |
| `website` | string | No | Trim | Must be empty/missing. If filled, treat as spam. | `202 ACCEPTED` with generic accepted response **or** `400` internally classified; prefer generic silent-accept to avoid bot feedback. Do not send email. |
| `formStartedAt` | number | No/Recommended | Parse integer epoch ms | If present, require submission age >= 3s and <= 24h (proposal) | Too fast: treat as spam/silent accept; stale/invalid: `400 VALIDATION_ERROR` |
| `captchaToken` | string | Conditional | Trim | Required only when CAPTCHA enabled; verify server-side with provider | Missing/invalid: `400 CAPTCHA_REQUIRED` / `403 CAPTCHA_FAILED` |
| `clientRequestId` | string | No | Trim | UUID v4 format if present; used for dedupe window | Invalid: `400 VALIDATION_ERROR`; duplicate: return prior success response or `409 DUPLICATE_SUBMISSION` per idempotency policy |

### Server-side validation behavior

- Validate at boundary before any provider call.
- Use a schema validator (e.g., Zod/Valibot/Joi/class-validator equivalent) once stack is approved; no untyped input.
- Reject unknown large payloads; cap request body size (proposal: 16 KB).
- Return field-level errors for user-correctable issues; return generic errors for abuse/system failures.
- Do not reflect raw input back in error messages except safe field names/codes.

### Response shapes

#### Success — message accepted for delivery

```json
{
  "ok": true,
  "status": "accepted",
  "message": "Your message has been sent.",
  "requestId": "srv_req_..."
}
```

#### Validation error

```json
{
  "ok": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please correct the highlighted fields.",
    "fields": {
      "email": "Enter a valid email address.",
      "message": "Message must be between 10 and 2000 characters."
    },
    "requestId": "srv_req_..."
  }
}
```

#### Generic failure

```json
{
  "ok": false,
  "error": {
    "code": "DELIVERY_UNAVAILABLE",
    "message": "Your message could not be sent right now. Please try again later.",
    "requestId": "srv_req_..."
  }
}
```

### HTTP status codes and error codes

| HTTP | Code | When | Frontend behavior |
| ---: | --- | --- | --- |
| `200` / `202` | `accepted` | Request validated and provider accepted/send completed per policy. `202` acceptable if queued. | Show success state only on this response; clear form or preserve per UX decision. |
| `400` | `VALIDATION_ERROR` | Missing/invalid fields, bad format, body too large/ malformed JSON. | Show field errors; keep entered values; no fake success. |
| `400` | `CAPTCHA_REQUIRED` | CAPTCHA enabled but token missing. | Prompt user to complete CAPTCHA. |
| `403` | `CAPTCHA_FAILED` | CAPTCHA verification failed/expired. | Show retryable CAPTCHA error. |
| `403` | `SPAM_REJECTED` | High-confidence spam; use sparingly if it gives signal to bots. | Usually prefer silent `202` for honeypot/time-trap; use `403` only for clear user-facing cases. |
| `409` | `DUPLICATE_SUBMISSION` | Same `clientRequestId` already processed in idempotency window. | Treat as success if prior result was success; otherwise show safe retry message. |
| `429` | `RATE_LIMITED` | Too many requests by IP/fingerprint/email window. | Show retry-later error; include `Retry-After` header. |
| `500` | `INTERNAL_ERROR` | Unexpected server error. | Show generic error; no details. |
| `502/503` | `DELIVERY_UNAVAILABLE` | Provider timeout, 5xx, outage, or email send not confirmed. | Show retry-later error; log alert. |

### How frontend distinguishes success from failure

- **Success only when:** HTTP `200` or `202` AND parsed body has `ok: true` and `status: "accepted"`.
- **Failure when:** non-2xx, network error, timeout, invalid JSON, or body missing success contract.
- **Never:** show success on request dispatch, optimistic send, provider-unknown client-side state, or catch-all. Disable submit while loading; on failure, keep user input and show actionable message.

## 5. Validation

### Server-side schema validation

The server is authoritative. Client validation is UX only.

| Field | Rule | Notes |
| --- | --- | --- |
| `name` | required string, 2-80 chars after normalization | Reject control chars, `<`, `>`, CR/LF to reduce header/log injection risk. |
| `email` | required valid email, max 254 | Use robust email parser; do not over-restrict valid addresses, but reject dangerous chars and display names. |
| `subject` | required string, 3-120 chars | Reject CR/LF; used in email subject/header context after sanitization. |
| `message` | required string, 10-2000 chars | Allow normal punctuation/newlines; strip null bytes/control chars except tab/newline as needed. |

### Normalization

- Trim leading/trailing whitespace on all string fields.
- Normalize Unicode to NFC where library support exists.
- Collapse repeated spaces in `name`/`subject`; preserve intentional paragraph breaks in `message`.
- Convert CRLF to LF internally; render appropriately in email template.
- Lowercase email domain only; preserve local-part case only if needed internally, but compare carefully.

### Rejection behavior

- Return `400 VALIDATION_ERROR` with field map for user-fixable input.
- Do not include raw rejected values in logs when they may contain PII or injection payloads; log field names and reason codes.
- Reject oversized bodies early (`413` or `400`, mapped consistently).
- Unknown fields: either ignore safely or reject with validation error; be consistent. Recommendation: ignore unknown non-sensitive fields except known honeypot/CAPTCHA fields to reduce brittle clients, but document strictness.

## 6. Spam protection strategy

### Layered comparison

| Control | What it stops | Pros | Cons / trade-offs | Recommendation |
| --- | --- | --- | --- | --- |
| **Honeypot field** | Basic bots filling all fields | Invisible, accessible, low friction, easy server check | Sophisticated bots can detect; should not be only control | **Baseline** |
| **Time trap / minimum submit age** | Very fast automated submissions | Low friction, simple | Users with autofill/assistive tech can be fast; needs tolerant threshold; clock skew considerations | **Baseline** with tolerant min age |
| **Rate limiting** | Burst abuse, scripted floods | Essential operational protection; protects provider quota/cost | Shared IP false positives possible; needs careful keying and `Retry-After` | **Baseline** |
| **IP/reputation checks** | Known bad sources, abusive networks | Can reduce noise | Privacy concerns, false positives, paid data sources, VPN/mobile NAT issues; not sufficient alone | Optional later; only with approval |
| **CAPTCHA / Turnstile / hCaptcha** | Human/bot challenge-resistant abuse | Stronger against automated spam when tuned | Accessibility friction, privacy/third-party scripts/cookies concerns, conversion impact, provider dependency | **Phase-in fallback**, not default day 1 |
| **Content heuristics** | Obvious spammy payloads (URLs, repeated chars, suspicious patterns) | Cheap additional signal | False positives; can block legitimate messages; maintenance burden | **Lightweight baseline**; log scores, avoid aggressive blocking initially |

### Recommended baseline

1. **Honeypot** (`website` empty).
2. **Time trap** (minimum age, e.g. >=3s; reject impossibly stale timestamps).
3. **Server rate limiting** (per IP and optional per normalized email/subject hash; e.g. 5 requests / 10 min / IP, tighter burst limit; final values tuned after launch).
4. **Basic content heuristics** (max URL count, excessive repeated chars, obvious script markers) as low-confidence signals.
5. **Structured abuse logging/alerting** with redaction.

### Escalation path

If spam/abuse exceeds threshold after launch, add **CAPTCHA/Turnstile/hCaptcha** behind a feature flag. Prefer privacy-conscious, accessible options and server-side verification only. Require Director decision because CAPTCHA introduces third-party/privacy/UX impact.

### Privacy/accessibility trade-offs

- **Honeypot/time trap/rate limiting:** minimal privacy impact; accessible if implemented correctly. Honeypot must be hidden visually but not announced confusingly to assistive tech; use `autocomplete="off"`, non-focusable/hidden pattern carefully.
- **CAPTCHA:** can create accessibility barriers and third-party data processing; provide accessible challenge mode and privacy notice if used.
- **IP reputation:** may process IP addresses with third-party services; document in privacy notice and minimize retention.

## 7. Email delivery details

### From / Reply-To handling

| Header/field | Recommendation | Rationale |
| --- | --- | --- |
| `From` | Verified sender on approved domain, e.g. `Portfolio Contact <no-reply@approved-domain>` (env-configured) | Required by most providers; avoids spoofing and improves deliverability. Never use visitor email as `From`. |
| `To` | Approved recipient mailbox, default business destination `peaceoigoga77@gmail.com` via env config | Keeps destination configurable without code change. |
| `Reply-To` | Visitor's validated email | Allows Peace to reply directly without spoofing sender domain. |
| `Subject` | Prefixed/sanitized, e.g. `[Portfolio Contact] {subject}` | Easy inbox filtering; prevents header injection. |
| `Body` | Plain text + optional sanitized HTML template | Plain text is reliable; HTML must be escaped. Include name, email, subject, message, timestamp, request ID. |

### Verified sender/domain requirements

- Transactional provider requires verified sender identity or domain (SPF/DKIM; DMARC recommended).
- Director must approve sending domain/mailbox. If no custom domain is ready, use provider-approved sender only as temporary measure with clear deliverability/spam-folder caveat.
- Store sender/recipient/provider config in env vars, never in client code.

### Delivery failure handling

- Treat provider `2xx` acceptance as "accepted for delivery" — not guaranteed inbox placement.
- On provider `4xx`: map to validation/config error; do not retry blindly except after fixing config. Alert operator.
- On provider `5xx`/timeout/network: retry with bounded exponential backoff server-side for transient cases; return `503 DELIVERY_UNAVAILABLE` if not confirmed.
- Frontend must show failure if server cannot confirm acceptance.
- Optional later: provider webhooks for bounce/delivered/complaint events, only if storage/monitoring is approved.

### Retries / idempotency

- **Client retries:** disable submit during in-flight request; allow user retry after failure. Use optional `clientRequestId` generated per submit attempt.
- **Server retries:** only for transient provider failures; max 2-3 attempts, short backoff, total timeout budget < platform limit.
- **Idempotency:** if `clientRequestId` is implemented, cache accepted request IDs for short window (e.g. 24h) in approved store (Redis/KV/DB). Without store, dedupe best-effort in-memory only on warm instance — document limitation.
- **No duplicate email on retry:** idempotency key should gate provider send.

### Avoid open relay / header injection

- Do not accept arbitrary `to`, `from`, `cc`, `bcc`, or headers from client.
- Strip CR/LF and null bytes from header-influenced fields (`name`, `email`, `subject`).
- Use provider API structured params, not raw SMTP header concatenation.
- Escape HTML in email body; use plain-text template by default.
- Fixed recipient/sender allowlist from server config.

## 8. Security and privacy

### Secret management

- Secrets only in server environment/secret manager. Never in frontend bundle, repo, logs, fixtures, or client-visible responses.
- Rotate keys on provider change or suspected leak.
- Least privilege API keys: send-only scope if provider supports it.

### Environment variable names (names only, never values)

| Name | Purpose | Required |
| --- | --- | --- |
| `CONTACT_EMAIL_PROVIDER` | Provider adapter selector (`resend`, `postmark`, etc.) | Yes |
| `CONTACT_EMAIL_API_KEY` | Provider API key/token | Yes |
| `CONTACT_EMAIL_FROM` | Verified sender address | Yes |
| `CONTACT_EMAIL_TO` | Recipient inbox for contact notifications | Yes |
| `CONTACT_EMAIL_REPLY_TO_DEFAULT` | Optional fallback reply-to | No |
| `CONTACT_RATE_LIMIT_WINDOW_MS` | Rate limit window | No |
| `CONTACT_RATE_LIMIT_MAX` | Max requests per window | No |
| `CONTACT_CAPTCHA_PROVIDER` | `none`, `turnstile`, `hcaptcha`, etc. | No |
| `CONTACT_CAPTCHA_SECRET_KEY` | Server-side CAPTCHA secret | Conditional |
| `CONTACT_CAPTCHA_SITE_KEY` | Public site key (may be exposed to client by design, but managed as config) | Conditional |
| `CONTACT_ALLOWED_ORIGIN` | Expected origin for CSRF/origin checks | Recommended |
| `CONTACT_IDEMPOTENCY_STORE_URL` | Optional KV/Redis/DB for idempotency | Optional |

### PII minimization

- Collect only required fields: name, email, subject, message.
- Do not collect IP for storage by default; if used for transient rate limiting, minimize retention and document.
- Do not store contact messages in database unless Director explicitly approves retention. Default recommendation: **deliver email only, no persistent message store**.
- Redact email/message content from logs; log request ID, timestamp, outcome code, coarse metadata only.

### Logging / redaction

- Log: `requestId`, time, route, status code, error code, provider outcome class, latency, rate-limit/CAPTCHA result category.
- Do not log: raw message body, full email, API keys, CAPTCHA tokens, full request payload.
- If debugging is needed, use explicit temporary sampling with redaction and Director-approved policy.

### Retention / consent

- **Unresolved; Director decision required.** Default proposal: no application database retention of contact submissions; email exists in recipient mailbox per mailbox policy.
- If storage is later approved, define retention period, deletion process, access controls, and privacy notice.
- Add consent/privacy notice near form if data is stored or non-essential third-party services (CAPTCHA/analytics) are used.

### Abuse monitoring

- Monitor 4xx/5xx/429 rates, provider failures, sudden volume spikes.
- Alert on sustained delivery failure or abuse spikes.
- Have kill switch/feature flag to disable form endpoint gracefully (return maintenance error) if abuse/cost spikes.

## 9. Operational concerns

| Concern | Recommendation |
| --- | --- |
| **Provider limits** | Confirm monthly/daily send limits, rate limits, payload size, and pricing before selection. Implement app-level rate limiting below provider limits. |
| **Observability** | Structured server logs with request ID; metrics for submissions, accepts, validation failures, spam rejects, rate limits, provider errors, latency. No PII in metrics labels. |
| **Alerting** | Alert on provider error rate, 503 spikes, zero successful deliveries over window, or abnormal submission volume. |
| **Fallback behavior** | If delivery fails, return clear non-success error and preserve user input. Display fallback contact channel on UI: mailto `peaceoigoga77@gmail.com` / phone `09160652443` as configured content. Do not auto-switch to insecure client-side email sending. |
| **Kill switch** | Env/config flag to disable submissions during abuse/outage; return `503` with friendly message. |
| **Cost control** | Rate limit, CAPTCHA escalation only when needed, monitor provider quota. |

## 10. Stack fit for likely frontend options

| Frontend option | Contact endpoint fit | Recommendation | Notes |
| --- | --- | --- | --- |
| **Next.js** | Strong | Implement `POST /api/contact` route handler/server action boundary with server-side validation and provider adapter. | Good fit for same-origin server boundary; secrets server-only. No stack approved. |
| **Astro** | Strong | Use Astro server endpoint (`src/pages/api/contact.ts` or equivalent) with SSR/hybrid adapter; static-only mode needs external function/provider. | If Astro remains fully static, use serverless function on host or Option B with accepted trade-offs. |
| **React + Vite** | Moderate | Vite SPA needs separate backend: serverless function (Netlify/Cloudflare/Vercel function), small API service, or BaaS/form service. Same contract can be preserved. | Do not put provider keys in Vite env exposed to client. Prefer same-domain proxy/function. |

**Contract portability rule:** Keep request/response schema identical regardless of frontend. Implement provider behind `EmailDeliveryAdapter` interface in backend-owned code so UI and tests depend on contract, not vendor SDK.

## 11. Implementation phases

### Phase A — Contract & decisions (pre-implementation)

- Director approves delivery option, provider, sender domain, recipient, retention/privacy, CAPTCHA posture.
- Coordinator freezes shared contract in `src/types/**` or equivalent approved location.
- Security reviewer reviews design for abuse/privacy risks.

### Phase B — Backend foundation

- Create backend-owned contact handler/service/adapter in approved stack.
- Add schema validation, normalization, rate limiting, honeypot/time trap.
- Add provider adapter with env-configured secrets.
- Add structured logging/redaction and error mapping.

### Phase C — Frontend integration

- Frontend implements form UX with loading/success/error states against frozen contract.
- Client-side validation mirrors server rules for UX only.
- No secrets; success only on `ok:true` response.

### Phase D — QA and hardening

- Unit/integration tests for validation, spam controls, provider failure mapping, idempotency.
- E2E tests for success/failure/loading/duplicate-submit behavior.
- Security review before release; verify headers/rate limits/log redaction.

## 12. Test strategy

No tests were run; this is a planning document. Proposed tests for implementation phase:

| Layer | Owner | Tests | Evidence |
| --- | --- | --- | --- |
| Unit | backend-engineer | Schema validation, normalization, header-injection rejection, honeypot/time-trap/rate-limit logic, email template escaping, error mapping | Test report with pass/fail counts |
| Integration | backend-engineer | `POST /api/contact` happy path with mocked provider; provider 4xx/5xx/timeout; malformed JSON; oversized payload; CAPTCHA pass/fail when enabled; idempotency duplicate | Integration test output |
| Frontend component | frontend-engineer | Field validation UX, loading disable, success on `ok:true` only, error rendering, input preservation on failure | Component test output |
| E2E/acceptance | qa-engineer | Realistic submit flow against integrated env with mock/stubbed mail provider; network failure; rate limit; accessibility/keyboard/focus announcements | E2E report/screenshots |
| Security | security-reviewer | Secret exposure, logging redaction, abuse controls, header injection, CORS/origin, dependency review | Read-only review report |

**Required negative tests:** missing fields, invalid email, overlong message, CR/LF injection attempt, honeypot filled, too-fast submit, burst rate limit, provider unavailable, duplicate submit.

## 13. Open decisions

| ID | Decision | Why it matters | Recommendation | Owner |
| --- | --- | --- | --- | --- |
| D1 | Delivery option/provider | Cost, deliverability, privacy, ops | Option A; provider TBD (Resend/Postmark/SendGrid/Mailgun) after Director review | Director |
| D2 | Sending domain/mailbox verification | Deliverability and spoofing prevention | Verify dedicated domain sender before launch; temporary approved sender only if explicitly accepted | Director |
| D3 | Recipient inbox/workflow | Where messages go and who can access PII | Use approved business inbox; confirm access/ownership | Director |
| D4 | Retention/storage | Privacy/legal impact | Default no DB storage; email-only delivery | Director |
| D5 | CAPTCHA/privacy posture | Abuse resistance vs UX/privacy | Baseline without CAPTCHA; add Turnstile/hCaptcha only if abuse warrants, with privacy review | Director |
| D6 | Rate-limit thresholds and idempotency store | Abuse/cost vs false positives | Start conservative; tune after observed traffic; add KV/DB only if needed | Director + backend |
| D7 | Consent/privacy copy | Legal/UX clarity | Add short notice near form if any third-party processing/storage applies | Director + legal/reviewer as needed |
| D8 | Stack/hosting runtime | Determines endpoint implementation shape | Decide with overall architecture; keep contract portable | Director |

## 14. Assumptions

- The contact form is a low-volume portfolio lead channel, not a high-risk transactional system.
- A server/runtime capable boundary will exist (Next.js route, Astro server endpoint, or serverless function) if Option A is selected.
- The Director will approve a provider and sending identity before implementation.
- No contact-message database storage is required unless explicitly approved.
- Phone number and email in brief are business contact details; publishing them on site is a separate content/privacy decision.

## 15. Security considerations requiring review

- **Provider/data processor review:** assess privacy policy, DPA, retention, subprocessors, and region before approving any third-party form/email service.
- **CAPTCHA third-party review:** if enabled, evaluate script/cookie/privacy/accessibility impact; obtain Director approval.
- **Abuse/cost risk:** public endpoint can be spammed; rate limiting and kill switch required before launch.
- **PII logging risk:** request/exception logging must be redacted; security reviewer should verify.
- **Header injection/template injection:** server must sanitize/escape all user-controlled fields used in email headers/body.
- **Delivery spoofing:** never set `From` to visitor email; verify domain/sender.
- **Retention/legal:** if storing submissions, define retention, access, deletion, and privacy notice before implementation.
- **Availability:** email delivery is an external dependency; failure mode must be explicit and user-visible, never fake success.

## 16. Director decision checklist

- [ ] Approve Option A (transactional email API via server endpoint) or select alternative.
- [ ] Select email provider / form backend service.
- [ ] Approve verified sender domain/address and recipient inbox.
- [ ] Decide whether contact messages are stored; set retention period if stored.
- [ ] Decide CAPTCHA posture and acceptable privacy/accessibility trade-off.
- [ ] Approve privacy/consent copy requirements for the form.
- [ ] Approve runtime/hosting model capable of server-side secrets.
- [ ] Authorize implementation phase after architecture approval.
