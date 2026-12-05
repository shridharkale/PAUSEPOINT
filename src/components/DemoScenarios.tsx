'use client';

import { DemoScenario } from '@/lib/schemas';

interface DemoScenariosProps {
  scenarios: readonly DemoScenario[];
  onSelect: (scenario: DemoScenario) => void;
  selectedId?: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  'Authority Impersonation': 'bg-red-900/30 text-red-300 border-red-700',
  'Fear': 'bg-orange-900/30 text-orange-300 border-orange-700',
  'Urgency': 'bg-amber-900/30 text-amber-300 border-amber-700',
  'Secrecy': 'bg-purple-900/30 text-purple-300 border-purple-700',
  'Financial Pressure': 'bg-emerald-900/30 text-emerald-300 border-emerald-700',
  'Credential Harvesting': 'bg-cyan-900/30 text-cyan-300 border-cyan-700',
  'Emotional Exploitation': 'bg-pink-900/30 text-pink-300 border-pink-700',
  'Identity Manipulation': 'bg-violet-900/30 text-violet-300 border-violet-700',
  'Legitimate': 'bg-green-900/30 text-green-300 border-green-700',
  'Social Engineering': 'bg-blue-900/30 text-blue-300 border-blue-700',
};

function getCategoryTags(category: string): string[] {
  return category.split(' + ').map(c => c.trim());
}

export default function DemoScenarios({ scenarios, onSelect, selectedId }: DemoScenariosProps) {
  return (
    <div className="bg-zinc-900/50 border border-zinc-700 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
          <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
          </svg>
          Try an example
        </h4>
        <span className="text-xs text-zinc-500">{scenarios.length} examples</span>
      </div>
      <p className="text-xs text-zinc-400 mb-4">
        Pick an example to see how PAUSEPOINT reads a message. Results are labeled as demonstrations.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {scenarios.map((scenario) => (
          <button
            key={scenario.id}
            type="button"
            onClick={() => onSelect(scenario)}
            className={`relative group p-4 text-left transition-all duration-200 rounded-lg border-2 ${
              selectedId === scenario.id
                ? 'border-amber-500 bg-amber-900/20'
                : 'border-zinc-700 hover:border-zinc-600 bg-zinc-800/50'
            }`}
            aria-pressed={selectedId === scenario.id}
          >
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <h5 className="font-semibold text-white group-hover:text-amber-300 transition-colors">
                {scenario.title}
              </h5>
              <span
                className={`shrink-0 px-2 py-0.5 text-[11px] rounded font-mono border ${
                  scenario.expectedRiskLevel === 'HIGH CONCERN'
                    ? 'bg-red-900/50 text-red-300 border-red-700'
                    : scenario.expectedRiskLevel === 'NEEDS VERIFICATION'
                    ? 'bg-amber-900/50 text-amber-300 border-amber-700'
                    : 'bg-green-900/50 text-green-300 border-green-700'
                }`}
              >
                {scenario.expectedRiskLevel}
              </span>
            </div>
            <p className="text-xs text-zinc-400 mb-3 line-clamp-2">{scenario.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {getCategoryTags(scenario.category).map((cat, idx) => (
                <span
                  key={idx}
                  className={`px-1.5 py-0.5 text-[10px] rounded border ${CATEGORY_COLORS[cat] || 'bg-zinc-800 text-zinc-400 border-zinc-700'}`}
                >
                  {cat}
                </span>
              ))}
            </div>
            {selectedId === scenario.id && (
              <div className="absolute inset-0 border-amber-500/50 rounded-lg pointer-events-none" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}