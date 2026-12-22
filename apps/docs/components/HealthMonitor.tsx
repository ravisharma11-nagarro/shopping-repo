'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { GATEWAY_BASE_URL } from '../lib/endpoints';

interface ServiceHealth {
  service: string;
  url: string;
  status: 'UP' | 'DOWN' | 'UNREACHABLE';
}

export default function HealthMonitor() {
  const [services, setServices] = useState<ServiceHealth[]>([]);
  const [gatewayStatus, setGatewayStatus] = useState<'UP' | 'OFFLINE'>('OFFLINE');
  const [loading, setLoading] = useState(false);

  const checkHealth = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${GATEWAY_BASE_URL}/health/services`);
      const data = await res.json();
      setGatewayStatus('UP');
      setServices(data.services || []);
    } catch {
      setGatewayStatus('OFFLINE');
      setServices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  return (
    <section className="mb-6 rounded-xl border border-gray-800 bg-gray-900 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">2. Live Service Health</h2>
          <p className="text-xs text-gray-400">
            Polling {GATEWAY_BASE_URL}/health/services — Gateway:{' '}
            <span
              className={
                gatewayStatus === 'UP'
                  ? 'font-bold text-emerald-400'
                  : 'font-bold text-rose-400'
              }
            >
              {gatewayStatus}
            </span>
          </p>
        </div>

        <button
          onClick={checkHealth}
          disabled={loading}
          className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
        >
          {loading ? 'Checking...' : 'Refresh Status'}
        </button>
      </div>

      {gatewayStatus === 'OFFLINE' ? (
        <p className="text-sm text-rose-400">
          API Gateway is unreachable on {GATEWAY_BASE_URL}. Start the gateway first.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {services.map((svc) => {
            const isUp = svc.status === 'UP';
            return (
              <div
                key={svc.service}
                className={`rounded-lg border bg-slate-950 p-3.5 ${
                  isUp ? 'border-emerald-500/50' : 'border-rose-500/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <strong className="capitalize text-gray-100">{svc.service}</strong>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      isUp
                        ? 'bg-emerald-950 text-emerald-400'
                        : 'bg-rose-950 text-rose-400'
                    }`}
                  >
                    {svc.status}
                  </span>
                </div>
                <p className="mt-1.5 break-all font-mono text-xs text-gray-400">
                  {svc.url}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
