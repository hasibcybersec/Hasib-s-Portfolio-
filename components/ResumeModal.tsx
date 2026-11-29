'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, Shield, CheckCircle2, Mail, Phone, MapPin, Building, ExternalLink } from 'lucide-react';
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
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header Controls */}
          <div className="bg-zinc-900/90 px-6 py-4 border-b border-zinc-800 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-sky-400" />
              <span className="font-semibold text-sm text-white tracking-wide">
                Curriculum Vitae — Hasib Hossain
              </span>
            </div>

            <div className="flex items-center gap-2.5 text-xs">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Print / PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Content Container */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-zinc-300 text-sm">
            
            {/* Resume Header */}
            <div className="border-b border-zinc-800 pb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">
                  Hasib Hossain
                </h1>
                <p className="text-sky-400 font-medium text-sm mt-1">
                  Cybersecurity & Web Security Specialist • Ethical Hacker
                </p>
                <p className="text-xs text-zinc-400 mt-2 max-w-xl leading-relaxed">
                  Specialized in web application penetration testing, OWASP Top 10 vulnerability assessments, 
                  SSL/TLS & API security auditing, and Kali Linux reconnaissance & exploitation — alongside Python & Bash 
                  security automation and hardening secure full-stack web platforms at Etarnity Global Innovation.
                </p>
              </div>

              <div className="text-xs text-zinc-400 space-y-1.5 md:text-right border-t md:border-t-0 pt-3 md:pt-0 border-zinc-800 shrink-0">
                <div className="flex items-center md:justify-end gap-2">
                  <Mail className="w-3.5 h-3.5 text-sky-400" />
                  <a href="mailto:hasib.cyber.etarnity@gmail.com" className="text-zinc-300 hover:underline">
                    hasib.cyber.etarnity@gmail.com
                  </a>
                </div>
                <div className="flex items-center md:justify-end gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>+880 1873-510583</span>
                </div>
                <div className="flex items-center md:justify-end gap-2">
                  <GithubIcon className="w-3.5 h-3.5 text-zinc-400" />
                  <a href="https://github.com/hasibcybersec" target="_blank" rel="noreferrer" className="text-zinc-300 hover:underline">
                    github.com/hasibcybersec
                  </a>
                </div>
                <div className="flex items-center md:justify-end gap-2">
                  <Building className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Etarnity Global Innovation</span>
                </div>
                <div className="flex items-center md:justify-end gap-2">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Khulna, Bangladesh</span>
                </div>
              </div>
            </div>

            {/* Professional Experience */}
            <div>
              <h2 className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider mb-3">
                Professional Experience
              </h2>
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-semibold text-white text-sm">
                    Cybersecurity & Web Security Specialist / Ethical Hacker
                  </span>
                  <span className="text-xs font-mono text-zinc-400">CURRENT</span>
                </div>
                <p className="text-xs text-sky-400 mt-0.5">Etarnity Global Innovation • Khulna, Bangladesh</p>
                <ul className="text-xs text-zinc-300 mt-3 space-y-1.5 list-disc list-inside">
                  <li>Conducting web application security auditing, penetration testing, and OWASP Top 10 vulnerability assessments.</li>
                  <li>Performing SSL/TLS and REST/GraphQL API security auditing, finding authorization (BOLA) and injection vulnerabilities.</li>
                  <li>Automating network discovery and reconnaissance scans using Kali Linux, Nmap, Gobuster, and custom Python/Bash scripts.</li>
                  <li>Hardening full-stack web platforms (PHP, React, Next.js, Node.js, Docker, Cloudflare) from code to production deployment.</li>
                </ul>
              </div>
            </div>

            {/* Featured Projects */}
            <div>
              <h2 className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider mb-3">
                Featured Security Platforms
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                  <h3 className="text-white font-semibold text-sm">WebSec Shield Audit</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Live Website Security Scanner, CSP Analyzer, Header/CORS Auditor & DOM XSS Lab.
                  </p>
                  <p className="text-[11px] text-sky-400 mt-2 font-mono">
                    Live Demo: hasibcybersec.github.io/WebSec-Shield-Audit/
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                  <h3 className="text-white font-semibold text-sm">CyberSec Toolkit</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Client-Side Zero-Knowledge Password Entropy & Breach Analyzer (HIBP k-Anonymity) & Hash Lab.
                  </p>
                  <p className="text-[11px] text-sky-400 mt-2 font-mono">
                    Live Demo: hasibcybersec.github.io/CyberSec-Toolkit/
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Skills & Arsenal */}
            <div>
              <h2 className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider mb-3">
                Core Technical Skills
              </h2>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-semibold text-white">Web Security & AppSec: </span>
                  <span className="text-zinc-400">Burp Suite Pro, OWASP ZAP, OWASP Top 10, SQLmap, Nikto, Gobuster, ffuf, Dirb, WPScan, Commix, SSLScan, Wappalyzer, OpenSSL, Cloudflare WAF, Postman.</span>
                </div>
                <div>
                  <span className="font-semibold text-white">Kali Linux & Network: </span>
                  <span className="text-zinc-400">Kali Linux, Nmap, Metasploit, Wireshark, THC Hydra, John the Ripper, Aircrack-ng, Tor, TryHackMe, Hack The Box.</span>
                </div>
                <div>
                  <span className="font-semibold text-white">Languages & Fullstack: </span>
                  <span className="text-zinc-400">Python, Bash, PHP, JavaScript, TypeScript, C, C++, HTML5, CSS3, React, Next.js, Node.js, Tailwind CSS, MySQL, PostgreSQL, MongoDB, Docker, Nginx, Linux.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Modal Footer */}
          <div className="bg-zinc-900/80 px-6 py-3.5 border-t border-zinc-800 flex items-center justify-between">
            <span className="text-xs text-zinc-500">
              Hasib Hossain • Khulna, Bangladesh
            </span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-white text-zinc-950 font-semibold text-xs hover:bg-zinc-200 transition-colors"
            >
              Close
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
