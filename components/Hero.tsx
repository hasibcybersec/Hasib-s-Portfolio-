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
  ShieldAlert
} from 'lucide-react';
import GithubIcon from './GithubIcon';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  // Use user's profile image if placed in public/profile.jpg, fallback to avatar.svg
  const [imgSrc, setImgSrc] = useState('/profile.jpg');

  const stats = [
    { label: 'Security Audits', value: '150+', desc: 'Enterprises & Web Platforms' },
    { label: 'CVEs & Zero-Days', value: '45+', desc: 'Responsible Disclosures' },
    { label: 'Defense Reliability', value: '99.9%', desc: 'Breach-Free Architecture' },
    { label: 'Global CTF Rank', value: 'Top 1%', desc: 'TryHackMe & HackTheBox' },
  ];

  return (
    <section id="about" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      
      {/* Subtle Grid & Atmosphere */}
      <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] pointer-events-none rounded-full blur-[150px] opacity-20"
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
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Available for Security Engagements & Audits</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h2 className="text-sm font-mono tracking-widest text-slate-400 uppercase">
                Cybersecurity Specialist & Ethical Hacker
              </h2>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-mono tracking-tight leading-tight">
                MD. <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">HASIB</span>
              </h1>
            </div>

            {/* Concise Bio */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-sans">
              Safeguarding mission-critical systems through adversarial offensive simulation. 
              Specialized in <span className="text-cyan-300 font-medium">Web Application Pentesting (OWASP Top 10)</span>, 
              <span className="text-cyan-300 font-medium"> Active Directory Red Teaming</span>, and 
              <span className="text-cyan-300 font-medium"> Cloud Infrastructure Hardening</span>.
            </p>

            {/* Concise Credential Chips */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
              {['OSCP Certified', 'CEH v12', 'CompTIA Security+', 'eJPT', 'CISSP Candidate'].map((badge) => (
                <span 
                  key={badge}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2 font-mono text-xs">
              <button
                type="button"
                onClick={onOpenResume}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold tracking-wider transition-all shadow-[0_0_20px_rgba(0,229,255,0.35)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD RESUME (CV)</span>
              </button>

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
                    alt="Md. Hasib - Cybersecurity Specialist"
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
                    <span>RED_TEAM // OPERATOR</span>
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
                      MD. HASIB
                    </div>
                    <div className="text-[11px] text-cyan-400/90 tracking-wider">
                      OFFENSIVE SECURITY RESEARCHER
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-semibold">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      VERIFIED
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
