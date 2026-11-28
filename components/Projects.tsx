'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  ExternalLink, 
  FileCode, 
  Terminal, 
  Lock, 
  GitBranch, 
  AlertTriangle 
} from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Automated Red-Team Cloud Reconnaissance Engine',
      category: 'OPEN_SOURCE // TOOLING',
      severity: 'CRITICAL',
      badgeColor: 'border-red-500/40 text-red-400 bg-red-950/30',
      description: 'Engineered a concurrent Go/Python security tool capable of discovering unauthenticated AWS S3 buckets, exposed Azure Blob storage, and unpatched Kubernetes dashboard APIs with MITRE ATT&CK tagging.',
      impact: 'Adopted across multiple security teams to decrease external attack surface discovery time by 75%.',
      technologies: ['Golang', 'Python', 'AWS SDK', 'Docker', 'MITRE ATT&CK', 'Kali Linux'],
      github: 'https://github.com/hasibcybersec/Hasib-s-Portfolio-',
      demo: '#',
    },
    {
      title: 'Enterprise Fintech Core Banking API Penetration Test',
      category: 'COMMERCIAL ENGAGEMENT // VAPT',
      severity: 'HIGH SEVERITY',
      badgeColor: 'border-amber-500/40 text-amber-400 bg-amber-950/30',
      description: 'Performed thorough white-box & grey-box assessment of banking transaction microservices. Uncovered critical BOLA (Broken Object Level Authorization) enabling unauthorized balance transfers and JWT secret key brute-forcing.',
      impact: 'Eliminated catastrophic financial exposure prior to production regulatory go-live audit.',
      technologies: ['Burp Suite Pro', 'Postman', 'OAuth2', 'JWT Forensics', 'Python Scripts'],
      github: 'https://github.com/hasibcybersec/Hasib-s-Portfolio-',
      demo: '#',
    },
    {
      title: 'Active Directory Forest Breach & Privilege Escalation Lab',
      category: 'SECURITY RESEARCH // AD',
      severity: 'CRITICAL',
      badgeColor: 'border-red-500/40 text-red-400 bg-red-950/30',
      description: 'Architected and documented a multi-forest hybrid Active Directory test environment replicating realistic enterprise misconfigurations (Kerberoasting, AS-REP Roasting, DCSync, and ACL abuse).',
      impact: 'Produced a comprehensive 40-page hardening guide and audit script for sysadmins.',
      technologies: ['BloodHound', 'Mimikatz', 'PowerView', 'Impacket', 'Windows Server 2022'],
      github: 'https://github.com/hasibcybersec/Hasib-s-Portfolio-',
      demo: '#',
    },
    {
      title: 'Custom EDR Evasion & Shellcode Loader (C/WinAPI)',
      category: 'MALWARE RESEARCH // OFFENSIVE',
      severity: 'R&D',
      badgeColor: 'border-purple-500/40 text-purple-400 bg-purple-950/30',
      description: 'Researched modern Endpoint Detection & Response (EDR) memory scanning hooks. Implemented direct system calls (Syswhispers3), AMSI/ETW memory patching, and AES-256 payload decryption.',
      impact: 'Demonstrated defensive bypass vulnerabilities to enhance corporate blue-team SIEM detection rules.',
      technologies: ['C / C++', 'Windows Internals', 'Direct Syscalls', 'Ghidra', 'x64dbg'],
      github: 'https://github.com/hasibcybersec/Hasib-s-Portfolio-',
      demo: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 bg-[#02040a] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
              <ShieldAlert className="w-4 h-4" />
              <span>// RECENT RESEARCH & ENGAGEMENTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
              SECURITY PROJECTS & CASE STUDIES
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl font-mono">
              Real-world attack simulations, defensive tooling, and responsible disclosure findings.
            </p>
          </div>

          <div className="mt-4 md:mt-0">
            <span className="font-mono text-xs text-slate-500">
              CONFIDENTIAL DATA REDACTED ACCORDING TO NDA PROTOCOLS
            </span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-lg bg-[#070b14] border border-slate-800 p-6 flex flex-col justify-between hover:border-cyan-500/40 transition-all group shadow-xl hover:shadow-[0_0_25px_rgba(0,229,255,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono text-cyan-400 font-semibold tracking-wider">
                    {proj.category}
                  </span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${proj.badgeColor}`}>
                    {proj.severity}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-mono text-white group-hover:text-cyan-300 transition-colors mb-3">
                  {proj.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {proj.description}
                </p>

                <div className="p-3 rounded bg-slate-950 border border-slate-800/80 mb-5">
                  <div className="text-[10px] font-mono text-slate-500 uppercase">MEASURABLE IMPACT:</div>
                  <div className="text-xs font-mono text-emerald-400 mt-0.5">
                    {proj.impact}
                  </div>
                </div>
              </div>

              <div>
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px] pt-4 border-t border-slate-800">
                  {proj.technologies.map((t) => (
                    <span 
                      key={t}
                      className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-5 flex items-center gap-4 text-xs font-mono">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>VIEW_REPOSITORY</span>
                  </a>
                  <a
                    href="#terminal"
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>RUN_IN_TERMINAL</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
