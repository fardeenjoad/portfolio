"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { motion } from "framer-motion";

interface TerminalLine {
  type: "input" | "output" | "error" | "success" | "ascii" | "system";
  content: string;
}

const BOOT_LINES: TerminalLine[] = [
  { type: "system", content: "Booting fardeen_os v2.1.0 ..." },
  { type: "system", content: "Loading kernel modules ██████████ OK" },
  { type: "system", content: "Mounting /dev/skills ... OK" },
  { type: "system", content: "Initializing network ... connected" },
  { type: "success", content: 'System ready. Type "help" to begin.' },
];

function processCommand(raw: string): TerminalLine[] {
  const input = raw.trim();
  if (!input) return [];

  const cmd = input.toLowerCase().split(/\s+/);
  const base = cmd[0];

  switch (base) {
    case "help":
      return [
        { type: "output", content: "╔══════════════════════════════════════════╗" },
        { type: "output", content: "║  FARDEEN.DEV — COMMAND REFERENCE         ║" },
        { type: "output", content: "╠══════════════════════════════════════════╣" },
        { type: "output", content: "║  whoami        → Identity & short bio    ║" },
        { type: "output", content: "║  projects      → Portfolio project works ║" },
        { type: "output", content: "║  stack         → Core tech stack list    ║" },
        { type: "output", content: "║  cache --stats → Cache real metrics info ║" },
        { type: "output", content: "║  resume        → View & print resume     ║" },
        { type: "output", content: "║  clear         → Clear terminal          ║" },
        { type: "output", content: "║  help          → Show this help message  ║" },
        { type: "output", content: "╚══════════════════════════════════════════╝" },
      ];

    case "whoami":
      return [
        { type: "success", content: "FARDEEN" },
        { type: "output", content: "Bio      : Self-taught backend engineer with 2+ years of" },
        { type: "output", content: "           production experience building high-integrity systems." },
        { type: "output", content: "Focus    : Secure APIs, transactional ledger systems," },
        { type: "output", content: "           and event-driven microservices." },
        { type: "output", content: "Location : Rajasthan, India" },
        { type: "output", content: "Target   : Gulf (Qatar/Dubai) / Remote" },
      ];

    case "about":
      return [
        { type: "output", content: "┌─ about.md ──────────────────────────┐" },
        { type: "output", content: "│                                     │" },
        { type: "output", content: "│  Backend Systems Engineer focused  │" },
        { type: "output", content: "│  on secure transaction pipelines,   │" },
        { type: "output", content: "│  double-entry ledger accuracy, and  │" },
        { type: "output", content: "│  high-performance microservices.    │" },
        { type: "output", content: "│                                     │" },
        { type: "output", content: "│  Obsessed with database isolation,  │" },
        { type: "output", content: "│  idempotency, and preventing race   │" },
        { type: "output", content: "│  conditions under concurrent load.  │" },
        { type: "output", content: "│                                     │" },
        { type: "output", content: "└─────────────────────────────────────┘" },
      ];

    case "skills":
    case "stack":
      return [
        { type: "success", content: "── Core Tech Stack ────────────────────────────────────" },
        { type: "output", content: "  Languages   : Node.js · TypeScript · Python · SQL · Go" },
        { type: "output", content: "  Frameworks  : Express · NestJS · Next.js · FastAPI · Socket.io" },
        { type: "output", content: "  Databases   : PostgreSQL · Redis · MongoDB · DynamoDB" },
        { type: "output", content: "  Cloud/Infra : AWS (EC2/S3/Lambda/VPC) · Docker · Nginx · CI/CD" },
        { type: "output", content: "  Security    : OWASP · RBAC/JWT · SSL/TLS · RLS · Redlock" },
      ];

    case "cache": {
      const arg = cmd[1] || "";
      if (arg === "--stats") {
        return [
          { type: "success", content: "── Self-Healing Cache Metrics ─────────────────────────" },
          { type: "output", content: "  Hashing Algorithm : SHA-1 Consistent Hashing" },
          { type: "output", content: "  Virtual Nodes     : 200 per physical node" },
          { type: "output", content: "  Failure Detection : Gossip-based membership protocol" },
          { type: "output", content: "  Routing Topology  : Coordinator-less" },
          { type: "output", content: "  Unit Tests        : 17 passing tests (100% coverage)" },
          { type: "success", content: "  System Status     : Healthy & Operational ●" },
        ];
      }
      return [
        { type: "error", content: "Usage: cache --stats" },
        { type: "system", content: "Try entering 'cache --stats' to view metrics." },
      ];
    }

    case "projects":
      return [
        { type: "success", content: "── Selected Works ─────────────────────────────────────" },
        { type: "output", content: "" },
        { type: "output", content: "  [01] Self-Healing Distributed Cache" },
        { type: "output", content: "       → Stale-while-revalidate key-value store; -90% db spikes" },
        { type: "ascii", content: "       ⌁ github.com/fardeenjoad/self-healing-cache" },
        { type: "output", content: "" },
        { type: "output", content: "  [02] ResolveIQ — AI Customer Support" },
        { type: "output", content: "       → Multi-tenant SaaS with AI ticket routing & auto-replies" },
        { type: "ascii", content: "       ⌁ ai-customer-support-for-d2-c-brands.vercel.app" },
        { type: "output", content: "" },
        { type: "output", content: "  [03] EstateViz" },
        { type: "output", content: "       → Event-driven microservices & interactive 3D floor explorer" },
        { type: "success", content: "       ● In Dev (Q3 2025) · LIVE: ai-customer-support-for-d2-c-brands.vercel.app" },
        { type: "output", content: "" },
        { type: "system", content: "  Select works are currently in active development." },
      ];

    case "ledger":
      return [
        { type: "system", content: "Initializing ledger consistency audit..." },
        { type: "output", content: "Connecting to db_ledger_primary ... OK" },
        { type: "output", content: "Fetching recent transactions (last 1000 requests)..." },
        { type: "output", content: "Verifying Idempotency-Keys check ... 100% OK" },
        { type: "output", content: "Analyzing Ledger Balance constraints (Assets = Liabilities + Equity)..." },
        { type: "success", content: "Audit completed successfully." },
        { type: "success", content: "  → Total debits  : $4,281,950.00" },
        { type: "success", content: "  → Total credits : $4,281,950.00" },
        { type: "success", content: "  → Discrepancy   : $0.00 (Zero Drift)" },
        { type: "system", content: "Status: Ledger is mathematically sound and consistent. ●" },
      ];

    case "experience":
      return [
        { type: "success", content: "── Work Timeline ──────────────────" },
        { type: "output", content: "" },
        { type: "output", content: "  Mar 2024 — Jun 2026   Backend Developer @ Signovate Technologies" },
        { type: "output", content: "                        → Built scalable web & enterprise backend systems" },
        { type: "output", content: "                        → Designed APIs (Node.js/FastAPI) & database design (Postgres)" },
        { type: "output", content: "                        → Implemented Redis caching and AWS CI/CD pipelines" },
        { type: "output", content: "" },
        { type: "output", content: "  2024 — Present        Freelance Backend Developer" },
        { type: "output", content: "                        → Developed production APIs for international clients" },
        { type: "output", content: "                        → Integrated LLM/RAG pipelines into SaaS products" },
      ];

    case "contact":
      return [
        { type: "success", content: "── Connect ────────────────────────" },
        { type: "output", content: "  Email    : fardeenjoad313@gmail.com" },
        { type: "output", content: "  GitHub   : github.com/fardeenjoad" },
        { type: "output", content: "  LinkedIn : linkedin.com/in/fardeen-joad-3708b3229" },
        { type: "output", content: "  Location : Rajasthan, India" },
        { type: "output", content: "" },
        { type: "system", content: "  Status: ● Open to opportunities" },
      ];

    case "neofetch":
      return [
        { type: "ascii", content: "         ╔═══════╗" },
        { type: "ascii", content: "         ║  F.D  ║      fardeen@portfolio" },
        { type: "ascii", content: "         ╚═══════╝      ─────────────────" },
        { type: "output", content: "     ┌───────────┐     OS: fardeen_os 2.1.0" },
        { type: "output", content: "     │  ┌─────┐  │     Host: Rajasthan, IN" },
        { type: "output", content: "     │  │ ▓▓▓ │  │     Kernel: backend-v2" },
        { type: "output", content: "     │  │ ▓▓▓ │  │     Shell: node 20.x" },
        { type: "output", content: "     │  └─────┘  │     Uptime: 2+ years" },
        { type: "output", content: "     └───────────┘     Packages: 30+ (npm)" },
        { type: "output", content: "                       Memory: 99.9% uptime" },
        { type: "output", content: "                       CPU: Always learning" },
        { type: "output", content: "" },
        { type: "success", content: "  ■ ■ ■ ■ ■ ■ ■ ■    color palette" },
      ];

    case "ls":
      return [
        { type: "output", content: "drwxr-xr-x  about/" },
        { type: "output", content: "drwxr-xr-x  skills/" },
        { type: "output", content: "drwxr-xr-x  projects/" },
        { type: "output", content: "drwxr-xr-x  experience/" },
        { type: "output", content: "-rw-r--r--  resume.pdf" },
        { type: "output", content: "-rw-r--r--  contact.json" },
        { type: "output", content: "-rw-r--r--  README.md" },
        { type: "system", content: "7 items — use 'cat <filename>' to read" },
      ];

    case "cat":
      const file = cmd[1] || "";
      if (!file) return [{ type: "error", content: "Usage: cat <filename>" }];
      if (file === "readme.md" || file === "readme") {
        return [
          { type: "output", content: "# Fardeen — Backend Engineer" },
          { type: "output", content: "" },
          { type: "output", content: "Building scalable backend systems" },
          { type: "output", content: "that handle real traffic." },
          { type: "output", content: "" },
          { type: "output", content: "Currently seeking full-time roles in" },
          { type: "output", content: "Gulf region & international remote." },
          { type: "output", content: "" },
          { type: "system", content: "★ Star this portfolio if you like it!" },
        ];
      }
      if (file === "contact.json") {
        return [
          { type: "output", content: "{" },
          { type: "output", content: '  "name": "Fardeen",' },
          { type: "output", content: '  "email": "fardeenjoad313@gmail.com",' },
          { type: "output", content: '  "github": "github.com/fardeenjoad",' },
          { type: "output", content: '  "linkedin": "linkedin.com/in/fardeen-joad-3708b3229",' },
          { type: "output", content: '  "available": true' },
          { type: "output", content: "}" },
        ];
      }
      if (file === "resume.pdf" || file === "resume") {
        return [
          { type: "success", content: "Opening resume..." },
          { type: "system", content: "Redirecting to /resume ..." },
        ];
      }
      if (file.startsWith("project_")) {
        return [
          { type: "output", content: "# Project Details" },
          { type: "output", content: "" },
          { type: "output", content: "Run 'projects' for the full list." },
          { type: "output", content: "Each project is production-grade with" },
          { type: "output", content: "real deployment & monitoring." },
        ];
      }
      return [{ type: "error", content: `cat: ${file}: No such file or directory` }];

    case "ping": {
      const host = cmd[1] || "";
      if (!host) return [{ type: "error", content: "Usage: ping <host>" }];
      const ms1 = Math.floor(Math.random() * 30 + 10);
      const ms2 = Math.floor(Math.random() * 30 + 10);
      const ms3 = Math.floor(Math.random() * 30 + 10);
      return [
        { type: "output", content: `PING ${host} (93.184.216.34)...` },
        { type: "output", content: `64 bytes: seq=1 ttl=56 time=${ms1}ms` },
        { type: "output", content: `64 bytes: seq=2 ttl=56 time=${ms2}ms` },
        { type: "output", content: `64 bytes: seq=3 ttl=56 time=${ms3}ms` },
        { type: "success", content: `--- ${host} stats ---` },
        { type: "output", content: `3 packets transmitted, 3 received, 0% loss` },
        { type: "output", content: `avg latency: ${Math.floor((ms1 + ms2 + ms3) / 3)}ms` },
      ];
    }

    case "date":
      return [
        { type: "output", content: new Date().toString() },
      ];

    case "uptime":
      return [
        { type: "output", content: `System uptime: 2 years, 4 months, 12 days` },
        { type: "output", content: `Load average: 0.42, 0.38, 0.31` },
        { type: "output", content: `Active processes: Node.js, Docker, Nginx` },
        { type: "system", content: `Status: All systems operational ●` },
      ];

    case "sudo": {
      const rest = cmd.slice(1).join(" ");
      if (rest.includes("hire") && rest.includes("fardeen")) {
        return [
          { type: "success", content: "✓ Permission granted." },
          { type: "output", content: "" },
          { type: "ascii", content: "  ╔═════════════════════════════════╗" },
          { type: "ascii", content: "  ║   HIRING FARDEEN...             ║" },
          { type: "ascii", content: "  ║   ████████████████████ 100%     ║" },
          { type: "ascii", content: "  ║                                 ║" },
          { type: "ascii", content: "  ║   ✓ Skills verified             ║" },
          { type: "ascii", content: "  ║   ✓ Culture fit: excellent      ║" },
          { type: "ascii", content: "  ║   ✓ Availability: immediate     ║" },
          { type: "ascii", content: "  ║                                 ║" },
          { type: "ascii", content: "  ║   → Send offer to:              ║" },
          { type: "ascii", content: "  ║     fardeenjoad313@gmail.com    ║" },
          { type: "ascii", content: "  ╚═════════════════════════════════╝" },
        ];
      }
      return [
        { type: "error", content: `[sudo] password required for '${rest || "..."}'` },
        { type: "system", content: "Hint: try 'sudo hire fardeen'" },
      ];
    }

    case "matrix":
      return [
        { type: "ascii", content: "  01001000 01101001 01110010 01100101" },
        { type: "ascii", content: "  ╔══════════════════════════════════╗" },
        { type: "ascii", content: "  ║  Wake up, recruiter...          ║" },
        { type: "ascii", content: "  ║  The Matrix has you...          ║" },
        { type: "ascii", content: "  ║                                 ║" },
        { type: "ascii", content: "  ║  Follow the white rabbit.       ║" },
        { type: "ascii", content: "  ║  → sudo hire fardeen            ║" },
        { type: "ascii", content: "  ╚══════════════════════════════════╝" },
        { type: "ascii", content: "  01000110 01000001 01010010 01000100" },
      ];

    case "secret":
      return [
        { type: "success", content: "🎉 You found the easter egg!" },
        { type: "output", content: "" },
        { type: "output", content: "  Fun facts about Fardeen:" },
        { type: "output", content: "  → Debugs at 3 AM with chai ☕" },
        { type: "output", content: "  → First language was JavaScript" },
        { type: "output", content: "  → Built this portfolio with AI 🤖" },
        { type: "output", content: "  → Dreams in JSON format" },
        { type: "output", content: "  → Believes tabs > spaces (fight me)" },
        { type: "output", content: "" },
        { type: "system", content: "  Achievement unlocked: Terminal Explorer 🏆" },
      ];

    case "github":
      return [
        { type: "output", content: "  → github.com/fardeenjoad" },
        { type: "system", content: "  Opening would require a browser... try 'contact'" },
      ];

    case "linkedin":
      return [
        { type: "output", content: "  → linkedin.com/in/fardeen-joad-3708b3229" },
        { type: "system", content: "  Opening would require a browser... try 'contact'" },
      ];

    case "email":
      return [
        { type: "output", content: "  → fardeenjoad313@gmail.com" },
        { type: "system", content: "  Compose mail at the Contact section below ↓" },
      ];

    case "exit":
    case "quit":
      return [
        { type: "error", content: "Nice try. There's no escaping this portfolio. 😎" },
        { type: "system", content: "Try 'sudo hire fardeen' instead." },
      ];

    case "npm":
      if (cmd[1] === "install" || cmd[1] === "i") {
        return [
          { type: "output", content: "Installing fardeen@latest..." },
          { type: "output", content: "████████████████████ 100%" },
          { type: "success", content: "added 1 package: fardeen-backend-engineer" },
          { type: "output", content: "  + 2 years experience" },
          { type: "output", content: "  + production projects" },
          { type: "output", content: "  + 0 vulnerabilities" },
          { type: "system", content: "Run 'sudo hire fardeen' to activate." },
        ];
      }
      return [{ type: "output", content: `npm: '${cmd[1] || ""}' — try 'npm install fardeen'` }];

    case "git":
      if (cmd[1] === "log") {
        return [
          { type: "output", content: "commit a1b2c3d (HEAD -> main)" },
          { type: "output", content: "Author: Fardeen <fardeenjoad313@gmail.com>" },
          { type: "output", content: "Date:   today" },
          { type: "output", content: "" },
          { type: "success", content: "    feat: built an amazing portfolio ✨" },
        ];
      }
      return [{ type: "output", content: `git: try 'git log'` }];

    case "resume":
      return [
        { type: "success", content: "Opening resume..." },
        { type: "system", content: "Redirecting to /resume ..." },
      ];

    default:
      return [
        { type: "error", content: `Command not found: '${input}'` },
        { type: "system", content: "Type 'help' to view available commands." },
      ];
  }
}

