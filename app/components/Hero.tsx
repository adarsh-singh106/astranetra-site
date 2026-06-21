"use client";
import { useState, useEffect } from "react";

const TERMINAL_LINES = [
  { text: "  TARGET ACQUIRED — LAPTOP-EVALUATOR", color: "#EF4444", delay: 0 },
  { text: "", color: "#64748B", delay: 300 },
  { text: "  ╔══════════════════════════════════════════╗", color: "#1E2630", delay: 500 },
  { text: "  ║  OS            Windows_NT 10.0.26200      ║", color: "#94A3B8", delay: 700 },
  { text: "  ║  HOSTNAME      LAPTOP-EVALUATOR           ║", color: "#94A3B8", delay: 900 },
  { text: "  ║  USERNAME      judge                      ║", color: "#94A3B8", delay: 1100 },
  { text: "  ║  CPU           Intel i5-1135G7 @ 2.40GHz  ║", color: "#94A3B8", delay: 1300 },
  { text: "  ╚══════════════════════════════════════════╝", color: "#1E2630", delay: 1500 },
  { text: "", color: "#64748B", delay: 1700 },
  { text: "  ◈  PHASE 2 — FILESYSTEM MAPPING", color: "#A855F7", delay: 2000 },
  { text: "  Scanning ████████████████████░░░░  1,127,206 files", color: "#22D3EE", delay: 2400 },
  { text: "  ⚑  SENSITIVE FLAGS: .env  id_rsa  .npmrc", color: "#F59E0B", delay: 2900 },
  { text: "", color: "#64748B", delay: 3200 },
  { text: "  ▶  PHASE 4 — EXFILTRATION", color: "#A855F7", delay: 3500 },
  { text: "  →  Transmitting payload...              ✓", color: "#10B981", delay: 4000 },
  { text: "  →  Writing to SQLite db...              ✓", color: "#10B981", delay: 4400 },
  { text: "", color: "#64748B", delay: 4700 },
  { text: "  ⚡  MISSION COMPLETE  ·  astra revert --all", color: "#A855F7", delay: 5000 },
];

