'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, Shield, Award, CheckCircle2, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import GithubIcon from './GithubIcon';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
        
        {/* Backdrop dismiss */}
        <div className="fixed inset-0" onClick={onClose} />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl bg-[#080d19] border border-cyan-500/30 rounded-xl shadow-[0_0_50px_rgba(0,229,255,0.2)] overflow-hidden z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header Controls */}
          <div className="bg-[#0b1222] px-5 py-3.5 border-b border-slate-800 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-cyan-400" />
              <span className="font-mono font-bold text-sm text-white tracking-wider">
                CURRICULUM VITAE // MD. HASIB
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800">
                VERIFIED CREDENTIALS
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden sm:inline">PRINT / PDF</span>
              </button>

              <a
                href="#contact"
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all shadow-[0_0_15px_rgba(0,229,255,0.4)]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>ENGAGE</span>
              </a>

              <button
                onClick={onClose}
                className="p-1.5 rounded bg-slate-900 border border-slate-700 hover:border-red-500 text-slate-400 hover:text-red-400 transition-colors cursor-pointer ml-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Content Container */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 font-sans text-slate-200">
            
            {/* Resume Header */}
            <div className="border-b border-slate-800 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white font-mono tracking-tight">
                  MD. HASIB
                </h1>
                <p className="text-cyan-400 font-mono text-sm font-semibold tracking-wider mt-1">
                  SENIOR CYBERSECURITY SPECIALIST & OFFENSIVE SECURITY ENGINEER
                </p>
                <p className="text-xs text-slate-400 mt-2 max-w-xl leading-relaxed">
                  Specialized in Web Application Penetration Testing, Active Directory Exploitation, Cloud Infrastructure Hardening, and Red Team Operations. Proven track record in identifying critical zero-days and safeguarding enterprise assets.
                </p>
              </div>

              <div className="text-xs font-mono text-slate-300 space-y-1.5 md:text-right border-t md:border-t-0 pt-3 md:pt-0 border-slate-800">
                <div className="flex items-center md:justify-end gap-2">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>hasib.cybersec@proton.me</span>
                </div>
                <div className="flex items-center md:justify-end gap-2">
                  <GithubIcon className="w-3.5 h-3.5 text-cyan-400" />
                  <a href="https://github.com/hasibcybersec" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">
                    github.com/hasibcybersec
                  </a>
                </div>
                <div className="flex items-center md:justify-end gap-2">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Global / Remote Operations</span>
                </div>
              </div>
            </div>

            {/* Core Certifications */}
            <div>
              <h2 className="text-sm font-mono font-bold text-cyan-400 tracking-wider uppercase mb-3 flex items-center gap-2">
                <Award className="w-4 h-4" />
                <span>Verified Certifications</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { name: 'OSCP — Offensive Security', sub: 'Offensive Security Certified Professional' },
                  { name: 'CEH v12 — EC-Council', sub: 'Certified Ethical Hacker' },
                  { name: 'CompTIA Security+', sub: 'Infrastructure & Threat Defense' },
                  { name: 'eJPT — INE Security', sub: 'Junior Penetration Tester' },
                  { name: 'CISSP Candidate', sub: '(ISC)² Information Security' },
                  { name: 'Top 1% Global CTF', sub: 'TryHackMe & HackTheBox' },
                ].map((cert) => (
                  <div key={cert.name} className="p-3 rounded bg-slate-900/80 border border-slate-800">
                    <div className="font-mono text-xs font-bold text-white flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{cert.name}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1 pl-5">
                      {cert.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Experience */}
            <div>
              <h2 className="text-sm font-mono font-bold text-cyan-400 tracking-wider uppercase mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Offensive Security Experience</span>
              </h2>
              <div className="space-y-4">
                <div className="p-4 rounded bg-slate-900/60 border border-slate-800/80">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-bold text-white text-sm font-mono">Lead Penetration Tester & Security Consultant</span>
                    <span className="font-mono text-xs text-cyan-400">2023 — PRESENT</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Enterprise Security & Threat Assessments</p>
                  <ul className="list-disc list-inside text-xs text-slate-300 mt-2 space-y-1">
                    <li>Led 150+ comprehensive grey-box and black-box penetration tests across banking, SaaS, and healthcare organizations.</li>
                    <li>Discovered and responsibly disclosed 45+ critical and high-severity vulnerabilities including SQLi, SSRF, BOLA, and RCE.</li>
                    <li>Executed realistic Active Directory red team campaigns compromising domain admin access and producing actionable defense roadmaps.</li>
                  </ul>
                </div>

                <div className="p-4 rounded bg-slate-900/60 border border-slate-800/80">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-bold text-white text-sm font-mono">Security Researcher & Bug Bounty Hunter</span>
                    <span className="font-mono text-xs text-cyan-400">2021 — 2023</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Independent Vulnerability Research</p>
                  <ul className="list-disc list-inside text-xs text-slate-300 mt-2 space-y-1">
                    <li>Ranked in top hacker percentiles on HackerOne and Bugcrowd programs for multinational platforms.</li>
                    <li>Engineered custom automation scripts in Python and Go for high-speed sub-domain enumeration and API parameter fuzzing.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Technical Skills & Arsenal */}
            <div>
              <h2 className="text-sm font-mono font-bold text-cyan-400 tracking-wider uppercase mb-3">
                // TECHNICAL ARSENAL & PROFICIENCIES
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 rounded bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <span className="text-slate-200 font-bold block">OFFENSIVE TOOLING:</span>
                  <p className="text-slate-400">
                    Burp Suite Professional, Metasploit, Nmap, BloodHound, Mimikatz, SQLmap, Hydra, Hashcat, Aircrack-ng, Wireshark, Ghidra.
                  </p>
                </div>
                <div className="p-3.5 rounded bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <span className="text-slate-200 font-bold block">DOMAINS & ARCHITECTURE:</span>
                  <p className="text-slate-400">
                    OWASP Top 10, Active Directory Security, AWS/Azure Cloud Auditing, Docker/K8s Hardening, Zero Trust, Incident Response, SIEM.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Footer Bar */}
          <div className="bg-[#0b1222] px-6 py-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>MD. HASIB // CONFIDENTIAL CV</span>
            <button
              onClick={handlePrint}
              className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>SAVE AS PDF</span>
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