export default function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [booted, setBooted] = useState(false);
  const [commandCount, setCommandCount] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Boot sequence animation
  useEffect(() => {
    let i = 0;
    const bootInterval = setInterval(() => {
      if (i < BOOT_LINES.length) {
        setLines((prev) => [...prev, BOOT_LINES[i]]);
        i++;
      } else {
        clearInterval(bootInterval);
        setBooted(true);
      }
    }, 300);
    return () => clearInterval(bootInterval);
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  // Focus input on click
  const focusInput = () => inputRef.current?.focus({ preventScroll: true });

  // Focus input on boot completion without scrolling
  useEffect(() => {
    if (booted) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [booted]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Stop all keydown event propagation to prevent triggering page-level keyboard listeners/hotkeys
    e.stopPropagation();

    if (e.key === "Enter") {
      e.preventDefault(); // Prevent default enter key behaviors (like forms or layouts shifts)
      const cmd = input.trim();
      if (!cmd) return;

      setCommandCount((prev) => prev + 1);

      // Add input line
      const newLines: TerminalLine[] = [
        { type: "input", content: cmd },
      ];

      // Handle clear
      if (cmd.toLowerCase() === "clear") {
        setLines([]);
        setInput("");
        setHistory((prev) => [...prev, cmd]);
        setHistoryIndex(-1);
        return;
      }

      // Process command
      const output = processCommand(cmd);
      setLines((prev) => [...prev, ...newLines, ...output]);
      setHistory((prev) => [...prev, cmd]);
      setHistoryIndex(-1);
      setInput("");

      // Smooth scroll to sections for projects/contact/skills/stack/experience commands
      const baseCmd = cmd.toLowerCase().split(/\s+/)[0];
      const arg = cmd.toLowerCase().split(/\s+/)[1];
      if (baseCmd === "projects" || baseCmd === "contact" || baseCmd === "skills" || baseCmd === "stack" || baseCmd === "experience") {
        const targetId = (baseCmd === "skills" || baseCmd === "stack") ? "stack" : baseCmd;
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }

      // Smooth open resume
      if (baseCmd === "resume" || (baseCmd === "cat" && (arg === "resume" || arg === "resume.pdf"))) {
        setTimeout(() => {
          window.open("/resume", "_blank");
        }, 500);
      }
    }

    // Arrow up — history navigation
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIndex);
      setInput(history[newIndex]);
    }

    // Arrow down
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const newIndex = historyIndex + 1;
      if (newIndex >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
    }

    // Tab completion
    if (e.key === "Tab") {
      e.preventDefault();
      const commands = ["help", "whoami", "about", "skills", "stack", "cache", "projects", "ledger", "experience", "contact", "neofetch", "ls", "cat", "ping", "date", "uptime", "sudo", "matrix", "secret", "clear", "npm", "git", "github", "linkedin", "email", "resume"];
      const match = commands.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  const getLineColor = (type: TerminalLine["type"]) => {
    switch (type) {
      case "input": return "text-accent";
      case "output": return "text-text-muted";
      case "error": return "text-red-400";
      case "success": return "text-neon";
      case "ascii": return "text-accent";
      case "system": return "text-text-muted/60";
      default: return "text-text-muted";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.6 }}
      className="w-full flex flex-col border-2 border-border-col bg-bg/80 backdrop-blur-sm overflow-hidden"
      style={{ height: "480px" }}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b-2 border-border-col bg-surface/80 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="font-mono text-[10px] text-text-muted uppercase tracking-[0.2em]">
          fardeen@portfolio:~
        </span>
        <div className="flex items-center gap-1.5">
          <span className="neon-dot" style={{ width: 6, height: 6 }} />
          <span className="font-mono text-[9px] text-neon uppercase tracking-wider">live</span>
        </div>
      </div>

      {/* Terminal body */}
      <div
        ref={scrollRef}
        onClick={focusInput}
        className="flex-1 overflow-y-auto overflow-x-hidden p-4 cursor-text"
        style={{ scrollbarWidth: "thin" }}
      >
        {/* Rendered lines */}
        {lines.map((line, i) => {
          if (!line) return null;
          return (
            <div key={i} className="flex items-start gap-0 min-h-[20px]">
              {line.type === "input" && (
                <span className="text-neon font-mono text-xs mr-2 shrink-0 select-none">
                  fardeen.dev $
                </span>
              )}
              <span
                className={`font-mono text-xs leading-relaxed whitespace-pre-wrap break-all ${getLineColor(line.type)}`}
              >
                {line.content}
              </span>
            </div>
          );
        })}

        {/* Active input line */}
        {booted && (
          <div className="flex items-center gap-0 mt-1">
            <span className="text-neon font-mono text-xs mr-2 shrink-0 select-none">
              fardeen.dev $
            </span>
            <div className="relative flex-1">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent font-mono text-xs text-accent outline-none border-none caret-accent"
                spellCheck={false}
                autoComplete="off"
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom status bar */}
      <div className="flex items-center justify-between px-4 py-1.5 border-t-2 border-border-col bg-surface/60 shrink-0">
        <span className="font-mono text-[9px] text-text-muted/50 uppercase tracking-wider">
          {commandCount} commands
        </span>
        <span className="font-mono text-[9px] text-text-muted/50 uppercase tracking-wider">
          ↑↓ history · tab complete
        </span>
      </div>
    </motion.div>
  );
}
