export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "48px 24px",
      background: "var(--surface)",
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "24px" }}>
        <div>
          <div className="font-mono" style={{ fontWeight: 600, fontSize: "15px", color: "#A855F7", marginBottom: "6px" }}>
            ⚡ ASTRANETRA
          </div>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", maxWidth: "320px" }}>
            An educational malware behavior simulator. Operates entirely on your local machine. The eye watches only what you show it.
          </p>
        </div>

        <div style={{ display: "flex", gap: "32px" }}>
          <div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.1em", marginBottom: "12px" }}>LINKS</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { label: "GitHub Repository", href: "https://github.com/adarsh-singh106/AstraNetra" },
                { label: "How It Works", href: "#phases" },
                { label: "Live Simulation", href: "#simulate" },
                { label: "Install Guide", href: "#install" },
              ].map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{ fontSize: "13px", color: "var(--text-dim)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text-dim)")}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1100px", margin: "32px auto 0", paddingTop: "24px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
          Built for <strong style={{ color: "var(--text-dim)" }}>Thunder Hackathon 3.0</strong> · <em>Create a Virus in JS</em>
        </span>
        <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
          MIT License · Educational use only
        </span>
      </div>
    </footer>
  );
}
