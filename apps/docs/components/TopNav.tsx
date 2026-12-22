'use client';

import React from 'react';
import { GATEWAY_BASE_URL } from '../lib/endpoints';

interface TopNavProps {
  hasToken: boolean;
  onToggleMobileNav: () => void;
  onJumpToPlayground: () => void;
}

export default function TopNav({
  hasToken,
  onToggleMobileNav,
  onJumpToPlayground,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-800/80 bg-gray-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Left: Mobile Menu + Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMobileNav}
            aria-label="Toggle navigation"
            className="rounded-lg border border-gray-800 bg-gray-900 p-2 text-gray-300 hover:bg-gray-800 lg:hidden"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 font-mono text-sm font-bold text-white shadow-md shadow-blue-500/20">
              GW
            </div>
            <div>
              <span className="text-sm font-bold tracking-tight text-white sm:text-base">
                Microservices Gateway
              </span>
              <span className="ml-2 hidden rounded-md border border-blue-500/30 bg-blue-500/10 px-1.5 py-0.5 font-mono text-[11px] text-blue-400 sm:inline-block">
                v1.0
              </span>
            </div>
          </div>
        </div>

        {/* Right: Quick Links & Auth Status */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="hidden rounded-lg border border-gray-800 bg-gray-900 px-2.5 py-1 font-mono text-xs text-gray-400 md:inline-block">
            {GATEWAY_BASE_URL}
          </span>

          <button
            onClick={onJumpToPlayground}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
              hasToken
                ? 'border-emerald-500/40 bg-emerald-950/60 text-emerald-300'
                : 'border-amber-500/40 bg-amber-950/40 text-amber-300 hover:bg-amber-950/70'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                hasToken ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
            {hasToken ? 'JWT Active' : 'No JWT Set'}
          </button>

          <a
            href="http://localhost:8500"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-gray-800 bg-gray-900 px-3 py-1.5 text-xs font-medium text-gray-300 transition hover:border-gray-700 hover:text-white"
          >
            Consul UI ↗
          </a>
        </div>
      </div>
    </header>
  );
}

