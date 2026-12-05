'use client';

export default function PauseProtocol() {
  const steps = [
    {
      id: 'stop',
      icon: '🛑',
      title: 'STOP',
      color: 'red',
      bgColor: 'bg-red-900/30 border-red-700',
      textColor: 'text-red-200',
      bodyColor: 'text-red-100',
      listColor: 'text-red-100/90',
      gradientClass: 'via-red-600/10',
      watermarkClass: 'text-red-500',
      description: 'Do not transfer money. Do not share OTPs, PINs, passwords, or personal documents. Do not click links in the message. Do not stay on the call under pressure. Do not act while emotional or rushed.',
      examples: [
        'Hang up on "digital arrest" calls immediately',
        'Don\'t pay "customs fees" for unexpected parcels',
        'Don\'t share OTP with "bank verification" callers',
        'Don\'t transfer money for "refundable" job fees',
      ],
    },
    {
      id: 'verify',
      icon: '🔍',
      title: 'VERIFY',
      color: 'amber',
      bgColor: 'bg-amber-900/30 border-amber-700',
      textColor: 'text-amber-200',
      bodyColor: 'text-amber-100',
      listColor: 'text-amber-100/90',
      gradientClass: 'via-amber-600/10',
      watermarkClass: 'text-amber-500',
      description: 'Independently confirm the identity and claim using trusted contact details — NOT the ones provided in the suspicious message.',
      examples: [
        'Call your bank on the number on your card/statement — not the caller\'s number',
        'Visit the official government website by typing the URL yourself',
        'Call your relative on their known, saved number — not the one calling you',
        'Check with your HR department via company email for job offers',
        'Set a family safe word for emergency verification',
      ],
    },
    {
      id: 'help',
      icon: '🆘',
      title: 'GET HELP',
      color: 'green',
      bgColor: 'bg-green-900/30 border-green-700',
      textColor: 'text-green-200',
      bodyColor: 'text-green-100',
      listColor: 'text-green-100/90',
      gradientClass: 'via-green-600/10',
      watermarkClass: 'text-green-500',
      description: 'Contact a trusted person, your bank, or official reporting channels. Report the attempt even if you didn\'t lose money.',
      examples: [
        'Call 1930 — National Cyber Crime Helpline (24/7)',
        'Report at cybercrime.gov.in — National Cyber Crime Reporting Portal',
        'Contact your bank immediately if you shared financial details',
        'Inform local police — file an FIR for financial fraud',
        'Report to CERT-In: incident@cert-in.org.in or 1800-11-4949',
      ],
    },
  ];

  return (
    <section className="w-full max-w-4xl mx-auto space-y-6" aria-labelledby="pause-heading">
      <header className="text-center">
        <h2 id="pause-heading" className="text-3xl font-bold text-white mb-3">
          The PAUSE PROTOCOL
        </h2>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
          A three-step intervention framework to break scammer pressure and protect yourself and others.
        </p>
      </header>

      <div className="grid md:grid-cols-3 gap-4">
        {steps.map((step) => (
          <article key={step.id} className={`relative rounded-2xl border p-6 ${step.bgColor} overflow-hidden`}>
            <div className={`absolute inset-0 bg-gradient-to-br from-transparent ${step.gradientClass} to-transparent`} />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl" aria-hidden="true">{step.icon}</span>
                <div>
                  <h3 className={`text-2xl font-bold ${step.textColor}`}>{step.title}</h3>
                  <p className="text-xs uppercase tracking-wider opacity-70">Step {steps.indexOf(step) + 1} of 3</p>
                </div>
              </div>
              <p className={`${step.bodyColor} mb-5 leading-relaxed`}>{step.description}</p>
              <ul className="space-y-2" role="list">
                {step.examples.map((example, idx) => (
                  <li key={idx} className={`flex items-start gap-2 ${step.listColor} text-sm`}>
                    <svg className="flex-shrink-0 w-4 h-4 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {example}
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute bottom-0 right-0 w-24 h-24 opacity-5" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className={`w-full h-full ${step.watermarkClass}`}>
                <path d="M12 2v20M12 2l10 10M12 2l-10 10" />
              </svg>
            </div>
          </article>
        ))}
      </div>

      {/* Quick Reference Card */}
      <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-zinc-700 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Quick Reference — Save This
        </h3>
        <div className="grid sm:grid-cols-3 gap-6 text-sm">
          <div>
            <h4 className="font-semibold text-red-300 mb-2">🛑 STOP — Never Do These</h4>
            <ul className="space-y-1 text-zinc-300">
              <li>• Share OTP, PIN, password, CVV</li>
              <li>• Click links in unsolicited messages</li>
              <li>• Pay to &ldquo;unfreeze&rdquo; accounts</li>
              <li>• Stay on pressured calls</li>
              <li>• Act without independent verification</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-amber-300 mb-2">🔍 VERIFY — Always Do These</h4>
            <ul className="space-y-1 text-zinc-300">
              <li>• Call official number (card/website)</li>
              <li>• Type URL manually, don&apos;t click</li>
              <li>• Use family safe word</li>
              <li>• Check with HR via company email</li>
              <li>• Visit branch/office in person</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-green-300 mb-2">🆘 GET HELP — Key Numbers</h4>
            <ul className="space-y-1 text-zinc-300">
              <li>• <strong>1930</strong> — Cyber Helpline (24/7)</li>
              <li>• <strong>cybercrime.gov.in</strong> — Report online</li>
              <li>• <strong>1800-11-4949</strong> — CERT-In</li>
              <li>• Your bank&apos;s official helpline</li>
              <li>• Local police station</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Government Endorsements */}
      <div className="bg-zinc-900/50 border border-zinc-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Official Government Guidance</h3>
        <div className="space-y-4 text-sm text-zinc-300">
          <div className="p-4 bg-red-900/20 border border-red-700/50 rounded-lg">
            <p className="font-medium text-red-200 mb-1">Prime Minister&apos;s &ldquo;Ruko, Socho, Action Lo&rdquo; (Mann Ki Baat, 27 Oct 2024)</p>
            <p>&ldquo;No government agency threatens you on the phone like this, neither inquires nor demands money on a video call.&rdquo;</p>
            <p className="text-xs text-zinc-400 mt-2">Source: PIB Release PRID 2068698</p>
          </div>
          <div className="p-4 bg-blue-900/20 border border-blue-700/50 rounded-lg">
            <p className="font-medium text-blue-200 mb-1">CBI Advisory</p>
            <p>&ldquo;No police, CBI or other government agency places any person under &apos;digital arrest&apos; or demands money over phone or video calls.&rdquo;</p>
            <p className="text-xs text-zinc-400 mt-2">Source: PIB Release PRID 2315581</p>
          </div>
          <div className="p-4 bg-green-900/20 border border-green-700/50 rounded-lg">
            <p className="font-medium text-green-200 mb-1">CERT-In AI Awareness (NCSAM 2026)</p>
            <p>&ldquo;When in doubt — pause, verify independently, and don&apos;t act under pressure.&rdquo; Red flags: urgency, audio inconsistencies, bypass verification, unfamiliar domains, unexpected MFA, upfront payment jobs.</p>
            <p className="text-xs text-zinc-400 mt-2">Source: CERT-In AI Booklet NCSAM 2026</p>
          </div>
        </div>
      </div>
    </section>
  );
}