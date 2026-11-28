'use client';

import React from 'react';
import { Shield, Terminal, ArrowUp, Heart } from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#010308] border-t border-slate-900 py-12 font-mono text-xs text-slate-400 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl border border-cyan-500/40 bg-slate-900 flex items-center justify-center">
              <img
                src="/kali-dragon-white.png"
                alt="Kali Dragon"
                className="w-5 h-5 object-contain"
              />
            </div>
            <div>
              <div className="text-white font-bold tracking-wider">
                MD. HASIB<span className="text-cyan-400">.SEC</span> // CYBERSECURITY SPECIALIST
              </div>
              <p className="text-[11px] text-slate-500">
                &ldquo;The quieter you become, the more you are able to hear.&rdquo;
              </p>
            </div>
          </div>

          {/* Center Info */}
          <div className="text-center md:text-left text-[11px] text-slate-500">
            <div>BUILT WITH NEXT.JS 15, REACT 19 & TURBOPACK</div>
            <div className="text-slate-400">OFFENSIVE & DEFENSIVE SECURITY ARCHITECTURE</div>
          </div>

          {/* Direct GitHub Profile Link & Back to Top */}
          <div className="flex items-center gap-3">
            {/* DIRECT GITHUB ACCOUNT LINK */}
            <a
              href="https://github.com/hasibcybersec"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition-colors"
              title="Hasib's Official GitHub Profile"
            >
              <GithubIcon className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold">github.com/hasibcybersec</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer flex items-center gap-1"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4 text-cyan-400" />
              <span className="text-[10px]">TOP</span>
            </button>
          </div>

        </div>

        {/* Legal Disclaimer & Status */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} Md. Hasib. All offensive security research conducted within authorized mandates and legal scopes.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
            <span className="text-slate-400">SYSTEM SECURE // ZERO ANOMALIES</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
