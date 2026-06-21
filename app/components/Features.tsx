"use client";

const FEATURES = [
  {
    icon: "🔄",
    title: "Fully Reversible",
    desc: "Every system modification is logged to persistence_state.json. astra revert --all reads that file and undoes exactly those changes — nothing is guessed.",
    tag: "Safety",
    color: "#10B981",
  },
  {
    icon: "🧵",
    title: "Non-blocking Threads",
    desc: "1M+ file scans run in a worker_threads pool. The main thread only receives events and updates the progress bar — the UI never freezes.",
    tag: "Performance",
    color: "#7C3AED",
  },
  {
    icon: "⚡",
    title: "Zero Build Tools",
    desc: "sql.js compiles SQLite to WebAssembly. No node-gyp, no Visual Studio, no Xcode. npm install works everywhere, first time, every time.",
    tag: "Portability",
    color: "#06B6D4",
  },
  {
    icon: "🛡️",
    title: "Paths Only — Never Contents",
    desc: "Sensitive files like .env, id_rsa, and .npmrc are flagged by filename pattern only. Their contents are never opened, read, or logged.",
    tag: "Privacy",
    color: "#F59E0B",
  },
  {
    icon: "📦",
    title: "Atomic File Writes",
    desc: "Every CRUD write goes to a .tmp file first, then fs.rename swaps it atomically. Interrupted writes can never corrupt your originals.",
    tag: "Reliability",
    color: "#7C3AED",
  },
  {
    icon: "🌐",
    title: "Cross-Platform",
    desc: "Windows uses PowerShell Get-PSDrive and setx. Linux/macOS use df and shell configs. Every path is platform-detected at runtime.",
    tag: "Compatibility",
    color: "#06B6D4",
  },
  {
    icon: "📊",
    title: "4 Report Formats",
    desc: "JSON, Markdown, CSV, and a self-contained HTML dashboard — all from the same internal data model. Open dashboard.html offline, no server needed.",
    tag: "Output",
    color: "#10B981",
  },
  {
    icon: "🔍",
    title: "Tamper Detection",
    desc: "SHA-256 baseline snapshots + real-time chokidar watch mode. Files are streamed through crypto.createHash — never loaded fully into memory.",
    tag: "Integrity",
    color: "#EF4444",
  },
];

export default function Features() {
  return (
    <section style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{
            display: "inline-block", background: "rgba(6,182,212,0.1)",
            border: "1px solid rgba(6,182,212,0.25)", borderRadius: "100px",
            padding: "5px 16px", marginBottom: "20px",
          }}>
            <span className="font-mono" style={{ fontSize: "11px", color: "#22D3EE", letterSpacing: "0.12em" }}>
              ENGINEERING
            </span>
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(32px, 4.5vw, 52px)", fontWeight: 800, color: "var(--text)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            Built with intent.<br />
            <span style={{ color: "var(--cyan)" }}>Every decision documented.</span>
          </h2>
        </div>

        {/* Feature grid */}
        <div className="features-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
        }}>
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="phase-card"
              style={{ padding: "28px 24px", cursor: "default", transition: "transform 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "none")}
            >
              <div style={{ fontSize: "28px", marginBottom: "16px" }}>{f.icon}</div>
              <div style={{
                display: "inline-block", padding: "2px 10px",
                background: `${f.color}18`, border: `1px solid ${f.color}40`,
                borderRadius: "100px", marginBottom: "10px",
              }}>
                <span className="font-mono" style={{ fontSize: "10px", color: f.color, letterSpacing: "0.1em" }}>
                  {f.tag.toUpperCase()}
                </span>
              </div>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--text)", marginBottom: "8px" }}>
                {f.title}
              </h3>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.7 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Behavior mapping table */}
        <div style={{ marginTop: "80px" }}>
          <h3 className="font-display" style={{ fontSize: "28px", fontWeight: 800, color: "var(--text)", marginBottom: "32px", textAlign: "center" }}>
            Every feature maps to a real malware technique.
          </h3>
          <div style={{
            background: "var(--surface)", border: "1px solid var(--border)",
            borderRadius: "12px", overflow: "hidden",
          }}>
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
              background: "var(--surface-2)", padding: "14px 20px",
              borderBottom: "1px solid var(--border)",
            }}>
              {["ASTRANETRA Feature", "Real Malware Technique", "Node.js Mechanism"].map(h => (
                <span key={h} className="font-mono" style={{ fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.08em" }}>
                  {h.toUpperCase()}
                </span>
              ))}
            </div>
            {[
              ["recon", "Environment fingerprinting", "os, child_process"],
              ["scan (incl. hidden)", "Target enumeration", "fs.readdir, worker_threads"],
              ["Phase 3 file reads", "Credential discovery", "fs.readFileSync, crypto"],
              ["exfil → local server", "C2 data exfiltration", "http, express"],
              ["exfil → SQLite", "Intelligence storage", "sql.js (WebAssembly)"],
              ["persist (startup)", "Survives reboots", "fs, child_process"],
              ["persist (PATH entry)", "Command hijacking", "Shell configs / setx"],
              ["path --demo", "PATH hijacking attack", "child_process, process.env"],
              ["crud corrupt", "Ransomware simulation", "fs, crypto.randomBytes"],
              ["integrity --watch", "Tamper detection", "crypto, chokidar"],
            ].map((row, i) => (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
                padding: "14px 20px",
                borderBottom: i < 9 ? "1px solid var(--border)" : "none",
                transition: "background 0.15s",
              }}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--surface-2)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <span className="font-mono" style={{ fontSize: "13px", color: "#A855F7" }}>{row[0]}</span>
                <span style={{ fontSize: "13px", color: "var(--text-dim)" }}>{row[1]}</span>
                <span className="font-mono" style={{ fontSize: "12px", color: "var(--text-muted)" }}>{row[2]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
