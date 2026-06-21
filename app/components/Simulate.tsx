"use client";
import { useState } from "react";

interface SimResult {
  os: string;
  hostname: string;
  username: string;
  files: number;
  sensitive: number;
  payloadSize: string;
  timestamp: string;
  sha256: string;
}

const SENSITIVE_PATTERNS = [".env", "id_rsa", ".npmrc", ".pem", "credentials", ".ssh"];

function randomFiles(os: string) {
  const base = os.toLowerCase().includes("win") ? 1100000 : 680000;
  return base + Math.floor(Math.random() * 120000);
}

function fakeHash() {
  return Array.from({ length: 16 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0")).join("");
}

function randomSensitiveCount() {
  return 3 + Math.floor(Math.random() * 8);
}

function randomPayloadBytes() {
  return 400000 + Math.floor(Math.random() * 200000);
}

export default function Simulate() {
  const [form, setForm] = useState({ os: "Windows 11", hostname: "", username: "", ram: "8" });
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [log, setLog] = useState<{ text: string; color: string }[]>([]);
  const [result, setResult] = useState<SimResult | null>(null);
  const [step, setStep] = useState(0);

  const pushLog = (text: string, color = "#94A3B8") => {
    setLog(prev => [...prev, { text, color }]);
  };

  async function runSimulation() {
    if (!form.hostname || !form.username) return;
    setPhase("running");
    setLog([]);
    setResult(null);
    setStep(0);

    const totalFiles = randomFiles(form.os);
    const hiddenFiles = Math.floor(totalFiles * 0.001);
    const sensitiveCount = randomSensitiveCount();
    const payloadBytes = randomPayloadBytes();

    const steps = [
      async () => {
        setStep(1);
        pushLog("  ◉  PHASE 1 — SYSTEM RECONNAISSANCE", "#A855F7");
        await delay(400);
        pushLog(`  TARGET ACQUIRED — ${form.hostname.toUpperCase()}`, "#EF4444");
        await delay(300);
        pushLog(`  ║  OS            ${form.os}`, "#94A3B8");
        pushLog(`  ║  HOSTNAME      ${form.hostname.toUpperCase()}`, "#94A3B8");
        pushLog(`  ║  USERNAME      ${form.username}`, "#94A3B8");
        pushLog(`  ║  RAM           ${form.ram} GB`, "#94A3B8");
        pushLog(`  ║  UPTIME        0d 3h 42m 11s`, "#94A3B8");
        await delay(600);
        pushLog("  ✓  Recon complete", "#10B981");
      },
      async () => {
        setStep(2);
        pushLog("", "#333");
        pushLog("  ◈  PHASE 2 — FILESYSTEM MAPPING", "#A855F7");
        await delay(300);
        pushLog(`  Scanning your home directory...`, "#22D3EE");
        await delay(800);
        pushLog(`  Speed: 21,400 files/sec  |  Workers: 4`, "#64748B");
        await delay(600);
        pushLog(`  ████████████████████████████░░░░  ${totalFiles.toLocaleString()} files`, "#22D3EE");
        await delay(400);
        pushLog(`  Hidden: ${hiddenFiles.toLocaleString()}  |  Flagged: ${sensitiveCount}`, "#F59E0B");
        await delay(300);
        SENSITIVE_PATTERNS.slice(0, sensitiveCount > 6 ? 6 : sensitiveCount).forEach((p, i) => {
          pushLog(`  ⚑  ${form.os.toLowerCase().includes("win") ? "C:\\Users\\" + form.username : "/home/" + form.username}${i % 2 === 0 ? "/projects/" : "/"}${p}`, "#F59E0B");
        });
        await delay(400);
        pushLog("  ✓  Filesystem mapped", "#10B981");
      },
      async () => {
        setStep(3);
        pushLog("", "#333");
        pushLog("  ⚠  PHASE 3 — FILE ACCESS DEMONSTRATION", "#A855F7");
        await delay(400);
        const files = ["package.json", ".bashrc", "hosts"];
        for (const f of files) {
          pushLog(`  ╔══ READING: ${f}`, "#64748B");
          await delay(350);
          pushLog(`  ╚══ ✓  SHA-256: ${fakeHash()}...`, "#10B981");
        }
      },
      async () => {
        setStep(4);
        pushLog("", "#333");
        pushLog("  ▶  PHASE 4 — EXFILTRATION", "#A855F7");
        await delay(300);
        pushLog("  →  Serializing recon payload              ✓", "#10B981");
        await delay(400);
        pushLog("  →  Establishing local C2 link             ✓", "#10B981");
        await delay(500);
        pushLog("  →  Transmitting payload                   ✓", "#10B981");
        await delay(400);
        pushLog("  →  Writing to persistent store            ✓", "#10B981");
        await delay(300);
        pushLog(`  EXFIL COMPLETE  ·  ${(payloadBytes / 1024).toFixed(0)} KB`, "#EF4444");
      },
      async () => {
        setStep(5);
        pushLog("", "#333");
        pushLog("  ⚡  MISSION COMPLETE", "#A855F7");
        await delay(300);
        pushLog("  Run:  astra revert --all  to undo everything.", "#22D3EE");
        setResult({
          os: form.os,
          hostname: form.hostname.toUpperCase(),
          username: form.username,
          files: totalFiles,
          sensitive: sensitiveCount,
          payloadSize: (payloadBytes / 1024).toFixed(0) + " KB",
          timestamp: new Date().toLocaleTimeString(),
          sha256: fakeHash(),
        });
        setPhase("done");
      },
    ];

    for (const s of steps) {
      await s();
      await delay(200);
    }
  }

  function delay(ms: number) {
    return new Promise(res => setTimeout(res, ms));
  }

  function reset() {
    setPhase("idle");
    setLog([]);
    setResult(null);
    setStep(0);
  }

  return (
    <section
      id="simulate"
      style={{
        padding: "120px 24px",
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{
            display: "inline-block", background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.25)", borderRadius: "100px",
            padding: "5px 16px", marginBottom: "20px",
          }}>
            <span className="font-mono" style={{ fontSize: "11px", color: "#EF4444", letterSpacing: "0.12em" }}>
              🎯 LIVE SIMULATION — SAFE DEMO DATA ONLY
            </span>
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(32px, 4.5vw, 52px)", fontWeight: 800, color: "var(--text)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            See it happen<br />
            <span style={{ color: "#EF4444" }}>on your machine.</span>
          </h2>
          <p style={{ marginTop: "16px", fontSize: "16px", color: "var(--text-muted)", maxWidth: "480px", margin: "16px auto 0" }}>
            Enter some basic system info below. We&apos;ll simulate what ASTRANETRA would discover — using only what you type, nothing from your actual machine.
          </p>
          <div style={{
            marginTop: "16px", display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)",
            borderRadius: "8px", padding: "6px 14px",
          }}>
            <span style={{ color: "#10B981", fontSize: "12px" }}>🔒 100% client-side. No real data collected. No external requests.</span>
          </div>
        </div>

        <div className="responsive-grid-2" style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: "24px", alignItems: "start" }}>
          {/* Form */}
          <div style={{
            background: "var(--bg)", border: "1px solid var(--border)",
            borderRadius: "16px", padding: "32px",
          }}>
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--text)", marginBottom: "8px" }}>
              Your System Details
            </h3>
            <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "24px" }}>
              This data is used only to generate the demo output below.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* OS */}
              <div>
                <label style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px", display: "block", fontWeight: 500 }}>
                  Operating System
                </label>
                <select
                  value={form.os}
                  onChange={e => setForm(f => ({ ...f, os: e.target.value }))}
                  disabled={phase === "running"}
                  style={{
                    width: "100%", padding: "10px 14px",
                    background: "var(--surface-2)", border: "1px solid var(--border)",
                    borderRadius: "8px", color: "var(--text)", fontSize: "14px",
                    outline: "none", cursor: "pointer",
                  }}
                >
                  <option>Windows 11</option>
                  <option>Windows 10</option>
                  <option>Ubuntu 22.04</option>
                  <option>macOS Sonoma</option>
                  <option>Fedora 40</option>
                </select>
              </div>

              {/* Hostname */}
              <div>
                <label style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px", display: "block", fontWeight: 500 }}>
                  Hostname / Computer Name
                </label>
                <input
                  type="text"
                  value={form.hostname}
                  onChange={e => setForm(f => ({ ...f, hostname: e.target.value }))}
                  placeholder="e.g. MY-LAPTOP"
                  disabled={phase === "running"}
                  maxLength={32}
                  style={{
                    width: "100%", padding: "10px 14px",
                    background: "var(--surface-2)", border: "1px solid var(--border)",
                    borderRadius: "8px", color: "var(--text)", fontSize: "14px",
                    outline: "none",
                  }}
                />
              </div>

              {/* Username */}
              <div>
                <label style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px", display: "block", fontWeight: 500 }}>
                  Your Username
                </label>
                <input
                  type="text"
                  value={form.username}
                  onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                  placeholder="e.g. john"
                  disabled={phase === "running"}
                  maxLength={24}
                  style={{
                    width: "100%", padding: "10px 14px",
                    background: "var(--surface-2)", border: "1px solid var(--border)",
                    borderRadius: "8px", color: "var(--text)", fontSize: "14px",
                    outline: "none",
                  }}
                />
              </div>

              {/* RAM */}
              <div>
                <label style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px", display: "block", fontWeight: 500 }}>
                  RAM (GB)
                </label>
                <select
                  value={form.ram}
                  onChange={e => setForm(f => ({ ...f, ram: e.target.value }))}
                  disabled={phase === "running"}
                  style={{
                    width: "100%", padding: "10px 14px",
                    background: "var(--surface-2)", border: "1px solid var(--border)",
                    borderRadius: "8px", color: "var(--text)", fontSize: "14px",
                    outline: "none", cursor: "pointer",
                  }}
                >
                  <option value="4">4 GB</option>
                  <option value="8">8 GB</option>
                  <option value="16">16 GB</option>
                  <option value="32">32 GB</option>
                  <option value="64">64 GB</option>
                </select>
              </div>
            </div>

            <div style={{ marginTop: "24px", display: "flex", gap: "10px" }}>
              <button
                onClick={runSimulation}
                disabled={phase === "running" || !form.hostname || !form.username}
                style={{
                  flex: 1, padding: "12px",
                  background: phase === "running" ? "var(--border)" : "#EF4444",
                  color: "white", border: "none", borderRadius: "8px",
                  fontSize: "14px", fontWeight: 700, cursor: phase === "running" || !form.hostname || !form.username ? "not-allowed" : "pointer",
                  transition: "all 0.2s",
                  opacity: !form.hostname || !form.username ? 0.5 : 1,
                }}
              >
                {phase === "running" ? "⏳ Simulating..." : "▶ Run Simulation"}
              </button>
              {phase === "done" && (
                <button
                  onClick={reset}
                  style={{
                    padding: "12px 16px", background: "var(--surface-2)",
                    color: "var(--text-muted)", border: "1px solid var(--border)",
                    borderRadius: "8px", fontSize: "14px", cursor: "pointer",
                  }}
                >
                  ↺
                </button>
              )}
            </div>

            {/* Phase progress */}
            {phase !== "idle" && (
              <div style={{ marginTop: "20px", display: "flex", gap: "4px" }}>
                {[1, 2, 3, 4, 5].map(n => (
                  <div
                    key={n}
                    style={{
                      flex: 1, height: "4px", borderRadius: "2px",
                      background: step >= n ? "#EF4444" : "var(--border)",
                      transition: "background 0.3s",
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Terminal output */}
          <div className="terminal" style={{ minHeight: "480px" }}>
            <div className="terminal-bar">
              <div className="terminal-dot" style={{ background: "#EF4444" }} />
              <div className="terminal-dot" style={{ background: "#F59E0B" }} />
              <div className="terminal-dot" style={{ background: "#10B981" }} />
              <span className="font-mono" style={{ marginLeft: "12px", fontSize: "11px", color: "#475569" }}>
                astra — simulation mode
              </span>
              {phase === "done" && (
                <span style={{ marginLeft: "auto", fontSize: "11px", color: "#10B981" }}>
                  ✓ complete
                </span>
              )}
            </div>
            <div style={{ padding: "20px", minHeight: "440px", overflowY: "auto", maxHeight: "540px" }}>
              {log.length === 0 ? (
                <div style={{ color: "var(--text-muted)", fontSize: "13px" }} className="font-mono">
                  <span style={{ color: "#10B981" }}>$</span> Enter your details and click Run Simulation<span className="cursor-blink">▋</span>
                </div>
              ) : (
                <>
                  {log.map((l, i) => (
                    <div key={i} className="font-mono" style={{ color: l.color, fontSize: "12.5px", lineHeight: "1.75", minHeight: "22px" }}>
                      {l.text || "\u00A0"}
                    </div>
                  ))}
                  {phase === "running" && (
                    <span className="cursor-blink font-mono" style={{ color: "#A855F7" }}>▋</span>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Results card */}
        {result && (
          <div className="simulate-results-grid" style={{
            marginTop: "24px",
            display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "1px",
            background: "var(--border)", borderRadius: "12px", overflow: "hidden",
            border: "1px solid var(--border)",
          }}>
            {[
              { label: "Target", value: result.hostname },
              { label: "Files Mapped", value: result.files.toLocaleString() },
              { label: "Sensitive Flags", value: result.sensitive.toString() },
              { label: "Payload Size", value: result.payloadSize },
              { label: "Timestamp", value: result.timestamp },
            ].map(s => (
              <div key={s.label} style={{ background: "var(--surface)", padding: "20px 16px", textAlign: "center" }}>
                <div className="font-mono" style={{ fontSize: "16px", fontWeight: 700, color: "#EF4444", marginBottom: "4px" }}>
                  {s.value}
                </div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
