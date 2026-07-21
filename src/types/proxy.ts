export type ProviderName = 'claude-3-7-sonnet' | 'gpt-4o' | 'ollama-qwen-local';

export interface ProxyRequestLog {
  id: string;
  timestamp: string;
  clientApp: 'Cursor IDE' | 'Claude Code CLI' | 'Aider' | 'Custom API';
  originalPrompt: string;
  compressedPrompt: string;
  rawTokens: number;
  compressedTokens: number;
  tokensSaved: number;
  costSavedUSD: number;
  cacheHit: boolean;
  provider: ProviderName;
  failoverTriggered: boolean;
  latencyMs: number;
}

export interface ProxyMetrics {
  totalRequests: number;
  totalTokensProcessed: number;
  totalTokensSaved: number;
  totalCostSavedUSD: number;
  cacheHitRatePct: number;
  averageLatencyMs: number;
}

export interface RouterConfig {
  listenPort: number;
  enableASTCompression: boolean;
  enableSemanticCache: boolean;
  enableOllamaFailover: boolean;
  ollamaEndpoint: string;
  primaryProvider: ProviderName;
}
