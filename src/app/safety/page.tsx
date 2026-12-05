import { Metadata } from 'next';
import SafetyGuidance from '@/components/SafetyGuidance';

export const metadata: Metadata = {
  title: 'Safety & Response Guides',
  description:
    'Scenario-specific safety guides for digital arrest, voice cloning, fake KYC, job scams, courier fraud, and more. Based on CERT-In, RBI, CBI, and PMO official advisories.',
};

export default function SafetyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <SafetyGuidance />
        </div>
      </main>

      <footer className="border-t border-zinc-800 bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-xs text-zinc-500">
          <p>
            Guidance based on: CERT-In AI Awareness Booklet NCSAM 2026, RBI Cyber Fraud Guidance, CBI Advisories, PMO &ldquo;Ruko, Socho, Action Lo&rdquo;
          </p>
          <p className="mt-1">Not a government service. PAUSEPOINT is for awareness and does not replace official guidance.</p>
        </div>
      </footer>
    </div>
  );
}
