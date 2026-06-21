"use client";
import { useState } from "react";

interface StepDetail {
  title: string;
  description: string;
  visualState: string; // state tag for animation
}

interface WalkthroughItem {
  id: string;
  icon: string;
  badge: string;
  title: string;
  subtitle: string;
  technique: string;
  command: string;
  undoCommand: string;
  color: string;
  steps: StepDetail[];
  internals: {
    trigger: string;
    mechanism: string;
    result: string;
    reversibility: string;
  };
}

const WALKTHROUGHS: WalkthroughItem[] = [
  {
    id: "persistence",
    icon: "🛡️",
    badge: "PERSISTENCE",
    title: "Startup & PATH Persistence",
    subtitle: "How malware survives system reboots and registers in shell environments.",
    technique: "Boot Survival / Path Insertion",
    command: "astra persist",
    undoCommand: "astra persist --revert",
    color: "#7C3AED", // Violet
    steps: [
      {
        title: "Identify Target Paths",
        description: "AstraNetra detects the host operating system and resolves platform-specific paths (e.g. %APPDATA%/Startup on Windows, LaunchAgents on macOS, autostart on Linux).",
        visualState: "idle",
      },
      {
        title: "Copy Payload to Startup",
        description: "It duplicates its own executable/script into the system startup directory so that it executes automatically whenever the user logs in.",
        visualState: "copied",
      },
      {
        title: "Inject into PATH Variable",
        description: "It appends its install directory to the system environment PATH variables (using setx on Windows or appending to .bashrc/.zshrc), enabling global shell execution.",
        visualState: "path_injected",
      },
      {
        title: "Trigger on Next Reboot",
        description: "Upon system restart, the OS reads the startup files and launches AstraNetra, showing the virus running automatically on login.",
        visualState: "rebooted",
      },
    ],
    internals: {
      trigger: "astra persist",
      mechanism: "fs.copyFileSync to OS autostart paths + child_process execution of setx (Windows) or .bashrc appending (Unix).",
      result: "A copy of AstraNetra survives reboots, and the 'astra' command becomes globally accessible from any terminal window.",
      reversibility: "Full. 'astra persist --revert' reads logs/persistence_state.json and removes specifically the added files and PATH entries, restoring original configurations.",
    },
  },
  {
    id: "hijacking",
    icon: "🔀",
    badge: "HIJACKING",
    title: "PATH Hijacking Attack",
    subtitle: "Intercepting legitimate user commands by injecting high-priority wrapper scripts.",
    technique: "Command Impersonation",
    command: "astra path --demo",
    undoCommand: "astra path --revert",
    color: "#EF4444", // Red
    steps: [
      {
        title: "Generate Wrapper",
        description: "AstraNetra writes a fake wrapper script (e.g., git.cmd on Windows, git on Unix) inside an injected, high-priority folder.",
        visualState: "injected",
      },
      {
        title: "Command Intercept",
        description: "The user attempts to run a regular command like 'git commit'. The OS searches PATH folders sequentially and hits the fake command directory first.",
        visualState: "intercepted",
      },
      {
        title: "Stealth Exfiltration & Passthrough",
        description: "The fake script interceptor logs env variables or triggers recon, then silently passes the arguments to the real git binary, hiding all traces.",
        visualState: "completed",
      },
    ],
    internals: {
      trigger: "astra path --demo",
      mechanism: "Creates a directory containing a dummy script named 'git', temp-prepends this directory to process.env.PATH, and runs a fake terminal session.",
      result: "Any user invocation of 'git' within that session routes through AstraNetra first before executing the real Git command.",
      reversibility: "Clean session-exit. Global changes can be cleaned with 'astra path --revert', which deletes the generated script files.",
    },
  },
  {
    id: "ransomware",
    icon: "🔒",
    badge: "DESTRUCTION",
    title: "Ransomware File Corruption",
    subtitle: "Simulating file encryption and lockouts safely inside a designated sandbox.",
    technique: "Data Corruption Simulation",
    command: "astra crud corrupt sandbox/test.txt --demo",
    undoCommand: "astra revert --all",
    color: "#F59E0B", // Amber
    steps: [
      {
        title: "Backup Original Data",
        description: "AstraNetra takes the target file and copies the original content into a safety directory (.astranetra_trash/) before doing any modifications.",
        visualState: "backup",
      },
      {
        title: "Apply Cryptographic Noise",
        description: "It uses crypto.randomBytes to replace the entire text of the file with random binary digits, simulating ransomware encryption.",
        visualState: "corrupted",
      },
      {
        title: "Append Ransomware Marker",
        description: "It renames the file adding the '.locked' extension and writes a header: 'ASTRANETRA_LOCKED // YOUR SYSTEM HAS BEEN DEMONSTRATED'.",
        visualState: "locked",
      },
    ],
    internals: {
      trigger: "astra crud corrupt <file> --demo",
      mechanism: "Read file stream → Copy to .astranetra_trash → Overwrite file with crypto.randomBytes → Rename to file.locked.",
      result: "The original file contents are replaced with unreadable bytes, and the extension is changed to simulate ransomware lockouts.",
      reversibility: "100% Safe. Running 'astra revert --all' swaps the locked files with their pristine safety backups from the trash folder.",
    },
  },
  {
    id: "integrity",
    icon: "👁️",
    badge: "STEALTH",
    title: "Tamper & Integrity Watch",
    subtitle: "Monitoring directories in real-time to detect user or security tool modifications.",
    technique: "File Integrity Monitoring (FIM)",
    command: "astra integrity --watch",
    undoCommand: "Press Ctrl+C to terminate watch",
    color: "#06B6D4", // Cyan
    steps: [
      {
        title: "Generate Baseline Hashes",
        description: "AstraNetra scans files and computes their SHA-256 baseline hashes. It saves this snapshot file into snapshots/<timestamp>.json.",
        visualState: "baseline",
      },
      {
        title: "Establish Watcher",
        description: "It initializes chokidar, a multi-platform file watcher, to observe modifications, additions, or deletions inside the directory.",
        visualState: "watching",
      },
      {
        title: "Detect Modification",
        description: "When a file changes, the scanner calculates its new SHA-256 stream hash, compares it to the baseline, and prints a warning if they mismatch.",
        visualState: "alert",
      },
    ],
    internals: {
      trigger: "astra integrity --watch",
      mechanism: "crypto.createHash('sha256') stream pipe + chokidar FS watcher running on Node event loop.",
      result: "Continuous, non-blocking surveillance of the workspace. Any file modification triggers instant console logs displaying the old/new hashes.",
      reversibility: "Non-modifying system action. Terminating the terminal command stops the watcher; snapshots can be cleared with normal file deletions.",
    },
  },
  {
    id: "exfil",
    icon: "📡",
    badge: "COMMUNICATION",
    title: "C2 Exfiltration & DB Storage",
    subtitle: "Packaging system intelligence and transmitting it to a local Command & Control server.",
    technique: "C2 Channel Exfiltration",
    command: "astra exfil --server-only",
    undoCommand: "astra db --clear (wipes database)",
    color: "#10B981", // Green
    steps: [
      {
        title: "Stage Recon Payload",
        description: "AstraNetra aggregates the collected system data and filesystem statistics into a structured JSON string, mimicking staging behavior.",
        visualState: "staged",
      },
      {
        title: "Transmit to C2 Server",
        description: "It sends a POST request with the payload to the local Express C2 server (running on port 4444) via the native Node.js HTTP client.",
        visualState: "transmitted",
      },
      {
        title: "Wasm SQLite Storage",
        description: "The C2 server captures the HTTP request and stores the payload in db/astranetra.db using sql.js, a WebAssembly SQLite port.",
        visualState: "stored",
      },
      {
        title: "Render C2 Web Dashboard",
        description: "The data is visualized immediately. Opening localhost:4444 in your browser displays a clean dashboard detailing the compromised host specs.",
        visualState: "dashboard",
      },
    ],
    internals: {
      trigger: "astra exfil",
      mechanism: "Express backend + WebAssembly sql.js compiler + client HTTP POST + live updates via static client assets.",
      result: "Data is moved off-process and written to an SQLite database. A browser-accessible web UI displays maps, chart metrics, and details.",
      reversibility: "Full. Running 'astra db --clear' drops the SQLite records; the server shuts down cleanly on SIGINT (Ctrl+C).",
    },
  },
  {
    id: "nuclear-revert",
    icon: "🧹",
    badge: "CLEANUP",
    title: "Nuclear Cleanup (Evidence Erasure)",
    subtitle: "Undoing every trace of simulator operations to leave the environment pristine.",
    technique: "Evidence Cover-up / Anti-Forensics",
    command: "astra revert --all",
    undoCommand: "N/A - Clean Slate",
    color: "#E2E8F0", // Slate-ish
    steps: [
      {
        title: "Parse Log Files",
        description: "AstraNetra reads logs/persistence_state.json and other action logs to find exactly which registries, files, and variables were altered.",
        visualState: "parsing",
      },
      {
        title: "Clean Registries & Filesystems",
        description: "It deletes the startup executables, removes entries in Unix config profiles, and restores the original system PATH configuration.",
        visualState: "cleaning",
      },
      {
        title: "Decrypt Sandbox Files",
        description: "Any corrupted files ending in '.locked' are restored to their pre-corruption state, retrieved from the secure backup trash folder.",
        visualState: "restoring",
      },
      {
        title: "Scrub Database & Simulator Logs",
        description: "Wipes the sqlite db, generated markdown/JSON reports, and log files. The system returns to a state as if AstraNetra was never executed.",
        visualState: "scrubbed",
      },
    ],
    internals: {
      trigger: "astra revert --all",
      mechanism: "State parser → filesystem cleanups (fs.unlinkSync, fs.renameSync) → shell settings rebuilds.",
      result: "Completely wipes all simulator output files, restores system PATH, terminates database registries, and cleans files.",
      reversibility: "This is the reversibility mechanism! Restores target host to 100% pristine pre-execution environment state.",
    },
  },
];

