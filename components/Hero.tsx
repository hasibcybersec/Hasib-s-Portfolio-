'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  Terminal as TerminalIcon, 
  FileText, 
  Download, 
  Radio, 
  Lock, 
  Cpu, 
  ChevronRight,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import GithubIcon from './GithubIcon';

interface HeroProps {
  onOpenResume: () => void;
}

const roles = [
  'SENIOR PENETRATION TESTER',
  'RED TEAM OPERATOR (ACTIVE DIRECTORY)',
  'WEB APP & API SECURITY AUDITOR',
  'CLOUD INFRASTRUCTURE HARDENING',
  'ZERO-DAY VULNERABILITY RESEARCHER',
];

export default function Hero({ onOpenResume }: HeroProps) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Smooth Typewriter Effect for Hero Headline
  useEffect(() => {
    const fullText = roles[currentRoleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
        if (displayedText === fullText) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 40 : typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex, typingSpeed]);

  const stats = [
    { label: 'SECURITY ASSESSMENTS', value: '150+', desc: 'Web Apps, APIs & Enterprise Networks' },
    { label: 'CVE & HIGH VULNERABILITIES', value: '45+', desc: 'Zero-Days & Responsible Disclosures' },
    { label: 'DEFENSE UPTIME', value: '99.9%', desc: 'Breach-Free Architecture' },
    { label: 'GLOBAL CTF RANKING', value: 'TOP 1%', desc: 'TryHackMe & HackTheBox Leaderboards' },
  ];

  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      
      {/* Background Cyber Glow & Dense Grid */}
      <div className="absolute inset-0 cyber-grid-dense opacity-20 pointer-events-none" />
      
      {/* Radial Backlight */}
      <div 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none rounded-full blur-[160px] opacity-20"
        style={{ background: 'radial-gradient(circle, #00e5ff 0%, #0369a1 40%, transparent 80%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Floating Pill: Security Status */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-950/90 border border-cyan-500/40 text-xs font-mono text-cyan-300 mb-6 shadow-[0_0_20px_rgba(0,229,255,0.2)]"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
          <span className="tracking-wider">SECURITY OPS ACTIVE // MANDATE: OFFENSIVE RESILIENCE</span>
        </motion.div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Hero Copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs sm:text-sm tracking-wider">
                <span>[ IDENTITY // HASIB.SEC ]</span>
                <span className="w-12 h-[1px] bg-cyan-500/50" />
                <span className="text-slate-400">ETHICAL HACKER & RESEARCHER</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white font-mono leading-tight">
                MD. <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">HASIB</span>
              </h1>

              {/* Dynamic Hand-Typing Subtitle */}
              <div className="h-10 sm:h-12 flex items-center font-mono text-lg sm:text-2xl font-bold text-slate-200">
                <span className="text-cyan-400 mr-2">&gt;</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                  {displayedText}
                </span>
                <span className="terminal-cursor text-cyan-400 ml-1 font-normal">|</span>
              </div>
            </div>

            <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed max-w-2xl font-sans">
              Dedicated to safeguarding high-value digital infrastructures by weaponizing offensive security knowledge before malicious adversaries strike. 
              Specializing in <span className="text-cyan-300 font-semibold">Web Application Pentesting (OWASP Top 10)</span>, 
              <span className="text-cyan-300 font-semibold"> Active Directory Forest Compromise</span>, 
              <span className="text-cyan-300 font-semibold"> Cloud Security Audits</span>, and 
              <span className="text-cyan-300 font-semibold"> Threat Modeling</span>.
            </p>

            {/* Certifications Badges Bar */}
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              {[
                { name: 'OSCP', desc: 'Offensive Security' },
                { name: 'CEH v12', desc: 'EC-Council' },
                { name: 'CompTIA Security+', desc: 'Infrastructure' },
                { name: 'eJPT', desc: 'Junior Pentester' },
                { name: 'CISSP Candidate', desc: 'Information Security' },
              ].map((cert) => (
                <div 
                  key={cert.name}
                  className="px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-all shadow-sm"
                >
                  <span className="font-bold text-cyan-400">{cert.name}</span>
                </div>
              ))}
            </div>

            {/* CTAs: Resume Download + Terminal + GitHub Profile */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              {/* Primary Resume Download Button */}
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-mono font-extrabold text-sm tracking-wider transition-all shadow-[0_0_25px_rgba(0,229,255,0.4)] hover:shadow-[0_0_35px_rgba(0,229,255,0.6)] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD RESUME (CV)</span>
              </button>

              {/* Terminal Launcher */}
              <a
                href="#terminal"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-slate-200 font-mono text-sm tracking-wider transition-all"
              >
                <TerminalIcon className="w-4 h-4 text-cyan-400" />
                <span>INTERACTIVE_SHELL</span>
              </a>

              {/* Direct GitHub Profile */}
              <a
                href="https://github.com/hasibcybersec"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-300 font-mono text-sm tracking-wider transition-all"
                title="Direct GitHub Profile"
              >
                <GithubIcon className="w-4 h-4 text-cyan-400" />
                <span className="hidden sm:inline">GITHUB</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Live Security Posture & Terminal Monitor */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-cyan-500/30 bg-[#060914] shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(0,229,255,0.12)] overflow-hidden font-mono text-xs border-glow-cyan">
              
              {/* Terminal Header */}
              <div className="bg-[#0b1122] px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-slate-300 font-bold text-[11px]">kali@hasib-sec: ~ (zsh)</span>
                </div>
                <div className="flex items-center gap-1.5 text-cyan-400 text-[10px]">
                  <Lock className="w-3 h-3" />
                  <span>ENC_SESSION</span>
                </div>
              </div>

              {/* Terminal Monitor Body */}
              <div className="p-5 space-y-3.5 text-slate-300 leading-relaxed min-h-[310px]">
                <div>
                  <span className="text-emerald-400 font-bold">┌──(kali㉿hasib-sec)-[~]</span><br />
                  <span className="text-emerald-400 font-bold">└─$</span>{' '}
                  <span className="text-cyan-300 font-semibold">nmap -sC -sV --script vuln target.enterprise</span>
                </div>

                <div className="text-slate-400 space-y-1 text-[11px] pl-3 border-l-2 border-cyan-500/40 bg-slate-950/60 p-2.5 rounded">
                  <p className="text-cyan-300 font-semibold">Nmap scan report for security.hasib.local (127.0.0.1)</p>
                  <p>Host is up (0.00012s latency).</p>
                  <div className="py-1 space-y-0.5">
                    <p className="text-slate-200 font-bold">PORT      STATE  SERVICE       STATUS</p>
                    <p className="text-emerald-400">22/tcp    open   ssh           OpenSSH 9.8p1 (Encrypted)</p>
                    <p className="text-emerald-400">443/tcp   open   ssl/https     TLS 1.3 Active</p>
                    <p className="text-emerald-400">3001/tcp  open   http-proxy    Next.js Turbopack [LIVE]</p>
                    <p className="text-emerald-400">4444/tcp  open   metasploit    Payload Handler [READY]</p>
                  </div>
                </div>

                <div>
                  <span className="text-emerald-400 font-bold">┌──(kali㉿hasib-sec)-[~]</span><br />
                  <span className="text-emerald-400 font-bold">└─$</span>{' '}
                  <span className="text-cyan-300 font-semibold">cat /etc/security_posture.conf</span>
                </div>

                <div className="p-3 rounded-lg bg-black/80 border border-slate-800 text-[11px] text-slate-300 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-400">SECURITY OPERATOR:</span>
                    <span className="text-cyan-400 font-bold">MD. HASIB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">ENGAGEMENT STATUS:</span>
                    <span className="text-emerald-400 font-bold">AVAILABLE FOR SECURITY AUDITS</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">CLEARANCE LEVEL:</span>
                    <span className="text-amber-400 font-bold">LEVEL 4 // RED TEAM OPS</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-slate-400 pt-1">
                  <span className="text-emerald-400 font-bold">└─$</span>
                  <span className="text-cyan-300">system_ready_for_dispatch</span>
                  <span className="terminal-cursor text-cyan-400 text-sm">█</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * idx }}
              className="p-5 rounded-2xl bg-gradient-to-b from-slate-900/80 to-[#050811] border border-slate-800/90 hover:border-cyan-500/50 transition-all group shadow-lg hover:shadow-[0_0_25px_rgba(0,229,255,0.12)]"
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-200 group-hover:from-cyan-300 group-hover:to-white transition-all">
                {stat.value}
              </div>
              <div className="text-xs font-mono font-bold text-slate-200 mt-2">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400 font-mono mt-1">
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
