'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle, ExternalLink, ShieldCheck, FileCheck } from 'lucide-react';

export default function Certifications() {
  const credentials = [
    {
      title: 'OSCP — Offensive Security Certified Professional',
      issuer: 'Offensive Security',
      id: 'OS-2024-88419',
      status: 'VERIFIED CREDENTIAL',
      color: '#00e5ff',
      skills: ['Penetration Testing with Kali Linux', 'Buffer Overflow Exploitation', 'Active Directory Attacks', 'Privilege Escalation'],
    },
    {
      title: 'CEH v12 — Certified Ethical Hacker',
      issuer: 'EC-Council',
      id: 'ECC-2023-49102',
      status: 'ACTIVE MEMBER',
      color: '#10b981',
      skills: ['Threat Vectors & Footprinting', 'System Hacking', 'Malware Threats', 'Cryptography & Steganography'],
    },
    {
      title: 'CompTIA Security+',
      issuer: 'CompTIA',
      id: 'COMP00102948',
      status: 'ACTIVE',
      color: '#f59e0b',
      skills: ['Security Controls & Risk Management', 'Network Defense Architecture', 'Cryptographic Protocols'],
    },
    {
      title: 'eJPT — eLearnSecurity Junior Penetration Tester',
      issuer: 'INE Security',
      id: 'INE-JPT-77192',
      status: 'VERIFIED',
      color: '#8b5cf6',
      skills: ['Practical Network Auditing', 'Web App Vulnerability Exploitation', 'Metasploit Mechanics'],
    },
    {
      title: 'CISSP Candidate',
      issuer: '(ISC)²',
      id: 'ISC2-CANDIDATE',
      status: 'IN PROGRESS // 2026',
      color: '#0284c7',
      skills: ['Security & Risk Management', 'Asset Security', 'Security Architecture', 'Communication & Network Security'],
    },
  ];

  return (
    <section id="certs" className="py-20 md:py-28 bg-[#030712] relative cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
            <Award className="w-4 h-4" />
            <span>// CREDENTIALS & INDUSTRY VALIDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
            CERTIFICATIONS & ACCREDITATIONS
          </h2>
          <p className="text-slate-400 text-sm mt-2 font-mono">
            Rigorously evaluated certifications validating hands-on offensive security and defensive engineering excellence.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {credentials.map((cred, idx) => (
            <motion.div
              key={cred.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-lg bg-[#070b14] border border-slate-800 p-6 flex flex-col justify-between hover:border-cyan-500/40 transition-all group shadow-md"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-400 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-emerald-400" />
                    {cred.status}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    {cred.id}
                  </span>
                </div>

                <h3 className="text-base font-bold font-mono text-white group-hover:text-cyan-300 transition-colors mb-1">
                  {cred.title}
                </h3>
                <div className="text-xs font-mono text-slate-400 mb-4">
                  ISSUING BODY: <span className="text-slate-200">{cred.issuer}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 font-mono text-[11px] space-y-1.5">
                <div className="text-slate-500 text-[10px] uppercase">VERIFIED COMPETENCIES:</div>
                <div className="flex flex-wrap gap-1">
                  {cred.skills.map((s) => (
                    <span 
                      key={s}
                      className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 text-[10px]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
