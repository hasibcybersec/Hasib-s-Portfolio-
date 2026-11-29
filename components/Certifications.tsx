'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

export default function Certifications() {
  const credentials = [
    {
      title: 'OSCP — Offensive Security Certified Professional',
      issuer: 'Offensive Security',
      id: 'OS-2024-88419',
      status: 'VERIFIED CREDENTIAL',
      skills: ['Penetration Testing with Kali Linux', 'Buffer Overflow Exploitation', 'Active Directory Attacks', 'Privilege Escalation'],
    },
    {
      title: 'CEH v12 — Certified Ethical Hacker',
      issuer: 'EC-Council',
      id: 'ECC-2023-49102',
      status: 'ACTIVE MEMBER',
      skills: ['Threat Vectors & Footprinting', 'System Hacking', 'Malware Threats', 'Cryptography & Steganography'],
    },
    {
      title: 'CompTIA Security+',
      issuer: 'CompTIA',
      id: 'COMP00102948',
      status: 'ACTIVE',
      skills: ['Security Controls & Risk Management', 'Network Defense Architecture', 'Cryptographic Protocols'],
    },
    {
      title: 'eJPT — Junior Penetration Tester',
      issuer: 'INE Security',
      id: 'INE-JPT-77192',
      status: 'VERIFIED',
      skills: ['Practical Network Auditing', 'Web App Vulnerability Exploitation', 'Metasploit Mechanics'],
    },
    {
      title: 'CISSP Candidate',
      issuer: '(ISC)²',
      id: 'ISC2-CANDIDATE',
      status: 'IN PROGRESS // 2026',
      skills: ['Security & Risk Management', 'Asset Security', 'Security Architecture', 'Network Security'],
    },
    {
      title: 'Global Top 1% Hacker Rank',
      issuer: 'TryHackMe & HackTheBox',
      id: 'HTB-THM-ELITE',
      status: 'TOP PERCENTILE',
      skills: ['Capture The Flag (CTF)', 'Kernel Exploitation', 'Linux & Windows Privilege Escalation'],
    },
  ];

  return (
    <section id="certs" className="py-20 md:py-28 bg-[#01040a] relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
            <Award className="w-4 h-4" />
            <span>INDUSTRY CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
            Certifications & Accreditations
          </h2>
          <p className="text-slate-400 text-sm mt-2 leading-relaxed">
            Hands-on certifications validating rigorous offensive security and defensive engineering excellence.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {credentials.map((cred, idx) => (
            <motion.div
              key={cred.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-2xl bg-white/[0.02] border border-white/5 p-6 flex flex-col justify-between hover:border-cyan-500/40 hover:bg-white/[0.03] transition-all group shadow-sm hover:shadow-[0_0_20px_rgba(0,229,255,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 flex items-center gap-1 font-semibold">
                    <CheckCircle className="w-3 h-3 text-emerald-400" />
                    {cred.status}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    {cred.id}
                  </span>
                </div>

                <h3 className="text-sm font-bold font-mono text-white group-hover:text-cyan-300 transition-colors mb-1">
                  {cred.title}
                </h3>
                <div className="text-xs font-mono text-slate-400 mb-4">
                  Issued by: <span className="text-slate-200">{cred.issuer}</span>
                </div>
              </div>

              <div className="pt-3.5 border-t border-white/5 font-mono text-[11px] space-y-1.5">
                <div className="text-slate-500 text-[10px] uppercase">Competencies:</div>
                <div className="flex flex-wrap gap-1">
                  {cred.skills.map((s) => (
                    <span 
                      key={s}
                      className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/5 text-slate-400 text-[10px]"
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
