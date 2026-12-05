'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/#call-check', label: 'Live Call Check', matchPath: null },
  { href: '/#analyze', label: 'Analyze', matchPath: null },
  { href: '/safety', label: 'Safety Guide', matchPath: '/safety' },
  { href: '/#protocol', label: 'Pause Protocol', matchPath: null },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="PAUSEPOINT Home"
            onClick={() => setMobileOpen(false)}
          >
            <svg
              className="w-8 h-8 text-amber-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <span className="font-bold text-xl text-white tracking-tight">PAUSEPOINT</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const isActive = item.matchPath !== null && pathname === item.matchPath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    isActive
                      ? 'text-amber-400 font-medium text-sm'
                      : 'text-zinc-300 hover:text-amber-400 transition-colors text-sm font-medium'
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            aria-controls="mobile-nav-menu"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-menu" className="md:hidden border-t border-zinc-800 bg-zinc-950 px-4 py-3 space-y-1">
          {NAV_LINKS.map((item) => {
            const isActive = item.matchPath !== null && pathname === item.matchPath;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={
                  isActive
                    ? 'block px-3 py-2 rounded-lg bg-amber-900/20 text-amber-400 font-medium text-sm'
                    : 'block px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-amber-400 text-sm font-medium'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
