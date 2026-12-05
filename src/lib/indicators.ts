import { AnalysisResult, RiskLevel } from './schemas';
import { sanitizeReportingGuidance } from './analysis-utils';

export type IndicatorSeverity = 'high' | 'medium' | 'info';

export interface DeterministicIndicator {
  id: string;
  label: string;
  severity: IndicatorSeverity;
  detail: string;
  matches: string[];
  tactic?: string;
}

export interface IndicatorSummary {
  urls: string[];
  shortenerUrls: string[];
  lookalikeDomains: { domain: string; mimics: string }[];
  upiIds: string[];
  phoneNumbers: string[];
  indicators: DeterministicIndicator[];
  suggestedRiskLevel: RiskLevel;
}

const URL_SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'rb.gy',
  'is.gd',
  'cutt.ly',
  'shorturl.at',
  'tiny.cc',
  'ow.ly',
  'surl.li',
  'short.link',
]);

const KNOWN_BRANDS: { keyword: string; officialDomains: string[]; label: string }[] = [
  { keyword: 'hdfc', officialDomains: ['hdfcbank.com'], label: 'HDFC Bank' },
  { keyword: 'sbi', officialDomains: ['sbi.co.in', 'sbi.bank.in', 'onlinesbi.sbi'], label: 'State Bank of India' },
  { keyword: 'icici', officialDomains: ['icicibank.com'], label: 'ICICI Bank' },
  { keyword: 'axis', officialDomains: ['axisbank.com'], label: 'Axis Bank' },
  { keyword: 'uidai', officialDomains: ['uidai.gov.in'], label: 'UIDAI / Aadhaar' },
  { keyword: 'aadhaar', officialDomains: ['uidai.gov.in'], label: 'UIDAI / Aadhaar' },
  { keyword: 'indiapost', officialDomains: ['indiapost.gov.in'], label: 'India Post' },
  { keyword: 'india-post', officialDomains: ['indiapost.gov.in'], label: 'India Post' },
  { keyword: 'amazon', officialDomains: ['amazon.in', 'amazon.com'], label: 'Amazon' },
  { keyword: 'flipkart', officialDomains: ['flipkart.com'], label: 'Flipkart' },
  { keyword: 'rbi', officialDomains: ['rbi.org.in'], label: 'Reserve Bank of India' },
  { keyword: 'cybercrime', officialDomains: ['cybercrime.gov.in'], label: 'National Cybercrime Portal' },
  { keyword: 'incometax', officialDomains: ['incometax.gov.in'], label: 'Income Tax India' },
  { keyword: 'paytm', officialDomains: ['paytm.com'], label: 'Paytm' },
  { keyword: 'phonepe', officialDomains: ['phonepe.com'], label: 'PhonePe' },
];

const EMAIL_DOMAIN_TLDS = /\.(com|in|org|net|edu|gov|co|io|ai|uk|us|xyz|info|biz)$/i;

function dedupe(values: string[]): string[] {
  return Array.from(new Set(values.map((v) => v.trim()).filter(Boolean)));
}

