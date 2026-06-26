#!/usr/bin/env node

/**
 * qmg CLI — Thin wrapper for Quantum Memory Graph
 *
 * Usage:
 *   qmg store <text>       Store a memory
 *   qmg recall <query>     Recall optimal memories
 *   qmg stats              Show graph statistics
 *   qmg server             Start the API server
 */

const { execSync } = require("child_process");
const path = require("path");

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

function printHelp() {
  console.log(
    "⚛️🧠 qmg — Quantum Memory Graph CLI\n" +
      "\n" +
      "USAGE:\n" +
      "  qmg store <text>            Store a memory in the knowledge graph\n" +
      "  qmg recall <query>          Recall optimal memories via QAOA\n" +
      "  qmg stats                   Show graph statistics\n" +
      "  qmg server                  Start the REST API server\n" +
      "\n" +
      "EXAMPLES:\n" +
      '  qmg store "The user prefers dark mode"\n' +
      '  qmg recall "user preferences"\n' +
      "  qmg stats\n" +
      "  qmg server\n" +
      "\n" +
      "Requires: pip install quantum-memory-graph\n" +
      "GitHub:   https://github.com/Dustin-a11y/quantum-memory-graph\n"
  );
}

function main() {
  const args = process.argv.slice(2);
  const subcommand = args[0];

  if (!subcommand || subcommand === "--help" || subcommand === "-h") {
    printHelp();
    process.exit(0);
  }

  if (!isInstalled()) {
    console.error(
      "ERROR: quantum-memory-graph Python package is not installed.\n" +
      "Install it with: pip install quantum-memory-graph"
    );
    process.exit(1);
  }

  switch (subcommand) {
    case "store": {
      const text = args.slice(1).join(" ");
      if (!text) {
        console.error("ERROR: store requires text. Usage: qmg store <text>");
        process.exit(1);
      }
      const safeText = text.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      try {
        const stdout = execSync(
          `python -c "from quantum_memory_graph.pipeline import store; ` +
          `import json; print(json.dumps(store('${safeText}')))"`,
          { encoding: "utf-8", stdio: "pipe" }
        );
        const result = JSON.parse(stdout.trim());
        console.log(JSON.stringify(result, null, 2));
      } catch (err) {
        console.error("ERROR:", err.stderr || err.message);
        process.exit(1);
      }
      break;
    }

    case "recall": {
      const query = args.slice(1).join(" ");
      if (!query) {
        console.error("ERROR: recall requires a query. Usage: qmg recall <query>");
        process.exit(1);
      }
      const safeQuery = query.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      try {
        const stdout = execSync(
          `python -c "from quantum_memory_graph.pipeline import recall; ` +
          `import json; print(json.dumps(recall('${safeQuery}')))"`,
          { encoding: "utf-8", stdio: "pipe" }
        );
        const result = JSON.parse(stdout.trim());
        console.log(JSON.stringify(result, null, 2));
      } catch (err) {
        console.error("ERROR:", err.stderr || err.message);
        process.exit(1);
      }
      break;
    }

    case "stats": {
      try {
        const stdout = execSync(
          `python -c "from quantum_memory_graph.pipeline import get_graph; ` +
          `import json; print(json.dumps(get_graph().stats()))"`,
          { encoding: "utf-8", stdio: "pipe" }
        );
        const result = JSON.parse(stdout.trim());
        console.log(JSON.stringify(result, null, 2));
      } catch (err) {
        console.error("ERROR:", err.stderr || err.message);
        process.exit(1);
      }
      break;
    }

    case "server": {
      console.log("⚛️🧠 Starting Quantum Memory Graph API server...");
      try {
        execSync("python -m quantum_memory_graph", { stdio: "inherit" });
      } catch (err) {
        console.error("ERROR:", err.message);
        process.exit(1);
      }
      break;
    }

    default:
      console.error(`ERROR: Unknown subcommand "${subcommand}"`);
      printHelp();
      process.exit(1);
  }
}

main();
