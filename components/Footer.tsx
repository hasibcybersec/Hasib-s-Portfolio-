'use client';

import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Building, ExternalLink } from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#010308] border-t border-white/5 py-10 font-mono text-xs text-slate-400 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-white/5">
          
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-cyan-500/40 bg-slate-900 flex items-center justify-center p-1">
              <img
                src="/kali-dragon-white.png"
                alt="Logo"
                className="w-5 h-5 object-contain"
              />
            </div>
            <div>
              <div className="text-white font-bold tracking-wider">
                HASIB HOSSAIN<span className="text-cyan-400">.SEC</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Cybersecurity & Web Security Specialist • Etarnity Global Innovation
              </p>
            </div>
          </div>

          {/* Socials & GitHub & Back to Top */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/hasibcybersec"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition-colors"
              title="Hasib's GitHub Profile"
            >
              <GithubIcon className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono">github.com/hasibcybersec</span>
            </a>

            <a
              href="mailto:hasib.cyber.etarnity@gmail.com"
              className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition-colors"
              title="Email Hasib"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer flex items-center gap-1"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4 text-cyan-400" />
            </button>
          </div>

        </div>

        {/* Legal Disclaimer & Status */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} Hasib Hossain. Ethical Hacker & Web Security Specialist at Etarnity Global Innovation (Khulna, BD).
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
            <span className="text-slate-400">DEFENSIVE STATUS: OPTIMAL // LIVE</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
