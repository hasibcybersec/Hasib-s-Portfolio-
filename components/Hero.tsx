'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Terminal as TerminalIcon, 
  Download, 
  Radio, 
  Lock, 
  Award, 
  ExternalLink,
  ChevronRight,
  ShieldAlert,
  MapPin,
  Building,
  Mail,
  Phone,
  Bug,
  Code2,
  Server
} from 'lucide-react';
import GithubIcon from './GithubIcon';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [imgSrc, setImgSrc] = useState('/profile.jpg');

  const stats = [
    { label: 'Security Engagements', value: '150+', desc: 'Audits & Pentests' },
    { label: 'Vulnerabilities Identified', value: '250+', desc: 'OWASP Top 10 & API Flaws' },
    { label: 'Infrastructure Uptime', value: '99.9%', desc: 'Hardened Deployments' },
    { label: 'TryHackMe & HTB', value: 'Top 1%', desc: 'Offensive Security Labs' },
  ];

  const focusPoints = [
    {
      icon: ShieldCheck,
      title: 'Web App Pentesting',
      desc: 'OWASP Top 10, XSS, SQLi, CSRF, SSRF & Auth flaws with Burp Suite, OWASP ZAP & ffuf',
    },
    {
      icon: Server,
      title: 'Kali Linux Recon',
      desc: 'Nmap, Gobuster, SSLScan, Wireshark, Metasploit & custom Python/Bash automation',
    },
    {
      icon: Code2,
      title: 'Full-Stack Hardening',
      desc: 'Hardening React, Next.js, PHP, Node.js, Docker & Cloudflare zero-trust systems',
    },
  ];

  return (
    <section id="about" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      
      {/* Subtle Grid & Atmosphere */}
      <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[550px] pointer-events-none rounded-full blur-[160px] opacity-20"
        style={{ background: 'radial-gradient(circle, #00e5ff 0%, #0369a1 40%, transparent 80%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main Grid: Info (Left) + Personal Profile Picture Frame (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Clean, Impactful Security Specialist Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Available for Security Audits & Consulting</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/50 text-xs font-mono text-slate-300">
                <Building className="w-3.5 h-3.5 text-cyan-400" />
                <span>Etarnity Global Innovation</span>
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-slate-400 uppercase">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Khulna, Bangladesh • Ethical Hacker & AppSec</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-mono tracking-tight leading-tight">
                HASIB <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">HOSSAIN</span>
              </h1>
              <p className="text-cyan-400 font-mono text-sm sm:text-base font-semibold">
                Cybersecurity & Web Security Specialist | Ethical Hacker
              </p>
            </div>

            {/* Concise Bio */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-sans">
              I specialize in <span className="text-cyan-300 font-medium">web application penetration testing</span>, 
              <span className="text-cyan-300 font-medium"> OWASP Top 10 vulnerability assessment</span>, 
              <span className="text-cyan-300 font-medium"> SSL/TLS & API auditing</span>, and 
              <span className="text-cyan-300 font-medium"> Kali Linux reconnaissance & exploitation</span>. 
              Alongside Python & Bash security automation, I harden resilient full-stack systems from code to cloud deployment.
            </p>

            {/* Focus Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {focusPoints.map((item) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={item.title}
                    className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition-all"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="font-mono font-bold text-xs text-white">{item.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
              <button
                type="button"
                onClick={onOpenResume}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold tracking-wider transition-all shadow-[0_0_20px_rgba(0,229,255,0.35)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD RESUME (CV)</span>
              </button>

              <a
                href="#projects"
                className="flex items-center gap-2 px-4 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 text-slate-200 tracking-wider transition-all cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 text-cyan-400" />
                <span>LIVE TOOLS</span>
              </a>

              <a
                href="#terminal"
                className="flex items-center gap-2 px-4 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 text-slate-200 tracking-wider transition-all cursor-pointer"
              >
                <TerminalIcon className="w-4 h-4 text-cyan-400" />
                <span>KALI TERMINAL</span>
              </a>

              <a
                href="https://github.com/hasibcybersec"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-cyan-300 transition-all cursor-pointer"
                title="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Direct Contact Snippets */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-slate-400">
              <a 
                href="mailto:hasib.cyber.etarnity@gmail.com"
                className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>hasib.cyber.etarnity@gmail.com</span>
              </a>
              <a 
                href="tel:+8801873510583"
                className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>+880 1873-510583</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: User Personal Profile Picture Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] group">
              
              {/* Outer Cyber Glow Ambient Light */}
              <div 
                className="absolute -inset-1 rounded-3xl opacity-30 group-hover:opacity-60 transition duration-700 blur-xl pointer-events-none"
                style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.6) 0%, rgba(2,132,199,0.3) 50%, rgba(16,185,129,0.4) 100%)' }}
              />

              {/* Main Photo Card Container */}
              <div className="relative rounded-2xl bg-[#060a14] border border-cyan-500/30 p-2 shadow-2xl overflow-hidden">
                
                {/* Photo Display Window */}
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center">
                  
                  {/* Personal Profile Picture */}
                  <img
                    src={imgSrc}
                    alt="Hasib Hossain - Cybersecurity Specialist"
                    onError={() => setImgSrc('/avatar.svg')}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95 contrast-105"
                  />

                  {/* High-tech Cyber Grid Overlay */}
                  <div className="absolute inset-0 scanlines opacity-20 pointer-events-none" />

                  {/* Corner Target Reticles */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-cyan-400" />
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-cyan-400" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-cyan-400" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-cyan-500/40 font-mono text-[10px] text-cyan-300 flex items-center gap-1.5 shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    <span>APPSEC // AUDITOR</span>
                  </div>

                  {/* Kali Linux Crest Watermark */}
                  <div className="absolute bottom-3 right-3 opacity-30 group-hover:opacity-70 transition-opacity">
                    <img 
                      src="/kali-dragon-white.png" 
                      alt="Kali Crest" 
                      className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]"
                    />
                  </div>
                </div>

                {/* Bottom Profile Caption Bar */}
                <div className="pt-3 px-2 pb-1 font-mono text-xs flex items-center justify-between">
                  <div>
                    <div className="text-white font-bold text-sm tracking-wide">
                      HASIB HOSSAIN
                    </div>
                    <div className="text-[11px] text-cyan-400/90 tracking-wider">
                      ETARNITY GLOBAL INNOVATION
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-semibold">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      VERIFIED PRO
                    </span>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>

        </div>

        {/* Clean Metrics Strip Below */}
        <div className="mt-14 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * idx }}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition-all group"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-200 group-hover:from-cyan-300 group-hover:to-white transition-all">
                {stat.value}
              </div>
              <div className="text-xs font-mono font-bold text-slate-200 mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
