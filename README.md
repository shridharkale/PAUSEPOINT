# PAUSEPOINT — AI-Powered Scam Intelligence Platform

> **Spot the manipulation. Break the pressure. Protect the person.**

PAUSEPOINT is a hackathon project built for **PromptWars Bengaluru — Fraud Shield Challenge**. It helps users recognize psychological manipulation in suspicious messages (SMS, WhatsApp, email, call transcripts), understand the tactics being used, and follow the **Pause Protocol (STOP → VERIFY → GET HELP)** before acting under pressure.

## 🎯 Core Features

### 1. Scam Intelligence Analysis
- **AI-powered analysis** via NVIDIA Nemotron 3 Ultra (server-side, keys never exposed)
- **8 manipulation tactics** identified: Authority Impersonation, Fear & Intimidation, Artificial Urgency, Secrecy & Isolation, Financial Pressure, Credential Harvesting, Emotional Exploitation, Identity Manipulation
- **Evidence-based** — quotes exact phrases from the message
- **Three risk levels**: HIGH CONCERN / NEEDS VERIFICATION / NO STRONG INDICATORS DETECTED (no false probabilities)
- **Context-specific Pause Protocol** for each analysis
- **Evaluator-first demos**: 7 curated scenarios (digital arrest, fake KYC, courier fee, fake job, voice cloning, legitimate bank, ambiguous personal)

### 2. Safety & Response Guides
- **6 scenario-specific guides**: Digital Arrest, Fake KYC, Voice Cloning, Fake Job, Courier Fee, plus general
- **Aligned with official sources**: CERT-In AI Awareness 2026, RBI Guidance, CBI Advisories, PMO "Ruko, Socho, Action Lo"
- **Red flags, do's/don'ts, after-incident steps** for each scenario
- **Official reporting links**: 1930, cybercrime.gov.in, Sanchar Saathi, CERT-In

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) + React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| AI Model | NVIDIA Nemotron 3 Ultra (`nvidia/nemotron-3-ultra-550b-a55b`) via NIM API |
| Validation | Zod |
| Deployment | Vercel (serverless functions) |

## 📦 Project Structure

```
src/
├── app/
│   ├── api/analyze/route.ts    # Server-side AI inference endpoint
│   ├── safety/page.tsx         # Safety guides page
│   ├── page.tsx                # Homepage (evaluator-first)
│   ├── layout.tsx              # Root layout + metadata
│   └── globals.css             # Cybersecurity theme (dark, amber accents)
├── components/
│   ├── Navbar.tsx              # Shared responsive navigation bar
│   ├── AnalyzeForm.tsx         # Message input + demo selector
│   ├── AnalysisResultDisplay.tsx # Structured result rendering
│   ├── DemoScenarios.tsx       # 7 curated demo cards
│   ├── PauseProtocol.tsx       # STOP/VERIFY/GET HELP component
│   └── SafetyGuidance.tsx      # Expandable scenario guides
├── lib/
│   ├── schemas.ts              # Zod request/response schemas
│   └── prompts.ts              # System prompt + demo scenarios
└── BUILD_LOG.md                # Engineering audit trail
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- NVIDIA API Key (from [build.nvidia.com](https://build.nvidia.com/nvidia/nemotron-3-ultra-550b-a55b))

### Installation

```bash
cd PAUSEPOINT
npm install

# Create .env.local with your NVIDIA API key
echo "NVIDIA_API_KEY=your_key_here" > .env.local

# Development
npm run dev

# Production build
npm run build
npm start
```

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NVIDIA_API_KEY` | Yes | NVIDIA NGC Personal API Key with NGC Catalog access |

## 🧪 Testing

Run the test scenarios manually via the homepage demo cards or by pasting these test cases:

| Test Case | Expected Risk | Key Tactics |
|-----------|---------------|-------------|
| Fake KYC SMS | HIGH CONCERN | Authority, Urgency, Credential Harvesting |
| Digital Arrest Call | HIGH CONCERN | Authority, Fear, Secrecy, Financial |
| Courier Fee WhatsApp | HIGH CONCERN | Authority, Urgency, Financial |
| Fake Job Email | HIGH CONCERN | Fake Opportunity, Financial, Urgency |
| Voice Cloning | HIGH CONCERN | Emotional, Identity, Secrecy, Financial |
| Legitimate Bank SMS | NO STRONG INDICATORS | — |
| Ambiguous Personal | NEEDS VERIFICATION | — (verify independently) |

## 📊 Data Sources & Citations

| Source | Data | URL |
|--------|------|-----|
| CERT-In | AI Awareness Booklet NCSAM 2026 | [PDF](https://www.csk.gov.in/documents/CERT-In-AI-Booklet-NCSAM-2026.pdf) |
| PIB | PM Mann Ki Baat on Digital Arrest | [PRID 2068698](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2068698) |
| CBI | Digital Arrest Advisory | [PRID 2315581](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2315581) |
| RBI | Cyber Fraud Guidance | [PRID 57244](https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=57244) |
| DoT | Sanchar Saathi Portal | [sancharsaathi.gov.in](https://www.sancharsaathi.gov.in/) |

## 🔒 Security

- **API keys server-side only** (Next.js Route Handlers)
- **No data retention** — messages not stored
- **Input validation** via Zod (max 10,000 chars)
- **Prompt injection defense** — system prompt precedence
- **Rate limiting & timeout handling** (30s, 2 retries)
- **No sensitive data in logs**
- **HTTPS only** in production

## ⚠️ Known Limitations

1. **Image/screenshot analysis not implemented** — model supports vision but multipart handling pending
2. **No user history/persistence** — stateless by design
3. **Demo scenarios are pre-labeled** — live analysis also works
4. **Nemotron structured output not guaranteed** — prompt engineering + Zod fallback
5. **Nemotron structured output not guaranteed** — prompt engineering + Zod fallback
6. **Free NIM endpoint rate limits** — may hit 429 under load
7. **Vercel function timeout 30s** — analysis must complete within limit
8. **No audio/deepfake detection** — guidance only
9. **No transaction blocking or auto-reporting** — user must act
10. **English only** — Hindi/regional languages not yet supported

## 📝 License

Educational/hackathon project. Not for production use without security review.

## 🙏 Acknowledgments

- **NVIDIA** for Nemotron 3 Ultra via NIM free endpoint
- **CERT-In, RBI, CBI, PMO** for public safety guidance
- **PromptWars Bengaluru** for the Fraud Shield challenge

---

**Built for PromptWars Bengaluru — Fraud Shield Challenge**  
*Not a government service. Educational/demo purposes only.*
