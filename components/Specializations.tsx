'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Flame, 
  Cloud, 
  TerminalSquare, 
  SearchAlert,
  ServerCrash,
  LockKeyhole
} from 'lucide-react';

export default function Specializations() {
  const domains = [
    {
      title: 'Web Application Pentesting',
      tag: 'OWASP TOP 10',
      icon: TerminalSquare,
      desc: 'Identification and exploitation of critical vulnerabilities (SQLi, SSRF, IDOR, Broken Authentication, RCE) across modern web platforms and REST/GraphQL APIs.',
      skills: ['OWASP Top 10', 'Burp Suite Pro', 'API Security', 'BOLA / IDOR Testing', 'JWT Forensics'],
    },
    {
      title: 'Red Teaming & Adversary Simulation',
      tag: 'ACTIVE DIRECTORY',
      icon: Flame,
      desc: 'Simulating sophisticated threat actors against Active Directory domains, executing stealth lateral movement, Kerberoasting, and privilege escalation.',
      skills: ['Active Directory Labs', 'Kerberoasting', 'BloodHound', 'Pass-the-Hash', 'LotL Tactics'],
    },
    {
      title: 'Cloud Security & DevSecOps',
      tag: 'AWS & KUBERNETES',
      icon: Cloud,
      desc: 'Hardening AWS, Azure, Docker, and Kubernetes infrastructures. Enforcing least-privilege IAM, zero trust policies, and automated CI/CD code scanning.',
      skills: ['AWS IAM Auditing', 'Container Security', 'Kubernetes RBAC', 'Trivy / Snyk', 'Terraform Hardening'],
    },
    {
      title: 'Vulnerability Assessment (VAPT)',
      tag: 'RISK MANAGEMENT',
      icon: SearchAlert,
      desc: 'End-to-end vulnerability management including automated scanning, deep manual validation, CVSS 3.1 scoring, and actionable executive remediation roadmaps.',
      skills: ['Nessus / OpenVAS', 'Qualys VAPT', 'CVSS Scoring', 'Executive Reporting', 'Remediation Roadmaps'],
    },
    {
      title: 'Incident Response & Threat Hunting',
      tag: 'DFIR & FORENSICS',
      icon: ServerCrash,
      desc: 'Rapid breach triage, malware traffic extraction, volatile memory forensics, and continuous telemetry monitoring using enterprise SIEM platforms.',
      skills: ['SIEM / Splunk / Wazuh', 'Memory Forensics', 'Log Correlation', 'MITRE ATT&CK', 'Root-Cause Analysis'],
    },
    {
      title: 'Cryptography & Zero Trust',
      tag: 'DEFENSE ARCHITECTURE',
      icon: LockKeyhole,
      desc: 'Reviewing data-in-transit and data-at-rest encryption. Implementation of mutual TLS (mTLS), PKI certificate lifecycles, and identity-aware proxies.',
      skills: ['AES-256 / RSA-4096', 'mTLS Enforcement', 'PKI & OpenSSL', 'Zero Trust Network Access', 'Hash Verification'],
    },
  ];

  return (
    <section id="specializations" className="py-20 md:py-28 bg-[#02050f] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>CORE EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
            Offensive & Defensive Domains
          </h2>
          <p className="text-slate-400 text-sm mt-2 leading-relaxed">
            Bridging adversarial offensive tactics with resilient enterprise security architecture.
          </p>
        </div>

        {/* Domains Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {domains.map((domain, idx) => {
            const Icon = domain.icon;
            return (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl bg-white/[0.02] border border-white/5 p-6 flex flex-col justify-between hover:border-cyan-500/40 hover:bg-white/[0.03] transition-all group shadow-sm hover:shadow-[0_0_25px_rgba(0,229,255,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl border border-white/10 bg-slate-900/90 flex items-center justify-center text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-400/50 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-400">
                      {domain.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-mono text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {domain.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {domain.desc}
                  </p>
                </div>

                {/* Skill tags */}
                <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {domain.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/5 text-slate-400 group-hover:text-slate-300 transition-colors"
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
