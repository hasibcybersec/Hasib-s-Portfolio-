'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Flame, 
  Cloud, 
  TerminalSquare, 
  Binary, 
  SearchAlert,
  ServerCrash,
  LockKeyhole
} from 'lucide-react';

export default function Specializations() {
  const domains = [
    {
      title: 'Web Application Penetration Testing',
      code: 'DOM_01 // OWASP',
      icon: TerminalSquare,
      desc: 'Identification and exploitation of critical vulnerabilities (SQLi, XSS, SSRF, IDOR, Broken Authentication, RCE) across complex modern web apps and REST/GraphQL APIs.',
      skills: ['OWASP Top 10', 'Burp Suite Pro', 'API Security', 'BOLA / IDOR Testing', 'JWT Token Tampering'],
    },
    {
      title: 'Red Teaming & Adversary Simulation',
      code: 'DOM_02 // AD_OPS',
      icon: Flame,
      desc: 'Simulating sophisticated threat actors against Active Directory environments, executing stealth lateral movement, privilege escalation, and domain compromise.',
      skills: ['Active Directory Labs', 'Kerberoasting', 'BloodHound', 'Pass-the-Hash', 'Living off the Land (LotL)'],
    },
    {
      title: 'Cloud Security & DevSecOps',
      code: 'DOM_03 // CLOUD_SEC',
      icon: Cloud,
      desc: 'Hardening AWS, Azure, Docker, and Kubernetes infrastructures. Enforcing least privilege IAM, zero trust policies, and secure CI/CD pipeline code audits.',
      skills: ['AWS IAM Auditing', 'Container Security', 'Kubernetes RBAC', 'Trivy / Snyk', 'Terraform Hardening'],
    },
    {
      title: 'Vulnerability Assessment & VAPT',
      code: 'DOM_04 // VAPT_SYS',
      icon: SearchAlert,
      desc: 'End-to-end vulnerability management lifecycle including automated scanning, deep manual verification, CVSS 3.1 risk calculation, and executive reporting.',
      skills: ['Nessus / OpenVAS', 'Qualys VAPT', 'CVSS Scoring', 'Executive Reporting', 'Remediation Roadmaps'],
    },
    {
      title: 'Incident Response & Threat Hunting',
      code: 'DOM_05 // DFIR_IR',
      icon: ServerCrash,
      desc: 'Rapid triage of security breaches, malware analysis, memory forensics with Volatility, and continuous threat detection using SIEM platforms.',
      skills: ['SIEM / Splunk / Wazuh', 'Memory Forensics', 'Log Correlation', 'MITRE ATT&CK Mapping', 'Root-Cause Analysis'],
    },
    {
      title: 'Cryptography & Zero Trust Architecture',
      code: 'DOM_06 // CRYPTO_ZT',
      icon: LockKeyhole,
      desc: 'Cryptographic review of data in transit and at rest. Implementation of mutual TLS (mTLS), PKI certificate authority management, and identity-aware proxies.',
      skills: ['AES-256 / RSA-4096', 'mTLS Enforcement', 'PKI & OpenSSL', 'Zero Trust Network Access', 'Hash Verification'],
    },
  ];

  return (
    <section id="specializations" className="py-20 md:py-28 bg-[#030712] relative cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>// CORE DOMAINS OF EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
            OFFENSIVE & DEFENSIVE SPECIALIZATIONS
          </h2>
          <p className="text-slate-400 text-sm mt-3 font-mono">
            Bridging the gap between adversary offensive tactics (Red Team) and resilient architectural defense (Blue Team).
          </p>
        </div>

        {/* Domains Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((domain, idx) => {
            const Icon = domain.icon;
            return (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-lg bg-[#070b14]/90 border border-slate-800 p-6 flex flex-col justify-between hover:border-cyan-500/40 transition-all group hover:shadow-[0_0_25px_rgba(0,229,255,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded border border-slate-800 bg-slate-900/90 flex items-center justify-center text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-400 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] text-slate-500 tracking-wider">
                      {domain.code}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold font-mono text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {domain.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {domain.desc}
                  </p>
                </div>

                {/* Skill tags */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {domain.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded bg-slate-900/80 border border-slate-800 text-slate-300 group-hover:border-slate-700 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
