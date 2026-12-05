'use client';

import { useState } from 'react';
import { OFFICIAL_PORTAL_URL } from '@/lib/analysis-utils';

type AnswerValue = 'yes' | 'no' | 'unsure';

interface CallQuestion {
  id: string;
  prompt: string;
  hint: string;
}

const QUESTIONS: CallQuestion[] = [
  {
    id: 'authority-or-relative',
    prompt: 'Is the caller claiming to be Police, CBI, RBI, Court, Bank, Customs — OR a relative in a sudden emergency?',
    hint: 'Scammers impersonate trusted authorities or family members to make you comply quickly.',
  },
  {
    id: 'threat-or-crisis',
    prompt: 'Are they threatening arrest, legal action, account/SIM freeze, or claiming an urgent accident/crisis?',
    hint: 'Remember: No police, CBI, or agency conducts "digital arrest" or investigates via video call.',
  },
  {
    id: 'isolation-secrecy',
    prompt: 'Are they telling you to stay on the call, keep it secret, or NOT tell family?',
    hint: 'Demanding secrecy or refusing to let you hang up is a primary manipulation tactic.',
  },
  {
    id: 'money-otp-remote',
    prompt: 'Are they asking for money, an OTP/PIN/CVV, or asking you to install AnyDesk / TeamViewer / screen-share?',
    hint: 'Never send money to "settle" a case or install remote-access apps for support.',
  },
];

interface VerdictConfig {
  level: 'HIGH CONCERN' | 'NEEDS VERIFICATION' | 'NO STRONG CALL INDICATORS';
  title: string;
  subtitle: string;
  containerClass: string;
  badgeClass: string;
  stop: string;
  verify: string;
  getHelp: string;
}

function getCallVerdict(answers: Record<string, AnswerValue>): VerdictConfig {
  const threat = answers['threat-or-crisis'] === 'yes';
  const secrecy = answers['isolation-secrecy'] === 'yes';
  const moneyOrRemote = answers['money-otp-remote'] === 'yes';
  const impersonation = answers['authority-or-relative'] === 'yes';
  const hasUnsure = Object.values(answers).some((v) => v === 'unsure');

  if (threat || secrecy || moneyOrRemote) {
    return {
      level: 'HIGH CONCERN',
      title: 'HIGH CONCERN — HANG UP RIGHT NOW',
      subtitle: 'Strong scam pressure indicators detected on this call. Break contact immediately before taking any action.',
      containerClass: 'bg-red-950/90 border-2 border-red-500 text-white',
      badgeClass: 'bg-red-600 text-white',
      stop: 'Hang up immediately. Do NOT transfer money, share any OTP/PIN/CVV/Aadhaar, or install AnyDesk, TeamViewer, or any APK.',
      verify: 'Call your bank using the number on the back of your card, or call your relative on their saved phone number you already have.',
      getHelp: 'Call 1930 now, report at cybercrime.gov.in, and contact your bank immediately if you shared financial details or sent money.',
    };
  }

  if (impersonation || hasUnsure) {
    return {
      level: 'NEEDS VERIFICATION',
      title: 'NEEDS VERIFICATION — PAUSE & CHECK INDEPENDENTLY',
      subtitle: 'Even without overt threats, unverified callers claiming authority or family ties must be confirmed independently.',
      containerClass: 'bg-amber-950/90 border-2 border-amber-500 text-white',
      badgeClass: 'bg-amber-500 text-black',
      stop: 'End the call politely before sharing personal information, OTPs, or payment details.',
      verify: 'Dial the official number from your bank card, official .gov.in website, or your family member’s saved contact.',
      getHelp: 'Ask a trusted family member nearby to double-check with you, or call 1930 if anything feels suspicious.',
    };
  }

  return {
    level: 'NO STRONG CALL INDICATORS',
    title: 'NO STRONG CALL-PRESSURE INDICATORS',
    subtitle: 'None of the major pressure triggers were reported, but stay alert — hang up anytime if the caller starts rushing you.',
    containerClass: 'bg-green-950/80 border-2 border-green-500 text-white',
    badgeClass: 'bg-green-500 text-black',
    stop: 'Never share OTPs, PINs, passwords, or remote screen access on any call — even polite ones.',
    verify: 'If the caller asks for any action later, pause and confirm through an official channel you look up yourself.',
    getHelp: 'If you ever feel pressured or suspect fraud, dial 1930 or visit cybercrime.gov.in.',
  };
}

