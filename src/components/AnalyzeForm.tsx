'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import { AnalysisResult, DemoScenario, MAX_CONTENT_LENGTH } from '@/lib/schemas';
import { DEMO_SCENARIOS } from '@/lib/prompts';
import AnalysisResultDisplay from './AnalysisResultDisplay';
import DemoScenarios from './DemoScenarios';

export default function AnalyzeForm() {
  const [content, setContent] = useState('');
  const [contentType, setContentType] = useState<'sms' | 'whatsapp' | 'email' | 'transcript' | 'other'>('other');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDemo, setSelectedDemo] = useState<DemoScenario | null>(null);

  const handleDemoSelect = (demo: DemoScenario) => {
    setSelectedDemo(demo);
    setContent(demo.content);
    setContentType(demo.contentType);
    setResult(null);
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, contentType, isDemo: !!selectedDemo }),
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
  };

  const contentTypes = [
    { value: 'sms', label: 'SMS' },
    { value: 'whatsapp', label: 'WhatsApp' },
    { value: 'email', label: 'Email' },
    { value: 'transcript', label: 'Call Transcript' },
    { value: 'other', label: 'Other' },
  ] as const;

  return (
    <section className="w-full max-w-4xl mx-auto space-y-6" aria-labelledby="analyze-heading">
      <header>
        <h2 id="analyze-heading" className="text-2xl font-semibold text-white">
          Scam Intelligence Analysis
        </h2>
        <p className="text-zinc-400 mt-1">
          Paste a suspicious message to identify manipulation tactics and get actionable guidance.
        </p>
      </header>

      {/* Demo Scenarios */}
      <DemoScenarios scenarios={DEMO_SCENARIOS} onSelect={handleDemoSelect} selectedId={selectedDemo?.id} />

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
            placeholder={selectedDemo
              ? `Analyzing: "${selectedDemo.title}" — edit or try your own message`
              : 'Paste a suspicious SMS, WhatsApp message, email, or call transcript here...'}
            rows={6}
            maxLength={MAX_CONTENT_LENGTH}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-y min-h-[120px]"
            aria-describedby="content-hint"
            disabled={loading}
          />
          <div id="content-hint" className="absolute bottom-2 right-2 text-xs text-zinc-500">
            {content.length}/{MAX_CONTENT_LENGTH.toLocaleString()}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={loading || !content.trim()}
            className="flex-1 min-w-[160px] bg-amber-600 hover:bg-amber-500 disabled:bg-zinc-700 disabled:cursor-not-allowed text-black font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analyzing...
              </span>
            ) : (
              'Analyze Message'
            )}
          </button>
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
          <div className="p-3 bg-amber-900/30 border border-amber-700 rounded-lg text-amber-300 text-sm">
            <strong>Demo Mode:</strong> Analyzing &ldquo;{selectedDemo.title}&rdquo; — results will be labeled as demonstration.
          </div>
        )}

        <p className="text-xs text-zinc-500">
          <strong>Privacy:</strong> Messages are analyzed server-side via NVIDIA NIM. We do not store your content.
          <br />
          <strong>Redact sensitive data</strong> (Aadhaar, PAN, bank accounts, OTPs, passwords) before submitting.
        </p>
      </form>

      {/* Results */}
      {result && <AnalysisResultDisplay result={result} />}
    </section>
  );
}