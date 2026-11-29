'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  Terminal, 
  Lock
} from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Projects() {
  const projects = [
    {
      title: 'Automated Cloud Reconnaissance Engine',
      category: 'OPEN SOURCE TOOLING',
      severity: 'CRITICAL',
      badgeColor: 'border-red-500/30 text-red-400 bg-red-950/20',
      description: 'Engineered a concurrent Go/Python security tool discovering unauthenticated AWS S3 buckets, exposed Azure Blob containers, and unpatched Kubernetes dashboard APIs with automated MITRE ATT&CK tagging.',
      impact: 'Adopted across security teams to reduce external attack surface reconnaissance time by 75%.',
      technologies: ['Golang', 'Python', 'AWS SDK', 'Docker', 'MITRE ATT&CK', 'Kali Linux'],
      github: 'https://github.com/hasibcybersec',
    },
    {
      title: 'Fintech Core Banking API Penetration Test',
      category: 'COMMERCIAL VAPT ENGAGEMENT',
      severity: 'HIGH SEVERITY',
      badgeColor: 'border-amber-500/30 text-amber-400 bg-amber-950/20',
      description: 'Conducted rigorous white-box and grey-box assessments on microservices. Discovered critical Broken Object Level Authorization (BOLA) enabling unauthorized transactions and JWT token forging.',
      impact: 'Eliminated catastrophic financial exposure prior to production regulatory go-live audit.',
      technologies: ['Burp Suite Pro', 'Postman', 'OAuth2', 'JWT Forensics', 'Python Scripts'],
      github: 'https://github.com/hasibcybersec',
    },
    {
      title: 'Active Directory Forest Breach & Hardening Lab',
      category: 'RED TEAM RESEARCH',
      severity: 'CRITICAL',
      badgeColor: 'border-red-500/30 text-red-400 bg-red-950/20',
      description: 'Architected and documented a multi-forest hybrid Active Directory test environment replicating enterprise misconfigurations (Kerberoasting, AS-REP Roasting, DCSync, and ACL abuse).',
      impact: 'Produced a comprehensive 40-page hardening guide and audit script for sysadmins.',
      technologies: ['BloodHound', 'Mimikatz', 'PowerView', 'Impacket', 'Windows Server 2022'],
      github: 'https://github.com/hasibcybersec',
    },
    {
      title: 'Custom EDR Evasion Loader (C / WinAPI)',
      category: 'MALWARE RESEARCH',
      severity: 'R&D',
      badgeColor: 'border-purple-500/30 text-purple-400 bg-purple-950/20',
      description: 'Researched modern Endpoint Detection & Response (EDR) memory hooks. Implemented direct system calls (Syswhispers3), AMSI/ETW memory patching, and AES-256 payload decryption.',
      impact: 'Demonstrated defensive bypass vectors to enhance corporate blue-team SIEM detection rules.',
      technologies: ['C / C++', 'Windows Internals', 'Direct Syscalls', 'Ghidra', 'x64dbg'],
      github: 'https://github.com/hasibcybersec',
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 bg-[#02050f] relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
              <ShieldAlert className="w-4 h-4" />
              <span>SECURITY RESEARCH</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
              Featured Security Projects
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl leading-relaxed">
              Real-world attack simulations, defensive tooling, and responsible disclosures.
            </p>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-slate-500">
            CONFIDENTIAL DATA REDACTED
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl bg-white/[0.02] border border-white/5 p-6 sm:p-7 flex flex-col justify-between hover:border-cyan-500/40 hover:bg-white/[0.03] transition-all group shadow-sm hover:shadow-[0_0_25px_rgba(0,229,255,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-xs font-mono text-cyan-400 font-semibold tracking-wider">
                    {proj.category}
                  </span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${proj.badgeColor}`}>
                    {proj.severity}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold font-mono text-white group-hover:text-cyan-300 transition-colors mb-2.5">
                  {proj.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {proj.description}
                </p>

                <div className="p-3 rounded-xl bg-black/60 border border-white/5 mb-5 font-mono text-xs">
                  <div className="text-[10px] text-slate-500 uppercase">MEASURABLE IMPACT:</div>
                  <div className="text-emerald-400 mt-0.5">
                    {proj.impact}
                  </div>
                </div>
              </div>

              <div>
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px] pt-4 border-t border-white/5">
                  {proj.technologies.map((t) => (
                    <span 
                      key={t}
                      className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/5 text-slate-400"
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
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub Profile</span>
                  </a>
                  <a
                    href="#terminal"
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Run In Terminal</span>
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