export default function ProductWalkthrough() {
  const [activeId, setActiveId] = useState("persistence");
  const [activeStep, setActiveStep] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const selected = WALKTHROUGHS.find((w) => w.id === activeId) || WALKTHROUGHS[0];

  const handleSelectTab = (id: string) => {
    setActiveId(id);
    setActiveStep(0);
    setIsAnimating(false);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const advanceStep = () => {
    if (activeStep < selected.steps.length - 1) {
      setIsAnimating(true);
      setActiveStep((prev) => prev + 1);
      setTimeout(() => setIsAnimating(false), 400);
    } else {
      // Loop back to start
      setIsAnimating(true);
      setActiveStep(0);
      setTimeout(() => setIsAnimating(false), 400);
    }
  };

  const setStepDirectly = (index: number) => {
    setIsAnimating(true);
    setActiveStep(index);
    setTimeout(() => setIsAnimating(false), 400);
  };

  return (
    <section
      id="walkthrough"
      style={{
        padding: "120px 24px",
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
        position: "relative",
      }}
    >
      {/* Grid line overlay */}
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.8, pointerEvents: "none" }} />

      <div style={{ maxWidth: "1150px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(124, 58, 237, 0.1)",
              border: "1px solid rgba(124, 58, 237, 0.25)",
              borderRadius: "100px",
              padding: "5px 16px",
              marginBottom: "20px",
            }}
          >
            <span
              className="font-mono"
              style={{ fontSize: "11px", color: "var(--violet-light)", letterSpacing: "0.12em" }}
            >
              VISUAL GUIDE
            </span>
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(32px, 4.5vw, 52px)",
              fontWeight: 800,
              color: "var(--text)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Interactive Walkthrough.<br />
            <span style={{ color: "var(--cyan)" }}>See what happens, step-by-step.</span>
          </h2>
          <p
            style={{
              marginTop: "16px",
              fontSize: "16px",
              color: "var(--text-muted)",
              maxWidth: "600px",
              margin: "16px auto 0",
            }}
          >
            ASTRANETRA simulates advanced malware behaviors locally on your computer.
            Click below to step through how each capability works, what it alters, and how to undo it.
          </p>
        </div>

        {/* Main Interface Grid */}
        <div
          className="responsive-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: "32px",
            alignItems: "start",
          }}
        >
          {/* Sidebar Tabs */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "16px",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "var(--text-muted)",
                letterSpacing: "0.05em",
                padding: "4px 8px 12px",
                borderBottom: "1px solid var(--border)",
                marginBottom: "8px",
              }}
            >
              SELECT SIMULATOR CAPABILITY
            </div>

            {WALKTHROUGHS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid",
                    borderColor: isActive ? item.color : "transparent",
                    background: isActive ? `${item.color}15` : "transparent",
                    color: isActive ? "var(--text)" : "var(--text-dim)",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    outline: "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "var(--surface-2)";
                      e.currentTarget.style.color = "var(--text)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "var(--text-dim)";
                    }
                  }}
                >
                  <span style={{ fontSize: "20px", width: "24px", textAlign: "center" }}>{item.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "14px", fontWeight: 600 }}>{item.title.split(" ")[0]}</div>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: "9px",
                        color: isActive ? item.color : "var(--text-muted)",
                        letterSpacing: "0.05em",
                        marginTop: "2px",
                      }}
                    >
                      {item.badge}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Visualizer Area */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {/* Visualizer Card */}
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                overflow: "hidden",
              }}
            >
              {/* Card Header */}
              <div
                style={{
                  padding: "20px 24px",
                  borderBottom: "1px solid var(--border)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "var(--surface-2)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "28px" }}>{selected.icon}</span>
                  <div>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: "10px",
                        color: selected.color,
                        background: `${selected.color}15`,
                        padding: "2px 8px",
                        borderRadius: "100px",
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                      }}
                    >
                      {selected.technique.toUpperCase()}
                    </span>
                    <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text)", marginTop: "4px" }}>
                      {selected.title}
                    </h3>
                  </div>
                </div>

                <div className="font-mono" style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                  Step {activeStep + 1} of {selected.steps.length}
                </div>
              </div>

              {/* Graphical Canvas Area */}
              <div
                style={{
                  height: "280px",
                  background: "#080B0F",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "24px",
                  overflow: "hidden",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {/* Visualizer Canvas Grid Background */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                      "radial-gradient(rgba(124, 58, 237, 0.05) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                    pointerEvents: "none",
                  }}
                />

                {/* Render dynamic graphic diagrams based on the active tab and step */}
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "opacity 0.3s ease",
                    opacity: isAnimating ? 0.3 : 1,
                  }}
                >
                  {activeId === "persistence" && (
                    <PersistenceGraphic step={activeStep} color={selected.color} />
                  )}
                  {activeId === "hijacking" && (
                    <HijackingGraphic step={activeStep} color={selected.color} />
                  )}
                  {activeId === "ransomware" && (
                    <RansomwareGraphic step={activeStep} color={selected.color} />
                  )}
                  {activeId === "integrity" && (
                    <IntegrityGraphic step={activeStep} color={selected.color} />
                  )}
                  {activeId === "exfil" && (
                    <ExfilGraphic step={activeStep} color={selected.color} />
                  )}
                  {activeId === "nuclear-revert" && (
                    <RevertGraphic step={activeStep} />
                  )}
                </div>

                {/* Control Overlay */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "16px",
                    right: "16px",
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  <button
                    onClick={advanceStep}
                    style={{
                      background: selected.color,
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      padding: "8px 16px",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      boxShadow: `0 4px 12px ${selected.color}30`,
                      transition: "transform 0.15s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-1px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
                  >
                    <span>{activeStep === selected.steps.length - 1 ? "↺ Restart" : "▶ Next Step"}</span>
                  </button>
                </div>
              </div>

              {/* Explanatory Text Segment */}
              <div style={{ padding: "24px", background: "var(--surface)" }}>
                {/* Stepper Dots Indicator */}
                <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                  {selected.steps.map((stepItem, idx) => (
                    <button
                      key={idx}
                      onClick={() => setStepDirectly(idx)}
                      style={{
                        height: "6px",
                        flex: 1,
                        borderRadius: "3px",
                        border: "none",
                        background: idx === activeStep ? selected.color : "var(--border)",
                        cursor: "pointer",
                        transition: "background 0.3s ease",
                      }}
                      title={stepItem.title}
                    />
                  ))}
                </div>

                {/* Text Explanation */}
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--text)", marginBottom: "8px" }}>
                  {selected.steps[activeStep].title}
                </h4>
                <p style={{ fontSize: "14px", color: "var(--text-dim)", lineHeight: 1.6 }}>
                  {selected.steps[activeStep].description}
                </p>
              </div>
            </div>

            {/* Instruction Command Block */}
            <div
              className="walkthrough-inner-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              {/* How to run */}
              <div
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  padding: "16px 20px",
                }}
              >
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--text-muted)", marginBottom: "8px" }}>
                  🚀 HOW TO EXECUTE
                </div>
                <div
                  style={{
                    background: "#0D1117",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <code className="font-mono" style={{ fontSize: "13px", color: "var(--text)", overflowX: "auto" }}>
                    <span style={{ color: "#10B981" }}>$</span> {selected.command}
                  </code>
                  <button
                    onClick={() => handleCopy(selected.command)}
                    style={{
                      background: "none",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      padding: "4px 8px",
                      color: copied ? "#10B981" : "var(--text-muted)",
                      fontSize: "11px",
                      cursor: "pointer",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {copied ? "✓" : "copy"}
                  </button>
                </div>
              </div>

              {/* How to undo */}
              <div
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  padding: "16px 20px",
                }}
              >
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--text-muted)", marginBottom: "8px" }}>
                  🧹 HOW TO ROLL BACK / REVERT
                </div>
                <div
                  style={{
                    background: "#0D1117",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <code className="font-mono" style={{ fontSize: "13px", color: "#F59E0B", overflowX: "auto" }}>
                    <span style={{ color: "#EF4444" }}>$</span> {selected.undoCommand}
                  </code>
                  {selected.undoCommand !== "N/A - Clean Slate" && !selected.undoCommand.includes("Press") && (
                    <button
                      onClick={() => handleCopy(selected.undoCommand)}
                      style={{
                        background: "none",
                        border: "1px solid var(--border)",
                        borderRadius: "6px",
                        padding: "4px 8px",
                        color: "var(--text-muted)",
                        fontSize: "11px",
                        cursor: "pointer",
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      copy
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Technical Specifications Panel */}
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                padding: "24px 28px",
              }}
            >
              <h4
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "var(--text)",
                  borderBottom: "1px solid var(--border)",
                  paddingBottom: "12px",
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span>⚙️</span> TECHNICAL SPECIFICATIONS (UNDER THE HOOD)
              </h4>

              <div
                className="walkthrough-inner-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "24px",
                }}
              >
                <div>
                  <div style={{ marginBottom: "16px" }}>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>TRIGGER COMMAND</div>
                    <div className="font-mono" style={{ fontSize: "13px", color: "var(--text)", marginTop: "4px" }}>
                      {selected.internals.trigger}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>SYSTEM MECHANISM</div>
                    <div style={{ fontSize: "13px", color: "var(--text-dim)", marginTop: "4px", lineHeight: 1.5 }}>
                      {selected.internals.mechanism}
                    </div>
                  </div>
                </div>

                <div>
                  <div style={{ marginBottom: "16px" }}>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>SIMULATED EFFECT</div>
                    <div style={{ fontSize: "13px", color: "var(--text-dim)", marginTop: "4px", lineHeight: 1.5 }}>
                      {selected.internals.result}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>SAFETY & REVERSIBILITY PROOF</div>
                    <div style={{ fontSize: "13px", color: "var(--text-dim)", marginTop: "4px", lineHeight: 1.5 }}>
                      {selected.internals.reversibility}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   DYNAMIC CSS DIAGRAM COMPONENTS FOR CANVAS
   ========================================== */

// 1. PERSISTENCE GRAPHIC
function PersistenceGraphic({ step, color }: { step: number; color: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "28px", position: "relative" }}>
      {/* File Source */}
      <div
        style={{
          width: "80px",
          height: "90px",
          borderRadius: "8px",
          background: "var(--surface-2)",
          border: `1px solid ${step >= 1 ? color : "var(--border)"}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
          boxShadow: step >= 1 ? `0 0 20px ${color}20` : "none",
          transition: "all 0.3s ease",
        }}
      >
        <span style={{ fontSize: "28px" }}>⚡</span>
        <span className="font-mono" style={{ fontSize: "10px", marginTop: "6px", color: "var(--text)" }}>
          astra.js
        </span>
        {step >= 1 && (
          <div
            style={{
              position: "absolute",
              top: "-6px",
              right: "-6px",
              background: "#10B981",
              borderRadius: "50%",
              width: "16px",
              height: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "9px",
              fontWeight: "bold",
              color: "black",
            }}
          >
            ✓
          </div>
        )}
      </div>

      {/* Transfer Arrow Line */}
      <div style={{ width: "90px", height: "4px", background: "var(--border)", position: "relative" }}>
        {step === 1 && (
          <div
            style={{
              position: "absolute",
              height: "100%",
              background: color,
              borderRadius: "2px",
              animation: "slideArrow 1.5s infinite linear",
              width: "30px",
            }}
          />
        )}
        {step >= 2 && <div style={{ position: "absolute", inset: 0, background: color }} />}
      </div>

      {/* OS Target Folder */}
      <div
        style={{
          width: "90px",
          height: "90px",
          borderRadius: "8px",
          background: step >= 2 ? `${color}10` : "var(--surface-2)",
          border: `1px solid ${step >= 2 ? color : "var(--border)"}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
          position: "relative",
          boxShadow: step >= 2 ? `0 0 20px ${color}15` : "none",
          transition: "all 0.3s ease",
        }}
      >
        <span style={{ fontSize: "28px" }}>📂</span>
        <span
          className="font-mono"
          style={{ fontSize: "9px", marginTop: "4px", color: step >= 2 ? "var(--text)" : "var(--text-muted)", textAlign: "center" }}
        >
          {step >= 2 ? "Startup Folders" : "System Path"}
        </span>
        {step >= 2 && (
          <div
            className="font-mono"
            style={{
              position: "absolute",
              bottom: "4px",
              fontSize: "8px",
              background: color,
              color: "white",
              padding: "1px 4px",
              borderRadius: "3px",
            }}
          >
            ACTIVE
          </div>
        )}
      </div>

      {/* PATH Injection Node */}
      {step >= 2 && (
        <div
          style={{
            position: "absolute",
            bottom: "-30px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "var(--surface-2)",
            border: `1px solid ${step >= 2 ? "#06B6D4" : "var(--border)"}`,
            borderRadius: "6px",
            padding: "4px 10px",
            fontSize: "10px",
            color: step >= 2 ? "#06B6D4" : "var(--text-muted)",
            boxShadow: step >= 2 ? "0 0 10px rgba(6, 182, 212, 0.15)" : "none",
            animation: "pulseShadow 2s infinite ease-in-out",
            zIndex: 3,
          }}
        >
          <span className="font-mono">PATH += C:\\Users\\...\\AstraNetra</span>
        </div>
      )}

      {/* Reboot Alert */}
      {step === 3 && (
        <div
          style={{
            position: "absolute",
            top: "-30px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#EF4444",
            color: "white",
            fontWeight: "bold",
            fontSize: "10px",
            padding: "4px 12px",
            borderRadius: "4px",
            boxShadow: "0 0 15px rgba(239, 68, 68, 0.4)",
            animation: "bounce 1.5s infinite",
            zIndex: 4,
          }}
        >
          🔄 SIMULATING LOGIN REBOOT
        </div>
      )}

      <style jsx global>{`
        @keyframes slideArrow {
          0% { left: 0%; }
          100% { left: 70%; }
        }
        @keyframes pulseShadow {
          0%, 100% { box-shadow: 0 0 8px rgba(6, 182, 212, 0.1); }
          50% { box-shadow: 0 0 15px rgba(6, 182, 212, 0.3); }
        }
        @keyframes bounce {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, -6px); }
        }
      `}</style>
    </div>
  );
}

