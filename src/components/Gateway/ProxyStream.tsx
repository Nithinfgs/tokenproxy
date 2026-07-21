import React from 'react';
import { ProxyRequestLog } from '../../types/proxy';
import { Activity, Zap, CheckCircle2, ShieldAlert, Cpu, ArrowRight } from 'lucide-react';

interface Props {
  logs: ProxyRequestLog[];
}

export const ProxyStream: React.FC<Props> = ({ logs }) => {
  return (
    <div className="stream-pane">
      {/* Toolbar */}
      <div className="stream-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Activity size={16} color="#06b6d4" />
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 700 }}>
            Live Proxy Network Stream ({logs.length} requests)
          </span>
        </div>

        <div style={{ fontSize: 11, color: '#10b981', background: 'rgba(16, 185, 129, 0.15)', padding: '2px 8px', borderRadius: 12, border: '1px solid rgba(16, 185, 129, 0.3)', fontWeight: 600 }}>
          ● Listening on http://localhost:4000
        </div>
      </div>

      {/* Stream Cards */}
      <div style={{ padding: 16, flex: 1, overflowY: 'auto' }}>
        {logs.map((log) => (
          <div key={log.id} className="request-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 11, background: '#151b28', color: '#06b6d4', padding: '2px 8px', borderRadius: 4, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                  {log.clientApp}
                </span>
                <span style={{ fontSize: 11, color: '#9ca3af' }}>{log.timestamp}</span>
              </div>

              <div style={{ display: 'flex', gap: 6 }}>
                {log.cacheHit && (
                  <span style={{ fontSize: 11, background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', padding: '2px 6px', borderRadius: 4, fontWeight: 700 }}>
                    ⚡ Semantic Cache Hit ($0.00)
                  </span>
                )}
                {log.failoverTriggered && (
                  <span style={{ fontSize: 11, background: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b', padding: '2px 6px', borderRadius: 4, fontWeight: 700 }}>
                    🦙 Ollama Failover
                  </span>
                )}
              </div>
            </div>

            <p style={{ fontSize: 12, color: '#ffffff', fontWeight: 600, marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
              "{log.originalPrompt}"
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#090c14', padding: 8, borderRadius: 6, fontSize: 11, fontFamily: 'var(--font-mono)' }}>
              <div>
                <span style={{ color: '#6b7280' }}>Tokens: </span>
                <span style={{ color: '#ef4444' }}>{log.rawTokens}</span>
                <ArrowRight size={12} style={{ margin: '0 4px', display: 'inline' }} />
                <span style={{ color: '#10b981', fontWeight: 700 }}>{log.compressedTokens}</span>
                <span style={{ color: '#06b6d4', marginLeft: 6 }}>({log.tokensSaved} saved)</span>
              </div>

              <div style={{ color: '#f59e0b', fontWeight: 600 }}>
                Saved: +${log.costSavedUSD.toFixed(4)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
