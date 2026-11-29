'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Download, 
  ArrowUpRight, 
  MapPin, 
  Building, 
  Mail, 
  Phone,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import GithubIcon from './GithubIcon';
import { 
  LinkedInIcon, 
  FacebookIcon, 
  InstagramIcon, 
  XTwitterIcon 
} from './SocialIcons';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [imgSrc, setImgSrc] = useState('/profile.jpg');

  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#000000]">
      
      {/* Refined subtle ambient glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] pointer-events-none rounded-full blur-[140px] opacity-15"
        style={{ background: 'radial-gradient(circle, #38bdf8 0%, #0284c7 40%, transparent 80%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main 2-column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Clean, Authentic, Impactful Bio */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status Indicator */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Security Engagements & Audits</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>Khulna, Bangladesh</span>
                <span className="text-zinc-600">•</span>
                <Building className="w-3.5 h-3.5 text-sky-400" />
                <span>Etarnity Global Innovation</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500">Hasib Hossain</span>
              </h1>

              <p className="text-lg sm:text-xl font-medium text-zinc-300">
                Cybersecurity & Web Security Specialist • Ethical Hacker
              </p>
            </div>

            {/* Real Authentic Bio */}
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
              I specialize in web application penetration testing, OWASP Top 10 vulnerability assessment, 
              SSL/TLS & API security auditing, and Kali Linux reconnaissance & exploitation — alongside 
              Python & Bash security automation and hardening secure full-stack web systems (PHP, JavaScript/TypeScript, React, Next.js, Node.js, Docker, Cloudflare).
            </p>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">
              My mission is uncovering critical security vulnerabilities before adversaries do and building 
              resilient digital infrastructure from source code to production deployment.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-sm transition-all shadow-md cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-200 text-sm font-medium transition-all cursor-pointer"
              >
                <span>Live Projects</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800/80 text-zinc-300 text-sm font-medium transition-all cursor-pointer"
              >
                <span>Contact</span>
              </a>
            </div>

            {/* Direct Social Links */}
            <div className="flex items-center gap-3 pt-4 border-t border-zinc-800/80 text-zinc-400">
              <span className="text-xs text-zinc-500 font-mono">CONNECT:</span>
              <a
                href="https://github.com/hasibcybersec"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-zinc-900 hover:text-white transition-colors"
                title="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/hasibcybersec/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-zinc-900 hover:text-sky-400 transition-colors"
                title="LinkedIn Profile"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/hasibcybersec"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-zinc-900 hover:text-blue-400 transition-colors"
                title="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/hasibcybersec/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-zinc-900 hover:text-pink-400 transition-colors"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/hasibcybersec"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-zinc-900 hover:text-white transition-colors"
                title="X (Twitter)"
              >
                <XTwitterIcon className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right: Clean, Natural, High-Resolution Profile Photo (NO weird hover zoom/jump) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[370px]">
              
              {/* Outer clean frame */}
              <div className="rounded-2xl bg-zinc-950 border border-zinc-800/90 p-2 shadow-2xl overflow-hidden">
                <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-zinc-900 relative">
                  <img
                    src={imgSrc}
                    alt="Hasib Hossain - Cybersecurity Specialist"
                    onError={() => setImgSrc('/avatar.svg')}
                    className="w-full h-full object-cover object-center select-none"
                  />
                </div>

                {/* Subtle caption footer under photo */}
                <div className="pt-3 px-2 pb-1 flex items-center justify-between">
                  <div>
                    <div className="text-white font-semibold text-sm tracking-wide">
                      Hasib Hossain
                    </div>
                    <div className="text-xs text-zinc-400">
                      Etarnity Global Innovation
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-950/80 border border-emerald-800/50 text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
