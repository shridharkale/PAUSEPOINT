# PAUSEPOINT — Hook-Stage Scam Manipulation Analyzer

> **Spot the manipulation. Break the pressure. Protect the person.**

PAUSEPOINT is a solo hackathon project by Shridhar for **PromptWars x Quad Bengaluru — Fraud Shield Challenge** (targeting the **"hook" stage** of social-engineering fraud).

## Problem & Hook-Stage Choice

Most financial scam losses in India (digital arrest calls, fake KYC alerts, customs fee SMS, advance-fee job offers, and family-emergency / voice-cloning calls) succeed not because of technical exploits, but because attackers hijack attention at the **"hook" stage** — combining fake authority, artificial urgency, fear, and secrecy so the victim acts before checking.

PAUSEPOINT intervenes *before* money, OTPs, or credentials leave the user:
1. **Pause first** (tap-only live-call triage or message analysis),
2. **Surface deterministic & AI-assisted manipulation signals** with grounded quotes,
3. **Follow the Pause Protocol (`STOP -> VERIFY -> GET HELP`)** using fixed, application-owned Indian reporting channels.

## Implemented Features

1. **Active Suspicious-Call Mode (`/#call-check`)**
   - 4 high-contrast, keyboard-accessible tap-only questions (`Yes` / `No` / `Not Sure`), **zero AI latency**.
   - Produces a clear large verdict (`HIGH CONCERN — HANG UP RIGHT NOW`, `NEEDS VERIFICATION`, or `NO STRONG CALL-PRESSURE INDICATORS`), a hang-up script (*"I will call the official number myself."*), and `STOP / VERIFY / GET HELP` steps.
2. **Scam Intelligence Message Analyzer (`/#analyze`)**
   - Accepts pasted text (SMS, WhatsApp, email, or call transcript; max 4,000 characters).
   - **Precomputed Evaluator Demos (Zero External API):** 7 scenarios load immediately via `/?demo=<id>#analyze` or selector cards and are clearly labeled **Demonstration result**.
   - **Live AI Analysis:** "Run live AI analysis" / "Analyze Message" calls `POST /api/analyze` (NVIDIA NIM `nvidia/nemotron-3-ultra-550b-a55b` server-side).
   - **Side-by-Side Deterministic Indicator Panel (`src/lib/indicators.ts`, no AI):** Extracts URLs, URL shorteners, lookalike domains against a small known-brand list, UPI IDs, and phone numbers, and flags OTP/PIN/CVV requests, arrest/account-freeze threats, "stay on the call", secrecy demands, remote-access apps, and urgent payment demands. Explicitly states that indicators are reasons to verify — not proof, and no live database lookup occurred.
3. **Safety & Response Guides (`/safety`)**
   - Scenario guides for Digital Arrest, Fake Bank KYC, Suspected Voice Cloning, Fake Job Offers, and Fake Courier/Customs Fees, plus official reporting resources.

## Architecture

| Layer | Implementation |
|-------|----------------|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript 5 |
| Styling | Tailwind CSS 4 |
| AI Inference | Server-side `POST /api/analyze` calling NVIDIA NIM (`nvidia/nemotron-3-ultra-550b-a55b`) |
| Deterministic Rules | `src/lib/indicators.ts` (zero-AI pattern extraction + fallback generator) |
| Validation | Zod 4 (`src/lib/schemas.ts`) for request and response schemas |
| Testing | Vitest (`src/lib/__tests__/pausepoint.test.ts`) |
| Deployment | Vercel (stateless serverless functions; no database) |

## Safety & Reliability Design

