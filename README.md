# AI Smart Contract Auditor & Bounty Hunter 🛡️🤖

An autonomous AI system built with OpenCode and Gemini Pro models that scans newly deployed smart contracts on EVM-compatible chains in real-time, analyzes their bytecode/solidity code for vulnerabilities, and automatically alerts the community or submits bug bounty reports.

## Architecture
- **Blockchain Scanner**: Listens to mempool and new block events for contract creation.
- **AI Agent (Gemini Pro via OpenCode)**: Reads and parses decompiled bytecode or verified source code to detect logical flaws (Reentrancy, Front-running, Integer Overflow).
- **Reporting Module**: Compiles findings into detailed vulnerability reports.

## Features
- 🚀 Real-time EVM network monitoring
- 🧠 Deep logical flaw detection using Gemini Pro
- ⚡ Automated alert generation
- 🛡️ Helps secure Web3 ecosystems autonomously

## Setup
```bash
npm install
npm start
```

## Built for Xiaomi MiMo 100T Creator Program
