<div align="center">

# ⚡ TokenProxy (`agentgateway`)
### Smart LLM Token Optimizer & Failover Proxy
*Put TokenProxy between Cursor, Claude Code, or Aider and LLM providers to cut your monthly AI API bills by 60%.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF.svg)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB.svg)](https://reactjs.org/)
[![Ollama](https://img.shields.io/badge/Ollama-Failover-10B981.svg)](https://ollama.com)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**Token cost and context window bloat are the #1 complaints for developers using Cursor and Claude Code. TokenProxy compresses code context, caches repeated prompts, and automatically failovers to local Ollama models.**

[Quickstart](#-quickstart) · [Features](#-key-features) · [Architecture](#-architecture) · [CLI Usage](#-cli-usage)

---

</div>

## 🌟 Overview

As developer coding agents (Cursor, Claude Code, Aider) read large multi-file codebases, API bills skyrocket due to redundant context prompts, comments, and whitespace.

**TokenProxy** is an open-source local LLM proxy gateway inspired by *OmniRoute*, *LiteLLM*, and *vLLM*. It intercepts outgoing LLM calls, performs AST token compression, checks a zero-latency local semantic cache, and automatically routes rate-limited requests (`429 Too Many Requests`) to local Ollama endpoints (Qwen 2.5 Coder / Llama 3).

---

## ✨ Key Features

- **⚡ AST Context Token Compressor**: Trims excessive whitespace, removes inline comments, and collapses redundant import blocks before sending requests to cloud APIs.
- **🧠 Semantic Prompt Cache**: Never pay twice for the same codebase context query—returns instant zero-cost cached responses.
- **🦙 Automatic Ollama Failover**: When OpenAI or Claude APIs hit rate limits, TokenProxy seamlessly redirects traffic to local Ollama models (`http://localhost:11434`).
- **📊 Real-time Cost Savings Dashboard**: Tracks total token savings (% and USD $), latency analytics, and active gateway streams.
- **💻 Executable CLI (`agentgateway`)**: Run locally as a proxy server on port `4000`.

---

## 🏗️ Architecture

```mermaid
graph TD
    A["💻 Cursor / Claude Code / Aider"] --> B["⚡ TokenProxy Gateway (http://localhost:4000)"]
    
    B --> C1["📄 AST Context Token Compressor"]
    B --> C2["🧠 Semantic Response Cache"]

    C2 -- Cache Hit ($0) --> A
    C1 -- Cache Miss --> D["🌐 Provider Failover Router"]

    D -- Primary --> E1["🧠 Claude 3.7 Sonnet / GPT-4o"]
    D -- 429 Failover --> E2["🦙 Local Ollama (Qwen 2.5 Coder)"]
```

---

## 🚀 Quickstart

### Option 1: Run via `npx`

```bash
npx tokenproxy
```

### Option 2: Clone & Run Locally

```bash
# Clone repository
git clone https://github.com/Nithinfgs/tokenproxy.git
cd tokenproxy

# Install dependencies
npm install

# Start TokenProxy dashboard & gateway
npm run dev
```

Open `http://localhost:3007` in your browser.

---

## 💻 CLI Usage

```bash
# Launch interactive proxy dashboard
tokenproxy

# Launch on custom port
tokenproxy --port 8080

# View help
tokenproxy --help
```

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

<div align="center">
  <sub>Maintained by <a href="https://github.com/Nithinfgs">@Nithinfgs</a> and the AI Gateway Open Source Community.</sub>
</div>
