'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Terminal as TerminalIcon, 
  Shield, 
  Play, 
  Pause, 
  RotateCcw, 
  Copy, 
  Check, 
  Sparkles, 
  Radio, 
  Eye, 
  Cpu, 
  Layers
} from 'lucide-react';
import GithubIcon from './GithubIcon';

interface CommandHistory {
  command: string;
  output: React.ReactNode;
  timestamp: string;
}

const autoScenarios = [
  {
    cmd: 'whoami --all',
    output: (
      <div className="space-y-1.5 text-xs text-slate-300 border-l-2 border-cyan-400 pl-3 py-1 bg-slate-950/60 rounded">
        <p><span className="text-slate-400">OPERATOR:</span> <span className="text-cyan-300 font-bold">HASIB HOSSAIN</span></p>
        <p><span className="text-slate-400">DESIGNATION:</span> Cybersecurity & Web Security Specialist | Ethical Hacker</p>
        <p><span className="text-slate-400">ORGANIZATION:</span> Etarnity Global Innovation (Khulna, Bangladesh)</p>
        <p><span className="text-slate-400">FOCUS:</span> Web App Pentesting, OWASP Top 10, Kali Recon, Security Automation</p>
        <p><span className="text-slate-400">STATUS:</span> <span className="text-emerald-400 font-bold">AVAILABLE FOR ENTERPRISE AUDITS</span></p>
      </div>
    ),
  },
  {
    cmd: 'curl -s https://hasibcybersec.github.io/WebSec-Shield-Audit/api/audit',
    output: (
      <div className="space-y-1 text-xs font-mono text-slate-300 bg-slate-950/60 p-2.5 rounded border border-slate-800">
        <p className="text-cyan-400">[+] WebSec Shield Audit Engine Running</p>
        <p className="text-slate-300">Auditing Content-Security-Policy & Security Headers...</p>
        <div className="py-1">
          <p className="text-emerald-400">✓ Strict-Transport-Security (HSTS): max-age=31536000; includeSubDomains</p>
          <p className="text-emerald-400">✓ Content-Security-Policy: default-src &apos;self&apos;; frame-ancestors &apos;none&apos;</p>
          <p className="text-emerald-400">✓ X-Content-Type-Options: nosniff | X-Frame-Options: DENY</p>
          <p className="text-emerald-400">✓ DNS Posture: CAA & DMARC Enforced via DNS-over-HTTPS</p>
        </div>
        <p className="text-emerald-400 font-bold mt-1">[✓] Audit Verdict: Grade A+ Posture Verified.</p>
      </div>
    ),
  },
  {
    cmd: 'cybersec-toolkit --entropy --k-anonymity "P@ssw0rd2026!"',
    output: (
      <div className="space-y-1 text-xs font-mono text-slate-300 bg-slate-950/60 p-2.5 rounded border border-slate-800">
        <p className="text-cyan-400">[+] CyberSec Toolkit: Shannon Entropy & Privacy Audit Active</p>
        <p className="text-slate-300">Calculating keyspace entropy: 72.8 bits</p>
        <p className="text-emerald-400">• Estimated GPU Brute-Force Crack Time: 128+ Years</p>
        <p className="text-cyan-300">• HIBP Zero-Knowledge k-Anonymity Check: Clean (0 Breaches Found)</p>
      </div>
    ),
  },
  {
    cmd: 'cat /etc/hasib_profile.json',
    output: (
      <div className="space-y-1 text-xs font-mono text-slate-300 bg-slate-950/60 p-2.5 rounded border border-slate-800">
        <p className="text-cyan-300 font-bold">{`{`}</p>
        <p className="pl-4 text-emerald-400">&quot;name&quot;: &quot;Hasib Hossain&quot;,</p>
        <p className="pl-4 text-emerald-400">&quot;company&quot;: &quot;Etarnity Global Innovation (Khulna, BD)&quot;,</p>
        <p className="pl-4 text-emerald-400">&quot;specialization&quot;: [&quot;Web App Pentesting&quot;, &quot;OWASP Top 10&quot;, &quot;Kali Linux Recon&quot;],</p>
        <p className="pl-4 text-emerald-400">&quot;email&quot;: &quot;hasib.cyber.etarnity@gmail.com&quot;,</p>
        <p className="pl-4 text-emerald-400">&quot;phone&quot;: &quot;+880 1873-510583&quot;,</p>
        <p className="pl-4 text-emerald-400">&quot;github&quot;: &quot;https://github.com/hasibcybersec&quot;</p>
        <p className="text-cyan-300 font-bold">{`}`}</p>
      </div>
    ),
  },
];

