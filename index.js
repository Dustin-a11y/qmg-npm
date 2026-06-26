/**
 * quantum-memory-graph — Node.js wrapper
 *
 * Thin bridge to the Python quantum-memory-graph package.
 * Shells out to Python for all operations.
 *
 * Install:  npm install qmg
 * Requires: pip install quantum-memory-graph
 */

const { execSync } = require("child_process");

/**
 * Check if the Python package is installed.
 * @returns {boolean}
 */
function isInstalled() {
  try {
    execSync(
      'python -c "import quantum_memory_graph"',
      { stdio: "pipe" }
    );
    return true;
  } catch {
    return false;
  }
}

/**
 * Store a memory in the quantum knowledge graph.
 *
 * @param {string} text - Memory content to store
 * @param {object} [opts] - Optional parameters
 * @param {string} [opts.source] - Source identifier
 * @returns {object} Result with memory_id, entities, connections, graph_stats
 */
function store(text, opts = {}) {
  if (!isInstalled()) {
    throw new Error(
      "quantum-memory-graph Python package is not installed.\n" +
        "Install it with: pip install quantum-memory-graph"
    );
  }

  const source = opts.source ? `"${opts.source.replace(/"/g, '\\"')}"` : '""';
  const safeText = text.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  const cmd =
    `python -c "from quantum_memory_graph.pipeline import store; ` +
    `import json; print(json.dumps(store('${safeText}', source=${source})))"`;

  const stdout = execSync(cmd, { encoding: "utf-8", stdio: "pipe" }).trim();
  return JSON.parse(stdout);
}

/**
 * Recall optimal memories for a query using QAOA subgraph optimization.
 *
 * @param {string} query - Search query
 * @param {object} [opts] - Optional parameters
 * @param {number} [opts.k=5] - Number of memories to return
 * @param {number} [opts.hops=2] - Graph traversal depth
 * @param {string} [opts.method="qaoa"] - Optimization method (qaoa or synergy)
 * @returns {object} Result with memories, method, graph_stats
 */
function recall(query, opts = {}) {
  if (!isInstalled()) {
    throw new Error(
      "quantum-memory-graph Python package is not installed.\n" +
        "Install it with: pip install quantum-memory-graph"
    );
  }

  const k = opts.k || 5;
  const hops = opts.hops || 2;
  const method = opts.method || "qaoa";
  const safeQuery = query.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  const cmd =
    `python -c "from quantum_memory_graph.pipeline import recall; ` +
    `import json; print(json.dumps(recall('${safeQuery}', K=${k}, ` +
    `hops=${hops}, method='${method}')))"`;

  const stdout = execSync(cmd, { encoding: "utf-8", stdio: "pipe" }).trim();
  return JSON.parse(stdout);
}

/**
 * Get graph statistics.
 *
 * @returns {object} Stats with nodes, edges, avg_degree
 */
function stats() {
  if (!isInstalled()) {
    throw new Error(
      "quantum-memory-graph Python package is not installed.\n" +
        "Install it with: pip install quantum-memory-graph"
    );
  }

  const cmd =
    `python -c "from quantum_memory_graph.pipeline import get_graph; ` +
    `import json; print(json.dumps(get_graph().stats()))"`;

  const stdout = execSync(cmd, { encoding: "utf-8", stdio: "pipe" }).trim();
  return JSON.parse(stdout);
}

module.exports = { store, recall, stats, isInstalled };
