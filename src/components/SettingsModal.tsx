import React, { useState } from 'react';
import { RouterConfig } from '../types/proxy';
import { X, Sliders, Cpu, Server, Shield } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  config: RouterConfig;
  onSave: (cfg: RouterConfig) => void;
}

export const SettingsModal: React.FC<Props> = ({
  isOpen,
  onClose,
  config,
  onSave
}) => {
  const [listenPort, setListenPort] = useState(config.listenPort);
  const [enableASTCompression, setEnableASTCompression] = useState(config.enableASTCompression);
  const [enableSemanticCache, setEnableSemanticCache] = useState(config.enableSemanticCache);
  const [enableOllamaFailover, setEnableOllamaFailover] = useState(config.enableOllamaFailover);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      ...config,
      listenPort,
      enableASTCompression,
      enableSemanticCache,
      enableOllamaFailover
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sliders size={22} color="#06b6d4" />
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 700 }}>
              TokenProxy Router Rules
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 20 }}>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4, display: 'block' }}>
              Proxy Listener Port
            </label>
            <input
              type="number"
              value={listenPort}
              onChange={(e) => setListenPort(parseInt(e.target.value, 10))}
              style={{ width: '100%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 8, padding: 10, color: '#fff', fontSize: 13, fontFamily: 'var(--font-mono)' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-tertiary)', padding: 12, borderRadius: 8 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: '#ffffff' }}>AST Context Token Compressor</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Strips unnecessary whitespace, comments & redundant imports</div>
            </div>
            <input
              type="checkbox"
              checked={enableASTCompression}
              onChange={(e) => setEnableASTCompression(e.target.checked)}
              style={{ width: 18, height: 18, cursor: 'pointer' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-tertiary)', padding: 12, borderRadius: 8 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: '#ffffff' }}>Semantic Prompt Caching</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Returns zero-cost responses for repeated codebase queries</div>
            </div>
            <input
              type="checkbox"
              checked={enableSemanticCache}
              onChange={(e) => setEnableSemanticCache(e.target.checked)}
              style={{ width: 18, height: 18, cursor: 'pointer' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-tertiary)', padding: 12, borderRadius: 8 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: '#ffffff' }}>Ollama Auto-Failover</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Routes 429 Rate Limit errors to local Qwen 2.5 Coder</div>
            </div>
            <input
              type="checkbox"
              checked={enableOllamaFailover}
              onChange={(e) => setEnableOllamaFailover(e.target.checked)}
              style={{ width: 18, height: 18, cursor: 'pointer' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>Save Gateway Settings</button>
        </div>
      </div>
    </div>
  );
};
