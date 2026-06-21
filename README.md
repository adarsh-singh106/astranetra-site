<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=800&size=28&duration=3000&pause=1000&color=A855F7&center=true&vCenter=true&width=600&lines=⚡+ASTRANETRA+WEB-PORTAL;AstraNetra+·+Visual+Guides;Interactive+Simulator+Site;A+Watching+Weapon." alt="ASTRANETRA PORTAL" />

<br/>

**The official interactive web portal and simulation dashboard for the AstraNetra educational malware behavior simulator.**

<br/>

[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-black?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](LICENSE)
[![Hackathon](https://img.shields.io/badge/Thunder%20Hackathon-3.0-ef4444?style=for-the-badge&logo=lightning&logoColor=white)](#)

<br/>

> **This is the repository for the AstraNetra web portal.**
> Looking for the local CLI simulator execution code? Visit the [AstraNetra CLI Repository](https://github.com/adarsh-singh106/AstraNetra.git).

</div>

---

## 🌐 Portal Features

This website provides a visual, interactive onboarding experience for the AstraNetra malware simulator, designed to wow users with dark cyberpunk aesthetics and micro-animations.

*   **Interactive Capability Walkthrough:** Step-by-step visual graphics showing how advanced techniques (persistence, path hijacking, sandboxed ransomware, filesystem monitoring, HTTP exfiltration, and nuclear reverts) behave internally.
*   **Virtual Sandbox Simulator:** Input terminal configuration details to see a real-time mock of local file mapping, credential exfiltration, and C2 server registration.
*   **Multi-Platform Setup Wizards:** Guided tabs with copyable code command blocks for setup under Linux, macOS, Command Prompt, and Windows PowerShell.
*   **Engineering Technique Mapping:** Detailed lists showing how each educational simulator action aligns to real-world malware tactics and Node.js built-ins.
*   **Responsive Fluid Layouts:** Tailored dark-mode first design with instant client-side theme toggling, fluid grids, and scanline overlays.

---

## 🚀 Getting Started (Web Portal)

This is a Next.js application built with React 19 and Tailwind CSS v4.

### 1. Install Dependencies
Ensure you have Node.js version ≥ 18 installed on your machine.
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) inside your web browser to view the interactive portal.

### 3. Build for Production
Compiles the TypeScript code and produces an optimized production build:
```bash
npm run build
```

### 4. Run Lint Checks
Verify typescript guidelines and eslint compliance:
```bash
npm run lint
```

---

## 📂 Web Site Directory Structure

```
astranetra-site/
├── app/
│   ├── components/
│   │   ├── Hero.tsx               # Glowing title, subtitle, and typed terminal animation
│   │   ├── Phases.tsx             # The 5 pipeline behavior stages in theory
│   │   ├── ProductWalkthrough.tsx # Interactive visual guides & animated graphic canvas
│   │   ├── Simulate.tsx           # Virtual local data CLI output simulator
│   │   ├── Features.tsx           # Engineering details & technique mappings
│   │   ├── Install.tsx            # Multi-OS setup guides and code clipboard boxes
│   │   └── Footer.tsx             # Copy-notices and hackathon references
│   ├── globals.css                # Base design rules, colors, and scanline keyframes
│   ├── layout.tsx                 # Root layout with HTML/Body wrapping and SEO tags
│   └── page.tsx                   # Central landing page orchestrator
├── public/                        # Standard SVGs and site assets
├── vercel.json                    # Configuration for Vercel deployment
└── package.json                   # Dependencies, NextJS, and script configurations
```

---

## ⚡ The AstraNetra CLI Product (Overview)

AstraNetra is an **educational malware behavior simulator** built entirely in Node.js. It runs locally and safely, showcasing how threats work under the hood without causing any harm.

### The 5 Execution Phases
```
Phase 1 ──── System Reconnaissance     Fingerprints target specs (OS, CPU, RAM)
Phase 2 ──── Filesystem Mapping        Enumerate files safely in thread pools
Phase 3 ──── File Access Demo          Reads benign files (package.json, hosts)
Phase 4 ──── Exfiltration              Sends payload to localhost C2 HTTP server
Phase 5 ──── Reporting & Dashboard     Generates dashboards & structural reports
```

### Key CLI Commands
```bash
# Full Simulator Sequence
astra

# Persistence & Reboot Survival
astra persist                          # Inject executable into Startup folder & PATH
astra persist --revert                 # Restore startup folder and path configurations

# PATH Hijacking Demo
astra path --demo                      # Generate a session wrapper for git commands
astra path --revert                    # Remove injected scripts

# Integrity Check Baseline Snapshots
astra integrity --baseline             # Snapshot folder files with SHA-256 hashes
astra integrity --watch                # Monitor filesystem changes in real-time

# Sandbox Destruction (Ransomware Sim)
astra crud corrupt sandbox/file --demo  # Encrypt file content with crypto.randomBytes

# Undo Everything (Evidence Erasure)
astra revert --all                     # Sweeps all modifications, restoring environment
```

For the complete product code and deployment documentation, check the parent project repository.

---

## 🛡️ License

This project is licensed under the [MIT License](LICENSE) — for educational use only.
