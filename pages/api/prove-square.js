// pages/api/prove.js
// Simple, Node-style API route using the same logic as zk_demo.js

const fs = require("fs");
const path = require("path");
const { groth16 } = require("snarkjs");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  try {
    const { x } = req.body;

    if (x === undefined || x === null || x === "") {
      return res.status(400).json({ error: "x is required" });
    }

    const base = process.cwd();
    const wasmPath = path.join(base, "zk", "square.wasm");
    const zkeyPath = path.join(base, "zk", "square_0001.zkey");
    const vKeyPath = path.join(base, "zk", "square_verification_key.json");

    // Load verification key (same as zk_demo.js)
    const vKey = JSON.parse(fs.readFileSync(vKeyPath, "utf8"));

    const input = { x: Number(x) };
    console.log("API: generating proof for x =", input.x);

    // Same fullProve call as zk_demo.js
    const { proof, publicSignals } = await groth16.fullProve(input, wasmPath, zkeyPath);

    console.log("API: publicSignals =", publicSignals);

    const ok = await groth16.verify(vKey, publicSignals, proof);
    console.log("API: verify result =", ok);

    const y = publicSignals[0];

    return res.status(200).json({
      x: input.x,
      y,
      isValid: ok,
    });
  } catch (err) {
    console.error("Error in /api/prove:", err);
    return res.status(500).json({
      error: "Internal error during proving",
      details: String(err?.message || err),
    });
  }
};
