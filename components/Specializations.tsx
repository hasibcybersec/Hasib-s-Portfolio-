'use client';

import React from 'react';
import { 
  ShieldCheck, 
  Terminal, 
  Lock, 
  Search, 
  Server, 
  Cpu, 
  Globe, 
  ArrowUpRight 
} from 'lucide-react';

export default function Specializations() {
  const focusAreas = [
    {
      title: 'Web Application Security & Pentesting',
      tag: 'OWASP TOP 10',
      desc: 'Discovering and remediating XSS, SQLi, CSRF, SSRF, and authentication flaws across modern web platforms using Burp Suite, OWASP ZAP, SQLmap, Nikto, and ffuf.',
      tools: ['Burp Suite Pro', 'OWASP ZAP', 'SQLmap', 'ffuf', 'Nikto'],
    },
    {
      title: 'Kali Linux & Network Reconnaissance',
      tag: 'OFFENSIVE RECON',
      desc: 'Automated network surface discovery, port auditing, and threat analysis leveraging Kali Linux, Nmap, Gobuster, SSLScan, Wireshark, and custom Python & Bash automation.',
      tools: ['Kali Linux', 'Nmap', 'Gobuster', 'SSLScan', 'Wireshark', 'Metasploit'],
    },
    {
      title: 'API Security & Advanced OWASP Defense',
      tag: 'ZERO-TRUST ARCHITECTURE',
      desc: 'Deep security assessments of REST/GraphQL APIs, BOLA/IDOR authorization validation, WAF evasion analysis, and designing resilient Zero-Trust web defenses.',
      tools: ['API Security Testing', 'WAF Evasion Analysis', 'JWT Forensics', 'Zero-Trust Web'],
    },
    {
      title: 'Secure Platform Engineering & Hardening',
      tag: 'ETARNITY INNOVATION',
      desc: 'Conducting web security audits and hardening production full-stack systems from source to cloud deployment across PHP, React, Next.js, Node.js, Docker, and Cloudflare.',
      tools: ['Next.js Hardening', 'PHP / Node.js Audits', 'Docker Containers', 'Cloudflare WAF'],
    },
  ];

  return (
    <section id="focus" className="py-20 md:py-28 bg-[#030712] border-t border-zinc-900 relative">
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

        {/* 2x2 Clean Modern Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {focusAreas.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-zinc-950/60 border border-zinc-800/80 p-7 flex flex-col justify-between hover:border-zinc-700 transition-all shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white tracking-tight">
                  {item.title}
                </h3>

                <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Tools Chips */}
              <div className="flex flex-wrap gap-1.5 pt-6 mt-4 border-t border-zinc-900 text-xs">
                {item.tools.map((t) => (
                  <span 
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-zinc-900/90 text-zinc-400 font-mono text-[11px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
