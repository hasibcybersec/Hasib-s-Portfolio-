'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Shield, RotateCcw, Copy, Check, Maximize2 } from 'lucide-react';

interface InteractiveTerminalProps {
  onReboot: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
  timestamp: string;
}

export default function InteractiveTerminal({ onReboot }: InteractiveTerminalProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-cyan-400 font-bold">
            Kali GNU/Linux Rolling [Release: 2026.4] — Hasib Security Terminal
          </p>
          <p className="text-slate-400 text-xs">
            Type <span className="text-cyan-300 font-semibold">&apos;help&apos;</span> to inspect all accessible commands or <span className="text-cyan-300 font-semibold">&apos;kali-reboot&apos;</span> to replay the Kali boot animation.
          </p>
        </div>
      ),
      timestamp: '00:00:01',
    },
  ]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [commandList, setCommandList] = useState<string[]>([]);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const getTimestamp = () => {
    const d = new Date();
    return d.toTimeString().split(' ')[0];
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setCommandList((prev) => [...prev, trimmed]);
    setHistoryIndex(null);

    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    let response: React.ReactNode = null;

    switch (mainCmd) {
      case 'help':
        response = (
          <div className="space-y-1 text-xs">
            <p className="text-cyan-300 font-bold mb-1">AVAILABLE KALI COMMANDS:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-slate-300">
              <div><span className="text-emerald-400 font-bold">whoami</span> - Display security specialist profile</div>
              <div><span className="text-emerald-400 font-bold">skills</span> - List tools & offensive capabilities</div>
              <div><span className="text-emerald-400 font-bold">projects</span> - Display security research & engagements</div>
              <div><span className="text-emerald-400 font-bold">certs</span> - List verified security certifications</div>
              <div><span className="text-emerald-400 font-bold">nmap</span> - Run simulated target port audit</div>
              <div><span className="text-emerald-400 font-bold">dragon</span> - Display Kali Linux Dragon banner</div>
              <div><span className="text-emerald-400 font-bold">kali-reboot</span> - Replay Kali Linux boot animation</div>
              <div><span className="text-emerald-400 font-bold">contact</span> - Show encrypted transmission channels</div>
              <div><span className="text-emerald-400 font-bold">sudo su</span> - Attempt privilege escalation</div>
              <div><span className="text-emerald-400 font-bold">clear</span> - Flush terminal screen buffer</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
        response = (
          <div className="text-xs space-y-1 text-slate-300 border-l-2 border-cyan-400 pl-3 py-1">
            <p><span className="text-slate-400">NAME:</span> <span className="text-cyan-300 font-bold">MD. HASIB</span></p>
            <p><span className="text-slate-400">ROLE:</span> Senior Cybersecurity Specialist & Penetration Tester</p>
            <p><span className="text-slate-400">FOCUS:</span> Web App Pentesting, Cloud Security, Red Teaming, Vulnerability Research</p>
            <p><span className="text-slate-400">CLEARANCE:</span> LEVEL 4 // OFFENSIVE OPS</p>
            <p><span className="text-slate-400">STATUS:</span> Open for Security Audits & Consulting</p>
          </div>
        );
        break;

      case 'skills':
        response = (
          <div className="text-xs space-y-2 text-slate-300">
            <p className="text-cyan-300 font-bold">SECURITY SPECIALIZATIONS & ARSENAL:</p>
            <p>• <span className="text-emerald-400 font-bold">Offensive:</span> Metasploit, Burp Suite Pro, BloodHound, Mimikatz, SQLmap, Hydra, Hashcat</p>
            <p>• <span className="text-emerald-400 font-bold">Defensive:</span> SIEM (Splunk, Wazuh), Snort, Suricata, AWS GuardDuty, Wireshark, Volatility</p>
            <p>• <span className="text-emerald-400 font-bold">Languages:</span> Python, Go, Bash, C/C++, JavaScript, SQL</p>
          </div>
        );
        break;

      case 'projects':
        response = (
          <div className="text-xs space-y-2 text-slate-300">
            <p className="text-cyan-300 font-bold">KEY ENGAGEMENTS & TOOLS:</p>
            <p>1. <span className="text-emerald-400 font-bold">Cloud Recon Engine:</span> Concurrent Go/Python scanner for public cloud assets.</p>
            <p>2. <span className="text-emerald-400 font-bold">Banking API Pentest:</span> Identified and patched critical BOLA vulnerabilities.</p>
            <p>3. <span className="text-emerald-400 font-bold">Active Directory Lab:</span> Multi-forest Kerberoasting & DCSync attack vectors.</p>
            <p>4. <span className="text-emerald-400 font-bold">Custom EDR Evasion:</span> Direct syscalls & AMSI patching in C/Assembly.</p>
          </div>
        );
        break;

      case 'certs':
        response = (
          <div className="text-xs space-y-1.5 text-slate-300">
            <p className="text-cyan-300 font-bold">VERIFIED ACCREDITATIONS:</p>
            <p>• <span className="text-emerald-400 font-bold">[OSCP]</span> Offensive Security Certified Professional</p>
            <p>• <span className="text-emerald-400 font-bold">[CEH v12]</span> Certified Ethical Hacker</p>
            <p>• <span className="text-emerald-400 font-bold">[CompTIA Security+]</span> Security Infrastructure</p>
            <p>• <span className="text-emerald-400 font-bold">[eJPT]</span> Junior Penetration Tester</p>
            <p>• <span className="text-emerald-400 font-bold">[CISSP Candidate]</span> Information Systems Security</p>
          </div>
        );
        break;

      case 'nmap':
        response = (
          <div className="text-xs space-y-1 font-mono text-slate-300">
            <p className="text-cyan-400">Starting Nmap 7.94 ( https://nmap.org ) at {getTimestamp()}</p>
            <p>Nmap scan report for portfolio.hasib.sec (10.0.0.1)</p>
            <p>Host is up (0.00021s latency).</p>
            <p className="text-slate-400 mt-1">PORT     STATE SERVICE       VERSION</p>
            <p className="text-emerald-400">22/tcp   open  ssh           OpenSSH 9.8p1 (Encrypted)</p>
            <p className="text-emerald-400">80/tcp   open  http          Next.js Web Framework</p>
            <p className="text-emerald-400">443/tcp  open  ssl/https     TLS 1.3 Strict-Transport-Security</p>
            <p className="text-emerald-400">8080/tcp open  http-proxy    Burp Suite Enterprise Listener</p>
            <p className="text-slate-400 mt-1">Nmap done: 1 IP address (1 host up) scanned in 0.42 seconds</p>
          </div>
        );
        break;

      case 'dragon':
        response = (
          <div className="flex flex-col items-center justify-center p-4 bg-slate-950/80 rounded border border-cyan-500/30">
            <img src="/kali-dragon-white.png" alt="Kali Dragon" className="w-28 h-28 object-contain filter drop-shadow-[0_0_15px_rgba(0,229,255,0.7)]" />
            <p className="text-cyan-400 font-bold tracking-widest text-sm mt-2">KALI LINUX</p>
            <p className="text-[10px] text-slate-400 italic">&ldquo;The quieter you become, the more you are able to hear.&rdquo;</p>
          </div>
        );
        break;

      case 'kali-reboot':
        response = (
          <div className="text-cyan-300 font-bold text-xs">
            Triggering system reboot sequence... Launching Plymouth boot animation!
          </div>
        );
        setTimeout(() => {
          onReboot();
        }, 600);
        break;

      case 'contact':
        response = (
          <div className="text-xs space-y-1 text-slate-300">
            <p className="text-cyan-300 font-bold">TRANSMISSION CHANNELS:</p>
            <p>• GitHub: <a href="https://github.com/hasibcybersec/Hasib-s-Portfolio-" target="_blank" rel="noreferrer" className="text-cyan-400 underline">https://github.com/hasibcybersec</a></p>
            <p>• Email: <span className="text-emerald-400 font-mono">hasib.cybersec@proton.me</span></p>
            <p>• Telegram: <span className="text-emerald-400">@hasib_sec</span></p>
            <p>• PGP Fingerprint: <span className="text-slate-400">9F8B 2A1C 5D7E 3F40 B1A2 8C9D 4E5F 6A7B</span></p>
          </div>
        );
        break;

      case 'sudo':
        if (args[0] === 'su') {
          response = (
            <div className="text-xs space-y-1">
              <p className="text-amber-400 font-bold">[!] ROOT ELEVATION DETECTED:</p>
              <p className="text-emerald-400 font-bold"># ACCESS GRANTED. Welcome root@kali:~#</p>
              <p className="text-slate-400">Remember: With great power comes zero-day responsibility.</p>
            </div>
          );
        } else {
          response = <div className="text-red-400 text-xs">sudo: command not specified. Try &apos;sudo su&apos;.</div>;
        }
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
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandList.length === 0) return;
      const newIdx = historyIndex === null ? commandList.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIdx);
      setInput(commandList[newIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandList.length === 0 || historyIndex === null) return;
      const newIdx = historyIndex + 1;
      if (newIdx >= commandList.length) {
        setHistoryIndex(null);
        setInput('');
      } else {
        setHistoryIndex(newIdx);
        setInput(commandList[newIdx]);
      }
    }
  };

  return (
    <section id="terminal" className="py-20 md:py-28 bg-[#02050c] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
            <TerminalIcon className="w-4 h-4" />
            <span>// INTERACTIVE OFFENSIVE SHELL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
            KALI INTERACTIVE TERMINAL
          </h2>
          <p className="text-slate-400 text-sm mt-2 font-mono">
            Directly interact with Hasib&apos;s live security terminal. Query qualifications, scan targets, or trigger system reboot.
          </p>
        </div>

        {/* Terminal Window Box */}
        <div 
          onClick={() => inputRef.current?.focus()}
          className="rounded-lg border border-slate-800 bg-[#050811] shadow-2xl overflow-hidden font-mono text-xs border-glow-cyan cursor-text"
        >
          {/* Header Bar */}
          <div className="bg-[#0b1120] px-4 py-2.5 border-b border-slate-800 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-slate-300 font-bold text-xs">kali@hasib-sec: ~ (zsh)</span>
            </div>

            <div className="flex items-center gap-3 text-slate-400 text-xs">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onReboot();
                }}
                className="hover:text-cyan-400 flex items-center gap-1 transition-colors cursor-pointer"
                title="Replay Kali Linux Boot Animation"
              >
                <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden sm:inline">REBOOT</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCommand('clear');
                }}
                className="hover:text-slate-200 transition-colors cursor-pointer"
              >
                CLEAR
              </button>
            </div>
          </div>

          {/* Terminal Screen Body */}
          <div className="p-4 sm:p-6 space-y-4 min-h-[380px] max-h-[520px] overflow-y-auto">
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

            {/* Current Active Input Prompt */}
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
                  placeholder="Type a command (try 'help' or 'kali-reboot')..."
                  autoFocus
                />
              </div>
            </div>

            <div ref={terminalEndRef} />
          </div>

          {/* Footer Quick Chips */}
          <div className="bg-[#03060e] px-4 py-2 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
            <span className="text-slate-500">QUICK CMDS:</span>
            {['whoami', 'skills', 'projects', 'nmap', 'dragon', 'kali-reboot'].map((cmd) => (
              <button
                key={cmd}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCommand(cmd);
                }}
                className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors cursor-pointer"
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
