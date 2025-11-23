"use client";

import { useState } from "react";

export default function Home() {
  const [x, setX] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleProve(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/prove-square", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ x }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult({ error: "Request failed", details: String(err) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "2rem",
        fontFamily: "sans-serif",
        maxWidth: 600,
        margin: "0 auto",
      }}
    >
      <h1>zk-SNARK Playground (Next.js)</h1>
      <p>Enter a secret number x. Backend proves that x² = y.</p>

      <form onSubmit={handleProve} style={{ marginTop: "1.5rem" }}>
        <label>
          Secret x:{" "}
          <input
            type="number"
            value={x}
            onChange={(e) => setX(e.target.value)}
            style={{ padding: "0.5rem", marginRight: "0.5rem" }}
          />
        </label>
        <button type="submit" disabled={loading || x === ""} style={{ padding: "0.5rem 1rem" }}>
          {loading ? "Proving..." : "Generate Proof"}
        </button>
      </form>

      {result && (
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "#f4f4f4",
            borderRadius: "8px",
            fontSize: "0.9rem",
          }}
        >
          {result.error && (
            <>
              <p>❌ Error: {result.error}</p>
              {result.details && <pre>{JSON.stringify(result.details, null, 2)}</pre>}
            </>
          )}

          {result.isValid && (
            <>
              <p>✅ Proof is valid!</p>
              <p>
                x = <code>{result.x}</code>, y = <code>{result.y}</code>
              </p>
            </>
          )}

          {result.isValid === false && !result.error && <p>❌ Proof invalid</p>}
        </div>
      )}
    </main>
  );
}
