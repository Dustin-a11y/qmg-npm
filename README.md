# qmg — Quantum Memory Graph

[![npm version](https://img.shields.io/npm/v/qmg)](https://www.npmjs.com/package/qmg)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Node.js wrapper for [Quantum Memory Graph](https://github.com/Dustin-a11y/quantum-memory-graph) — the **#1 LongMemEval memory system**.

QMG uses **knowledge graphs** to map relationships between memories, then **QAOA** (Quantum Approximate Optimization Algorithm) to find the optimal subgraph for any query. This npm package is a thin bridge that shells out to the Python package — no reimplementation, just a clean Node.js interface.

## Install

```bash
# Install the Node.js wrapper
npm install -g qmg

# Install the Python backend (required)
pip install quantum-memory-graph
```

## Quick Start

### CLI

```bash
# Store a memory
qmg store "The user lives in San Francisco and works as a software engineer"

# Store more memories to build context
qmg store "The user prefers dark mode in all applications"
qmg store "The user is allergic to peanuts"

# Recall optimal memories for a query
qmg recall "user dietary restrictions"

# Get graph statistics
qmg stats

# Start the REST API server
qmg server
```

### Node.js API

```js
const qmg = require("qmg");

// Store a memory
const result = qmg.store("The user prefers dark mode UI");
console.log(result.memory_id, result.entities);

// Recall optimal memories
const memories = qmg.recall("user preferences");
memories.memories.forEach(m => console.log(m.text, m.relevance));

// Get stats
console.log(qmg.stats());
```

## How It Works

1. **Store**: Text is embedded, entities extracted, and connected to related memories in a knowledge graph
2. **Recall**: Searches the graph neighborhood, builds a candidate subgraph, then uses QAOA to find the **collectively optimal** set of memories — not just individually relevant ones

## Links

- [Python package](https://github.com/Dustin-a11y/quantum-memory-graph)
- [LongMemEval benchmark](https://github.com/xiaowu0162/LongMemEval)
- [Issues](https://github.com/Dustin-a11y/quantum-memory-graph/issues)

## License

MIT — Copyright (c) 2026 Coinkong (Chef's Attraction)
