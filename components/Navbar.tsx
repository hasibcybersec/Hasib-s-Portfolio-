'use client';

import React, { useState } from 'react';
import { Shield, Download, Menu, X, ExternalLink, Terminal, FileText, Sparkles } from 'lucide-react';
import GithubIcon from './GithubIcon';

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: '// ABOUT', href: '#about' },
    { name: '// EXPERTISE', href: '#specializations' },
    { name: '// ARSENAL', href: '#arsenal' },
    { name: '// RESEARCH', href: '#projects' },
    { name: '// TERMINAL', href: '#terminal' },
    { name: '// CERTS', href: '#certs' },
    { name: '// CONTACT', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 select-none">
      <div className="max-w-7xl mx-auto rounded-2xl bg-[#030610]/85 backdrop-blur-xl border border-slate-800/90 shadow-[0_10px_35px_rgba(0,0,0,0.8),0_0_15px_rgba(0,229,255,0.06)] px-4 sm:px-6 h-16 flex items-center justify-between transition-all">
        
        {/* Brand: Kali Dragon Glyphs + Hasib Security Seal */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-xl border border-cyan-500/40 bg-gradient-to-b from-slate-900 to-black flex items-center justify-center overflow-hidden group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-all">
            <img
              src="/kali-dragon-white.png"
              alt="Kali Logo"
              className="w-6 h-6 object-contain filter group-hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.9)] transition-all"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-extrabold tracking-wider text-white text-sm group-hover:text-cyan-400 transition-colors">
                HASIB<span className="text-cyan-400">.SEC</span>
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800/70">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1" />
                ONLINE
              </span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 hidden sm:block tracking-widest uppercase">
              OFFENSIVE SECURITY ARCHITECT
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-mono font-medium text-slate-300 hover:text-cyan-300 tracking-wider transition-colors relative py-1 group"
            >
              <span>{link.name}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right CTA Actions: Download Resume & GitHub */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Direct GitHub Profile */}
          <a
            href="https://github.com/hasibcybersec"
            target="_blank"
            rel="noopener noreferrer"
            title="Hasib's GitHub Profile"
            className="p-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 transition-all cursor-pointer shadow-sm flex items-center gap-1.5 text-xs font-mono"
          >
            <GithubIcon className="w-4 h-4 text-cyan-400" />
            <span className="hidden xl:inline">GITHUB</span>
          </a>

          {/* Download Resume Button */}
          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-mono text-xs font-extrabold tracking-wider transition-all shadow-[0_0_20px_rgba(0,229,255,0.35)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>RESUME / CV</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onOpenResume}
            className="px-2.5 py-1.5 rounded-lg bg-cyan-500 text-slate-950 text-xs font-mono font-bold flex items-center gap-1"
          >
            <FileText className="w-3 h-3" />
            <span>CV</span>
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 mx-auto max-w-7xl rounded-2xl bg-[#030610]/98 backdrop-blur-2xl border border-slate-800 p-4 space-y-3 font-mono text-xs shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300 hover:text-cyan-400 py-2 border-b border-slate-800/50"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              VIEW & DOWNLOAD RESUME (CV)
            </button>
            <a
              href="https://github.com/hasibcybersec"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 font-mono text-xs flex items-center justify-center gap-2"
            >
              <GithubIcon className="w-4 h-4 text-cyan-400" />
              OFFICIAL GITHUB PROFILE
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
