'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  Terminal as TerminalIcon, 
  Lock, 
  Cpu, 
  ChevronRight, 
  FileCode, 
  Radio, 
  Eye,
  CheckCircle2
} from 'lucide-react';

export default function Hero() {
  const stats = [
    { label: 'SECURITY ASSESSMENTS', value: '150+', desc: 'Enterprises & Web Platforms' },
    { label: 'CVE & VULNERABILITIES', value: '45+', desc: 'Zero-Days & High Severities' },
    { label: 'DEFENSE UPTIME', value: '99.9%', desc: 'Incident-Free Infrastructure' },
    { label: 'CTF & GLOBAL RANK', value: 'TOP 1%', desc: 'HackTheBox & TryHackMe' },
  ];

  return (
    <section id="about" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden cyber-grid">
      {/* Background Radial Glow */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none rounded-full blur-[140px] opacity-20"
        style={{ background: 'radial-gradient(circle, #00e5ff 0%, #0369a1 50%, transparent 80%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Terminal Alert Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/40 text-xs font-mono text-cyan-300 mb-6 shadow-[0_0_15px_rgba(0,229,255,0.15)]"
        >
          <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>KALI OPERATING ENVIRONMENT ACTIVE // ACCESS LEVEL: RED_TEAM</span>
        </motion.div>

        {/* Main Grid: Info + Visual Kali Terminal Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Hero Copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-sm tracking-wider">
                <span>[ WHOAMI ]</span>
                <span className="w-12 h-[1px] bg-cyan-500/50" />
                <span>CYBERSECURITY SPECIALIST & ETHICAL HACKER</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white font-mono">
                MD. <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">HASIB</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 font-mono">
                Offensive Security Researcher & Penetration Tester
              </p>
            </div>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl">
              Dedicated to fortifying mission-critical infrastructure by thinking like an adversary. 
              Specializing in <span className="text-cyan-300 font-semibold">Web Application Pentesting</span>, 
              <span className="text-cyan-300 font-semibold"> Active Directory Exploitation</span>, 
              <span className="text-cyan-300 font-semibold"> Cloud Architecture Security</span>, and 
              <span className="text-cyan-300 font-semibold"> Red Teaming</span>. Protecting organizations 
              from sophisticated cyber threats before breach events occur.
            </p>

            {/* Certifications Pills */}
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              {['OSCP', 'CEH v12', 'CompTIA Security+', 'eJPT', 'CISSP Candidate'].map((cert) => (
                <span 
                  key={cert}
                  className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  {cert}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#terminal"
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold text-sm tracking-wider transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)]"
              >
                <TerminalIcon className="w-4 h-4" />
                <span>LAUNCH_KALI_SHELL</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-slate-200 font-mono text-sm tracking-wider transition-all"
              >
                <ShieldAlert className="w-4 h-4 text-cyan-400" />
                <span>EXPLOIT_RESEARCH</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Kali Linux Terminal Mock */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-lg border border-slate-800 bg-[#070b14] shadow-2xl overflow-hidden font-mono text-xs border-glow-cyan">
              
              {/* Terminal Window Header */}
              <div className="bg-[#0b1120] px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-slate-400 text-[11px]">kali@hasib-sec: ~ (zsh)</span>
                </div>
                <div className="flex items-center gap-1.5 text-cyan-400 text-[10px]">
                  <Lock className="w-3 h-3" />
                  <span>SSH_v2</span>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-4 space-y-3 text-slate-300 leading-relaxed min-h-[300px]">
                <div>
                  <span className="text-emerald-400 font-bold">┌──(kali㉿hasib-sec)-[~]</span><br />
                  <span className="text-emerald-400 font-bold">└─$</span>{' '}
                  <span className="text-cyan-300 font-semibold">nmap -sC -sV --script vuln 127.0.0.1</span>
                </div>

                <div className="text-slate-400 space-y-1 text-[11px] pl-2 border-l border-slate-800">
                  <p>Starting Nmap 7.94 ( https://nmap.org )</p>
                  <p className="text-cyan-400">Nmap scan report for security.hasib.local (127.0.0.1)</p>
                  <p>Host is up (0.00012s latency).</p>
                  <div className="py-1">
                    <p className="text-slate-300 font-semibold">PORT    STATE SERVICE       VERSION</p>
                    <p className="text-emerald-400">22/tcp  open  ssh           OpenSSH 9.8p1 (Encrypted)</p>
                    <p className="text-emerald-400">80/tcp  open  http          Next.js App Server 15.x</p>
                    <p className="text-emerald-400">443/tcp open  ssl/https     Cloudflare Edge TLSv1.3</p>
                    <p className="text-emerald-400">4444/tcp open metasploit   Metasploit Handler [LISTENING]</p>
                  </div>
                </div>

                <div>
                  <span className="text-emerald-400 font-bold">┌──(kali㉿hasib-sec)-[~]</span><br />
                  <span className="text-emerald-400 font-bold">└─$</span>{' '}
                  <span className="text-cyan-300 font-semibold">cat /etc/security_posture.conf</span>
                </div>

                <div className="p-2.5 rounded bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">SPECIALIST:</span>
                    <span className="text-cyan-400 font-bold">MD. HASIB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">STATUS:</span>
                    <span className="text-emerald-400">AVAILABLE FOR ENGAGEMENTS</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">SECURITY_CLEARANCE:</span>
                    <span className="text-amber-400">CONFIDENTIAL / LEVEL 4</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-slate-400">
                  <span className="text-emerald-400 font-bold">└─$</span>
                  <span className="terminal-cursor text-cyan-400 text-sm">█</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Bottom Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * idx }}
              className="p-4 rounded-lg bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 transition-all group"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-cyan-400 group-hover:text-cyan-300 transition-colors">
                {stat.value}
              </div>
              <div className="text-xs font-mono font-bold text-slate-200 mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
