'use client';

import React from 'react';
import { apiEndpoints, ApiEndpoint } from '../lib/endpoints';

interface SideNavProps {
  activeSection: string;
  selectedEndpointId: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectSection: (sectionId: string) => void;
  onSelectEndpoint: (ep: ApiEndpoint) => void;
}

const methodColors: Record<string, string> = {
  GET: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  POST: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  PUT: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  PATCH: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  DELETE: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
};

const serviceGroups: { key: ApiEndpoint['service']; label: string; port: string }[] = [
  { key: 'auth', label: 'Auth Service', port: ':3001' },
  { key: 'products', label: 'Products Service', port: ':3002' },
  { key: 'cart', label: 'Cart Service', port: ':3003' },
  { key: 'aggregate', label: 'Aggregator', port: ':8000' },
];

export default function SideNav({
  activeSection,
  selectedEndpointId,
  mobileOpen,
  onCloseMobile,
  onSelectSection,
  onSelectEndpoint,
}: SideNavProps) {
  const navContent = (
    <nav className="flex h-full flex-col justify-between overflow-y-auto px-3 py-5">
      <div className="space-y-6">
        {/* Guide Sections */}
        <div>
          <p className="mb-2 px-2.5 text-[11px] font-bold uppercase tracking-wider text-gray-500">
            Getting Started
          </p>
          <div className="space-y-1">
            <button
              onClick={() => {
                onSelectSection('run-services');
                onCloseMobile();
              }}
              className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition ${
                activeSection === 'run-services'
                  ? 'bg-blue-600/15 text-blue-400'
                  : 'text-gray-400 hover:bg-gray-900 hover:text-gray-200'
              }`}
            >
              <span>1. Run All Services</span>
            </button>

            <button
              onClick={() => {
                onSelectSection('health-monitor');
                onCloseMobile();
              }}
              className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition ${
                activeSection === 'health-monitor'
                  ? 'bg-blue-600/15 text-blue-400'
                  : 'text-gray-400 hover:bg-gray-900 hover:text-gray-200'
              }`}
            >
              <span>2. Live Service Health</span>
            </button>
          </div>
        </div>

        {/* Grouped API Endpoints */}
        {serviceGroups.map((group) => {
          const groupEndpoints = apiEndpoints.filter((ep) => ep.service === group.key);
          return (
            <div key={group.key}>
              <div className="mb-2 flex items-center justify-between px-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  {group.label}
                </span>
                <span className="font-mono text-[10px] text-gray-600">{group.port}</span>
              </div>

              <div className="space-y-1">
                {groupEndpoints.map((ep) => {
                  const isSelected =
                    activeSection === 'playground' && selectedEndpointId === ep.id;
                  return (
                    <button
                      key={ep.id}
                      onClick={() => {
                        onSelectEndpoint(ep);
                        onCloseMobile();
                      }}
                      className={`group flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition ${
                        isSelected
                          ? 'bg-gray-800/90 text-white ring-1 ring-blue-500/40'
                          : 'text-gray-400 hover:bg-gray-900 hover:text-gray-200'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={`w-12 shrink-0 rounded border py-0.5 text-center font-mono text-[10px] font-bold ${
                            methodColors[ep.method] || 'bg-gray-800 text-gray-300'
                          }`}
                        >
                          {ep.method}
                        </span>
                        <span className="truncate font-mono text-xs">
                          {ep.path.replace('/api/v1', '')}
                        </span>
                      </div>

                      {ep.protected && (
                        <span
                          title="Requires JWT"
                          className="shrink-0 text-[10px] text-amber-400"
                        >
                          JWT
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-8 rounded-lg border border-gray-800/80 bg-gray-900/50 p-3 text-[11px] text-gray-500">
        All API requests route through <code className="text-gray-300">:8000</code> with
        Consul service discovery.
      </div>
    </nav>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden w-72 shrink-0 border-r border-gray-800/80 bg-gray-950 lg:block">
        <div className="sticky top-16 h-[calc(100vh-4rem)]">{navContent}</div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-72 border-r border-gray-800 bg-gray-950">
            <div className="flex h-16 items-center justify-between border-b border-gray-800 px-4">
              <span className="text-sm font-bold text-white">Navigation</span>
              <button
                onClick={onCloseMobile}
                className="rounded-md p-1.5 text-gray-400 hover:bg-gray-800 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="h-[calc(100vh-4rem)]">{navContent}</div>
          </aside>
        </div>
      )}
    </>
  );
}

