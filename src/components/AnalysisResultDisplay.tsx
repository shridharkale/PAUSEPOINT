'use client';

import { AnalysisResult } from '@/lib/schemas';
import { OFFICIAL_PORTAL_URL } from '@/lib/analysis-utils';

interface AnalysisResultDisplayProps {
  result: AnalysisResult;
}

const RISK_COLORS = {
  'HIGH CONCERN': 'bg-red-900/40 border-red-600 text-red-200',
  'NEEDS VERIFICATION': 'bg-amber-900/40 border-amber-600 text-amber-200',
  'NO STRONG INDICATORS DETECTED': 'bg-green-900/40 border-green-600 text-green-200',
} as const;

const TACTIC_ICONS: Record<string, string> = {
  'AUTHORITY IMPERSONATION': '🛡️',
  'FEAR AND INTIMIDATION': '⚠️',
  'ARTIFICIAL URGENCY': '⏱️',
  'SECRECY AND ISOLATION': '🤐',
  'FINANCIAL PRESSURE': '💰',
  'CREDENTIAL HARVESTING': '🔑',
  'EMOTIONAL EXPLOITATION': '💔',
  'IDENTITY MANIPULATION': '🎭',
};

export default function AnalysisResultDisplay({ result }: AnalysisResultDisplayProps) {
  const riskClass = RISK_COLORS[result.riskLevel] || 'bg-zinc-800 border-zinc-600 text-zinc-200';

  return (
    <section className="space-y-6 animate-fade-in" aria-live="polite">
      {/* Risk Banner */}
      <div className={`p-4 rounded-xl border ${riskClass}`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <span className="text-xs font-mono tracking-wider uppercase opacity-70">Risk Classification</span>
            <h3 className="text-xl font-bold mt-1">{result.riskLevel}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.isDemo && (
              <span className="px-2 py-0.5 bg-zinc-800 text-zinc-200 border border-zinc-600 text-xs rounded font-mono">
                DEMONSTRATION RESULT
              </span>
            )}
            {result.source === 'rules-fallback' && (
              <span className="px-2 py-0.5 bg-amber-900/50 text-amber-200 border border-amber-700 text-xs rounded font-mono">
                RULES FALLBACK (AI UNAVAILABLE)
              </span>
            )}
            {result.source === 'nvidia-nim' && (
              <span className="px-2 py-0.5 bg-blue-900/40 text-blue-200 border border-blue-700 text-xs rounded font-mono">
                LIVE AI ANALYSIS
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Assessment */}
      <div className="bg-zinc-900/50 border border-zinc-700 rounded-xl p-5">
        <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Assessment</h4>
        <p className="text-white leading-relaxed">{result.assessment}</p>
      </div>

      {/* Warning Signs */}
      {result.warningSigns.length > 0 && (
        <div className="bg-zinc-900/50 border border-zinc-700 rounded-xl p-5">
          <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Key Warning Signs
          </h4>
          <dl className="space-y-4">
            {result.warningSigns.map((sign, idx) => (
              <div key={idx} className="bg-zinc-800/50 rounded-lg p-4 border border-zinc-700">
                <div className="flex items-start gap-3">
                  <span className="text-2xl" aria-hidden="true">{TACTIC_ICONS[sign.tactic] || '🔍'}</span>
                  <div className="flex-1 min-w-0">
                    <dt className="font-semibold text-white flex flex-wrap items-center gap-2">
                      {sign.tactic}
                      <span className="text-xs px-2 py-0.5 bg-zinc-700 rounded text-zinc-400 font-mono">TACTIC</span>
                    </dt>
                    <dd className="mt-2 text-zinc-300">
                      <p className="font-mono text-sm bg-zinc-900 px-2.5 py-1.5 rounded [overflow-wrap:anywhere]">{sign.evidence}</p>
                      <p className="mt-1.5 text-sm leading-relaxed">{sign.explanation}</p>
                    </dd>
                  </div>
                </div>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Evidence Quotes */}
      {result.evidence.length > 0 && (
        <div className="bg-zinc-900/50 border border-zinc-700 rounded-xl p-5">
          <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Exact Evidence Quotes</h4>
          <ul className="space-y-2">
            {result.evidence.map((quote, idx) => (
              <li key={idx} className="font-mono text-sm bg-zinc-800 px-3 py-2 rounded border border-zinc-700 text-zinc-200 [overflow-wrap:anywhere]">
                &ldquo;{quote}&rdquo;
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tactics Summary */}
      {result.tactics.length > 0 && (
        <div className="bg-zinc-900/50 border border-zinc-700 rounded-xl p-5">
          <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Identified Manipulation Tactics</h4>
          <div className="flex flex-wrap gap-2">
            {result.tactics.map((tactic, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded-full text-sm text-zinc-200"
              >
                {tactic}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Strategy Interpretation */}
      {result.strategyInterpretation && (
        <div className="bg-amber-900/20 border border-amber-700/50 rounded-xl p-5">
          <h4 className="text-sm font-semibold text-amber-300 uppercase tracking-wider mb-3 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Scammer Strategy Interpretation
          </h4>
          <p className="text-amber-100 text-sm leading-relaxed">{result.strategyInterpretation}</p>
          <p className="text-xs text-amber-500 mt-2">This is an AI interpretation based on observed patterns — not a confirmed fact.</p>
        </div>
      )}

      {/* Immediate Actions */}
      {result.immediateActions.length > 0 && (
        <div className="bg-zinc-900/50 border border-zinc-700 rounded-xl p-5">
          <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            Recommended Immediate Actions
          </h4>
          <ol className="space-y-3">
            {result.immediateActions.map((action) => (
              <li key={action.step} className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-green-600 text-black font-bold text-sm flex items-center justify-center">
                  {action.step}
                </span>
                <div className="min-w-0">
                  <p className="font-medium text-white">{action.action}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{action.reason}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Pause Protocol */}
      <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-amber-600/50 rounded-xl p-5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-600/10 via-transparent to-transparent" />
        <h4 className="text-sm font-semibold text-amber-300 uppercase tracking-wider mb-4 flex items-center gap-2 relative z-10">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          PAUSE PROTOCOL — Your Intervention Checklist
        </h4>
        <div className="grid sm:grid-cols-3 gap-4 relative z-10">
          <div className="bg-red-900/30 border border-red-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl" aria-hidden="true">🛑</span>
              <span className="font-bold text-red-200">STOP</span>
            </div>
            <p className="text-red-100 text-sm">{result.pauseProtocol.stop}</p>
          </div>
          <div className="bg-amber-900/30 border border-amber-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl" aria-hidden="true">🔍</span>
              <span className="font-bold text-amber-200">VERIFY</span>
            </div>
            <p className="text-amber-100 text-sm">{result.pauseProtocol.verify}</p>
          </div>
          <div className="bg-green-900/30 border border-green-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl" aria-hidden="true">🆘</span>
              <span className="font-bold text-green-200">GET HELP</span>
            </div>
            <p className="text-green-100 text-sm">{result.pauseProtocol.getHelp}</p>
          </div>
        </div>
      </div>

      {/* Reporting Guidance */}
      <div className="bg-zinc-900/50 border border-zinc-700 rounded-xl p-5">
        <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Reporting &amp; Recovery
        </h4>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3 p-3 bg-zinc-800 rounded-lg border border-zinc-700">
            <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <div>
              <p className="font-medium text-white">National Cyber Crime Helpline</p>
              <a href="tel:1930" className="text-blue-300 hover:underline font-mono text-lg">
                1930 (National Cyber Crime Helpline)
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-zinc-800 rounded-lg border border-zinc-700">
            <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            <div className="min-w-0">
              <p className="font-medium text-white">Cyber Crime Reporting Portal</p>
              <a href={OFFICIAL_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline font-mono text-sm break-all">
                {OFFICIAL_PORTAL_URL}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-zinc-800 rounded-lg border border-zinc-700">
            <svg className="w-5 h-5 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M5 19h14a2 2 0 002-2l-7-12a2 2 0 00-3.464 0L3 17a2 2 0 002 2z" />
            </svg>
            <p className="text-zinc-200 text-sm">
              <strong>Contact your bank immediately</strong> using the official number on your card or inside your banking app if you shared financial details or sent money.
            </p>
          </div>
        </div>
      </div>

      {/* Timestamp */}
      {result.analyzedAt && (
        <p className="text-xs text-zinc-500 text-center">
          Analyzed at {new Date(result.analyzedAt).toLocaleString()}
        </p>
      )}
    </section>
  );
}