"use client";
import { useState } from "react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handle = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handle}
      style={{
        background: "none", border: "1px solid var(--border)",
        borderRadius: "6px", padding: "4px 10px",
        color: copied ? "#10B981" : "var(--text-muted)",
        fontSize: "11px", cursor: "pointer",
        fontFamily: "'JetBrains Mono', monospace",
        transition: "all 0.2s", flexShrink: 0,
      }}
    >
      {copied ? "✓ copied" : "copy"}
    </button>
  );
}

function Step({ num, title, cmd, note }: { num: number; title: string; cmd: string; note?: string }) {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {/* Step number */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
        <div style={{
          width: "32px", height: "32px", borderRadius: "50%",
          background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#A855F7", fontSize: "13px", fontWeight: 700,
        }}>
          {num}
        </div>
        {num < 5 && (
          <div style={{ width: "1px", flex: 1, background: "var(--border)", margin: "8px 0" }} />
        )}
      </div>

      {/* Content */}
      <div style={{ paddingBottom: "28px", flex: 1 }}>
        <div style={{ fontSize: "15px", fontWeight: 600, color: "var(--text)", marginBottom: "10px" }}>
          {title}
        </div>
        <div style={{
          background: "#0D1117", border: "1px solid var(--border)",
          borderRadius: "8px", padding: "12px 16px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: "12px",
        }}>
          <code className="font-mono" style={{ fontSize: "13px", color: "#94A3B8", flex: 1, overflowX: "auto" }}>
            <span style={{ color: "#10B981" }}>$</span> {cmd}
          </code>
          <CopyButton text={cmd} />
        </div>
        {note && (
          <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "8px" }}>
            ✅ {note}
          </p>
        )}
      </div>
    </div>
  );
}

const OS_STEPS: Record<string, { label: string; icon: string; steps: { title: string; cmd: string; note?: string }[] }> = {
  linux: {
    label: "Linux",
    icon: "🐧",
    steps: [
      { title: "Check Node.js version (must be ≥ 18)", cmd: "node --version", note: "You should see v18.x.x or higher. If not, install from nodejs.org" },
      { title: "Clone the repository", cmd: "git clone https://github.com/adarsh-singh106/AstraNetra.git && cd AstraNetra", note: "You're now inside the AstraNetra/ folder." },
      { title: "Run the setup script", cmd: "bash setup.sh", note: "Takes 30–60s. Installs deps and registers astra globally." },
      { title: "Launch ASTRANETRA", cmd: "astra", note: "All 5 phases animate. Takes 1–3 min depending on drive size." },
      { title: "Undo everything when done", cmd: "astra revert --all", note: "Reverses every system change. Check logs/persistence_state.json to verify." },
    ],
  },
  mac: {
    label: "macOS",
    icon: "🍎",
    steps: [
      { title: "Check Node.js version (must be ≥ 18)", cmd: "node --version", note: "You should see v18.x.x or higher. If not, install from nodejs.org" },
      { title: "Clone the repository", cmd: "git clone https://github.com/adarsh-singh106/AstraNetra.git && cd AstraNetra", note: "You're now inside the AstraNetra/ folder." },
      { title: "Run the setup script", cmd: "bash setup.sh", note: "Takes 30–60s. Installs deps and registers astra globally." },
      { title: "Launch ASTRANETRA", cmd: "astra", note: "All 5 phases animate. Takes 1–3 min depending on drive size." },
      { title: "Undo everything when done", cmd: "astra revert --all", note: "Reverses every system change. Check logs/persistence_state.json to verify." },
    ],
  },
  "win-cmd": {
    label: "Windows CMD",
    icon: "🪟",
    steps: [
      { title: "Check Node.js version (must be ≥ 18)", cmd: "node --version", note: "You should see v18.x.x or higher. If not, install from nodejs.org" },
      { title: "Clone the repository", cmd: "git clone https://github.com/adarsh-singh106/AstraNetra.git && cd AstraNetra", note: "You're now inside the AstraNetra\\ folder." },
      { title: "Run the setup script", cmd: "setup.bat", note: "Takes 30–60s. Installs deps and registers astra globally." },
      { title: "Launch ASTRANETRA", cmd: "astra", note: "All 5 phases animate. Takes 1–3 min depending on drive size." },
      { title: "Undo everything when done", cmd: "astra revert --all", note: "Reverses every system change. Check logs/persistence_state.json to verify." },
    ],
  },
  "win-ps": {
    label: "PowerShell",
    icon: "💙",
    steps: [
      { title: "Check Node.js version (must be ≥ 18)", cmd: "node --version", note: "You should see v18.x.x or higher. If not, install from nodejs.org" },
      { title: "Clone the repository", cmd: "git clone https://github.com/adarsh-singh106/AstraNetra.git; cd AstraNetra", note: "You're now inside the AstraNetra\\ folder." },
      { title: "Run the setup script", cmd: ".\\setup.bat", note: "Takes 30–60s. Installs deps and registers astra globally." },
      { title: "Launch ASTRANETRA", cmd: ".\\astra", note: "Note the .\\  prefix — required in PowerShell. Takes 1–3 min." },
      { title: "Undo everything when done", cmd: ".\\astra revert --all", note: "Reverses every system change. Check logs/persistence_state.json to verify." },
    ],
  },
};

