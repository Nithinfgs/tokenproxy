import { ProxyRequestLog, ProxyMetrics } from '../types/proxy';

export function getMockProxyLogs(): ProxyRequestLog[] {
  return [
    {
      id: 'req_101',
      timestamp: '18:28:02',
      clientApp: 'Cursor IDE',
      originalPrompt: 'Refactor authentication middleware to use async/await and validate Bearer headers with comments.',
      compressedPrompt: 'Refactor auth middleware async/await validate Bearer headers',
      rawTokens: 450,
      compressedTokens: 180,
      tokensSaved: 270,
      costSavedUSD: 0.0081,
      cacheHit: false,
      provider: 'claude-3-7-sonnet',
      failoverTriggered: false,
      latencyMs: 140
    },
    {
      id: 'req_102',
      timestamp: '18:28:15',
      clientApp: 'Claude Code CLI',
      originalPrompt: 'Explain how the postgres pool connection handles idle timeouts under peak traffic.',
      compressedPrompt: 'Explain postgres pool connection idle timeouts peak traffic',
      rawTokens: 320,
      compressedTokens: 320,
      tokensSaved: 320,
      costSavedUSD: 0.0096,
      cacheHit: true,
      provider: 'claude-3-7-sonnet',
      failoverTriggered: false,
      latencyMs: 8
    },
    {
      id: 'req_103',
      timestamp: '18:28:30',
      clientApp: 'Aider',
      originalPrompt: 'Write Jest regression unit tests for user profile controller endpoint.',
      compressedPrompt: 'Write Jest regression unit tests user profile controller endpoint',
      rawTokens: 680,
      compressedTokens: 290,
      tokensSaved: 390,
      costSavedUSD: 0.0117,
      cacheHit: false,
      provider: 'ollama-qwen-local',
      failoverTriggered: true,
      latencyMs: 85
    }
  ];
}

export function calculateMetrics(logs: ProxyRequestLog[]): ProxyMetrics {
  const totalRequests = logs.length;
  const totalTokensProcessed = logs.reduce((acc, l) => acc + l.rawTokens, 0);
  const totalTokensSaved = logs.reduce((acc, l) => acc + l.tokensSaved, 0);
  const totalCostSavedUSD = logs.reduce((acc, l) => acc + l.costSavedUSD, 0);
  const cacheHits = logs.filter((l) => l.cacheHit).length;
  const cacheHitRatePct = totalRequests > 0 ? parseFloat(((cacheHits / totalRequests) * 100).toFixed(1)) : 0;
  const averageLatencyMs = totalRequests > 0 ? Math.round(logs.reduce((acc, l) => acc + l.latencyMs, 0) / totalRequests) : 0;

  return {
    totalRequests,
    totalTokensProcessed,
    totalTokensSaved,
    totalCostSavedUSD: parseFloat(totalCostSavedUSD.toFixed(4)),
    cacheHitRatePct,
    averageLatencyMs
  };
}