function extractUrls(text: string): string[] {
  const withScheme = text.match(/https?:\/\/[^\s<>"{}|\\^`[\]]+/gi) ?? [];
  // Also catch bare shortener or suspicious domain paths (e.g. bit.ly/abc, hdfc-kyc.net/verify)
  const bareUrls =
    text.match(
      /(?<![@\w.-])(?:bit\.ly|tinyurl\.com|t\.co|goo\.gl|rb\.gy|is\.gd|cutt\.ly|shorturl\.at|tiny\.cc|ow\.ly|surl\.li)\/[^\s<>"{}|\\^`[\]]+/gi
    ) ?? [];
  const normalizedBare = bareUrls.map((u) => `https://${u}`);
  return dedupe([...withScheme, ...normalizedBare].map((u) => u.replace(/[.,;!?)]+$/, '')));
}

function getHostname(rawUrl: string): string | null {
  try {
    return new URL(rawUrl).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return null;
  }
}

function isOfficialDomain(hostname: string, officialDomains: string[]): boolean {
  return officialDomains.some(
    (official) => hostname === official || hostname.endsWith(`.${official}`)
  );
}

function findLookalikeDomains(urls: string[]): { domain: string; mimics: string }[] {
  const results: { domain: string; mimics: string }[] = [];
  const seen = new Set<string>();

  for (const rawUrl of urls) {
    const hostname = getHostname(rawUrl);
    if (!hostname) continue;

    for (const brand of KNOWN_BRANDS) {
      if (hostname.includes(brand.keyword) && !isOfficialDomain(hostname, brand.officialDomains)) {
        if (!seen.has(hostname)) {
          seen.add(hostname);
          results.push({ domain: hostname, mimics: brand.label });
        }
        break;
      }
    }
  }
  return results;
}

function extractUpiIds(text: string): string[] {
  const matches = text.match(/\b[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9.-]{2,}\b/g) ?? [];
  return dedupe(
    matches.filter((candidate) => {
      const domain = candidate.split('@')[1]?.toLowerCase() ?? '';
      // UPI handles typically have no dot (e.g. @paytm, @okicici, @ybl, @oksbi, @ibl)
      return !EMAIL_DOMAIN_TLDS.test(domain) && !domain.includes('.');
    })
  );
}

function extractPhoneNumbers(text: string): string[] {
  const matches =
    text.match(/(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}|\b1800[\s-]?\d{3,4}[\s-]?\d{3,4}\b|\+91-[\dX-]{8,}/gi) ??
    [];
  return dedupe(matches);
}

function collectRegexMatches(text: string, regex: RegExp): string[] {
  const matches = text.match(regex) ?? [];
  return dedupe(matches);
}

/**
 * Runs deterministic, zero-AI pattern extraction on submitted text.
 * Indicators are reasons to pause and verify — never proof of fraud or live database checks.
 */
export function extractIndicators(content: string): IndicatorSummary {
  const urls = extractUrls(content);
  const shortenerUrls = urls.filter((u) => {
    const host = getHostname(u);
    return host ? URL_SHORTENERS.has(host) : false;
  });
  const lookalikeDomains = findLookalikeDomains(urls);
  const upiIds = extractUpiIds(content);
  const phoneNumbers = extractPhoneNumbers(content);

  const indicators: DeterministicIndicator[] = [];

  // Legitimate transactional safety disclaimer check ("do not share this OTP")
  const hasAntiShareWarning =
    /\b(?:do not|don't|never)\s+share\s+(?:this\s+)?(?:otp|pin|cvv|password)\b/i.test(content);
  const hasCredentialRequest =
    /\b(?:share|send|enter|verify|confirm|provide|tell(?:\s+us|\s+me)?)\s+(?:your\s+)?(?:otp|pin|cvv|password|aadhaar|pan|bank\s+account)\b/i.test(
      content
    ) ||
    (/\b(?:otp|pin|cvv)\b/i.test(content) && !hasAntiShareWarning);

  if (hasCredentialRequest) {
    const matches = collectRegexMatches(
      content,
      /\b(?:share|send|enter|verify|confirm|provide|tell(?:\s+us|\s+me)?)\s+(?:your\s+)?(?:otp|pin|cvv|password|aadhaar|pan|bank\s+account)\b|\b(?:otp|pin|cvv)\b/gi
    );
    indicators.push({
      id: 'credential-request',
      label: 'Sensitive credential or ID request',
      severity: 'high',
      detail: 'Mentions entering or sharing OTP, PIN, CVV, password, or government ID details.',
      matches,
      tactic: 'CREDENTIAL HARVESTING',
    });
  }

  const arrestOrFreezeMatches = collectRegexMatches(
    content,
    /\b(?:digital\s+arrest|money\s+laundering|terrorist\s+funding|permanently\s+frozen|account\s+(?:will\s+be\s+)?(?:frozen|blocked|suspended)|deactivated|legal\s+action|pmla|detained|arrest\s+warrant|send\s+a\s+team|cyber\s+crime\s+branch)\b/gi
  );
  if (arrestOrFreezeMatches.length > 0) {
    indicators.push({
      id: 'arrest-or-freeze-threat',
      label: 'Arrest, legal, or account-freeze threat',
      severity: 'high',
      detail: 'Uses threats of arrest, detention, legal prosecution, or account deactivation.',
      matches: arrestOrFreezeMatches,
      tactic: 'FEAR AND INTIMIDATION',
    });
  }

  const stayOnCallMatches = collectRegexMatches(
    content,
    /\b(?:stay\s+on\s+(?:the\s+|this\s+)?(?:video\s+)?call|do\s+not\s+(?:disconnect|hang\s+up|cut\s+the\s+call)|don't\s+disconnect|remain\s+on\s+(?:the\s+)?call)\b/gi
  );
  if (stayOnCallMatches.length > 0) {
    indicators.push({
      id: 'stay-on-call',
      label: '"Stay on the call" isolation pressure',
      severity: 'high',
      detail: 'Pressures the recipient not to hang up, a hallmark of digital arrest scams.',
      matches: stayOnCallMatches,
      tactic: 'SECRECY AND ISOLATION',
    });
  }

  const secrecyMatches = collectRegexMatches(
    content,
    /\b(?:do\s+not\s+tell|don't\s+tell|don't\s+share\s+this|confidential\s+(?:national\s+security\s+)?matter|keep\s+(?:this\s+)?secret|complicate\s+the\s+case)\b/gi
  );
  if (secrecyMatches.length > 0) {
    indicators.push({
      id: 'secrecy-demand',
      label: 'Secrecy / isolation demand',
      severity: 'high',
      detail: 'Asks you not to tell family or anyone else, blocking independent verification.',
      matches: secrecyMatches,
      tactic: 'SECRECY AND ISOLATION',
    });
  }

  const remoteAccessMatches = collectRegexMatches(
    content,
    /\b(?:anydesk|teamviewer|quicksupport|rustdesk|screen\s+shar(?:e|ing)|download\s+(?:the\s+)?apk|install\s+(?:this\s+)?app)\b/gi
  );
  if (remoteAccessMatches.length > 0) {
    indicators.push({
      id: 'remote-access',
      label: 'Remote-access app or APK prompt',
      severity: 'high',
      detail: 'Mentions remote-desktop software or sideloading apps, which can hand over device control.',
      matches: remoteAccessMatches,
      tactic: 'CREDENTIAL HARVESTING',
    });
  }

  const urgentPaymentMatches = collectRegexMatches(
    content,
    /\b(?:transfer\s+(?:₹|rs\.?|inr)?\s*[\d,]+|pay\s+now|pay\s+here|registration\s+fee|customs\s+duty|settlement|safety\s+account|refundable\s+with\s+first\s+salary|need\s+(?:₹|rs\.?|inr)?\s*[\d,]+\s+immediately)\b/gi
  );
  if (urgentPaymentMatches.length > 0) {
    indicators.push({
      id: 'urgent-payment',
      label: 'Urgent payment or fee demand',
      severity: 'high',
      detail: 'Requests immediate money transfer, fee, settlement, or deposit.',
      matches: urgentPaymentMatches,
      tactic: 'FINANCIAL PRESSURE',
    });
  }

  const urgencyMatches = collectRegexMatches(
    content,
    /\b(?:immediately|within\s+\d+\s+(?:minutes?|hours?)|last\s+(?:date|chance)|today\s+11:59|hurry|limited\s+slots|immediate\s+joining)\b/gi
  );
  if (urgencyMatches.length > 0) {
    indicators.push({
      id: 'urgency-language',
      label: 'Time-pressure / urgency wording',
      severity: 'medium',
      detail: 'Creates a tight deadline to push action before you verify.',
      matches: urgencyMatches,
      tactic: 'ARTIFICIAL URGENCY',
    });
  }

  if (lookalikeDomains.length > 0) {
    indicators.push({
      id: 'lookalike-domain',
      label: 'Lookalike brand domain in link',
      severity: 'high',
      detail: `Link contains a brand name (${lookalikeDomains.map((d) => d.mimics).join(', ')}) on an unofficial domain.`,
      matches: lookalikeDomains.map((d) => d.domain),
      tactic: 'IDENTITY MANIPULATION',
    });
  }

  if (shortenerUrls.length > 0) {
    indicators.push({
      id: 'url-shortener',
      label: 'Shortened URL hides destination',
      severity: 'medium',
      detail: 'Shortened links mask the final website address.',
      matches: shortenerUrls,
      tactic: 'IDENTITY MANIPULATION',
    });
  } else if (urls.length > 0 && lookalikeDomains.length === 0) {
    // Check if every URL is on an official known brand domain
    const allKnownOfficial = urls.every((u) => {
      const host = getHostname(u);
      return host ? KNOWN_BRANDS.some((b) => isOfficialDomain(host, b.officialDomains)) : false;
    });
    if (!allKnownOfficial) {
      indicators.push({
        id: 'external-url',
        label: 'Contains external link',
        severity: 'info',
        detail: 'Verify the domain independently before opening or entering details.',
        matches: urls,
      });
    }
  }

  if (upiIds.length > 0) {
    indicators.push({
      id: 'upi-id-present',
      label: 'UPI ID detected',
      severity: 'medium',
      detail: 'Message includes a UPI payment handle. Verify the recipient before paying.',
      matches: upiIds,
      tactic: 'FINANCIAL PRESSURE',
    });
  }

  if (phoneNumbers.length > 0) {
    indicators.push({
      id: 'phone-number-present',
      label: 'Phone number detected',
      severity: 'info',
      detail: 'Do not rely solely on phone numbers inside an unverified message; call official numbers from your card or trusted directory.',
      matches: phoneNumbers,
    });
  }

  const highCount = indicators.filter((i) => i.severity === 'high').length;
  const mediumCount = indicators.filter((i) => i.severity === 'medium').length;

  let suggestedRiskLevel: RiskLevel = 'NO STRONG INDICATORS DETECTED';
  if (highCount >= 2 || (highCount >= 1 && mediumCount >= 1)) {
    suggestedRiskLevel = 'HIGH CONCERN';
  } else if (highCount === 1 || mediumCount >= 1 || lookalikeDomains.length > 0) {
    suggestedRiskLevel = 'NEEDS VERIFICATION';
  }

  return {
    urls,
    shortenerUrls,
    lookalikeDomains,
    upiIds,
    phoneNumbers,
    indicators,
    suggestedRiskLevel,
  };
}

/**
 * Deterministic fallback analysis returned when the AI model fails, times out, or produces invalid output.
 */
export function buildRulesFallbackResult(
  content: string,
  contentType: string,
  isDemo = false,
  requestId?: string
): AnalysisResult {
  const summary = extractIndicators(content);

  const warningSigns = summary.indicators
    .filter((ind) => ind.severity !== 'info' || summary.indicators.length <= 2)
    .map((ind) => ({
      tactic: ind.tactic ?? 'VERIFICATION SIGNAL',
      evidence: ind.matches[0] ?? ind.label,
      explanation: ind.detail,
    }));

  const tactics = Array.from(
    new Set(summary.indicators.map((ind) => ind.tactic).filter((t): t is string => Boolean(t)))
  );

  const evidence = Array.from(
    new Set(
      summary.indicators
        .flatMap((ind) => ind.matches)
        .filter((m) => m.length >= 2)
    )
  ).slice(0, 8);

  const riskLevel = summary.suggestedRiskLevel;

  const assessment =
    riskLevel === 'HIGH CONCERN'
      ? `Rule-based fallback check for this ${contentType} message detected multiple high-concern manipulation signals (${tactics.join(', ') || 'pressure and payment/threat patterns'}). Pause immediately and verify through an independent official channel before taking any action.`
      : riskLevel === 'NEEDS VERIFICATION'
      ? `Rule-based fallback check for this ${contentType} message detected signals that warrant independent verification before you click links, reply, or transfer funds.`
      : `Rule-based fallback check did not detect strong scam manipulation indicators in this ${contentType} message. However, absence of detected patterns is not proof of legitimacy — stay cautious if anything feels unexpected.`;

  return {
    assessment,
    riskLevel,
    warningSigns,
    evidence,
    tactics,
    strategyInterpretation:
      riskLevel === 'NO STRONG INDICATORS DETECTED'
        ? 'INTERPRETATION: No strong pressure or credential-harvesting patterns were matched by the deterministic rule engine (AI analysis was unavailable for this request).'
        : 'INTERPRETATION: Pattern matches suggest pressure to act quickly, isolate the recipient, or route payment/credentials through unverified channels (generated by deterministic fallback rules while AI analysis was unavailable).',
    immediateActions:
      riskLevel === 'NO STRONG INDICATORS DETECTED'
        ? [
            {
              step: 1,
              action: 'Confirm context independently if anything seems unusual',
              reason: 'Automated rules cannot catch every social engineering pretext.',
            },
            {
              step: 2,
              action: 'Never share OTPs, PINs, or passwords even for genuine alerts',
              reason: 'Official banks warn customers never to disclose one-time codes.',
            },
          ]
        : [
            {
              step: 1,
              action: 'Stop all interaction and do not send money or share OTP/PIN/ID details',
              reason: 'Breaking urgency removes the scammer’s primary leverage.',
            },
            {
              step: 2,
              action: 'Verify independently using a saved contact or official website/app typed manually',
              reason: 'Links and phone numbers inside suspicious messages may be spoofed.',
            },
            {
              step: 3,
              action: 'If money or credentials were shared, contact your bank immediately and report to 1930',
              reason: 'Fast reporting improves the chance of freezing fraudulent transfers.',
            },
          ],
    pauseProtocol: {
      stop: 'Do not transfer money, click links, install remote-access apps, or share OTP/PIN/Aadhaar/PAN.',
      verify: 'Verify directly using your bank card helpline, an official website you type yourself, or a saved family number.',
      getHelp: 'Call 1930, report at cybercrime.gov.in, and contact your bank immediately if any funds or credentials were exposed.',
    },
    reportingGuidance: sanitizeReportingGuidance(),
    isDemo,
    source: 'rules-fallback',
    analyzedAt: new Date().toISOString(),
    requestId,
  };
}
