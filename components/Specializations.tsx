'use client';

import React from 'react';
import { 
  ShieldCheck, 
  Terminal, 
  Lock, 
  Server 
} from 'lucide-react';

export default function Specializations() {
  const focusAreas = [
    {
      num: '01',
      title: 'Web Application Security & Pentesting',
      tag: 'OWASP Top 10',
      icon: ShieldCheck,
      desc: 'Discovering and remediating XSS, SQLi, CSRF, SSRF, IDOR, and authentication flaws across modern web platforms using Burp Suite, OWASP ZAP, SQLmap, Nikto, and ffuf.',
      tools: ['Burp Suite Pro', 'OWASP ZAP', 'SQLmap', 'ffuf', 'Nikto', 'Auth Hardening'],
    },
    {
      num: '02',
      title: 'Kali Linux & Network Reconnaissance',
      tag: 'Offensive Recon',
      icon: Terminal,
      desc: 'Automated external attack surface discovery, port auditing, and network vulnerability assessments leveraging Kali Linux, Nmap, Gobuster, SSLScan, Wireshark, and custom Python/Bash scripts.',
      tools: ['Kali Linux', 'Nmap', 'Gobuster', 'SSLScan', 'Wireshark', 'Metasploit'],
    },
    {
      num: '03',
      title: 'API Security & Advanced OWASP Defense',
      tag: 'Zero-Trust Architecture',
      icon: Lock,
      desc: 'Rigorous assessments of REST and GraphQL APIs, Broken Object Level Authorization (BOLA) testing, JWT token forensics, WAF evasion analysis, and designing Zero-Trust architectures.',
      tools: ['API Security Testing', 'WAF Evasion Analysis', 'JWT Forensics', 'Zero-Trust Web'],
    },
    {
      num: '04',
      title: 'Secure Platform Engineering & Hardening',
      tag: 'Etarnity Innovation',
      icon: Server,
      desc: 'Conducting comprehensive security audits and hardening production full-stack systems from source to cloud deployment across PHP, React, Next.js, Node.js, Docker, and Cloudflare.',
      tools: ['Next.js Hardening', 'PHP / Node.js Audits', 'Docker Containers', 'Cloudflare WAF'],
    },
  ];

  return (
    <section id="focus" className="py-20 md:py-24 bg-[#09090b] border-t border-zinc-800/80 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 mb-3">
            <ShieldCheck className="w-4 h-4 text-zinc-400" />
            <span>Core specialization</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
            Focus areas and current activity
          </h2>
          <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
            Bridging adversarial offensive penetration testing with resilient software architecture at Etarnity Global Innovation.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {focusAreas.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-zinc-900/40 border border-zinc-800 p-6 sm:p-7 flex flex-col justify-between hover:border-zinc-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs text-zinc-500 font-medium">
                      {item.num}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium">
                      {item.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-medium text-zinc-100 tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Tools Chips */}
                <div className="flex flex-wrap gap-2 pt-5 mt-5 border-t border-zinc-800/60 text-xs">
                  {item.tools.map((t) => (
                    <span 
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono text-[11px]"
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
