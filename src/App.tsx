import React, { useState } from 'react';
import { Header } from './components/Header';
import { ProxyStream } from './components/Gateway/ProxyStream';
import { MetricsOverview } from './components/Gateway/MetricsOverview';
import { SettingsModal } from './components/SettingsModal';
import { getMockProxyLogs, calculateMetrics } from './services/routerService';
import { compressPromptContext } from './services/tokenCompressor';
import { generateSimpleHash, getCachedResponse, setCachedResponse } from './services/cacheEngine';
import { ProxyRequestLog, RouterConfig } from './types/proxy';
import { Sparkles, Send } from 'lucide-react';

export default function App() {
  const [logs, setLogs] = useState<ProxyRequestLog[]>(getMockProxyLogs());
  const [testPrompt, setTestPrompt] = useState('Refactor payment webhook signature verification to handle raw request body');

  const [routerConfig, setRouterConfig] = useState<RouterConfig>({
    listenPort: 4000,
    enableASTCompression: true,
    enableSemanticCache: true,
    enableOllamaFailover: true,
    ollamaEndpoint: 'http://localhost:11434',
    primaryProvider: 'claude-3-7-sonnet'
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleSimulateRequest = () => {
    if (!testPrompt.trim()) return;

    const hash = generateSimpleHash(testPrompt);
    const cached = getCachedResponse(hash);
    const isCacheHit = routerConfig.enableSemanticCache && !!cached;

    const compression = compressPromptContext(testPrompt);

    const newLog: ProxyRequestLog = {
      id: 'req_' + (logs.length + 101),
      timestamp: new Date().toLocaleTimeString(),
      clientApp: 'Cursor IDE',
      originalPrompt: testPrompt,
      compressedPrompt: compression.compressedText,
      rawTokens: compression.originalTokens,
      compressedTokens: isCacheHit ? 0 : compression.compressedTokens,
      tokensSaved: isCacheHit ? compression.originalTokens : compression.originalTokens - compression.compressedTokens,
      costSavedUSD: isCacheHit ? compression.originalTokens * 0.00003 : (compression.originalTokens - compression.compressedTokens) * 0.00003,
      cacheHit: isCacheHit,
      provider: routerConfig.primaryProvider,
      failoverTriggered: false,
      latencyMs: isCacheHit ? 6 : Math.floor(Math.random() * 80 + 90)
    };

    if (!isCacheHit) {
      setCachedResponse(hash, 'Synthesized response payload');
    }

    setLogs((prev) => [newLog, ...prev]);
    setTestPrompt('');
  };

  const metrics = calculateMetrics(logs);

  return (
    <div className="app-shell">
      <Header
        config={routerConfig}
        totalCostSaved={metrics.totalCostSavedUSD}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <div className="main-workspace">
        {/* Left Proxy Stream & Simulation Input */}
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
          {/* Quick Proxy Test Bar */}
          <div style={{ padding: 12, background: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: 10, alignItems: 'center' }}>
            <Sparkles size={18} color="#06b6d4" />
            <input
              type="text"
              value={testPrompt}
              onChange={(e) => setTestPrompt(e.target.value)}
              placeholder="Send prompt through proxy pipeline (e.g. 'Fix auth middleware null pointer')..."
              style={{ flex: 1, background: '#080b12', border: '1px solid var(--border-color)', borderRadius: 8, padding: '8px 14px', color: '#fff', fontSize: 13, outline: 'none', fontFamily: 'var(--font-mono)' }}
              onKeyDown={(e) => e.key === 'Enter' && handleSimulateRequest()}
            />
            <button className="btn-primary" onClick={handleSimulateRequest}>
              <Send size={14} /> Send via Proxy
            </button>
          </div>

          <ProxyStream logs={logs} />
        </div>

        {/* Right Telemetry & Cost Analytics */}
        <MetricsOverview metrics={metrics} />
      </div>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={routerConfig}
        onSave={setRouterConfig}
      />
    </div>
  );
}