export default function SuspiciousCallMode() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});

  const isComplete = stepIndex >= QUESTIONS.length;
  const currentQuestion = QUESTIONS[stepIndex];
  const verdict = isComplete ? getCallVerdict(answers) : null;

  const handleAnswer = (value: AnswerValue) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
    setStepIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
  };

  return (
    <section
      id="call-check"
      className="w-full max-w-4xl mx-auto rounded-2xl border-2 border-amber-500/60 bg-zinc-950 p-6 sm:p-8 shadow-xl space-y-6"
      aria-labelledby="call-check-heading"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-zinc-800 pb-4">
        <div>
          <span className="inline-block px-2.5 py-1 rounded bg-amber-500 text-black font-bold text-xs uppercase tracking-wider mb-2">
            Tap-Only Triage • No AI Delay
          </span>
          <h2 id="call-check-heading" className="text-2xl sm:text-3xl font-bold text-white">
            Are you on a suspicious call right now?
          </h2>
          <p className="text-base text-zinc-300 mt-1">
            Answer 4 quick taps while on the line — works offline with zero waiting.
          </p>
        </div>
        {stepIndex > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="self-start px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            Start Over
          </button>
        )}
      </div>

      {!isComplete && currentQuestion ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-sm font-mono text-amber-300">
            <span>
              Question {stepIndex + 1} of {QUESTIONS.length}
            </span>
            <span>{Math.round(((stepIndex + 1) / QUESTIONS.length) * 100)}%</span>
          </div>
          <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden" aria-hidden="true">
            <div
              className="h-full bg-amber-500 transition-all duration-200"
              style={{ width: `${((stepIndex + 1) / QUESTIONS.length) * 100}%` }}
            />
          </div>

          <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-5 sm:p-6 space-y-3">
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {currentQuestion.prompt}
            </h3>
            <p className="text-sm sm:text-base text-zinc-300">{currentQuestion.hint}</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-3" role="group" aria-label={`Answer for question ${stepIndex + 1}`}>
            <button
              type="button"
              onClick={() => handleAnswer('yes')}
              className="py-4 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-lg transition-colors focus:outline-none focus:ring-4 focus:ring-amber-400"
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => handleAnswer('no')}
              className="py-4 px-6 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-white font-bold text-lg transition-colors focus:outline-none focus:ring-4 focus:ring-amber-400"
            >
              No
            </button>
            <button
              type="button"
              onClick={() => handleAnswer('unsure')}
              className="py-4 px-6 rounded-xl bg-amber-600 hover:bg-amber-500 text-black font-bold text-lg transition-colors focus:outline-none focus:ring-4 focus:ring-white"
            >
              Not Sure
            </button>
          </div>

          {stepIndex > 0 && (
            <button
              type="button"
              onClick={handleBack}
              className="text-sm text-zinc-300 hover:text-amber-300 underline focus:outline-none focus:ring-2 focus:ring-amber-400 rounded px-1"
            >
              ← Back to previous question
            </button>
          )}
        </div>
      ) : (
        verdict && (
          <div className="space-y-6" aria-live="polite">
            <div className={`rounded-2xl p-6 space-y-3 ${verdict.containerClass}`}>
              <span className={`inline-block px-3 py-1 rounded-md text-xs font-mono font-bold ${verdict.badgeClass}`}>
                {verdict.level}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{verdict.title}</h3>
              <p className="text-base sm:text-lg text-zinc-100">{verdict.subtitle}</p>
            </div>

            {/* Hang-up script */}
            <div className="bg-zinc-900 border-2 border-amber-500 rounded-xl p-5 space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                Say This Out Loud &amp; Hang Up
              </p>
              <p className="text-xl sm:text-2xl font-bold text-white">
                &ldquo;I will call the official number myself.&rdquo;
              </p>
              <p className="text-sm text-zinc-300">
                You do not owe an explanation or permission to disconnect. Hang up immediately.
              </p>
            </div>

            {/* STOP / VERIFY / GET HELP */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-red-950/70 border border-red-600 rounded-xl p-5 space-y-2">
                <h4 className="text-lg font-bold text-red-200">STOP</h4>
                <p className="text-sm sm:text-base text-red-50 leading-relaxed">{verdict.stop}</p>
              </div>
              <div className="bg-amber-950/70 border border-amber-600 rounded-xl p-5 space-y-2">
                <h4 className="text-lg font-bold text-amber-200">VERIFY</h4>
                <p className="text-sm sm:text-base text-amber-50 leading-relaxed">{verdict.verify}</p>
              </div>
              <div className="bg-green-950/70 border border-green-600 rounded-xl p-5 space-y-2">
                <h4 className="text-lg font-bold text-green-200">GET HELP</h4>
                <p className="text-sm sm:text-base text-green-50 leading-relaxed">{verdict.getHelp}</p>
              </div>
            </div>

            {/* Immediate Official Channels */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <a
                href="tel:1930"
                className="text-center px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-base transition-colors focus:outline-none focus:ring-4 focus:ring-white"
              >
                Call 1930 (Cyber Helpline)
              </a>
              <a
                href={OFFICIAL_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center px-5 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-white font-semibold text-base transition-colors focus:outline-none focus:ring-4 focus:ring-amber-400"
              >
                Report at cybercrime.gov.in
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="text-center px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-medium text-base transition-colors focus:outline-none focus:ring-4 focus:ring-amber-400"
              >
                Check Another Call
              </button>
            </div>
          </div>
        )
      )}
    </section>
  );
}