function TerminalLine({ line, startDelay }: { line: typeof TERMINAL_LINES[0]; startDelay: number }) {
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setVisible(true);
      let i = 0;
      const typeTimer = setInterval(() => {
        setText(line.text.slice(0, i + 1));
        i++;
        if (i >= line.text.length) clearInterval(typeTimer);
      }, 12);
      return () => clearInterval(typeTimer);
    }, startDelay + line.delay);
    return () => clearTimeout(showTimer);
  }, [line, startDelay]);

  if (!visible) return null;
  return (
    <div className="font-mono" style={{ color: line.color, fontSize: "13px", lineHeight: "1.7", minHeight: "22px" }}>
      {text || "\u00A0"}
    </div>
  );
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("git clone https://github.com/adarsh-singh106/AstraNetra.git");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      className="grid-bg noise"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow blobs */}
      <div style={{
        position: "absolute", top: "20%", left: "10%", width: "400px", height: "400px",
        background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "20%", right: "10%", width: "350px", height: "350px",
        background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1100px", width: "100%", position: "relative", zIndex: 1 }}>
        {/* Eyebrow */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)",
          borderRadius: "100px", padding: "6px 16px", marginBottom: "32px",
        }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10B981", display: "inline-block" }} />
          <span className="font-mono" style={{ fontSize: "12px", color: "#A855F7", letterSpacing: "0.1em", fontWeight: 500 }}>
            THUNDER HACKATHON 3.0 · EDUCATIONAL TOOL
          </span>
        </div>

        <div className="responsive-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
          {/* Left: headline */}
          <div>
            <h1
              className="font-display text-glow"
              style={{
                fontSize: "clamp(48px, 6vw, 80px)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                marginBottom: "24px",
                color: "var(--text)",
              }}
            >
              ASTRA
              <span style={{ color: "var(--violet-light)", display: "block" }}>NETRA</span>
            </h1>

            <p style={{ fontSize: "13px", color: "#A855F7", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.2em", marginBottom: "20px" }}>
              Astra · weapon &nbsp;|&nbsp; Netra · eye
            </p>

            <p style={{ fontSize: "18px", color: "var(--text-dim)", lineHeight: 1.7, marginBottom: "12px", maxWidth: "440px" }}>
              The only malware simulator that shows you <em style={{ color: "var(--text)", fontStyle: "normal", fontWeight: 600 }}>exactly what it&apos;s doing</em> — and lets you undo it in one command.
            </p>

            <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "40px", maxWidth: "420px" }}>
              Five phases. Fully transparent. Zero external calls. Built in Node.js to make the dangerous <em style={{ color: "var(--cyan)", fontStyle: "normal" }}>understandable</em>.
            </p>

            {/* CTA buttons */}
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a
                href="#install"
                style={{
                  background: "var(--violet)", color: "white",
                  padding: "13px 28px", borderRadius: "10px",
                  fontSize: "15px", fontWeight: 600, textDecoration: "none",
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#6D28D9"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "var(--violet)"; e.currentTarget.style.transform = "none"; }}
              >
                ⚡ Get Started
              </a>
              <a
                href="#simulate"
                style={{
                  background: "transparent", color: "var(--cyan)",
                  padding: "13px 28px", borderRadius: "10px",
                  fontSize: "15px", fontWeight: 600, textDecoration: "none",
                  border: "1px solid rgba(6,182,212,0.3)",
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(6,182,212,0.08)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "none"; }}
              >
                🎯 Live Demo
              </a>
            </div>

            {/* Clone command */}
            <div style={{ marginTop: "32px" }}>
              <div
                className="font-mono"
                style={{
                  background: "var(--surface-2)", border: "1px solid var(--border)",
                  borderRadius: "8px", padding: "12px 16px",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  gap: "12px", maxWidth: "440px",
                }}
              >
                <span style={{ color: "var(--text-dim)", fontSize: "13px" }}>
                  <span style={{ color: "#10B981" }}>$</span>{" "}
                  git clone AstraNetra.git
                </span>
                <button
                  onClick={handleCopy}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    color: copied ? "#10B981" : "var(--text-muted)",
                    fontSize: "13px", padding: "4px 8px",
                    borderRadius: "4px", transition: "color 0.2s",
                    fontFamily: "'JetBrains Mono', monospace",
                    whiteSpace: "nowrap",
                  }}
                >
                  {copied ? "✓ copied" : "copy"}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Live terminal */}
          <div className="terminal glow-violet" style={{ opacity: mounted ? 1 : 0, transition: "opacity 0.5s ease" }}>
            <div className="terminal-bar">
              <div className="terminal-dot" style={{ background: "#EF4444" }} />
              <div className="terminal-dot" style={{ background: "#F59E0B" }} />
              <div className="terminal-dot" style={{ background: "#10B981" }} />
              <span className="font-mono" style={{ marginLeft: "12px", fontSize: "12px", color: "#475569" }}>
                astra — malware simulator
              </span>
            </div>
            <div style={{ padding: "20px", minHeight: "380px" }}>
              <div className="font-mono" style={{ color: "#A855F7", fontSize: "11px", marginBottom: "16px", letterSpacing: "0.1em" }}>
                ◉  PHASE 1 — SYSTEM RECONNAISSANCE
              </div>
              {mounted && TERMINAL_LINES.map((line, i) => (
                <TerminalLine key={i} line={line} startDelay={200} />
              ))}
              <span className="cursor-blink font-mono" style={{ color: "var(--violet-light)", fontSize: "14px" }}>▋</span>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="responsive-stats" style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1px", marginTop: "80px",
          background: "var(--border)", borderRadius: "12px", overflow: "hidden",
          border: "1px solid var(--border)",
        }}>
          {[
            { value: "5", label: "Attack Phases" },
            { value: "1M+", label: "Files Mapped" },
            { value: "100%", label: "Reversible" },
            { value: "0", label: "External Calls" },
          ].map((stat) => (
            <div key={stat.label} style={{
              background: "var(--surface)", padding: "28px 24px", textAlign: "center",
            }}>
              <div className="font-display" style={{ fontSize: "32px", fontWeight: 800, color: "var(--violet-light)", marginBottom: "4px" }}>
                {stat.value}
              </div>
              <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
