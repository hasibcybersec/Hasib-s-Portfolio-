'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Download, 
  ArrowUpRight, 
  MapPin, 
  Building, 
  Mail, 
  Copy, 
  Check, 
  ShieldCheck, 
  Sparkles,
  Lock,
  Terminal,
  ExternalLink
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
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hasib.cyber.etarnity@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      
      {/* Subtle ambient lighting */}
      <div 
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[750px] h-[450px] pointer-events-none rounded-full blur-[150px] opacity-20"
        style={{ background: 'radial-gradient(circle, #38bdf8 0%, #0369a1 40%, transparent 80%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main 2-column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Authentic Bio & Action Suite */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-300 backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-medium">Available for Security Engagements & Audits</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-wider text-zinc-400 uppercase">
                <span className="flex items-center gap-1.5 text-sky-400 font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  Khulna, Bangladesh
                </span>
                <span className="text-zinc-600">•</span>
                <span className="flex items-center gap-1.5 text-zinc-300">
                  <Building className="w-3.5 h-3.5 text-sky-400" />
                  Etarnity Global Innovation
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                Hi, I&apos;m <span className="bg-gradient-to-r from-white via-zinc-200 to-sky-400 bg-clip-text text-transparent">Hasib Hossain</span>
              </h1>

              <p className="text-base sm:text-lg font-medium text-zinc-300">
                Cybersecurity & Web Security Specialist • Ethical Hacker
              </p>
            </div>

            {/* Narrative Bio */}
            <div className="space-y-3 text-zinc-400 text-sm sm:text-base leading-relaxed">
              <p>
                I specialize in <span className="text-zinc-200 font-medium">web application penetration testing</span>, 
                <span className="text-zinc-200 font-medium"> OWASP Top 10 vulnerability assessment</span>, 
                <span className="text-zinc-200 font-medium"> SSL/TLS & API auditing</span>, and 
                <span className="text-zinc-200 font-medium"> Kali Linux reconnaissance & exploitation</span>.
              </p>
              <p className="text-sm text-zinc-400">
                Alongside Python & Bash security automation, I harden resilient full-stack systems from code to cloud 
                deployment (PHP, JavaScript/TypeScript, React, Next.js, Node.js, Docker, Cloudflare) with a zero-trust mindset.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="animate-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-sm transition-all shadow-lg hover:shadow-xl cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-200 text-sm font-medium transition-all cursor-pointer shadow-sm"
              >
                <span>Live Projects</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </a>

              {/* Quick Copy Email Button */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-mono transition-all cursor-pointer"
                title="Copy email to clipboard"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Channels Row */}
            <div className="flex items-center gap-3 pt-4 border-t border-zinc-800/80 text-zinc-400">
              <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider">Connect:</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/hasibcybersec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 hover:text-white transition-all shadow-sm"
                  title="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/hasibcybersec/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 hover:text-sky-400 transition-all shadow-sm"
                  title="LinkedIn Profile"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/hasibcybersec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 hover:text-blue-400 transition-all shadow-sm"
                  title="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/hasibcybersec/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 hover:text-pink-400 transition-all shadow-sm"
                  title="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com/hasibcybersec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 hover:text-white transition-all shadow-sm"
                  title="X (Twitter)"
                >
                  <XTwitterIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right: Studio Portrait Framing (Clean, Zero Jitter, Refined Frame) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[370px]">
              
              {/* Outer Elegant Studio Card */}
              <div className="rounded-3xl bg-zinc-950 border border-zinc-800/90 p-2.5 shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden">
                <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-zinc-900 relative">
                  <img
                    src={imgSrc}
                    alt="Hasib Hossain - Cybersecurity Specialist"
                    onError={() => setImgSrc('/avatar.svg')}
                    className="w-full h-full object-cover object-center select-none"
                  />

                  {/* Top Subtle Verified Badge */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white flex items-center gap-1.5 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Ethical Hacker</span>
                  </div>
                </div>

                {/* Bottom Metadata Bar */}
                <div className="pt-3.5 px-3 pb-1 flex items-center justify-between">
                  <div>
                    <div className="text-white font-semibold text-sm tracking-wide">
                      Hasib Hossain
                    </div>
                    <div className="text-xs text-zinc-400">
                      Etarnity Global Innovation
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-950/80 border border-emerald-800/50 text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Specialist
                  </span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
