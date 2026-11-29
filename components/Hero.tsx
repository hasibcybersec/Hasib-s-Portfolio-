'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Download, 
  ArrowUpRight, 
  MapPin, 
  Building, 
  Copy, 
  Check, 
  ShieldCheck 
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
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#09090b]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Bio & Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            
            {/* Status */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Available for security engagements and audits</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="flex items-center gap-1.5 text-zinc-300">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                  Khulna, Bangladesh
                </span>
                <span className="text-zinc-600">•</span>
                <span className="flex items-center gap-1.5 text-zinc-300">
                  <Building className="w-3.5 h-3.5 text-zinc-400" />
                  Etarnity Global Innovation
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-zinc-100 leading-tight">
                Hasib Hossain
              </h1>

              <p className="text-base sm:text-lg font-normal text-zinc-300">
                Cybersecurity & Web Security Specialist, Ethical Hacker
              </p>
            </div>

            {/* Bio */}
            <div className="space-y-3 text-zinc-400 text-sm sm:text-base leading-relaxed">
              <p>
                I specialize in <span className="text-zinc-200 font-medium">web application penetration testing</span>, 
                <span className="text-zinc-200 font-medium"> OWASP Top 10 vulnerability assessment</span>, 
                <span className="text-zinc-200 font-medium"> SSL/TLS & API auditing</span>, and 
                <span className="text-zinc-200 font-medium"> Kali Linux reconnaissance & exploitation</span>.
              </p>
              <p className="text-sm text-zinc-400">
                Alongside Python & Bash security automation, I harden resilient full-stack systems from code to cloud 
                deployment (PHP, JavaScript/TypeScript, React, Next.js, Node.js, Docker, Cloudflare).
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Live projects</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
                title="Copy email to clipboard"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-medium">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Channels Row */}
            <div className="flex items-center gap-3 pt-4 border-t border-zinc-800/80 text-zinc-400">
              <span className="text-xs text-zinc-500">Connect</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/hasibcybersec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 hover:text-white transition-colors"
                  title="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/hasibcybersec/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 hover:text-white transition-colors"
                  title="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/hasibcybersec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 hover:text-white transition-colors"
                  title="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/hasibcybersec/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 hover:text-white transition-colors"
                  title="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com/hasibcybersec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 hover:text-white transition-colors"
                  title="X"
                >
                  <XTwitterIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right: Clean Studio Portrait Framing */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[370px]">
              
              <div className="rounded-2xl bg-zinc-900/40 border border-zinc-800 p-2 overflow-hidden">
                <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-zinc-900 relative">
                  <img
                    src={imgSrc}
                    alt="Hasib Hossain"
                    onError={() => setImgSrc('/avatar.svg')}
                    className="w-full h-full object-cover object-center select-none"
                  />
                </div>

                {/* Bottom Metadata Bar */}
                <div className="pt-3 px-2 pb-1 flex items-center justify-between">
                  <div>
                    <div className="text-zinc-100 font-medium text-sm">
                      Hasib Hossain
                    </div>
                    <div className="text-xs text-zinc-400">
                      Etarnity Global Innovation
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-900 border border-zinc-800 text-zinc-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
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