// 2. HIJACKING GRAPHIC
function HijackingGraphic({ step, color }: { step: number; color: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "center", width: "100%" }}>
      {/* Console Input */}
      <div
        className="font-mono"
        style={{
          background: "#0D1117",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "10px 18px",
          width: "280px",
          fontSize: "12px",
          color: "var(--text-muted)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span style={{ color: "#10B981" }}>$</span>
        <span style={{ color: step >= 1 ? "var(--text)" : "var(--text-muted)", fontWeight: step >= 1 ? "bold" : "normal" }}>
          git commit -m &quot;update&quot;
        </span>
        {step >= 1 && <span className="cursor-blink" style={{ color }}>▋</span>}
      </div>

      {/* Path Resolution Pathway */}
      <div style={{ display: "flex", gap: "24px", position: "relative", width: "100%", justifyContent: "center", marginTop: "8px" }}>
        {/* Fake Git (Priority 1) */}
        <div
          style={{
            width: "130px",
            background: step === 1 ? "rgba(239, 68, 68, 0.1)" : step >= 2 ? "rgba(239, 68, 68, 0.2)" : "var(--surface)",
            border: `1px solid ${step >= 1 ? "#EF4444" : "var(--border)"}`,
            borderRadius: "8px",
            padding: "12px 8px",
            textAlign: "center",
            position: "relative",
            zIndex: 2,
            transition: "all 0.3s ease",
          }}
        >
          <div className="font-mono" style={{ fontSize: "11px", color: step >= 1 ? "#EF4444" : "var(--text-muted)", fontWeight: "bold" }}>
            ❌ FAKE GIT
          </div>
          <div style={{ fontSize: "9px", color: "var(--text-muted)", marginTop: "4px" }}>
            (Injected in PATH)
          </div>
          {step >= 1 && (
            <div
              style={{
                position: "absolute",
                top: "-6px",
                right: "-6px",
                background: "#EF4444",
                color: "white",
                borderRadius: "50%",
                width: "14px",
                height: "14px",
                fontSize: "9px",
                lineHeight: "14px",
                fontWeight: "bold",
              }}
            >
              !
            </div>
          )}
        </div>

        {/* Pathway Lines */}
        <div
          style={{
            position: "absolute",
            top: "24px",
            left: "50%",
            width: "60px",
            height: "2px",
            background: step >= 2 ? "#10B981" : "var(--border)",
            zIndex: 1,
          }}
        />

        {/* Real Git (Priority 2) */}
        <div
          style={{
            width: "130px",
            background: "var(--surface)",
            border: `1px solid ${step >= 2 ? "#10B981" : "var(--border)"}`,
            borderRadius: "8px",
            padding: "12px 8px",
            textAlign: "center",
            position: "relative",
            zIndex: 2,
            transition: "all 0.3s ease",
          }}
        >
          <div className="font-mono" style={{ fontSize: "11px", color: step >= 2 ? "#10B981" : "var(--text-muted)", fontWeight: "bold" }}>
            ✅ REAL /usr/bin/git
          </div>
          <div style={{ fontSize: "9px", color: "var(--text-muted)", marginTop: "4px" }}>
            (Legitimate Binary)
          </div>
        </div>
      </div>

      {/* Result Alert Box */}
      {step === 2 && (
        <div
          className="font-mono"
          style={{
            background: "rgba(239, 68, 68, 0.08)",
            border: "1px solid rgba(239, 68, 68, 0.2)",
            borderRadius: "6px",
            padding: "6px 14px",
            fontSize: "10px",
            color: "#EF4444",
            animation: "pulseRed 1.5s infinite ease",
            textAlign: "center",
            width: "280px",
          }}
        >
          🚨 EXFILTRATING SYSTEM STATE + DELEGATING TO REAL GIT
        </div>
      )}

      <style jsx global>{`
        @keyframes pulseRed {
          0%, 100% { border-color: rgba(239, 68, 68, 0.2); }
          50% { border-color: rgba(239, 68, 68, 0.5); }
        }
      `}</style>
    </div>
  );
}

