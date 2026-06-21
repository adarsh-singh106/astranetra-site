"use client";
import { useState } from "react";

const PHASES = [
  {
    num: "01",
    name: "System Reconnaissance",
    technique: "Environment Fingerprinting",
    icon: "🔍",
    color: "#7C3AED",
    description: "Maps the target completely before acting — OS, CPU per-core load, RAM, disk volumes, all network interfaces, environment variables, and Node.js internals.",
    details: ["os module + child_process", "Platform-specific disk query", "PowerShell on Windows / df on Unix", "Falls back to 'unknown' — never crashes"],
    code: `const recon = {
  os: os.type(),
  hostname: os.hostname(),
  cpus: os.cpus().map(c => c.model),
  ram: os.totalmem(),
  uptime: os.uptime(),
};`,
  },
  {
    num: "02",
    name: "Filesystem Mapping",
    technique: "Target Enumeration",
    icon: "🗂️",
    color: "#06B6D4",
    description: "Spawns a worker_threads pool to traverse your entire home directory in parallel — never blocking the terminal UI. Flags sensitive filenames by path only.",
    details: ["worker_threads pool (4 workers)", "1M+ files without blocking main thread", "Extension frequency mapping", "Sensitive paths flagged — contents NEVER read"],
    code: `// Worker pool — main thread never blocks
const pool = new WorkerPool('./scanWorker.js', 4);
pool.on('file', (stats) => updateProgress(stats));
pool.on('flag', (path) => flagSensitive(path));`,
  },
  {
    num: "03",
    name: "File Access Demo",
    technique: "Credential Discovery",
    icon: "📄",
    color: "#F59E0B",
    description: "Finds and reads real, harmless files — package.json, .bashrc, hosts. Displays content in bordered frames with SHA-256 hashes. Exactly how a harvesting payload stages its findings.",
    details: ["Targets: package.json, .bashrc, hosts", "SHA-256 hash computed per file", "Content displayed in terminal frames", "No credentials or .env files read"],
    code: `const hash = crypto.createHash('sha256');
const stream = fs.createReadStream(filePath);
stream.pipe(hash);
// Never loads full file into memory`,
  },
  {
    num: "04",
    name: "Exfiltration",
    technique: "C2 Data Exfiltration",
    icon: "📡",
    color: "#EF4444",
    description: "Spins up Express on localhost:4444. POSTs the full payload over HTTP. Simultaneously writes to SQLite using sql.js — pure WebAssembly, zero build tools required.",
    details: ["Pure http module — no axios", "sql.js: WebAssembly SQLite", "Zero node-gyp / build tools needed", "Web UI at localhost:4444 auto-refreshes"],
    code: `// Pure http — no external dependency
http.createServer((req, res) => {
  if (req.method === 'POST') {
    receivePayload(req, db);  // SQLite write
  }
}).listen(4444);`,
  },
  {
    num: "05",
    name: "Reports & Dashboard",
    technique: "Intelligence Packaging",
    icon: "📊",
    color: "#10B981",
    description: "Generates four output formats from the same internal data model. The HTML dashboard is fully self-contained — data embedded as window.__ASTRANETRA_DATA__, Chart.js via CDN.",
    details: ["dashboard.html — self-contained", "report.json — full structured data", "report.md — human-readable tables", "report.csv — Excel/Sheets importable"],
    code: `// Same data model → 4 formats
await Promise.all([
  exportJSON(data, 'reports/report.json'),
  exportMarkdown(data, 'reports/report.md'),
  exportCSV(data, 'reports/report.csv'),
  buildDashboard(data, 'dashboard.html'),
]);`,
  },
];

