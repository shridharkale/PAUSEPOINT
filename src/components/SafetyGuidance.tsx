'use client';

import PauseProtocol from './PauseProtocol';

interface SafetyScenario {
  id: string;
  title: string;
  icon: string;
  description: string;
  whatHappens: string[];
  redFlags: string[];
  do: string[];
  dont: string[];
  afterIncident?: string[];
}

const SCENARIOS: SafetyScenario[] = [
  {
    id: 'digital-arrest',
    title: 'Digital Arrest Threat',
    icon: '🛡️',
    description: 'Scammer impersonates police/CBI/RBI on video call, threatens arrest, demands money to "settle" a fake case.',
    whatHappens: [
      'Video call from "officer" in uniform or fake office background',
      'Claims your Aadhaar/PAN linked to money laundering/terror funding',
      'Threatens immediate arrest, family harassment, asset seizure',
      'Demands transfer to "RBI safety account" or "court account"',
      'Insists you stay on call, don\'t tell anyone (secrecy)',
    ],
    redFlags: [
      'No government agency conducts investigations via video call',
      'No "digital arrest" exists in Indian law',
      'Real police never demand money to stop arrest',
      'Urgency + secrecy + official impersonation = scam',
    ],
    do: [
      'HANG UP immediately — do not engage',
      'Call 1930 (Cyber Helpline) and report at cybercrime.gov.in',
      'Inform family and local police',
      'Preserve screenshots/call logs as evidence',
      'Contact your bank if you shared any financial info',
    ],
    dont: [
      'Do not transfer any money',
      'Do not share OTP, PIN, Aadhaar, PAN',
      'Do not stay on the call',
      'Do not click any links they send',
      'Do not download any apps they recommend',
    ],
    afterIncident: [
      'If money transferred: Contact bank IMMEDIATELY (within 1 hour best chance)',
      'File complaint at cybercrime.gov.in with all details',
      'Call 1930 for assisted reporting',
      'Request bank to initiate dispute/fraud claim',
      'Monitor accounts for further unauthorized activity',
    ],
  },
  {
    id: 'fake-kyc',
    title: 'Fake Bank KYC / Account Freeze Warning',
    icon: '🏦',
    description: 'SMS/email claiming your bank account will be frozen unless you update KYC via a link.',
    whatHappens: [
      'Message appears to be from HDFC/ICICI/SBI/other bank',
      'Claims RBI mandate requires immediate KYC update',
      'Threatens permanent account freeze in 2-4 hours',
      'Link leads to fake login page harvesting credentials',
      'May ask for OTP "to complete verification"',
    ],
    redFlags: [
      'Banks never send KYC links via SMS/WhatsApp',
      'RBI does not mandate KYC via external links',
      'Urgency + threat of freeze = pressure tactic',
      'Sender ID often slightly wrong (e.g., "HDFCBNK" not "HDFCBK")',
      'Link domain is not the official bank domain',
    ],
    do: [
      'Open your bank app/website DIRECTLY (type URL or use app)',
      'Check for notifications inside official app only',
      'Call bank on number on your card/statement',
      'Report the message to bank\'s phishing reporting email',
      'Block and delete the message',
    ],
    dont: [
      'Do not click the link in the message',
      'Do not enter credentials on any linked page',
      'Do not share OTP with anyone',
      'Do not call numbers provided in the message',
      'Do not download APKs from links',
    ],
    afterIncident: [
      'If credentials entered: Change passwords immediately via official app',
      'Enable/verify 2FA on banking apps',
      'Inform bank\'s fraud department',
      'Check for unauthorized transactions',
      'Report at cybercrime.gov.in',
    ],
  },
  {
    id: 'voice-cloning',
    title: 'Suspected Voice Cloning (Family Emergency)',
    icon: '🎭',
    description: 'Call or voice message sounding like a family member in distress, urgently needing money.',
    whatHappens: [
      'Voice sounds like your parent/child/sibling',
      'Claims accident, arrest, medical emergency, or trouble',
      'Requests immediate money transfer (UPI, bank, gift cards)',
      'Insists on secrecy — "don\'t tell anyone else"',
      'May claim phone is broken/borrowed, so different number',
    ],
    redFlags: [
      'Unusual urgency + demand for secrecy',
      'Slight audio artifacts: robotic tone, background noise mismatch',
      'Requests to bypass normal verification',
      'Payment via gift cards, crypto, or specific UPI ID',
      'Refuses to let you call back on known number',
    ],
    do: [
      'HANG UP and call the person on their SAVED, KNOWN number',
      'Establish a FAMILY SAFE WORD for emergencies',
      'Ask a question only the real person would know',
      'Contact other family members to verify',
      'If confirmed scam: Report at cybercrime.gov.in and 1930',
    ],
    dont: [
      'Do not transfer money based on a call alone',
      'Do not share OTP or banking details',
      'Do not stay on the call under pressure',
      'Do not use contact details the caller gives you',
      'Do not assume voice = identity (AI cloning is real)',
    ],
    afterIncident: [
      'If money sent: Contact bank/UPI app immediately',
      'Report to 1930 and cybercrime.gov.in',
      'Warn family contacts about the attempt',
      'Review social media privacy (voice samples)',
      'Consider credit monitoring if ID details shared',
    ],
  },
  {
    id: 'fake-job',
    title: 'Fake Job Offer — Upfront Payment Required',
    icon: '💼',
    description: 'Attractive work-from-home job requiring registration/training/processing fee.',
    whatHappens: [
      'Unsolicited offer via WhatsApp/email/LinkedIn',
      'High salary for simple work (data entry, typing, liking videos)',
      'Claims to be from Amazon, Flipkart, Google, government',
      'Registration fee ₹1,000–₹5,000 "refundable with first salary"',
      'Pressure: "Limited slots, decide now"',
    ],
    redFlags: [
      'Legitimate employers NEVER ask candidates to pay',
      'Refundable fee is a lie — money is never returned',
      'Generic email domains (gmail, outlook) not company domains',
      'No proper interview process, just document collection',
      'Urgency + upfront payment = advance fee fraud',
    ],
    do: [
      'Verify company on official website careers page',
      'Check email domain matches company exactly',
      'Search "[Company] job scam" online',
      'Report to platform (LinkedIn, Naukri, WhatsApp)',
      'Apply only via official company portals',
    ],
    dont: [
      'Do not pay any registration/training/processing fee',
      'Do not share bank details for "salary setup" before joining',
      'Do not share Aadhaar/PAN before official offer letter',
      'Do not click links to pay fees',
      'Do not share OTP for "verification"',
    ],
    afterIncident: [
      'If paid: Contact bank/UPI app for dispute',
      'Report at cybercrime.gov.in and 1930',
      'Report to Sanchar Saathi (sancharsaathi.gov.in) if via telecom',
      'Warn others in your network',
      'Monitor for identity theft if documents shared',
    ],
  },
  {
    id: 'courier-scam',
    title: 'Fake Courier / Customs Fee',
    icon: '📦',
    description: 'Message claiming a parcel is held at customs, demanding small payment for release.',
    whatHappens: [
      'SMS/WhatsApp from "India Post", "Customs", "Blue Dart", "FedEx"',
      'Tracking number provided (often fake or generic)',
      'Small fee ₹50–₹500 — seems harmless',
      'Link to payment page harvesting card/UPI details',
      'Threat: "Parcel will be returned/destroyed"',
    ],
    redFlags: [
      'India Post/Customs never demand payment via SMS links',
      'Legitimate customs notices come by official post/email',
      'Small amount is deliberate — lowers suspicion',
      'Link domain not official (e.g., "indiapost-customs-pay.com")',
      'Urgency: "Pay today or lose parcel"',
    ],
    do: [
      'Check tracking on official courier website directly',
      'Contact courier on official customer care number',
      'If unexpected international parcel: verify with sender',
      'Report phishing to courier\'s official reporting channel',
      'Delete the message',
    ],
    dont: [
      'Do not click the payment link',
      'Do not enter card/UPI details on linked page',
      'Do not pay "customs duty" via SMS link',
      'Do not call numbers in the message',
    ],
    afterIncident: [
      'If paid: Contact bank immediately for chargeback',
      'Report at cybercrime.gov.in and 1930',
      'Monitor card/bank statements',
      'Replace card if details compromised',
    ],
  },
];

