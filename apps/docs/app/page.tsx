'use client';

import React, { useState } from 'react';
import { startupServices, apiEndpoints, ApiEndpoint } from '../lib/endpoints';
import TopNav from '../components/TopNav';
import SideNav from '../components/SideNav';
import HealthMonitor from '../components/HealthMonitor';
import ApiPlayground from '../components/ApiPlayground';

export default function DocsPage() {
  const [copied, setCopied] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('run-services');
  const [selectedEndpoint, setSelectedEndpoint] = useState<ApiEndpoint>(apiEndpoints[0]);
  const [token, setToken] = useState<string>('');

  const copyCommand = (name: string, cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopied(name);
    setTimeout(() => setCopied(null), 1500);
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectEndpoint = (ep: ApiEndpoint) => {
    setSelectedEndpoint(ep);
    scrollToSection('playground');
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <TopNav
        hasToken={Boolean(token.trim())}
        onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)}
        onJumpToPlayground={() => scrollToSection('playground')}
      />

      <div className="mx-auto flex max-w-7xl">
        <SideNav
          activeSection={activeSection}
          selectedEndpointId={selectedEndpoint.id}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
          onSelectSection={scrollToSection}
          onSelectEndpoint={handleSelectEndpoint}
        />

        <main className="min-w-0 flex-1 px-4 py-8 pb-20 sm:px-8">
          {/* Hero Banner */}
          <div className="mb-8 rounded-2xl border border-gray-800 bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900 p-6">
            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              API Gateway & Microservices Reference
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-gray-400">
              Start Consul and your Node.js services, monitor real-time health checks, and
              test authenticated or public API routes through the Express Gateway (
              <code className="text-blue-400">http://localhost:8000</code>).
            </p>
          </div>

          {/* Section 1: Startup Commands */}
          <section
            id="run-services"
            className="mb-6 scroll-mt-24 rounded-xl border border-gray-800 bg-gray-900/90 p-5 shadow-lg"
          >
            <h2 className="mb-4 text-lg font-semibold text-white">
              1. Run All Services
            </h2>
            <div className="space-y-2.5">
              {startupServices.map((svc) => (
                <div
                  key={svc.name}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-800 bg-slate-950 p-3.5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm">
                      <strong className="text-gray-100">{svc.name}</strong>{' '}
                      <span className="font-mono text-xs text-blue-400">
                        (:{svc.port})
                      </span>{' '}
                      <span className="text-xs text-gray-400">— {svc.notes}</span>
                    </div>
                    <code className="mt-1.5 block break-all font-mono text-xs text-emerald-300">
                      {svc.command}
                    </code>
                  </div>

                  <button
                    onClick={() => copyCommand(svc.name, svc.command)}
                    className="shrink-0 rounded-md border border-gray-700 bg-gray-800 px-3 py-1.5 text-xs font-medium text-gray-200 transition hover:bg-gray-700"
                  >
                    {copied === svc.name ? 'Copied!' : 'Copy Command'}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Live Health */}
          <div id="health-monitor" className="scroll-mt-24">
            <HealthMonitor />
          </div>

          {/* Section 3: Interactive API Runner */}
          <ApiPlayground
            selected={selectedEndpoint}
            token={token}
            onTokenChange={setToken}
          />
        </main>
      </div>
    </div>
  );
}

