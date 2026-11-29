'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Terminal, 
  Bug, 
  Search, 
  Network, 
  Key, 
  Database, 
  Wifi, 
  Layers, 
  Lock, 
  Code2, 
  Server, 
  Cpu, 
  Globe, 
  Flame,
  Binary
} from 'lucide-react';

interface SkillItem {
  name: string;
  category: string;
  desc: string;
  color: string;
  iconName?: string;
}

// Row 1: Web Security, Recon & AppSec (Slides Left)
const webSecTools: SkillItem[] = [
  { name: 'Burp Suite Pro', category: 'AppSec', desc: 'Web App Pentesting', color: '#ff6633' },
  { name: 'OWASP ZAP', category: 'Dast', desc: 'Zed Attack Proxy', color: '#00aae7' },
  { name: 'OWASP Top 10', category: 'Standards', desc: 'Vulnerability Framework', color: '#00e5ff' },
  { name: 'SQLmap', category: 'Exploitation', desc: 'Automated SQL Injection', color: '#eab308' },
  { name: 'Nikto', category: 'Recon', desc: 'Web Server Vulnerability Scanner', color: '#10b981' },
  { name: 'Gobuster', category: 'Bruteforce', desc: 'Directory & DNS Enumeration', color: '#3b82f6' },
  { name: 'ffuf', category: 'Fuzzing', desc: 'Fast Web Fuzzer', color: '#ec4899' },
  { name: 'Dirb', category: 'Recon', desc: 'URL Content Scanner', color: '#06b6d4' },
  { name: 'WPScan', category: 'CMS Sec', desc: 'WordPress Security Scanner', color: '#0073aa' },
  { name: 'Commix', category: 'Exploitation', desc: 'Command Injection Exploiter', color: '#f43f5e' },
  { name: 'SSLScan', category: 'Cryptographic', desc: 'TLS/SSL Cipher Auditor', color: '#a855f7' },
  { name: 'Wappalyzer', category: 'Fingerprint', desc: 'Technology Stack Profiler', color: '#27272a' },
  { name: 'OpenSSL', category: 'Crypto', desc: 'PKI & Certificate Cryptography', color: '#84cc16' },
  { name: 'Let\'s Encrypt', category: 'TLS', desc: 'Automated TLS Certificate Hardening', color: '#14b8a6' },
  { name: 'Cloudflare', category: 'WAF', desc: 'Cloudflare WAF & DDoS Shield', color: '#f38020' },
  { name: 'Postman', category: 'API Sec', desc: 'API Security & Endpoint Audits', color: '#ff6c37' },
];

// Row 2: Kali Linux, Network & Exploitation Tools (Slides Right)
const kaliNetworkTools: SkillItem[] = [
  { name: 'Kali Linux', category: 'OS', desc: 'Offensive Security Rolling OS', color: '#00e5ff' },
  { name: 'Nmap', category: 'Recon', desc: 'Network Discovery & NSE Auditing', color: '#3b82f6' },
  { name: 'Metasploit', category: 'Exploitation', desc: 'Payloads & Post-Exploitation', color: '#ef4444' },
  { name: 'Wireshark', category: 'Packet Inspection', desc: 'Deep Packet Inspection & PCAP', color: '#16a34a' },
  { name: 'THC Hydra', category: 'Cracking', desc: 'Network Auth Bruteforcer', color: '#f97316' },
  { name: 'John the Ripper', category: 'Password', desc: 'Password & Hash Cracker', color: '#eab308' },
  { name: 'Aircrack-ng', category: 'Wireless', desc: '802.11 WPA/WPA2 Security', color: '#06b6d4' },
  { name: 'Tor Network', category: 'Anonymity', desc: 'Darknet & Traffic Onion Routing', color: '#7c3aed' },
  { name: 'TryHackMe', category: 'Offensive Labs', desc: 'Ranked Top 1% Global', color: '#ea580c' },
  { name: 'Hack The Box', category: 'Adversary Labs', desc: 'Enterprise Penetration Testing', color: '#22c55e' },
  { name: 'Linux Kernel', category: 'SysAdmin', desc: 'Kernel Hardening & Privilege Isolation', color: '#facc15' },
  { name: 'Docker', category: 'Containers', desc: 'Container Isolation & Escapes', color: '#0ea5e9' },
  { name: 'Nginx', category: 'Proxy', desc: 'Reverse Proxy & Hardened WAF', color: '#15803d' },
  { name: 'VirtualBox', category: 'Virtualization', desc: 'Hypervisor Lab Sandboxing', color: '#1d4ed8' },
];