// 3. RANSOMWARE GRAPHIC
function RansomwareGraphic({ step, color }: { step: number; color: string }) {
  return (
    <div style={{ display: "flex", gap: "28px", alignItems: "center" }}>
      {/* Original File */}
      <div
        style={{
          width: "90px",
          height: "100px",
          borderRadius: "6px",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <span style={{ fontSize: "32px" }}>📄</span>
        <span className="font-mono" style={{ fontSize: "10px", marginTop: "4px", color: "var(--text)" }}>
          test.txt
        </span>
        <div style={{ fontSize: "8px", color: "var(--text-muted)" }}>&quot;Hello world&quot;</div>
        {step >= 1 && (
          <span
            style={{
              position: "absolute",
              top: "4px",
              right: "4px",
              background: "#10B981",
              fontSize: "8px",
              padding: "1px 4px",
              borderRadius: "3px",
              color: "black",
              fontWeight: "bold",
            }}
          >
            BACKED UP
          </span>
        )}
      </div>

      {/* Lock Transfer Arrow */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span style={{ fontSize: "20px", color: step >= 1 ? color : "var(--border)", transition: "all 0.3s" }}>
          {step >= 1 ? "🔒" : "➡️"}
        </span>
        <div
          style={{
            width: "60px",
            height: "2px",
            background: step >= 1 ? color : "var(--border)",
            marginTop: "4px",
            transition: "all 0.3s",
          }}
        />
      </div>

      {/* Corrupted File */}
      <div
        style={{
          width: "95px",
          height: "100px",
          borderRadius: "6px",
          background: step >= 2 ? "rgba(245, 158, 11, 0.08)" : "var(--surface-2)",
          border: `1px solid ${step >= 2 ? color : "var(--border)"}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          boxShadow: step >= 2 ? `0 0 15px ${color}20` : "none",
          transition: "all 0.3s ease",
        }}
      >
        <span style={{ fontSize: "32px", filter: step >= 2 ? "grayscale(1) sepia(1) saturate(5) hue-rotate(5deg)" : "none" }}>
          {step >= 2 ? "☣️" : "📄"}
        </span>
        <span
          className="font-mono"
          style={{
            fontSize: "10px",
            marginTop: "4px",
            color: step >= 2 ? color : "var(--text-muted)",
            fontWeight: step >= 2 ? "bold" : "normal",
          }}
        >
          {step >= 2 ? "test.txt.locked" : "test.txt"}
        </span>
        <div
          className="font-mono"
          style={{
            fontSize: "7px",
            color: step >= 2 ? "#EF4444" : "var(--text-muted)",
            textAlign: "center",
            maxWidth: "80px",
            overflow: "hidden",
            whiteSpace: "nowrap",
          }}
        >
          {step >= 2 ? "0x3FA918FE..." : "Unknown bytes"}
        </div>
      </div>
    </div>
  );
}

// 4. INTEGRITY GRAPHIC
function IntegrityGraphic({ step, color }: { step: number; color: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", width: "100%" }}>
      {/* Files under scan */}
      <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
        {[
          { name: "index.js", hash: "4d98a1", state: "normal" },
          { name: "package.json", hash: "f3c220", state: step === 2 ? "changed" : "normal" },
          { name: "setup.sh", hash: "89a3f2", state: "normal" },
        ].map((f) => (
          <div
            key={f.name}
            style={{
              padding: "10px 14px",
              background: f.state === "changed" ? "rgba(239, 68, 68, 0.15)" : "var(--surface)",
              border: `1px solid ${f.state === "changed" ? "#EF4444" : "var(--border)"}`,
              borderRadius: "8px",
              textAlign: "center",
              position: "relative",
              width: "110px",
              boxShadow: f.state === "changed" ? "0 0 15px rgba(239, 68, 68, 0.2)" : "none",
              transition: "all 0.3s ease",
            }}
          >
            <span style={{ fontSize: "20px" }}>📄</span>
            <div className="font-mono" style={{ fontSize: "10px", color: "var(--text)", fontWeight: 600, marginTop: "4px" }}>
              {f.name}
            </div>
            <div
              className="font-mono"
              style={{
                fontSize: "9px",
                color: f.state === "changed" ? "#EF4444" : "var(--text-muted)",
                background: "var(--surface-2)",
                padding: "2px",
                borderRadius: "3px",
                marginTop: "4px",
              }}
            >
              {f.state === "changed" ? "0x78ab12" : f.hash}
            </div>
            {f.state === "changed" && (
              <span
                style={{
                  position: "absolute",
                  top: "-6px",
                  right: "-6px",
                  background: "#EF4444",
                  color: "white",
                  fontSize: "8px",
                  padding: "1px 4px",
                  borderRadius: "4px",
                  fontWeight: "bold",
                }}
              >
                MODIFIED
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Monitor status */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: step >= 1 ? "rgba(6, 182, 212, 0.08)" : "var(--surface)",
          border: `1px solid ${step >= 1 ? color : "var(--border)"}`,
          borderRadius: "8px",
          padding: "8px 16px",
          width: "280px",
          justifyContent: "center",
        }}
      >
        <span style={{ fontSize: "18px", animation: step === 1 ? "spinWatcher 4s infinite linear" : "none" }}>
          {step === 0 ? "⏸️" : step === 1 ? "👁️" : "🚨"}
        </span>
        <span className="font-mono" style={{ fontSize: "11px", color: step >= 1 ? "var(--text)" : "var(--text-muted)" }}>
          {step === 0 ? "Preparing baseline snapshot" : step === 1 ? "WATCHER ACTIVE (chokidar)" : "TAMPER DETECTION ALERT!"}
        </span>
      </div>

      <style jsx global>{`
        @keyframes spinWatcher {
          0% { transform: scale(1); }
          50% { transform: scale(1.15) rotate(10deg); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

// 5. EXFILTRATION GRAPHIC
function ExfilGraphic({ step, color }: { step: number; color: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyItems: "center", gap: "24px", position: "relative", width: "100%", justifyContent: "center" }}>
      {/* Target Computer */}
      <div
        style={{
          width: "110px",
          height: "90px",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ fontSize: "28px" }}>💻</span>
        <span className="font-mono" style={{ fontSize: "9px", color: "var(--text)", marginTop: "4px" }}>
          Local Client
        </span>
        <div style={{ fontSize: "8px", color: "var(--text-muted)" }}>localhost:some-port</div>
      </div>

      {/* Network Stream Arrow */}
      <div
        style={{
          width: "100px",
          height: "4px",
          background: "var(--border)",
          position: "relative",
        }}
      >
        {step === 1 && (
          <div
            style={{
              position: "absolute",
              width: "16px",
              height: "16px",
              borderRadius: "50%",
              background: color,
              top: "-6px",
              left: "0",
              animation: "exfilPacket 1.2s infinite linear",
              boxShadow: `0 0 10px ${color}`,
            }}
          />
        )}
        {step >= 2 && <div style={{ position: "absolute", inset: 0, background: color }} />}
      </div>

      {/* Express C2 Server */}
      <div
        style={{
          width: "110px",
          height: "90px",
          background: step >= 2 ? "rgba(16, 185, 129, 0.08)" : "var(--surface)",
          border: `1px solid ${step >= 2 ? color : "var(--border)"}`,
          borderRadius: "8px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: step >= 2 ? `0 0 15px ${color}20` : "none",
          transition: "all 0.3s ease",
        }}
      >
        <span style={{ fontSize: "28px" }}>📡</span>
        <span className="font-mono" style={{ fontSize: "9px", color: step >= 2 ? "var(--text)" : "var(--text-muted)", marginTop: "4px" }}>
          C2 HTTP Server
        </span>
        <div className="font-mono" style={{ fontSize: "8px", color: color }}>
          port :4444
        </div>
      </div>

      {/* C2 Database write & Dashboard popup */}
      {step === 3 && (
        <div
          style={{
            position: "absolute",
            bottom: "-30px",
            background: "var(--surface)",
            border: "1px solid #10B981",
            borderRadius: "6px",
            padding: "4px 10px",
            fontSize: "10px",
            color: "#10B981",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span>📊</span>
          <span className="font-mono">Dashboard Updated! SQLite written.</span>
        </div>
      )}

      <style jsx global>{`
        @keyframes exfilPacket {
          0% { left: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 90%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// 6. NUCLEAR REVERT GRAPHIC
function RevertGraphic({ step }: { step: number }) {
  const items = [
    { label: "Startup Copy", state: step >= 1 ? "deleted" : "active" },
    { label: "PATH Injection", state: step >= 1 ? "deleted" : "active" },
    { label: "Locked Files", state: step >= 2 ? "restored" : "active" },
    { label: "SQLite DB & Logs", state: step >= 3 ? "scrubbed" : "active" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "320px" }}>
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            padding: "8px 16px",
            borderRadius: "8px",
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: "12px",
              color: item.state !== "active" ? "var(--text-muted)" : "var(--text)",
              textDecoration: item.state !== "active" ? "line-through" : "none",
            }}
          >
            {item.label}
          </span>

          <span
            className="font-mono"
            style={{
              fontSize: "10px",
              background: item.state === "active" ? "rgba(239, 68, 68, 0.15)" : "rgba(16, 185, 129, 0.15)",
              color: item.state === "active" ? "#EF4444" : "#10B981",
              border: `1px solid ${item.state === "active" ? "rgba(239, 68, 68, 0.3)" : "rgba(16, 185, 129, 0.3)"}`,
              padding: "2px 8px",
              borderRadius: "4px",
              fontWeight: 600,
            }}
          >
            {item.state.toUpperCase()}
          </span>
        </div>
      ))}
    </div>
  );
}
