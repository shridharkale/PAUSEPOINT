'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import AnalyzeForm from '@/components/AnalyzeForm';
import PauseProtocol from '@/components/PauseProtocol';
import SuspiciousCallMode from '@/components/SuspiciousCallMode';
import { DEMO_SCENARIOS } from '@/lib/prompts';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1" id="main-content">
        {/* Hero Section */}
        <section className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden" aria-labelledby="hero-heading">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-600/10 via-transparent to-transparent" aria-hidden="true" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" aria-hidden="true" />
          
          <div className="max-w-7xl mx-auto relative">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-900/30 border border-amber-700/50 text-amber-300 text-sm font-mono mb-6 animate-fade-in">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                Hackathon Demo — Evaluator Mode Ready
              </div>
              
              <h1 id="hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-slide-up">
                Spot the <span className="text-gradient">Manipulation</span>.
                <br />
                Break the <span className="text-gradient">Pressure</span>.
                <br />
                Protect the <span className="text-gradient">Person</span>.
              </h1>
              
              <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed animate-slide-up">
                AI-powered scam intelligence for India. Paste any suspicious message — SMS, WhatsApp, email, or call transcript — 
                and get instant analysis of manipulation tactics, evidence-based risk assessment, and the context-specific 
                <strong className="text-amber-400">Pause Protocol</strong> to intervene before loss occurs.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-12 text-sm text-zinc-500 animate-fade-in">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Powered by NVIDIA Nemotron 3 Ultra
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Stateless (No Data Stored)
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                CERT-In / RBI / CBI Guidance
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Server-side Inference (No Key Exposure)
              </span>
            </div>

            {/* Instant Demo Scenarios — Evaluator First */}
            <div className="mb-12 animate-slide-up">
              <h2 className="text-2xl font-semibold text-white mb-4 text-center">Try Instant Demos — Click to Analyze</h2>
              <p className="text-zinc-400 text-center mb-6 max-w-2xl mx-auto">
                Select any scenario below to see PAUSEPOINT in action. Results are labeled as demonstrations. 
                All 7 scenarios cover major scam types — including legitimate and ambiguous messages to show responsible analysis.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
                {DEMO_SCENARIOS.map((scenario) => (
                  <Link
                    key={scenario.id}
                    href={`/?demo=${scenario.id}#analyze`}
                    className={`group relative p-4 rounded-xl border-2 transition-all ${
                      scenario.expectedRiskLevel === 'HIGH CONCERN'
                        ? 'border-red-700/50 bg-red-900/10 hover:border-red-500'
                        : scenario.expectedRiskLevel === 'NEEDS VERIFICATION'
                        ? 'border-amber-700/50 bg-amber-900/10 hover:border-amber-500'
                        : 'border-green-700/50 bg-green-900/10 hover:border-green-500'
                    }`}
                  >
                    <div className="absolute top-2 right-2">
                      <span className={`px-2 py-0.5 text-xs rounded font-mono ${
                        scenario.expectedRiskLevel === 'HIGH CONCERN'
                          ? 'bg-red-900/50 text-red-300 border border-red-700'
                          : scenario.expectedRiskLevel === 'NEEDS VERIFICATION'
                          ? 'bg-amber-900/50 text-amber-300 border border-amber-700'
                          : 'bg-green-900/50 text-green-300 border border-green-700'
                      }`}>
                        {scenario.expectedRiskLevel}
                      </span>
                    </div>
                    <h3 className="font-semibold text-white group-hover:text-amber-300 transition-colors mb-1">{scenario.title}</h3>
                    <p className="text-xs text-zinc-400 line-clamp-2">{scenario.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {scenario.category.split(' + ').slice(0, 3).map((cat, idx) => (
                        <span key={idx} className="px-1.5 py-0.5 text-[10px] rounded border bg-zinc-800 text-zinc-400 border-zinc-700">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Primary CTA */}
            <div className="text-center animate-fade-in">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#analyze"
                  className="inline-flex items-center gap-3 bg-amber-600 hover:bg-amber-500 text-black font-semibold py-4 px-8 rounded-xl text-lg transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Analyze a Message Now
                </a>
                <a
                  href="#call-check"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold py-4 px-6 rounded-xl text-lg transition-colors"
                >
                  On a Suspicious Call Right Now?
                </a>
              </div>
              <p className="mt-3 text-sm text-zinc-500">Or scroll down to the live call check or message analyzer below</p>
            </div>
          </div>
        </section>

        {/* Active Suspicious Call Mode */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-zinc-950/60 border-y border-zinc-800" aria-labelledby="call-check-heading">
          <SuspiciousCallMode />
        </section>

        {/* Analyzer Section */}
        <section id="analyze" className="py-16 px-4 sm:px-6 lg:px-8" aria-labelledby="analyze-heading">
          <div className="max-w-6xl mx-auto">
            <Suspense fallback={<div className="card text-zinc-400 text-sm">Loading analyzer...</div>}>
              <AnalyzeForm />
            </Suspense>
          </div>
        </section>

        {/* Pause Protocol Preview */}
        <section id="protocol" className="py-16 px-4 sm:px-6 lg:px-8 bg-zinc-950/50 border-y border-zinc-800" aria-labelledby="protocol-heading">
          <div className="max-w-4xl mx-auto">
            <PauseProtocol />
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-16 px-4 sm:px-6 lg:px-8" aria-labelledby="quick-links-heading">
          <div className="max-w-7xl mx-auto">
            <h2 id="quick-links-heading" className="text-2xl font-semibold text-white mb-8 text-center">Explore More</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link href="/safety" className="group p-6 bg-zinc-900/50 border border-zinc-700 rounded-xl hover:border-amber-500 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-green-900/30 rounded-lg text-green-400 group-hover:bg-green-900/50 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-amber-300">Safety &amp; Response Guides</h3>
                </div>
                <p className="text-zinc-400 text-sm">Scenario-specific guides for digital arrest, voice cloning, fake KYC, job scams, and more.</p>
              </Link>
              <Link href="#analyze" className="group p-6 bg-zinc-900/50 border border-zinc-700 rounded-xl hover:border-amber-500 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-900/30 rounded-lg text-blue-400 group-hover:bg-blue-900/50 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-amber-300">Analyze Your Own Message</h3>
                </div>
                <p className="text-zinc-400 text-sm">Paste any suspicious SMS, WhatsApp, email, or transcript for AI-powered analysis.</p>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-950 py-12 px-4 sm:px-6 lg:px-8" role="contentinfo">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-3">PAUSEPOINT</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                AI-powered scam intelligence for India. Spot manipulation. Break pressure. Protect people.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Resources</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">cybercrime.gov.in</a></li>
                <li><a href="tel:1930" className="hover:text-amber-400">1930 — Cyber Helpline</a></li>
                <li><a href="https://sancharsaathi.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">Sanchar Saathi</a></li>
                <li><a href="https://www.cert-in.org.in/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">CERT-In</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Data Sources</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li>CERT-In AI Awareness 2026</li>
                <li>PIB / PMO Advisories</li>
                <li>CBI Digital Arrest Advisory</li>
                <li>DoT Sanchar Saathi</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Tech Stack</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li>Next.js 16 + React 19</li>
                <li>Tailwind CSS 4</li>
                <li>NVIDIA Nemotron 3 Ultra</li>
                <li>Vercel Deployment</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-500">
              Built for PromptWars Bengaluru — Fraud Shield Challenge. 
              <span className="text-amber-500">Not a government service.</span> Educational/demo purposes only.
            </p>
            <div className="flex items-center gap-4 text-xs text-zinc-500">
              <span>Server-side AI inference</span>
              <span>•</span>
              <span>No data retention</span>
              <span>•</span>
              <span>Open source</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
