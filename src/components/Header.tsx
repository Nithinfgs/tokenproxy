import React from 'react';
import { RouterConfig } from '../types/proxy';
import { Zap, Settings, Github, ShieldCheck } from 'lucide-react';

interface Props {
  config: RouterConfig;
  totalCostSaved: number;
  onOpenSettings: () => void;
}

export const Header: React.FC<Props> = ({ config, totalCostSaved, onOpenSettings }) => {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-icon">⚡</div>
        <div>
          <span className="brand-title">TokenProxy</span>
        </div>
        <span className="brand-badge">AgentGateway 1.0</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#10b981', background: 'rgba(16, 185, 129, 0.12)', padding: '4px 10px', borderRadius: 12, border: '1px solid rgba(16, 185, 129, 0.3)', fontWeight: 600 }}>
          <Zap size={14} color="#10b981" />
          <span>Saved: +${totalCostSaved.toFixed(4)}</span>
        </div>

        <button className="btn-secondary" onClick={onOpenSettings}>
          <Settings size={14} /> Router Rules
        </button>

        <a
          href="https://github.com/Nithinfgs/tokenproxy"
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
          style={{ textDecoration: 'none' }}
        >
          <Github size={14} /> GitHub
        </a>
      </div>
    </header>
  );
};
