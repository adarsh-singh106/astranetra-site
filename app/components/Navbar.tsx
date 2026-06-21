"use client";
import { useState, useEffect } from "react";

export default function Navbar({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 24px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled
          ? theme === "dark"
            ? "rgba(8,11,15,0.92)"
            : "rgba(248,250,252,0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <a href="#" style={{ textDecoration: "none" }}>
        <span
          className="font-mono"
          style={{
            fontWeight: 600,
            fontSize: "16px",
            color: "var(--violet-light)",
            letterSpacing: "0.05em",
          }}
        >
          ⚡ ASTRANETRA
        </span>
      </a>

      {/* Nav links */}
      <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
        {[
          { label: "How It Works", href: "#phases" },
          { label: "Interactive Guide", href: "#walkthrough" },
          { label: "Simulate", href: "#simulate" },
          { label: "Install", href: "#install" },
        ].map((link) => (
          <a
            key={link.href}
            href={link.href}
            style={{
              color: "var(--text-muted)",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
          >
            {link.label}
          </a>
        ))}

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "6px 12px",
            cursor: "pointer",
            color: "var(--text-dim)",
            fontSize: "14px",
            transition: "all 0.2s",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
        </button>

        {/* GitHub */}
        <a
          href="https://github.com/adarsh-singh106/AstraNetra"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "var(--violet)",
            color: "white",
            padding: "7px 16px",
            borderRadius: "8px",
            fontSize: "13px",
            fontWeight: 600,
            textDecoration: "none",
            letterSpacing: "0.02em",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          GitHub →
        </a>
      </div>
    </nav>
  );
}
