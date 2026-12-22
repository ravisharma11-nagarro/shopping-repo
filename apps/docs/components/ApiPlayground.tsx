'use client';

import React, { useState, useEffect } from 'react';
import { ApiEndpoint, GATEWAY_BASE_URL } from '../lib/endpoints';

interface ApiPlaygroundProps {
  selected: ApiEndpoint;
  token: string;
  onTokenChange: (newToken: string) => void;
}

const methodPillColors: Record<string, string> = {
  GET: 'bg-emerald-600 text-white',
  POST: 'bg-blue-600 text-white',
  PUT: 'bg-amber-600 text-white',
  PATCH: 'bg-amber-600 text-white',
  DELETE: 'bg-rose-600 text-white',
};

export default function ApiPlayground({
  selected,
  token,
  onTokenChange,
}: ApiPlaygroundProps) {
  const [customPath, setCustomPath] = useState(selected.path);
  const [body, setBody] = useState(selected.defaultBody || '');
  const [responseStatus, setResponseStatus] = useState<string>('');
  const [responseBody, setResponseBody] = useState<string>(
    '// Select any endpoint from the left sidebar and click "Send Request"'
  );
  const [sending, setSending] = useState(false);

  // Sync URL & body whenever user picks a new endpoint in SideNav
  useEffect(() => {
    setCustomPath(selected.path);
    setBody(selected.defaultBody || '');
    setResponseStatus('');
  }, [selected]);

  const handleSend = async () => {
    setSending(true);
    setResponseStatus('');
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (token.trim()) {
        headers['Authorization'] = `Bearer ${token.trim()}`;
      }

      const hasBody =
        selected.method !== 'GET' &&
        selected.method !== 'DELETE' &&
        body.trim().length > 0;

      const res = await fetch(`${GATEWAY_BASE_URL}${customPath}`, {
        method: selected.method,
        headers,
        credentials: 'include',
        body: hasBody ? body : undefined,
      });

      setResponseStatus(`${res.status} ${res.statusText}`);
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        setResponseBody(JSON.stringify(json, null, 2));
        if (json.token || json.accessToken) {
          onTokenChange(json.token || json.accessToken);
        }
      } catch {
        setResponseBody(text);
      }
    } catch (err) {
      setResponseStatus('NETWORK ERROR');
      setResponseBody((err as Error).message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="playground"
      className="scroll-mt-24 rounded-xl border border-gray-800 bg-gray-900/90 p-5 shadow-lg"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-white">
            3. Interactive API Playground
          </h2>
          <p className="text-xs text-gray-400">
            Choose any endpoint from the sidebar to test live requests through the Gateway.
          </p>
        </div>

        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${selected.protected
              ? 'border border-amber-500/40 bg-amber-950/60 text-amber-300'
              : 'border border-emerald-500/40 bg-emerald-950/60 text-emerald-300'
            }`}
        >
          {selected.protected ? 'Requires Bearer JWT' : 'Public Endpoint'}
        </span>
      </div>

      {/* Bearer JWT Input */}
      <div className="mb-5 flex flex-wrap gap-2">
        <input
          type="text"
          placeholder="Paste Bearer JWT Token here (auto-filled when you run /signin or /signup)"
          value={token}
          onChange={(e) => onTokenChange(e.target.value)}
          className="min-w-[260px] flex-1 rounded-lg border border-gray-700 bg-slate-950 px-3 py-2 font-mono text-xs text-gray-100 placeholder-gray-500 focus:border-blue-500 focus:outline-none"
        />
        {token && (
          <button
            onClick={() => onTokenChange('')}
            className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-xs font-medium text-gray-200 hover:bg-gray-700"
          >
            Clear Token
          </button>
        )}
      </div>

      {/* Endpoint Description & URL Bar */}
      <p className="mb-3 text-sm text-gray-300">{selected.description}</p>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span
          className={`rounded-lg px-3 py-2 font-mono text-xs font-bold ${methodPillColors[selected.method] || 'bg-gray-700 text-white'
            }`}
        >
          {selected.method}
        </span>

        <input
          value={customPath}
          onChange={(e) => setCustomPath(e.target.value)}
          className="min-w-[220px] flex-1 rounded-lg border border-gray-700 bg-slate-950 px-3 py-2 font-mono text-sm text-gray-100 focus:border-blue-500 focus:outline-none"
        />

        <button
          onClick={handleSend}
          disabled={sending}
          className="rounded-lg bg-emerald-500 px-5 py-2 text-sm font-bold text-emerald-950 transition hover:bg-emerald-400 disabled:opacity-50"
        >
          {sending ? 'Sending...' : 'Send Request'}
        </button>
      </div>

      {/* Request Body */}
      {selected.method !== 'GET' && selected.method !== 'DELETE' && (
        <div className="mb-4">
          <label className="mb-1.5 block text-xs font-medium text-gray-400">
            JSON Request Body
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={5}
            className="w-full rounded-lg border border-gray-700 bg-slate-950 p-3 font-mono text-xs text-gray-100 focus:border-blue-500 focus:outline-none"
          />
        </div>
      )}

      {/* Response Output */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-400">Response</span>
          {responseStatus && (
            <span
              className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${responseStatus.startsWith('2')
                  ? 'bg-emerald-950 text-emerald-400'
                  : 'bg-rose-950 text-rose-400'
                }`}
            >
              {responseStatus}
            </span>
          )}
        </div>

        <pre className="max-h-96 overflow-x-auto rounded-lg border border-gray-800 bg-gray-950 p-4 font-mono text-xs leading-relaxed text-emerald-300">
          {responseBody}
        </pre>
      </div>
    </section>
  );
}

