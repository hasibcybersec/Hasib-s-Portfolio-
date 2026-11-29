'use client';

import React from 'react';
import { 
  ShieldCheck, 
  Terminal, 
  Lock, 
  Server, 
  ArrowUpRight 
} from 'lucide-react';

export default function Specializations() {
  const focusAreas = [
    {
      num: '01',
      title: 'Web Application Security & Pentesting',
      tag: 'OWASP TOP 10',
      icon: ShieldCheck,
      desc: 'Discovering and remediating XSS, SQLi, CSRF, SSRF, IDOR, and authentication flaws across modern web platforms using Burp Suite, OWASP ZAP, SQLmap, Nikto, and ffuf.',
      tools: ['Burp Suite Pro', 'OWASP ZAP', 'SQLmap', 'ffuf', 'Nikto', 'Auth Hardening'],
    },
    {
      num: '02',
      title: 'Kali Linux & Network Reconnaissance',
      tag: 'OFFENSIVE RECON',
      icon: Terminal,
      desc: 'Automated external attack surface discovery, port auditing, and network vulnerability assessments leveraging Kali Linux, Nmap, Gobuster, SSLScan, Wireshark, and custom Python/Bash scripts.',
      tools: ['Kali Linux', 'Nmap', 'Gobuster', 'SSLScan', 'Wireshark', 'Metasploit'],
    },
    {
      num: '03',
      title: 'API Security & Advanced OWASP Defense',
      tag: 'ZERO-TRUST ARCHITECTURE',
      icon: Lock,
      desc: 'Rigorous assessments of REST and GraphQL APIs, Broken Object Level Authorization (BOLA) testing, JWT token forensics, WAF evasion analysis, and designing Zero-Trust architectures.',
      tools: ['API Security Testing', 'WAF Evasion Analysis', 'JWT Forensics', 'Zero-Trust Web'],
    },
    {
      num: '04',
      title: 'Secure Platform Engineering & Hardening',
      tag: 'ETARNITY INNOVATION',
      icon: Server,
      desc: 'Conducting comprehensive security audits and hardening production full-stack systems from source to cloud deployment across PHP, React, Next.js, Node.js, Docker, and Cloudflare.',
      tools: ['Next.js Hardening', 'PHP / Node.js Audits', 'Docker Containers', 'Cloudflare WAF'],
    },
  ];

  return (
    <section id="focus" className="py-20 md:py-28 bg-[#020204] border-t border-zinc-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-sky-400 uppercase mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>CORE SPECIALIZATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Focus Areas & Current Security Activity
          </h2>
          <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
            Bridging adversarial offensive penetration testing with robust, resilient software architecture at Etarnity Global Innovation.
          </p>
        </div>

        {/* 2x2 Modern Luxury Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {focusAreas.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative rounded-2xl bg-zinc-950/70 border border-zinc-800/80 p-8 flex flex-col justify-between hover:border-zinc-700 transition-all shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs text-zinc-500 font-bold tracking-wider">
                      // {item.num}
                    </span>
                    <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium uppercase tracking-wider">
                      {item.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-sky-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Tools Chips */}
                <div className="flex flex-wrap gap-2 pt-6 mt-5 border-t border-zinc-900 text-xs">
                  {item.tools.map((t) => (
                    <span 
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-zinc-900/80 border border-zinc-800/60 text-zinc-300 font-mono text-[11px] hover:border-zinc-700 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