export default function Install() {
  const [activeOS, setActiveOS] = useState("linux");
  const current = OS_STEPS[activeOS];

  return (
    <section
      id="install"
      className="grid-bg"
      style={{ padding: "120px 24px", borderTop: "1px solid var(--border)" }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <div style={{
            display: "inline-block", background: "rgba(16,185,129,0.1)",
            border: "1px solid rgba(16,185,129,0.25)", borderRadius: "100px",
            padding: "5px 16px", marginBottom: "20px",
          }}>
            <span className="font-mono" style={{ fontSize: "11px", color: "#10B981", letterSpacing: "0.12em" }}>
              GET STARTED
            </span>
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(32px, 4.5vw, 52px)", fontWeight: 800, color: "var(--text)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            Up and running<br />
            <span style={{ color: "#10B981" }}>in under 2 minutes.</span>
          </h2>
          <p style={{ marginTop: "16px", fontSize: "16px", color: "var(--text-muted)" }}>
            Pick your platform. Follow the steps. Every command is copy-ready.
          </p>
        </div>

        {/* OS selector */}
        <div style={{
          display: "flex", gap: "8px", marginBottom: "40px",
          background: "var(--surface)", border: "1px solid var(--border)",
          borderRadius: "12px", padding: "6px", flexWrap: "wrap",
        }}>
          {Object.entries(OS_STEPS).map(([key, val]) => (
            <button
              key={key}
              onClick={() => setActiveOS(key)}
              style={{
                flex: 1, padding: "10px 8px",
                background: activeOS === key ? "var(--violet)" : "transparent",
                color: activeOS === key ? "white" : "var(--text-muted)",
                border: "none", borderRadius: "8px",
                fontSize: "13px", fontWeight: 600, cursor: "pointer",
                transition: "all 0.2s", display: "flex", alignItems: "center",
                justifyContent: "center", gap: "6px",
              }}
            >
              <span>{val.icon}</span>
              <span>{val.label}</span>
            </button>
          ))}
        </div>

        {/* Steps */}
        <div style={{
          background: "var(--surface)", border: "1px solid var(--border)",
          borderRadius: "16px", padding: "36px 40px",
        }}>
          <div style={{ marginBottom: "28px", display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "24px" }}>{current.icon}</span>
            <h3 className="font-display" style={{ fontSize: "20px", fontWeight: 700, color: "var(--text)" }}>
              {current.label} Setup
            </h3>
          </div>
          {current.steps.map((s, i) => (
            <Step key={i} num={i + 1} title={s.title} cmd={s.cmd} note={s.note} />
          ))}
        </div>

        {/* After run */}
        <div className="install-after-run" style={{ marginTop: "24px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
          {[
            { icon: "🌐", label: "Dashboard", hint: "Open dashboard.html in your browser" },
            { icon: "📡", label: "Exfil Viewer", hint: "Visit localhost:4444 while running" },
            { icon: "📄", label: "Reports", hint: "Check reports/ for JSON, MD, CSV" },
          ].map(item => (
            <div key={item.label} style={{
              background: "var(--surface)", border: "1px solid var(--border)",
              borderRadius: "10px", padding: "16px",
              display: "flex", flexDirection: "column", gap: "4px",
            }}>
              <span style={{ fontSize: "20px" }}>{item.icon}</span>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text)" }}>{item.label}</div>
              <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{item.hint}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