export default function SafetyGuidance() {
  return (
    <section className="w-full max-w-4xl mx-auto space-y-6" aria-labelledby="safety-heading">
      <header>
        <h2 id="safety-heading" className="text-3xl font-bold text-white mb-3">
          Safety &amp; Response Guides
        </h2>
        <p className="text-zinc-400 max-w-2xl">
          Scenario-specific guidance for the most common AI-powered scams in India. Based on CERT-In, RBI, CBI, and PMO advisories.
        </p>
      </header>

      <div className="space-y-4">
        {SCENARIOS.map((scenario) => (
          <details key={scenario.id} className="group bg-zinc-900/50 border border-zinc-700 rounded-xl overflow-hidden">
            <summary className="p-5 flex items-center gap-4 cursor-pointer list-none">
              <span className="text-3xl" aria-hidden="true">{scenario.icon}</span>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white group-hover:text-amber-300 transition-colors">
                  {scenario.title}
                </h3>
                <p className="text-zinc-400 text-sm mt-1">{scenario.description}</p>
              </div>
              <svg className="w-5 h-5 text-zinc-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>

            <div className="px-5 pb-5 space-y-5 border-t border-zinc-800">
              {/* What Happens */}
              <div className="bg-red-900/20 border border-red-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-red-200 mb-2 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  How This Scam Works
                </h4>
                <ul className="space-y-1 text-sm text-red-100">
                  {scenario.whatHappens.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-red-400">▸</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Red Flags */}
              <div className="bg-amber-900/20 border border-amber-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-amber-200 mb-2 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  Red Flags (CERT-In Aligned)
                </h4>
                <ul className="space-y-1 text-sm text-amber-100">
                  {scenario.redFlags.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400">▸</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Do */}
              <div className="bg-green-900/20 border border-green-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-green-200 mb-2 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  What TO Do
                </h4>
                <ul className="space-y-1 text-sm text-green-100">
                  {scenario.do.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-green-400">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Don't */}
              <div className="bg-red-900/20 border border-red-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-red-200 mb-2 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  What NOT to Do
                </h4>
                <ul className="space-y-1 text-sm text-red-100">
                  {scenario.dont.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-red-400">✗</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* After Incident */}
              {scenario.afterIncident && (
                <div className="bg-blue-900/20 border border-blue-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-200 mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    If You&apos;ve Already Been Targeted
                  </h4>
                  <ul className="space-y-1 text-sm text-blue-100">
                    {scenario.afterIncident.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-blue-400">→</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </details>
        ))}
      </div>

      {/* Official Resources */}
      <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-zinc-700 rounded-2xl p-6 mt-8">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Verified Official Resources
        </h3>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" className="p-4 bg-zinc-900/50 border border-zinc-700 rounded-lg hover:border-amber-500 transition-colors">
            <p className="font-medium text-white">National Cyber Crime Reporting Portal</p>
            <p className="text-blue-400 font-mono text-xs mt-1">cybercrime.gov.in</p>
            <p className="text-zinc-400 text-xs mt-2">Report all cyber crimes online. Track complaint status.</p>
          </a>
          <a href="tel:1930" className="p-4 bg-zinc-900/50 border border-zinc-700 rounded-lg hover:border-amber-500 transition-colors">
            <p className="font-medium text-white">National Cyber Crime Helpline</p>
            <p className="text-green-400 font-mono text-xl mt-1">1930</p>
            <p className="text-zinc-400 text-xs mt-2">24/7 toll-free. Assisted reporting for financial fraud.</p>
          </a>
          <a href="https://www.sancharsaathi.gov.in/" target="_blank" rel="noopener noreferrer" className="p-4 bg-zinc-900/50 border border-zinc-700 rounded-lg hover:border-amber-500 transition-colors">
            <p className="font-medium text-white">Sanchar Saathi (DoT)</p>
            <p className="text-blue-400 font-mono text-xs mt-1">sancharsaathi.gov.in</p>
            <p className="text-zinc-400 text-xs mt-2">Check mobile connections in your name, block lost phone, verify KYC.</p>
          </a>
          <a href="https://www.cert-in.org.in/" target="_blank" rel="noopener noreferrer" className="p-4 bg-zinc-900/50 border border-zinc-700 rounded-lg hover:border-amber-500 transition-colors">
            <p className="font-medium text-white">CERT-In Incident Reporting</p>
            <p className="text-blue-400 font-mono text-xs mt-1">incident@cert-in.org.in</p>
            <p className="text-zinc-400 text-xs mt-2">1800-11-4949 (toll-free). For security incidents.</p>
          </a>
          <a href="https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=57244" target="_blank" rel="noopener noreferrer" className="p-4 bg-zinc-900/50 border border-zinc-700 rounded-lg hover:border-amber-500 transition-colors">
            <p className="font-medium text-white">RBI Cyber Fraud Guidance</p>
            <p className="text-blue-400 font-mono text-xs mt-1">rbi.org.in</p>
            <p className="text-zinc-400 text-xs mt-2">Official RBI press release on cyber fraud prevention.</p>
          </a>
          <a href="https://sbi.bank.in/en/web/personal-banking/cyber-security" target="_blank" rel="noopener noreferrer" className="p-4 bg-zinc-900/50 border border-zinc-700 rounded-lg hover:border-amber-500 transition-colors">
            <p className="font-medium text-white">SBI Cyber Security Guide</p>
            <p className="text-blue-400 font-mono text-xs mt-1">sbi.bank.in</p>
            <p className="text-zinc-400 text-xs mt-2">Bank-specific security best practices for customers.</p>
          </a>
        </div>
      </div>

      {/* Pause Protocol Summary */}
      <PauseProtocol />
    </section>
  );
}