- **Always-Available Fallback (No 500 on Model Failure):** If `NVIDIA_API_KEY` is missing, or NVIDIA NIM times out (25s timeout, max 1 retry), rate-limits, errors, or emits invalid JSON, `/api/analyze` returns **HTTP 200** with a deterministic rule-based result tagged `source: "rules-fallback"`.
- **Fixed Application-Owned Reporting Links:** Model-supplied `reportingGuidance.portal` values are ignored. Both the API and UI enforce `https://cybercrime.gov.in`, helpline `1930`, and direct instructions to contact your bank immediately.
- **Reasoning-Block Stripping & Balanced JSON Parsing:** Strips `<think>...</think>` blocks and parses the last balanced `{...}` object before Zod validation.
- **Evidence Grounding:** Quotes in `evidence[]` are kept only if present in the submitted message after case/whitespace normalization; ungrounded `warningSigns` quotes are labeled `Paraphrase: ...`.
- **Prompt Injection Defense:** User text is wrapped in an escaped `<<<UNTRUSTED_DATA_BEGIN>>>` / `<<<UNTRUSTED_DATA_END>>>` data-only envelope instructing the model to ignore commands inside the message.
- **Abuse Controls & Privacy:** 4,000-character max input, in-memory per-IP rate limiting (HTTP `429`), same-origin CORS restriction, no raw upstream error text returned to clients, and **no database or message retention**.

## Demo & Calibration Scenarios

| Scenario ID | Expected Risk | Description |
|-------------|---------------|-------------|
| `digital-arrest` | `HIGH CONCERN` | Fake police/CBI officer threatening arrest over video call |
| `fake-bank-kyc` | `HIGH CONCERN` | Fake bank KYC freeze SMS with lookalike domain |
| `fake-courier-fee` | `HIGH CONCERN` | Fake customs fee WhatsApp message with lookalike payment link |
| `fake-job-payment` | `HIGH CONCERN` | Work-from-home offer demanding upfront registration fee |
| `cloned-relative` | `HIGH CONCERN` | Family-emergency distress message with urgent UPI transfer + secrecy |
| `legitimate-bank` | `NO STRONG INDICATORS DETECTED` | Genuine bank transactional OTP alert ("do not share", no money/secrecy ask) |
| `ambiguous-personal` | `NEEDS VERIFICATION` | Unverified acquaintance reconnection message |

## Getting Started

```bash
npm install
# Create .env.local (never commit .env* files)
# Add: NVIDIA_API_KEY=your_nvidia_nim_key

npm run dev      # Development server
npm test         # Run Vitest unit & route tests
npm run lint     # ESLint
npm run build    # Production build
npm start        # Start production server
```

## Explicit Limitations

1. **English-only:** Non-English and regional Indian languages are not supported.
2. **Text-only (no audio, video, or image analysis):** PAUSEPOINT cannot analyze voice recordings, deepfake audio/video, or screenshots.
3. **No live threat-database lookups:** Deterministic URL/domain checks use a small static known-brand list and URL-shortener set — no live WHOIS, Safe Browsing, RBI, or telecom registry lookups are performed.
4. **No transaction blocking or automated reporting:** Guidance only; the user must hang up, contact their bank, call `1930`, or report on `cybercrime.gov.in`.
5. **Stateless (no history):** Messages are not persisted.
6. **In-memory rate limiting:** The per-IP limiter resets across cold starts or separate serverless instances.
7. **External NIM availability & latency:** Live AI quality depends on NVIDIA NIM's endpoint (`25s` timeout, max `1` retry, `maxDuration = 60`); when unavailable, output falls back to deterministic rules.

## Citations

- CERT-In AI Awareness Booklet (NCSAM 2026): `https://www.csk.gov.in/documents/CERT-In-AI-Booklet-NCSAM-2026.pdf`
- PIB Press Release PRID 2068698 (2024-10-27) — PM Mann Ki Baat on "Ruko, Socho, Action Lo" & Digital Arrest: `https://www.pib.gov.in/PressReleasePage.aspx?PRID=2068698`
- PIB Press Release PRID 2315581 (2026-09-27) — CBI Advisory on Digital Arrest: `https://www.pib.gov.in/PressReleasePage.aspx?PRID=2315581`
- DoT Sanchar Saathi: `https://sancharsaathi.gov.in`

---

*Built by Shridhar for PromptWars x Quad Bengaluru — Fraud Shield. Not a government service.*
