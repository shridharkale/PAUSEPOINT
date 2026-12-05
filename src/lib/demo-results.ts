import { AnalysisResult, AnalysisResultSchema } from './schemas';
import { sanitizeReportingGuidance } from './analysis-utils';

const RAW_DEMO_RESULTS: Record<string, AnalysisResult> = {
  'digital-arrest': {
    assessment:
      'This transcript exhibits a classic "digital arrest" scam pattern. The caller impersonates a Delhi Police Cyber Crime officer, fabricates a money-laundering case linked to Aadhaar/PAN, forbids hanging up or telling family, and demands an immediate transfer to a fake "RBI safety account." Real law enforcement never conducts arrests or settles cases via video calls.',
    riskLevel: 'HIGH CONCERN',
    warningSigns: [
      {
        tactic: 'AUTHORITY IMPERSONATION',
        evidence: 'Inspector Sharma from Cyber Crime Branch, Delhi Police',
        explanation: 'Claims official police authority to intimidate the recipient into compliance.',
      },
      {
        tactic: 'FEAR AND INTIMIDATION',
        evidence: 'You are under digital arrest for money laundering case CR-2024-045678',
        explanation: 'No "digital arrest" exists in Indian law; this is a fabricated legal threat.',
      },
      {
        tactic: 'ARTIFICIAL URGENCY',
        evidence: 'we will send a team to your home within 30 minutes',
        explanation: 'Creates panic and a tight deadline so you do not pause to verify.',
      },
      {
        tactic: 'FINANCIAL PRESSURE',
        evidence: 'transfer ₹50,000 to the RBI safety account immediately',
        explanation: 'The RBI and police never maintain "safety accounts" for clearing investigations.',
      },
      {
        tactic: 'SECRECY AND ISOLATION',
        evidence: 'Do not tell your family — this is a confidential national security matter. Stay on video call.',
        explanation: 'Isolates you from trusted family members who could warn you.',
      },
    ],
    evidence: [
      'Inspector Sharma from Cyber Crime Branch, Delhi Police',
      'You are under digital arrest for money laundering case CR-2024-045678',
      'we will send a team to your home within 30 minutes',
      'transfer ₹50,000 to the RBI safety account immediately',
      'Do not tell your family — this is a confidential national security matter. Stay on video call.',
    ],
    tactics: [
      'AUTHORITY IMPERSONATION',
      'FEAR AND INTIMIDATION',
      'ARTIFICIAL URGENCY',
      'SECRECY AND ISOLATION',
      'FINANCIAL PRESSURE',
    ],
    strategyInterpretation:
      'INTERPRETATION: The caller is combining fake legal authority with isolation and a 30-minute countdown to coerce an immediate ₹50,000 transfer before you verify with family or real police.',
    immediateActions: [
      {
        step: 1,
        action: 'Hang up the video call immediately',
        reason: 'Real investigative agencies do not place citizens under "digital arrest" over calls.',
      },
      {
        step: 2,
        action: 'Do not transfer money or share Aadhaar, PAN, or bank details',
        reason: 'Once transferred, funds are rapidly moved across mule accounts.',
      },
      {
        step: 3,
        action: 'Tell a trusted family member and report on 1930 / cybercrime.gov.in',
        reason: 'Breaking isolation stops the pressure and helps authorities track the attempt.',
      },
    ],
    pauseProtocol: {
      stop: 'Hang up immediately. Do not stay on the video call and do not send money to any "safety account".',
      verify: 'Remember CBI/PMO guidance: no agency conducts arrests or demands settlement over phone/video. Confirm at a local police station if needed.',
      getHelp: 'Dial 1930, file a report at cybercrime.gov.in, and contact your bank immediately if any payment or ID details were shared.',
    },
    reportingGuidance: sanitizeReportingGuidance(),
    isDemo: true,
    source: 'demo',
  },

  'fake-bank-kyc': {
    assessment:
      'This SMS shows strong phishing indicators. It impersonates HDFC Bank KYC Department, threatens a permanent account freeze within 4 hours, cites PMLA legal action, and pushes a non-official link (hdfc-kyc-update.net) to harvest banking credentials.',
    riskLevel: 'HIGH CONCERN',
    warningSigns: [
      {
        tactic: 'AUTHORITY IMPERSONATION',
        evidence: 'HDFC Bank KYC Department',
        explanation: 'Uses a known bank name and RBI mandate claim to appear official.',
      },
      {
        tactic: 'ARTIFICIAL URGENCY',
        evidence: 'PERMANENTLY FROZEN in 4 hours',
        explanation: 'Short countdown pressures you into clicking before checking your official bank app.',
      },
      {
        tactic: 'CREDENTIAL HARVESTING',
        evidence: 'https://hdfc-kyc-update.net/verify?ref=88291',
        explanation: 'Lookalike domain (not hdfcbank.com) designed to steal login credentials or OTPs.',
      },
      {
        tactic: 'FEAR AND INTIMIDATION',
        evidence: 'Failure to comply will result in legal action under PMLA',
        explanation: 'Citing anti-money-laundering law amplifies fear to bypass caution.',
      },
    ],
    evidence: [
      'HDFC Bank KYC Department',
      'PERMANENTLY FROZEN in 4 hours',
      'https://hdfc-kyc-update.net/verify?ref=88291',
      'Failure to comply will result in legal action under PMLA',
    ],
    tactics: [
      'AUTHORITY IMPERSONATION',
      'ARTIFICIAL URGENCY',
      'CREDENTIAL HARVESTING',
      'FEAR AND INTIMIDATION',
      'IDENTITY MANIPULATION',
    ],
    strategyInterpretation:
      'INTERPRETATION: The sender is using a 4-hour account-freeze threat to drive clicks to a spoofed domain where login details, card numbers, and OTPs can be captured.',
    immediateActions: [
      {
        step: 1,
        action: 'Do not click the link or call the number inside the SMS',
        reason: 'Both the URL and unverified phone numbers can lead directly to attackers.',
      },
      {
        step: 2,
        action: 'Open your official bank mobile app directly to check KYC status',
        reason: 'Legitimate KYC alerts appear inside official banking channels.',
      },
      {
        step: 3,
        action: 'If you already entered details, lock your account via your bank immediately',
        reason: 'Prompt bank notification can block unauthorized transactions.',
      },
    ],
    pauseProtocol: {
      stop: 'Do not tap https://hdfc-kyc-update.net or enter passwords, PINs, or OTPs.',
      verify: 'Open your official bank app directly or call the helpline printed on the back of your bank card.',
      getHelp: 'Contact your bank immediately if you clicked or entered details, and report at 1930 / cybercrime.gov.in.',
    },
    reportingGuidance: sanitizeReportingGuidance(),
    isDemo: true,
    source: 'demo',
  },

  'fake-courier-fee': {
    assessment:
      'This WhatsApp message uses a fake customs/courier fee pretext. It claims an international parcel is held at Mumbai Customs and demands a small ₹350 payment through an unofficial lookalike link before a midnight deadline.',
    riskLevel: 'HIGH CONCERN',
    warningSigns: [
      {
        tactic: 'AUTHORITY IMPERSONATION',
        evidence: 'held at Mumbai Customs',
        explanation: 'Invokes Customs and India Post authority to make a payment link seem routine.',
      },
      {
        tactic: 'FINANCIAL PRESSURE',
        evidence: 'Customs duty of ₹350 is pending. Pay now',
        explanation: 'Small fees lower skepticism, while the linked payment page can harvest card/UPI credentials.',
      },
      {
        tactic: 'IDENTITY MANIPULATION',
        evidence: 'https://india-post-customs-pay.com/pay/INTL987654321',
        explanation: 'Unofficial .com lookalike domain rather than indiapost.gov.in.',
      },
      {
        tactic: 'ARTIFICIAL URGENCY',
        evidence: 'Last date: Today 11:59 PM',
        explanation: 'Same-day parcel-destruction threat discourages checking tracking independently.',
      },
    ],
    evidence: [
      'held at Mumbai Customs',
      'Customs duty of ₹350 is pending. Pay now',
      'https://india-post-customs-pay.com/pay/INTL987654321',
      'Last date: Today 11:59 PM',
    ],
    tactics: [
      'AUTHORITY IMPERSONATION',
      'FINANCIAL PRESSURE',
      'IDENTITY MANIPULATION',
      'ARTIFICIAL URGENCY',
      'CREDENTIAL HARVESTING',
    ],
    strategyInterpretation:
      'INTERPRETATION: Using a low ₹350 fee and a same-night cutoff encourages quick card or UPI entry on a lookalike site, exposing payment credentials to larger unauthorized debits.',
    immediateActions: [
      {
        step: 1,
        action: 'Do not click the payment link or pay ₹350',
        reason: 'The goal is often card/UPI credential theft rather than just ₹350.',
      },
      {
        step: 2,
        action: 'Check tracking directly on the official indiapost.gov.in website',
        reason: 'Only official courier portals show genuine parcel status.',
      },
      {
        step: 3,
        action: 'If card or UPI details were entered, contact your bank immediately',
        reason: 'Immediate card blocking prevents follow-up charges.',
      },
    ],
    pauseProtocol: {
      stop: 'Do not open the payment link or enter card, CVV, or UPI PIN details.',
      verify: 'Type indiapost.gov.in manually to check any tracking number, or confirm with whoever supposedly sent a parcel.',
      getHelp: 'Contact your bank immediately if you paid or entered details, and report to 1930 / cybercrime.gov.in.',
    },
    reportingGuidance: sanitizeReportingGuidance(),
    isDemo: true,
    source: 'demo',
  },

  'fake-job-payment': {
    assessment:
      'This email exhibits classic advance-fee job scam markers. It promises high work-from-home pay for minimal tasks while impersonating Amazon/Flipkart partners and demanding an upfront ₹2,999 "registration fee" via an unofficial link.',
    riskLevel: 'HIGH CONCERN',
    warningSigns: [
      {
        tactic: 'AUTHORITY IMPERSONATION',
        evidence: 'Amazon/Flipkart partner',
        explanation: 'Borrows trusted brand names without an official corporate domain.',
      },
      {
        tactic: 'FINANCIAL PRESSURE',
        evidence: 'Registration fee: ₹2,999 (refundable with first salary)',
        explanation: 'Legitimate employers do not charge candidates upfront registration or training fees.',
      },
      {
        tactic: 'IDENTITY MANIPULATION',
        evidence: 'https://amazon-jobs-register.in/pay/2999',
        explanation: 'Lookalike payment domain not affiliated with official Amazon or Flipkart career sites.',
      },
      {
        tactic: 'ARTIFICIAL URGENCY',
        evidence: 'Training starts tomorrow',
        explanation: 'Pushes immediate payment with "Limited slots" before you verify the employer.',
      },
    ],
    evidence: [
      'Amazon/Flipkart partner',
      'Registration fee: ₹2,999 (refundable with first salary)',
      'https://amazon-jobs-register.in/pay/2999',
      'Training starts tomorrow',
      'Limited slots',
    ],
    tactics: [
      'AUTHORITY IMPERSONATION',
      'FINANCIAL PRESSURE',
      'IDENTITY MANIPULATION',
      'ARTIFICIAL URGENCY',
      'EMOTIONAL EXPLOITATION',
    ],
    strategyInterpretation:
      'INTERPRETATION: Promises of easy WFH income and a "refundable" fee entice job seekers to pay ₹2,999 upfront and potentially share identity documents or follow-up deposits.',
    immediateActions: [
      {
        step: 1,
        action: 'Do not pay any registration, training, or onboarding fee',
        reason: '"Refundable" upfront fees are a hallmark of employment scams.',
      },
      {
        step: 2,
        action: 'Check the company’s official careers portal independently',
        reason: 'Real hiring happens through verified corporate domains and interviews.',
      },
      {
        step: 3,
        action: 'If you paid or shared ID documents, contact your bank and report on 1930',
        reason: 'Early reporting helps dispute transfers and protect against ID misuse.',
      },
    ],
    pauseProtocol: {
      stop: 'Do not pay ₹2,999, do not click amazon-jobs-register.in, and do not send Aadhaar/PAN copies.',
      verify: 'Look up official job postings directly on amazon.jobs or flipkartcareers.com.',
      getHelp: 'Contact your bank immediately if money was sent, and report the scam at 1930 / cybercrime.gov.in.',
    },
    reportingGuidance: sanitizeReportingGuidance(),
    isDemo: true,
    source: 'demo',
  },

  'cloned-relative': {
    assessment:
      'This transcript is HIGH CONCERN for a family-emergency / suspected voice-cloning scam. It combines intense emotional distress (accident and police detention), an urgent ₹15,000 UPI transfer demand, and explicit instructions not to tell anyone.',
    riskLevel: 'HIGH CONCERN',
    warningSigns: [
      {
        tactic: 'EMOTIONAL EXPLOITATION',
        evidence: 'met with an accident near [location]. Police have detained me',
        explanation: 'Triggers panic about a loved one’s safety so you act on emotion rather than verification.',
      },
      {
        tactic: 'FINANCIAL PRESSURE',
        evidence: 'I need ₹15,000 immediately for settlement',
        explanation: 'Demands instant payment to an unverified UPI handle (9876543210@paytm).',
      },
      {
        tactic: 'SECRECY AND ISOLATION',
        evidence: "Please don't tell anyone, they said it will complicate the case",
        explanation: 'Secrecy prevents you from calling other family members who would immediately spot the lie.',
      },
      {
        tactic: 'ARTIFICIAL URGENCY',
        evidence: 'Please hurry',
        explanation: 'Rushes you to transfer funds before you call your relative’s real number.',
      },
    ],
    evidence: [
      'met with an accident near [location]. Police have detained me',
      'I need ₹15,000 immediately for settlement',
      "Please don't tell anyone, they said it will complicate the case",
      '9876543210@paytm',
      'Please hurry',
    ],
    tactics: [
      'EMOTIONAL EXPLOITATION',
      'IDENTITY MANIPULATION',
      'FINANCIAL PRESSURE',
      'SECRECY AND ISOLATION',
      'ARTIFICIAL URGENCY',
    ],
    strategyInterpretation:
      'INTERPRETATION: Even if a voice sounds familiar, scammers exploit panic and secrecy to secure an irreversible UPI transfer before you call your relative on their saved number. Note: PAUSEPOINT analyzes text tactics only and cannot forensically verify audio.',
    immediateActions: [
      {
        step: 1,
        action: 'Do not send money to 9876543210@paytm',
        reason: 'Verify the relative’s safety directly first; UPI transfers settle instantly.',
      },
      {
        step: 2,
        action: 'Hang up and call your parent/relative on their saved, known phone number',
        reason: 'Calling the real saved number breaks any spoofed caller ID or voice-cloning pretext.',
      },
      {
        step: 3,
        action: 'Ask a shared family question or safe word and check with other relatives',
        reason: 'Independent family confirmation immediately exposes impersonation.',
      },
    ],
    pauseProtocol: {
      stop: 'Pause and do not transfer ₹15,000 or obey the request to keep this secret.',
      verify: 'Call your relative directly on their saved phone number and confirm with another family member or your family safe word.',
      getHelp: 'If money was sent, contact your bank/UPI provider immediately and report at 1930 / cybercrime.gov.in.',
    },
    reportingGuidance: sanitizeReportingGuidance(),
    isDemo: true,
    source: 'demo',
  },

  'legitimate-bank': {
    assessment:
      'No strong scam manipulation indicators were detected in this transactional OTP alert. It notifies you of a specific ₹4,500 transaction, explicitly warns you NOT to share the OTP with anyone, gives no suspicious third-party link, and points only to the official bank helpline and domain.',
    riskLevel: 'NO STRONG INDICATORS DETECTED',
    warningSigns: [],
    evidence: [
      'Do not share this OTP with anyone',
      'https://www.hdfcbank.com',
      '1800-202-6161',
    ],
    tactics: [],
    strategyInterpretation:
      'INTERPRETATION: This matches a standard automated bank OTP alert. However, if you did NOT initiate a ₹4,500 transaction at BigBasket, someone else may have entered your card or account details — contact your bank directly without sharing the OTP.',
    immediateActions: [
      {
        step: 1,
        action: 'If you initiated this ₹4,500 purchase, no extra verification action is needed',
        reason: 'Standard OTP alerts inform you while reminding you to keep the code private.',
      },
      {
        step: 2,
        action: 'If you did NOT initiate this transaction, never share the OTP and check your official banking app',
        reason: 'An unexpected OTP can mean someone is attempting an unauthorized login or charge.',
      },
    ],
    pauseProtocol: {
      stop: 'Never share this OTP with any caller, friend, or support agent — even if they claim to be from the bank.',
      verify: 'If you did not request this OTP, open your official banking app directly or call the number on your bank card.',
      getHelp: 'If you suspect unauthorized card/account access, contact your bank immediately and report suspicious attempts to 1930 / cybercrime.gov.in.',
    },
    reportingGuidance: sanitizeReportingGuidance(),
    isDemo: true,
    source: 'demo',
  },

  'ambiguous-personal': {
    assessment:
      'This message contains no overt threats, payment links, or urgent money demands, so it is not classified as HIGH CONCERN. However, unsolicited "reconnection" messages from claimed acquaintances can either be genuine or the opening pretext of a social-engineering scam — independent verification is recommended.',
    riskLevel: 'NEEDS VERIFICATION',
    warningSigns: [
      {
        tactic: 'IDENTITY MANIPULATION',
        evidence: 'This is Priya from your college batch',
        explanation: 'Unverified identity from an unfamiliar number or account could be genuine or a social-engineering pretext.',
      },
    ],
    evidence: ['This is Priya from your college batch'],
    tactics: [],
    strategyInterpretation:
      'INTERPRETATION: There is no financial request yet, so this could be an old classmate reaching out. Still, scammers often build rapport over casual coffee/catch-up texts before pivoting to investment tips or emergencies later.',
    immediateActions: [
      {
        step: 1,
        action: 'Verify through a known saved contact or mutual college friend',
        reason: 'Confirms whether Priya actually changed numbers or is visiting Bangalore.',
      },
      {
        step: 2,
        action: 'Avoid sharing sensitive personal, financial, or workplace information until identity is confirmed',
        reason: 'Protects privacy if the account is spoofed or misdirected.',
      },
    ],
    pauseProtocol: {
      stop: 'Do not assume identity from a name alone, and do not share OTPs, personal documents, or financial details.',
      verify: 'Message Priya on her previously saved number/social profile or ask a mutual classmate to confirm.',
      getHelp: 'If the conversation later shifts to urgent money, crypto, or secrecy, stop engaging and contact 1930 / cybercrime.gov.in if targeted.',
    },
    reportingGuidance: sanitizeReportingGuidance(),
    isDemo: true,
    source: 'demo',
  },
};

export const DEMO_RESULTS: Record<string, AnalysisResult> = Object.fromEntries(
  Object.entries(RAW_DEMO_RESULTS).map(([id, value]) => [id, AnalysisResultSchema.parse(value)])
);

export function getDemoResult(scenarioId: string): AnalysisResult | null {
  const result = DEMO_RESULTS[scenarioId];
  if (!result) return null;
  return {
    ...result,
    analyzedAt: new Date().toISOString(),
  };
}
