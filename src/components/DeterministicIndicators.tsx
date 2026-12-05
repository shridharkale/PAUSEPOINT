'use client';

import { IndicatorSummary, IndicatorSeverity } from '@/lib/indicators';

interface DeterministicIndicatorsProps {
  summary: IndicatorSummary;
}

const SEVERITY_BADGE: Record<IndicatorSeverity, string> = {
  high: 'bg-red-900/50 text-red-200 border border-red-700',
  medium: 'bg-amber-900/50 text-amber-200 border border-amber-700',
  info: 'bg-zinc-800 text-zinc-300 border border-zinc-600',
};

const SEVERITY_LABEL: Record<IndicatorSeverity, string> = {
  high: 'HIGH SIGNAL',
  medium: 'VERIFY',
  info: 'INFO',
};

export default function DeterministicIndicators({ summary }: DeterministicIndicatorsProps) {
  const hasExtractedArtifacts =
    summary.urls.length > 0 ||
    summary.shortenerUrls.length > 0 ||
    summary.lookalikeDomains.length > 0 ||
    summary.upiIds.length > 0 ||
    summary.phoneNumbers.length > 0;

  return (
    <aside
      className="bg-zinc-900/60 border border-zinc-700 rounded-xl p-5 space-y-5"
      aria-labelledby="deterministic-indicators-heading"
    >
      <div className="border-b border-zinc-800 pb-3">
        <div className="flex items-center justify-between gap-2">
          <h4
            id="deterministic-indicators-heading"
            className="text-sm font-semibold text-zinc-200 uppercase tracking-wider"
          >
            Deterministic Indicators
          </h4>
          <span className="px-2 py-0.5 text-[11px] font-mono rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
            NO AI • PATTERN CHECK
          </span>
        </div>
        <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
          Indicators are reasons to pause and verify — not proof of fraud or legitimacy. No live threat-database lookup is performed.
        </p>
      </div>

      {/* Behavioral & Textual Indicators */}
      <div className="space-y-2.5">
        <h5 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
          Detected Signal Rules ({summary.indicators.length})
        </h5>
        {summary.indicators.length === 0 ? (
          <p className="text-sm text-zinc-400 bg-zinc-800/50 border border-zinc-700 rounded-lg p-3">
            No deterministic scam-pattern triggers matched in this text. Stay cautious if the request is unexpected.
          </p>
        ) : (
          <ul className="space-y-2.5">
            {summary.indicators.map((ind) => (
              <li key={ind.id} className="bg-zinc-800/60 border border-zinc-700 rounded-lg p-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">{ind.label}</span>
                  <span className={`px-2 py-0.5 text-[10px] font-mono rounded ${SEVERITY_BADGE[ind.severity]}`}>
                    {SEVERITY_LABEL[ind.severity]}
                  </span>
                </div>
                <p className="text-xs text-zinc-300">{ind.detail}</p>
                {ind.matches.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {ind.matches.slice(0, 4).map((match, idx) => (
                      <code
                        key={idx}
                        className="text-[11px] font-mono bg-zinc-950 text-amber-300 border border-zinc-700 px-1.5 py-0.5 rounded break-all"
                      >
                        {match}
                      </code>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Extracted Artifacts */}
      {hasExtractedArtifacts && (
        <div className="space-y-3 pt-2 border-t border-zinc-800">
          <h5 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            Extracted Entities (Do Not Click Blindly)
          </h5>

          {summary.lookalikeDomains.length > 0 && (
            <div className="p-3 bg-red-900/20 border border-red-700/60 rounded-lg space-y-1">
              <p className="text-xs font-semibold text-red-200">Lookalike Brand Domains</p>
              <ul className="space-y-1 text-xs font-mono text-red-100">
                {summary.lookalikeDomains.map((item) => (
                  <li key={item.domain}>
                    {item.domain} <span className="text-red-300">(looks like {item.mimics})</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {summary.shortenerUrls.length > 0 && (
            <div className="p-3 bg-amber-900/20 border border-amber-700/60 rounded-lg space-y-1">
              <p className="text-xs font-semibold text-amber-200">Shortened URLs</p>
              <ul className="space-y-1 text-xs font-mono text-amber-100 break-all">
                {summary.shortenerUrls.map((url) => (
                  <li key={url}>{url}</li>
                ))}
              </ul>
            </div>
          )}

          {summary.urls.length > 0 && (
            <div className="p-3 bg-zinc-800/50 border border-zinc-700 rounded-lg space-y-1">
              <p className="text-xs font-semibold text-zinc-300">URLs Found ({summary.urls.length})</p>
              <ul className="space-y-1 text-xs font-mono text-zinc-200 break-all">
                {summary.urls.map((url) => (
                  <li key={url}>{url}</li>
                ))}
              </ul>
            </div>
          )}

          {summary.upiIds.length > 0 && (
            <div className="p-3 bg-zinc-800/50 border border-zinc-700 rounded-lg space-y-1">
              <p className="text-xs font-semibold text-zinc-300">UPI IDs</p>
              <ul className="space-y-1 text-xs font-mono text-amber-300 break-all">
                {summary.upiIds.map((upi) => (
                  <li key={upi}>{upi}</li>
                ))}
              </ul>
            </div>
          )}

          {summary.phoneNumbers.length > 0 && (
            <div className="p-3 bg-zinc-800/50 border border-zinc-700 rounded-lg space-y-1">
              <p className="text-xs font-semibold text-zinc-300">Phone Numbers</p>
              <ul className="space-y-1 text-xs font-mono text-zinc-200">
                {summary.phoneNumbers.map((phone) => (
                  <li key={phone}>{phone}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