export default function Phases() {
  const [active, setActive] = useState(0);
  const phase = PHASES[active];

  return (
    <section id="phases" style={{ padding: "120px 24px", maxWidth: "1100px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "64px" }}>
        <div style={{
          display: "inline-block", background: "rgba(124,58,237,0.1)",
          border: "1px solid rgba(124,58,237,0.25)", borderRadius: "100px",
          padding: "5px 16px", marginBottom: "20px",
        }}>
          <span className="font-mono" style={{ fontSize: "11px", color: "#A855F7", letterSpacing: "0.12em" }}>
            HOW IT WORKS
          </span>
        </div>
        <h2 className="font-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 800, color: "var(--text)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          Five phases.<br />
          <span style={{ color: "var(--violet-light)" }}>Every technique explained.</span>
        </h2>
        <p style={{ marginTop: "16px", fontSize: "17px", color: "var(--text-muted)", maxWidth: "540px", margin: "16px auto 0" }}>
          Each phase maps to a documented real-world malware technique — running live in your terminal.
        </p>
      </div>

      {/* Phase tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "32px", overflowX: "auto", paddingBottom: "4px" }}>
        {PHASES.map((p, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              padding: "10px 20px", borderRadius: "8px", cursor: "pointer",
              border: "1px solid",
              borderColor: active === i ? p.color : "var(--border)",
              background: active === i ? `${p.color}18` : "var(--surface)",
              color: active === i ? p.color : "var(--text-muted)",
              fontSize: "13px", fontWeight: 600, whiteSpace: "nowrap",
              transition: "all 0.2s", outline: "none",
            }}
          >
            <span className="font-mono" style={{ marginRight: "8px", fontSize: "11px", opacity: 0.7 }}>{p.num}</span>
            {p.name.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Active phase detail */}
      <div className="responsive-grid-2" style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px",
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: "16px", padding: "40px", minHeight: "380px",
      }}>
        {/* Left: info */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
            <span style={{ fontSize: "40px" }}>{phase.icon}</span>
            <div>
              <div className="font-mono" style={{ fontSize: "11px", color: phase.color, letterSpacing: "0.12em", marginBottom: "4px" }}>
                PHASE {phase.num} · {phase.technique.toUpperCase()}
              </div>
              <h3 className="font-display" style={{ fontSize: "24px", fontWeight: 700, color: "var(--text)" }}>
                {phase.name}
              </h3>
            </div>
          </div>

          <p style={{ fontSize: "15px", color: "var(--text-dim)", lineHeight: 1.75, marginBottom: "28px" }}>
            {phase.description}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {phase.details.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                <span style={{ color: phase.color, fontSize: "14px", marginTop: "1px", flexShrink: 0 }}>▹</span>
                <span style={{ fontSize: "14px", color: "var(--text-dim)" }}>{d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: code */}
        <div className="terminal" style={{ fontSize: "13px" }}>
          <div className="terminal-bar">
            <div className="terminal-dot" style={{ background: "#EF4444" }} />
            <div className="terminal-dot" style={{ background: "#F59E0B" }} />
            <div className="terminal-dot" style={{ background: "#10B981" }} />
            <span className="font-mono" style={{ marginLeft: "12px", fontSize: "11px", color: "#475569" }}>
              core/{phase.name.replace(/\s+/g, "")}s.js
            </span>
          </div>
          <div style={{ padding: "20px", overflowX: "auto" }}>
            <pre className="font-mono" style={{
              color: "#94A3B8", fontSize: "12px", lineHeight: 1.8,
              whiteSpace: "pre-wrap", wordBreak: "break-word",
            }}>
              {phase.code.split('\n').map((line, i) => {
                return (
                  <span key={i}>
                    <span style={{ color: "#2D3748", userSelect: "none" }}>{String(i + 1).padStart(2, " ")}  </span>
                    {line.includes("//") ? (
                      <>
                        <span style={{ color: "#A855F7" }}>{line.split("//")[0]}</span>
                        <span style={{ color: "#475569" }}>{"//"}{line.split("//").slice(1).join("//")}</span>
                      </>
                    ) : (
                      <span style={{ color: line.startsWith("  ") ? "#94A3B8" : "#E2E8F0" }}>{line}</span>
                    )}
                    {"\n"}
                  </span>
                );
              })}
            </pre>
          </div>
        </div>
      </div>

      {/* Phase progress dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "24px" }}>
        {PHASES.map((p, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              width: active === i ? "24px" : "8px", height: "8px",
              borderRadius: "4px", border: "none", cursor: "pointer",
              background: active === i ? p.color : "var(--border)",
              transition: "all 0.3s",
            }}
          />
        ))}
      </div>
    </section>
  );
}
