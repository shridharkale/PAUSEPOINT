'use client';

import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnalysisResult, DemoScenario, MAX_CONTENT_LENGTH } from '@/lib/schemas';
import { DEMO_SCENARIOS } from '@/lib/prompts';
import { getDemoResult } from '@/lib/demo-results';
import { extractIndicators } from '@/lib/indicators';
import AnalysisResultDisplay from './AnalysisResultDisplay';
import DemoScenarios from './DemoScenarios';
import DeterministicIndicators from './DeterministicIndicators';

export default function AnalyzeForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const demoParam = searchParams.get('demo');

  const [prevDemoParam, setPrevDemoParam] = useState<string | null>(null);
  const [content, setContent] = useState('');
  const [contentType, setContentType] = useState<'sms' | 'whatsapp' | 'email' | 'transcript' | 'other'>('other');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDemo, setSelectedDemo] = useState<DemoScenario | null>(null);

  if (demoParam !== prevDemoParam) {
    setPrevDemoParam(demoParam);
    const matched = demoParam ? DEMO_SCENARIOS.find((s) => s.id === demoParam) : undefined;
    if (matched) {
      setSelectedDemo(matched);
      setContent(matched.content);
      setContentType(matched.contentType);
      setResult(getDemoResult(matched.id));
      setError(null);
    }
  }

  useEffect(() => {
    if (!demoParam) return;
    const matched = DEMO_SCENARIOS.some((s) => s.id === demoParam);
    if (matched) {
      document.getElementById('analyze')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [demoParam]);

  const handleDemoSelect = (demo: DemoScenario) => {
    setSelectedDemo(demo);
    setContent(demo.content);
    setContentType(demo.contentType);
    setResult(getDemoResult(demo.id));
    setError(null);
  };

  const runLiveAnalysis = async (markAsDemo = false) => {
    if (!content.trim()) return;
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, contentType, isDemo: markAsDemo }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed');
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await runLiveAnalysis(false);
  };

  const handleContentChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (selectedDemo) setSelectedDemo(null);
  };

  const handleClear = () => {
    setContent('');
    setContentType('other');
    setResult(null);
    setError(null);
    setSelectedDemo(null);
    if (demoParam) {
      router.replace('/#analyze', { scroll: false });
    }
  };

  const contentTypes = [
    { value: 'sms', label: 'SMS' },
    { value: 'whatsapp', label: 'WhatsApp' },
    { value: 'email', label: 'Email' },
    { value: 'transcript', label: 'Call Transcript' },
    { value: 'other', label: 'Other' },
  ] as const;

  const indicatorSummary = result && content.trim() ? extractIndicators(content) : null;

  return (
    <section className="w-full max-w-6xl mx-auto space-y-6" aria-labelledby="analyze-heading">
      <header>
        <h2 id="analyze-heading" className="text-2xl font-semibold text-white">
          Scam Intelligence Analysis
        </h2>
        <p className="text-zinc-400 mt-1">
          Paste a suspicious message to identify manipulation tactics and get actionable guidance.
        </p>
      </header>

      {/* Demo Scenarios */}
      <DemoScenarios
        scenarios={DEMO_SCENARIOS}
        onSelect={handleDemoSelect}
        selectedId={selectedDemo?.id}
      />

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="flex flex-wrap gap-3">
          {contentTypes.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setContentType(value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                contentType === value
                  ? 'bg-amber-600 text-black'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
              aria-pressed={contentType === value}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative">
          <textarea
            value={content}
            onChange={handleContentChange}
            placeholder={
              selectedDemo
                ? `Loaded example: "${selectedDemo.title}" — edit or run live AI analysis`
                : 'Paste a suspicious SMS, WhatsApp message, email, or call transcript here...'
            }
            rows={6}
            maxLength={MAX_CONTENT_LENGTH}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 pt-3 pb-7 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-y min-h-[120px]"
            aria-describedby="content-hint"
            disabled={loading}
          />
          <div id="content-hint" className="absolute bottom-2 right-2 text-xs text-zinc-500">
            {content.length}/{MAX_CONTENT_LENGTH.toLocaleString()}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {selectedDemo ? (
            <button
              type="button"
              onClick={() => runLiveAnalysis(false)}
              disabled={loading || !content.trim()}
              className="flex-1 min-w-[180px] bg-amber-600 hover:bg-amber-500 disabled:bg-zinc-700 disabled:cursor-not-allowed text-black font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Running Live AI...
                </span>
              ) : (
                'Run live AI analysis'
              )}
            </button>
          ) : (
            <button
              type="submit"
              disabled={loading || !content.trim()}
              className="flex-1 min-w-[160px] bg-amber-600 hover:bg-amber-500 disabled:bg-zinc-700 disabled:cursor-not-allowed text-black font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analyzing...
                </span>
              ) : (
                'Analyze Message'
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleClear}
            disabled={loading}
            className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium rounded-lg transition-colors disabled:opacity-50"
          >
            Clear
          </button>
        </div>

        {error && (
          <div className="p-3 bg-red-900/30 border border-red-700 rounded-lg text-red-300 text-sm" role="alert">
            {error}
          </div>
        )}

        {selectedDemo && (
          <div className="p-3 bg-amber-900/30 border border-amber-700 rounded-lg text-amber-200 text-sm">
            <strong>Demonstration result:</strong> Showing precomputed output for &ldquo;{selectedDemo.title}&rdquo; (works offline, no external API).
          </div>
        )}

        <p className="text-xs text-zinc-500">
          <strong>Privacy:</strong> Live analysis runs server-side via NVIDIA NIM with deterministic rule fallback. We do not store your content.
          <br />
          <strong>Redact sensitive data</strong> (Aadhaar, PAN, bank accounts, OTPs, passwords) before submitting.
        </p>
      </form>

      {/* Results + Deterministic Indicators Side-by-Side */}
      {result && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <AnalysisResultDisplay result={result} />
          </div>
          {indicatorSummary && (
            <div className="lg:col-span-5">
              <DeterministicIndicators summary={indicatorSummary} />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
