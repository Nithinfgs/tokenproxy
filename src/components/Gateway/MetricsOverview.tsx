import React from 'react';
import { ProxyMetrics } from '../../types/proxy';
import { DollarSign, Cpu, Zap, Clock, ShieldCheck, PieChart } from 'lucide-react';

interface Props {
  metrics: ProxyMetrics;
}

export const MetricsOverview: React.FC<Props> = ({ metrics }) => {
  return (
    <div className="metrics-pane">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <PieChart size={18} color="#06b6d4" />
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700 }}>
          Telemetry & Cost Savings
        </h3>
      </div>

      {/* Cost Saved Card */}
      <div className="metric-card" style={{ background: 'radial-gradient(circle at 100% 0%, rgba(16, 185, 129, 0.15) 0%, var(--bg-tertiary) 80%)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <DollarSign size={14} color="#10b981" /> Total Token Cost Saved
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, color: '#10b981', fontFamily: 'var(--font-mono)' }}>
          +${metrics.totalCostSavedUSD.toFixed(4)}
        </div>
        <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 4 }}>
          {metrics.totalTokensSaved} tokens compressed & cached
        </p>
      </div>

      {/* Cache Hit Rate */}
      <div className="metric-card">
        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <Zap size={14} color="#f59e0b" /> Semantic Cache Hit Rate
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#f59e0b', fontFamily: 'var(--font-mono)' }}>
          {metrics.cacheHitRatePct}%
        </div>
        <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 4 }}>
          Returned instant zero-latency responses
        </p>
      </div>

      {/* Average Latency */}
      <div className="metric-card">
        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <Clock size={14} color="#06b6d4" /> Average Gateway Latency
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#06b6d4', fontFamily: 'var(--font-mono)' }}>
          {metrics.averageLatencyMs}ms
        </div>
        <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 4 }}>
          Overhead added by AST compression: ~2ms
        </p>
      </div>

      {/* Gateway Status Box */}
      <div style={{ background: '#090c14', border: '1px solid var(--border-color)', borderRadius: 10, padding: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#ffffff', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
          <ShieldCheck size={14} color="#10b981" /> Proxy Target Rules
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>
          • Primary: <span style={{ color: '#06b6d4' }}>Claude 3.7 Sonnet / OpenAI</span><br />
          • Fallback: <span style={{ color: '#f59e0b' }}>Local Ollama (Qwen 2.5)</span><br />
          • AST Trimming: <span style={{ color: '#10b981' }}>Active</span>
        </div>
      </div>
    </div>
  );
};
