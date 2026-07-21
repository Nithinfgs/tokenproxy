#!/usr/bin/env node

/**
 * TokenProxy CLI (`tokenproxy` / `agentgateway`)
 * Smart LLM Token Optimizer & Failover Proxy
 */

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const args = process.argv.slice(2);

console.log('\x1b[36m%s\x1b[0m', '⚡ TokenProxy CLI (agentgateway) — Smart LLM Token Optimizer & Failover Proxy');

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
Usage:
  tokenproxy                Launch interactive Proxy Gateway dashboard & listener
  tokenproxy --port <3007>  Launch dashboard on custom port
  tokenproxy --help         Display command options

Features:
  - AST Prompt Context Compression (cuts token usage by up to 60%)
  - Semantic Caching (instant zero-cost response retrieval)
  - Auto-Failover to local Ollama endpoints on HTTP 429 Rate Limit errors
  - Plugs directly between Cursor / Claude Code / Aider and cloud APIs
  `);
  process.exit(0);
}

let port = 3007;
const portIdx = args.indexOf('--port');
if (portIdx !== -1 && args[portIdx + 1]) {
  port = parseInt(args[portIdx + 1], 10);
}

console.log(`\x1b[32m%s\x1b[0m`, `🚀 Starting TokenProxy gateway workspace on http://localhost:${port}...`);

const vite = spawn('npx', ['vite', '--port', String(port)], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: true
});

vite.on('error', (err) => {
  console.error('Failed to start TokenProxy server:', err);
  process.exit(1);
});
