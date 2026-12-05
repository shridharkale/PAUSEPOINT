# PAUSEPOINT — BUILD LOG

## A. Project Overview

- **Product:** PAUSEPOINT — *"Spot the manipulation. Break the pressure. Protect the person."*
- **Author:** Shridhar (solo hackathon build for PromptWars x Quad Bengaluru — Fraud Shield, "hook" stage).
- **Goal:** Intervene at the psychological "hook" stage of social-engineering scams (digital arrest, fake KYC, courier fees, job advance-fee scams, cloned-relative emergency requests) before money or credentials are lost.

**Implemented Features:**
- Active Suspicious-Call Mode (`src/components/SuspiciousCallMode.tsx`): 4 tap-only, zero-AI questions with large high-contrast verdict, hang-up script (*"I will call the official number myself."*), and `STOP / VERIFY / GET HELP` guidance.
- Scam Intelligence Analyzer (`src/components/AnalyzeForm.tsx`, `src/app/api/analyze/route.ts`): text analysis via NVIDIA NIM (`nvidia/nemotron-3-ultra-550b-a55b`) with deterministic rule-based fallback (`source: "rules-fallback"`).
- Deterministic Indicator Engine (`src/lib/indicators.ts`, `src/components/DeterministicIndicators.tsx`): zero-AI extraction of URLs, shorteners, lookalike domains, UPI IDs, phone numbers, and manipulation signal patterns shown beside AI analysis.
- Precomputed Evaluator Demos (`src/lib/demo-results.ts`): 7 offline-safe scenarios reachable via `/?demo=<id>#analyze`, clearly labeled as **Demonstration result**, with a separate **Run live AI analysis** button.
- Safety & Response Guides (`/safety`, `src/components/SafetyGuidance.tsx`).

**Removed During Remediation:**
- Deleted the broken/off-core India Cyber Threat Map (`/map`, `IndiaMap.tsx`, `ncrb-data.ts`) and unused starter SVGs.

---

## B. Research & Citation Register

| Source | URL | Publication Date | Relevant Finding / Use | Status |
|--------|-----|------------------|------------------------|--------|
| CERT-In AI Awareness Booklet NCSAM 2026 | https://www.csk.gov.in/documents/CERT-In-AI-Booklet-NCSAM-2026.pdf | October 2026 | Red flags checklist (urgency, bypass verification, unfamiliar domains, upfront payment jobs), reporting channels (`1800-11-4949`, `incident@cert-in.org.in`), family safe word | Cited in Safety Guides & Pause Protocol |
| PIB Press Release PRID 2068698 | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2068698 | 2024-10-27 | PM Mann Ki Baat "Ruko, Socho, Action Lo" guidance; no government agency conducts "digital arrest" or demands money on video calls; report to `1930` / `cybercrime.gov.in` | Cited in Pause Protocol |
| PIB Press Release PRID 2315581 (CBI Digital Arrest Case) | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2315581 | 2026-09-27 | CBI advisory: no police/CBI/agency places anyone under "digital arrest" or demands money over phone/video; disconnect and report to `1930` / `www.cybercrime.gov.in` | Date verified via web search (2026-09-27) |
| RBI Press Release PRID 57244 | https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=57244 | Unverified | Original item listed as "to be extracted" | **UNFINISHED / NOT EXTRACTED** — no specific claims drawn from this URL |
| Sanchar Saathi Portal | https://sancharsaathi.gov.in/ | Current | DoT portal reference in Safety Guides | External link only |
| NVIDIA Nemotron 3 Ultra Model Card | https://build.nvidia.com/nvidia/nemotron-3-ultra-550b-a55b/modelcard | 2026-06-04 | Model ID `nvidia/nemotron-3-ultra-550b-a55b` via `https://integrate.api.nvidia.com/v1/chat/completions` | Used in `src/app/api/analyze/route.ts` |

---

## C. Architecture & Safety Decisions

| Decision | Reason | Known Limitation |
|----------|--------|------------------|
| Deterministic rules fallback (`source: "rules-fallback"`) | Never return HTTP 500 when NVIDIA NIM errors, times out, rate-limits, or returns invalid JSON | Rule engine only covers configured English patterns |
| Fixed application-owned `reportingGuidance` | Prevents prompt injection or model hallucination from injecting phishing URLs into reporting links | Hardcoded to `1930`, `https://cybercrime.gov.in`, and bank-contact reminder |
| Cloned-relative scenario standardized as `HIGH CONCERN` | Urgent money request + secrecy demand ("don't tell anyone") is a strong scam pattern even without audio forensics | Text-only analysis; no audio/deepfake verification |
| Genuine bank OTP alert (`"do not share"`) calibrated as `NO STRONG INDICATORS DETECTED` | Avoids false alarms on routine bank OTP alerts that warn users not to share codes | Users must still verify if they did not initiate the transaction |
| Precomputed demo results + separate "Run live AI analysis" button | Evaluator clicks work instantaneously with zero external API dependency | Precomputed results are static snapshots for the 7 demo texts |
| Stateless design (no DB) + in-memory rate limit | No user message storage; simple 15 req/min per-IP protection | In-memory limiter is per-instance on serverless platforms |

---

## D. Automated Testing Register (Observed Results Only)

All automated checks below were executed after code edits in this remediation session:

| Check | Command | Observed Result | Scope / Notes |
|-------|---------|-----------------|---------------|
| TypeScript | `npx tsc --noEmit` | PASS (exit 0) | Full project typecheck |
| Linter | `npm run lint` | PASS (exit 0) | ESLint (`eslint-config-next`) with 0 errors, 0 warnings |
| Production Build | `npm run build` | PASS (exit 0) | Next.js 16.5.0 Turbopack; routes `/`, `/safety`, `/api/analyze` |
| Unit & Route Suite | `npm test` (`vitest run`) | PASS — 11 / 11 tests in `src/lib/__tests__/pausepoint.test.ts` | Uses mocked `fetch` for NIM responses; covers request bounds, 7 demos schema + grounding, URL allowlist, indicator extraction, `<think>` + last balanced JSON, malformed NIM -> HTTP 200 rules-fallback, delimiter escaping, OTP non-`HIGH CONCERN`, cloned-relative `HIGH CONCERN`, per-IP rate limit |
| Local Server HTTP Probe | `next start -p 3099` (`scratch/probe.mjs`) | PASS (exit 0) | Verified HTTP 200 on all 7 `/?demo=<id>` URLs and `/safety`; HTTP 400 on empty `POST /api/analyze`; HTTP 200 `rules-fallback` when NIM unreachable in offline sandbox |
| Live NVIDIA NIM API Round-Trip | — | **NOT RUN** | Sandbox blocks outbound network; live `nvidia-nim` inference path must be smoke-tested after Vercel deploy with `NVIDIA_API_KEY` set |
| Interactive Browser Click-Through | — | **NOT RUN** | No headless browser suite installed; run manual smoke test on deployed URL |

---

## E. Known Limitations

1. **English-only** — Hindi and regional Indian languages are not supported.
2. **No audio, video, or image/screenshot analysis** — text analysis only; no deepfake detection claimed.
3. **No live threat-database, WHOIS, or URL-reputation lookups** — deterministic checks match against a small static known-brand list and URL shorteners only.
4. **No transaction blocking or automated cybercrime filing** — guidance only.
5. **Stateless** — no saved history or persistence; in-memory per-IP rate limits do not share state across serverless instances.
6. **Live NIM inference unverified in sandbox** — live model latency and JSON compliance depend on NVIDIA NIM at runtime (covered by automatic `rules-fallback`).