// Row 3: Programming, Scripting, Web Stack & Databases (Slides Left)
const programmingWebStack: SkillItem[] = [
  { name: 'Python', category: 'Automation', desc: 'Offensive Tooling & Exploits', color: '#3776ab' },
  { name: 'Bash', category: 'Scripting', desc: 'Linux Shell Automation', color: '#4eaa25' },
  { name: 'PHP', category: 'Web Backend', desc: 'Source Code Review & Auditing', color: '#777bb4' },
  { name: 'JavaScript', category: 'Front-end', desc: 'DOM XSS & Script Vulnerabilities', color: '#f7df1e' },
  { name: 'TypeScript', category: 'Type-Safe', desc: 'Resilient Scalable Architecture', color: '#3178c6' },
  { name: 'C', category: 'Systems', desc: 'Memory Safety & Shellcode', color: '#555555' },
  { name: 'C++', category: 'Binary', desc: 'Reverse Engineering & Exploitation', color: '#00599c' },
  { name: 'React', category: 'UI Framework', desc: 'Single-Page Client-Side Auditing', color: '#61dafb' },
  { name: 'Next.js', category: 'Fullstack', desc: 'Turbopack & SSR Security', color: '#ffffff' },
  { name: 'Node.js', category: 'Runtime', desc: 'Backend Architecture & APIs', color: '#339933' },
  { name: 'Tailwind CSS', category: 'Styling', desc: 'High-Performance UI Design', color: '#06b6d4' },
  { name: 'MySQL', category: 'Relational DB', desc: 'SQLi Defenses & RBAC', color: '#4479a1' },
  { name: 'PostgreSQL', category: 'Enterprise DB', desc: 'Secure RDBMS Hardening', color: '#336791' },
  { name: 'MongoDB', category: 'NoSQL DB', desc: 'NoSQL Injection & Auth', color: '#47a248' },
  { name: 'Git & GitHub', category: 'DevSecOps', desc: 'Secret Scanning & CI/CD Guard', color: '#f05032' },
  { name: 'VS Code', category: 'IDE', desc: 'Modern Development Environment', color: '#007acc' },
];

function SkillBadge({ item }: { item: SkillItem }) {
  return (
    <div 
      className="inline-flex items-center gap-3 px-4 py-2.5 mx-2 rounded-xl bg-slate-950/80 border border-white/10 hover:border-cyan-400/50 hover:bg-slate-900/90 transition-all cursor-pointer group shadow-md hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] select-none shrink-0"
    >
      {/* Indicator Dot / Mini Icon */}
      <div 
        className="w-3 h-3 rounded-full flex items-center justify-center shrink-0 shadow-sm"
        style={{ backgroundColor: item.color }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-slate-950/70" />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-xs text-white group-hover:text-cyan-300 transition-colors">
            {item.name}
          </span>
          <span 
            className="text-[9px] font-mono px-1.5 py-0.2 rounded border bg-black/40 text-slate-400 group-hover:border-cyan-500/40"
            style={{ borderColor: `${item.color}40` }}
          >
            {item.category}
          </span>
        </div>
        <div className="text-[10px] text-slate-400 font-sans tracking-tight">
          {item.desc}
        </div>
      </div>
    </div>
  );
}

export default function SkillsSlider() {
  // Duplicate arrays to create continuous infinite marquee loop
  const row1Duplicated = [...webSecTools, ...webSecTools];
  const row2Duplicated = [...kaliNetworkTools, ...kaliNetworkTools];
  const row3Duplicated = [...programmingWebStack, ...programmingWebStack];

  return (
    <section id="arsenal" className="py-20 md:py-28 bg-[#01040a] relative border-t border-white/5 overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] pointer-events-none rounded-full blur-[160px] opacity-15"
        style={{ background: 'radial-gradient(circle, #00e5ff 0%, #0369a1 40%, transparent 80%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 mb-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
              <Terminal className="w-4 h-4" />
              <span>ARSENAL & TECHNOLOGIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
              Languages, Recon & Exploitation Arsenal
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-2xl leading-relaxed">
              Complete offensive security toolkit, Kali Linux utilities, defensive full-stack languages, and enterprise platforms leveraged for security testing.
            </p>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-cyan-400/90 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>BIDIRECTIONAL INTERACTIVE SLIDER (PAUSE ON HOVER)</span>
          </div>
        </div>

      </div>

      {/* Edge Blur Vignette for Smooth Infinite Slider Entrance/Exit */}
      <div className="relative w-full overflow-hidden space-y-4">
        <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[#01040a] to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[#01040a] to-transparent z-20 pointer-events-none" />

        {/* Row 1: Web Security & AppSec Tools -> Moving Left */}
        <div className="w-full overflow-hidden flex">
          <div className="animate-marquee-left flex items-center py-1">
            {row1Duplicated.map((tool, idx) => (
              <SkillBadge key={`row1-${tool.name}-${idx}`} item={tool} />
            ))}
          </div>
        </div>

        {/* Row 2: Kali Linux, Network & Exploitation -> Moving Right */}
        <div className="w-full overflow-hidden flex">
          <div className="animate-marquee-right flex items-center py-1">
            {row2Duplicated.map((tool, idx) => (
              <SkillBadge key={`row2-${tool.name}-${idx}`} item={tool} />
            ))}
          </div>
        </div>

        {/* Row 3: Programming, Scripting & Databases -> Moving Left */}
        <div className="w-full overflow-hidden flex">
          <div className="animate-marquee-left flex items-center py-1">
            {row3Duplicated.map((tool, idx) => (
              <SkillBadge key={`row3-${tool.name}-${idx}`} item={tool} />
            ))}
          </div>
        </div>
      </div>

      {/* Category Summary Tabs Below Slider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 mt-12 pt-8 border-t border-white/5">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 font-mono text-xs text-center">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-cyan-400 font-bold text-sm">16+</div>
            <div className="text-slate-300 mt-0.5">WebSec & AppSec</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-cyan-400 font-bold text-sm">14+</div>
            <div className="text-slate-300 mt-0.5">Kali & Network Tools</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-cyan-400 font-bold text-sm">7</div>
            <div className="text-slate-300 mt-0.5">Languages & Scripts</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-cyan-400 font-bold text-sm">9</div>
            <div className="text-slate-300 mt-0.5">Web Stack & DBs</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-cyan-400 font-bold text-sm">7</div>
            <div className="text-slate-300 mt-0.5">DevSecOps & Infra</div>
          </div>
        </div>
      </div>

    </section>
  );
}