export default function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [typingCommand, setTypingCommand] = useState('');
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [showMatrix, setShowMatrix] = useState(true);
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'kali-init',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-cyan-400 font-bold">
            Kali GNU/Linux Rolling [Release: 2026.4] — Hasib Interactive Offensive Shell
          </p>
          <p className="text-slate-400 text-xs">
            Live auto-demonstration is active. Watch commands typed automatically below, or type your own commands (e.g. <span className="text-cyan-300 font-bold">&apos;help&apos;</span>, <span className="text-cyan-300 font-bold">&apos;skills&apos;</span>, <span className="text-cyan-300 font-bold">&apos;projects&apos;</span>, <span className="text-cyan-300 font-bold">&apos;matrix&apos;</span>).
          </p>
        </div>
      ),
      timestamp: '00:00:01',
    },
  ]);

  // CONTAINER REF (Strictly isolated inner scroll container - NEVER touches window scroll)
  const terminalScrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement>(null);

  const getTimestamp = () => new Date().toTimeString().split(' ')[0];

  // Matrix Digital Rain Background Animation
  useEffect(() => {
    if (!showMatrix) return;
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const chars = '01HASIBSEC0101KALIEXPLOITVULNAES256NMAPBURP';
    const fontSize = 12;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(2, 6, 16, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(0, 229, 255, 0.55)';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrameId);
  }, [showMatrix]);

  // Hand-typing simulation for Auto-demo
  useEffect(() => {
    if (!isAutoPlaying) return;

    const scenario = autoScenarios[currentScenarioIndex];
    const fullCmd = scenario.cmd;
    let charIndex = 0;

    setTypingCommand('');

    // Typing interval simulating human typing rhythm
    const typeInterval = setInterval(() => {
      if (charIndex < fullCmd.length) {
        setTypingCommand(fullCmd.substring(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);

        // Pause after full command is typed, then execute
        const executeTimeout = setTimeout(() => {
          setHistory((prev) => [
            ...prev,
            {
              command: fullCmd,
              output: scenario.output,
              timestamp: getTimestamp(),
            },
          ]);
          setTypingCommand('');

          // Pause before starting next scenario
          const nextTimeout = setTimeout(() => {
            setCurrentScenarioIndex((prev) => (prev + 1) % autoScenarios.length);
          }, 3500);

          return () => clearTimeout(nextTimeout);
        }, 600);

        return () => clearTimeout(executeTimeout);
      }
    }, 70);

    return () => clearInterval(typeInterval);
  }, [isAutoPlaying, currentScenarioIndex]);

  // STRICTLY INTERNAL SCROLL ONLY — NEVER TOUCHES WINDOW SCROLL
  useEffect(() => {
    if (terminalScrollAreaRef.current) {
      terminalScrollAreaRef.current.scrollTop = terminalScrollAreaRef.current.scrollHeight;
    }
  }, [history, typingCommand]);

  const handleCommand = (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    // Pause auto-player when user enters command manually
    setIsAutoPlaying(false);
    setTypingCommand('');

    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    let response: React.ReactNode = null;

    switch (mainCmd) {
      case 'help':
        response = (
          <div className="space-y-1 text-xs">
            <p className="text-cyan-300 font-bold mb-1">AVAILABLE KALI SHELL COMMANDS:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-slate-300">
              <div><span className="text-emerald-400 font-bold">whoami</span> - Display security specialist profile</div>
              <div><span className="text-emerald-400 font-bold">skills</span> - List tools & offensive capabilities</div>
              <div><span className="text-emerald-400 font-bold">projects</span> - Display security research & engagements</div>
              <div><span className="text-emerald-400 font-bold">certs</span> - List verified certifications</div>
              <div><span className="text-emerald-400 font-bold">nmap</span> - Run simulated target port audit</div>
              <div><span className="text-emerald-400 font-bold">dragon</span> - Display Kali Linux Dragon logo</div>
              <div><span className="text-emerald-400 font-bold">matrix</span> - Toggle Matrix digital rain animation</div>
              <div><span className="text-emerald-400 font-bold">auto</span> - Resume auto-demonstration typing</div>
              <div><span className="text-emerald-400 font-bold">contact</span> - Show encrypted transmission channels</div>
              <div><span className="text-emerald-400 font-bold">clear</span> - Flush terminal screen buffer</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
        response = (
          <div className="text-xs space-y-1 text-slate-300 border-l-2 border-cyan-400 pl-3 py-1">
            <p><span className="text-slate-400">NAME:</span> <span className="text-cyan-300 font-bold">HASIB HOSSAIN</span></p>
            <p><span className="text-slate-400">ROLE:</span> Cybersecurity & Web Security Specialist | Ethical Hacker</p>
            <p><span className="text-slate-400">ORGANIZATION:</span> Etarnity Global Innovation (Khulna, Bangladesh)</p>
            <p><span className="text-slate-400">FOCUS:</span> Web App Pentesting (OWASP Top 10), SSL/TLS & API Auditing, Kali Linux Recon</p>
            <p><span className="text-slate-400">LOCATION:</span> Khulna, Bangladesh</p>
          </div>
        );
        break;

      case 'skills':
        response = (
          <div className="text-xs space-y-1 text-slate-300">
            <p className="text-cyan-300 font-bold">SECURITY SPECIALIZATIONS & ARSENAL:</p>
            <p>• <span className="text-emerald-400 font-bold">Web Security & AppSec:</span> Burp Suite, OWASP ZAP, OWASP Top 10, SQLmap, Nikto, ffuf, Gobuster, WPScan, SSLScan, Cloudflare</p>
            <p>• <span className="text-emerald-400 font-bold">Kali Linux & Network:</span> Kali Linux, Nmap, Metasploit, Wireshark, THC Hydra, John the Ripper, Aircrack-ng, Tor</p>
            <p>• <span className="text-emerald-400 font-bold">Languages & Stack:</span> Python, Bash, PHP, JavaScript, TypeScript, C/C++, React, Next.js, Docker, Nginx, PostgreSQL, MySQL</p>
          </div>
        );
        break;

      case 'projects':
        response = (
          <div className="text-xs space-y-1 text-slate-300">
            <p className="text-cyan-300 font-bold">HASIB&apos;S FEATURED LIVE SECURITY PLATFORMS:</p>
            <p>1. <span className="text-emerald-400 font-bold">WebSec Shield Audit:</span> Live website scanner, CSP Analyzer, Header/CORS Auditor & DOM XSS Lab (<a href="https://hasibcybersec.github.io/WebSec-Shield-Audit/" target="_blank" rel="noreferrer" className="text-cyan-400 underline">Live Demo</a>)</p>
            <p>2. <span className="text-emerald-400 font-bold">CyberSec Toolkit:</span> Zero-Knowledge Cryptographic Audit Suite, Shannon Entropy, HIBP k-Anonymity & Hash Lab (<a href="https://hasibcybersec.github.io/CyberSec-Toolkit/" target="_blank" rel="noreferrer" className="text-cyan-400 underline">Live Demo</a>)</p>
          </div>
        );
        break;

      case 'certs':
        response = (
          <div className="text-xs space-y-1 text-slate-300">
            <p className="text-cyan-300 font-bold">ACCREDITATIONS & PRACTICAL SKILLS:</p>
            <p>• Web Application Penetration Testing (OWASP Top 10)</p>
            <p>• Kali Linux Offensive Reconnaissance & Exploitation</p>
            <p>• TryHackMe & Hack The Box (Top 1% Labs)</p>
            <p>• Python & Bash Security Automation</p>
            <p>• Secure Platform Engineering at Etarnity Global Innovation</p>
          </div>
        );
        break;

      case 'dragon':
        response = (
          <div className="flex flex-col items-center justify-center p-4 bg-slate-950/80 rounded border border-cyan-500/30">
            <img src="/kali-dragon-white.png" alt="Kali Dragon" className="w-24 h-24 object-contain filter drop-shadow-[0_0_15px_rgba(0,229,255,0.7)]" />
            <p className="text-cyan-400 font-bold tracking-widest text-xs mt-2">KALI LINUX</p>
            <p className="text-[10px] text-slate-400 italic">&ldquo;The quieter you become, the more you are able to hear.&rdquo;</p>
          </div>
        );
        break;

      case 'matrix':
        setShowMatrix(!showMatrix);
        response = <div className="text-xs text-cyan-300">Matrix Digital Rain: {!showMatrix ? 'ENABLED' : 'DISABLED'}</div>;
        break;

      case 'auto':
        setIsAutoPlaying(true);
        response = <div className="text-xs text-emerald-400">Resumed live auto-demonstration mode!</div>;
        break;

      case 'contact':
        response = (
          <div className="text-xs space-y-1 text-slate-300">
            <p className="text-cyan-300 font-bold">HASIB&apos;S VERIFIED CHANNELS:</p>
            <p>• Email: <a href="mailto:hasib.cyber.etarnity@gmail.com" className="text-emerald-400 underline">hasib.cyber.etarnity@gmail.com</a></p>
            <p>• Phone / WhatsApp: <span className="text-emerald-400 font-bold">+880 1873-510583</span></p>
            <p>• GitHub: <a href="https://github.com/hasibcybersec" target="_blank" rel="noreferrer" className="text-cyan-400 underline">https://github.com/hasibcybersec</a></p>
            <p>• LinkedIn: <a href="https://www.linkedin.com/in/hasibcybersec/" target="_blank" rel="noreferrer" className="text-cyan-400 underline">linkedin.com/in/hasibcybersec</a></p>
            <p>• Company: <span className="text-slate-300">Etarnity Global Innovation (Khulna, BD)</span></p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        response = (
          <div className="text-xs text-red-400">
            zsh: command not found: {trimmed}. Type <span className="text-cyan-300 underline cursor-pointer" onClick={() => handleCommand('help')}>&apos;help&apos;</span> for supported commands.
          </div>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        command: trimmed,
        output: response,
        timestamp: getTimestamp(),
      },
    ]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      handleCommand(input);
    }
  };

  return (
    <section id="terminal" className="py-20 md:py-28 bg-[#01040a] relative border-t border-slate-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
              <TerminalIcon className="w-4 h-4" />
              <span>// LIVE OFFENSIVE INTERACTIVE SHELL</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
              KALI TERMINAL SIMULATOR
            </h2>
            <p className="text-slate-400 text-sm mt-2 font-mono max-w-xl">
              Witness live hand-typing security audits or take direct manual control to query Hasib&apos;s credentials and run network scans.
            </p>
          </div>

          {/* Action Chips */}
          <div className="flex items-center gap-2 mt-4 md:mt-0 font-mono text-xs">
            <button
              type="button"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                isAutoPlaying
                  ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-300 shadow-[0_0_12px_rgba(0,229,255,0.2)]'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {isAutoPlaying ? <Pause className="w-3.5 h-3.5 text-cyan-400" /> : <Play className="w-3.5 h-3.5 text-cyan-400" />}
              <span>{isAutoPlaying ? 'PAUSE AUTO-DEMO' : 'RESUME AUTO-DEMO'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMatrix(!showMatrix)}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                showMatrix
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              MATRIX: {showMatrix ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Terminal Window Box */}
        <div 
          onClick={() => {
            // Focus input with preventScroll=true so it NEVER scrolls window
            inputRef.current?.focus({ preventScroll: true });
          }}
          className="relative rounded-2xl border border-cyan-500/30 bg-[#030611] shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_35px_rgba(0,229,255,0.15)] overflow-hidden font-mono text-xs cursor-text"
        >
          {/* Matrix Rain Canvas Overlay in Background */}
          {showMatrix && (
            <canvas 
              ref={matrixCanvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none opacity-20 z-0"
            />
          )}

          {/* Terminal Top Bar */}
          <div className="relative z-10 bg-[#090e1f] px-4 py-3 border-b border-slate-800/90 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-slate-300 font-bold text-xs">kali@hasib-sec: ~ (zsh)</span>
            </div>

            <div className="flex items-center gap-3 text-slate-400 text-xs">
              <div className="flex items-center gap-1.5 text-cyan-400 text-[11px]">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>{isAutoPlaying ? 'AUTO-TYPING ACTIVE' : 'MANUAL SHELL'}</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleCommand('clear');
                }}
                className="hover:text-slate-200 transition-colors cursor-pointer text-[11px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800"
              >
                CLEAR
              </button>
            </div>
          </div>

          {/* STRICTLY LOCAL SCROLL CONTAINER — OVERFLOW-Y-AUTO INSIDE TERMINAL ONLY */}
          <div 
            ref={terminalScrollAreaRef}
            className="relative z-10 p-5 sm:p-7 space-y-4 h-[420px] max-h-[500px] overflow-y-auto overscroll-contain"
          >
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <span className="text-emerald-400 font-bold">┌──(kali㉿hasib-sec)-[~]</span>
                  <span className="text-[10px] text-slate-500">[{item.timestamp}]</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">└─$</span>
                  <span className="text-cyan-300 font-semibold">{item.command}</span>
                </div>
                <div className="mt-1 pl-4 border-l border-slate-800/80">
                  {item.output}
                </div>
              </div>
            ))}

            {/* Simulated Live Hand-Typing Line (when auto-player is running) */}
            {isAutoPlaying && typingCommand && (
              <div className="space-y-1 pt-1">
                <div className="text-emerald-400 font-bold">
                  ┌──(kali㉿hasib-sec)-[~]
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">└─$</span>
                  <span className="text-cyan-300 font-semibold font-mono">
                    {typingCommand}
                  </span>
                  <span className="terminal-cursor text-cyan-400 text-sm font-bold">█</span>
                </div>
              </div>
            )}

            {/* Manual Input Line */}
            <div className="space-y-1 pt-2">
              <div className="text-emerald-400 font-bold">
                ┌──(kali㉿hasib-sec)-[~]
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">└─$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent border-none outline-none text-cyan-300 font-mono text-xs focus:ring-0 p-0"
                  placeholder="Type any command (e.g. 'help', 'skills', 'whoami', 'matrix')..."
                />
              </div>
            </div>
          </div>

          {/* Quick Command Toolbar at Bottom */}
          <div className="relative z-10 bg-[#060914] px-4 py-2.5 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
            <span className="text-slate-500 font-bold">QUICK CMDS:</span>
            {['whoami', 'skills', 'projects', 'certs', 'nmap', 'dragon', 'matrix', 'contact'].map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleCommand(cmd);
                }}
                className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
