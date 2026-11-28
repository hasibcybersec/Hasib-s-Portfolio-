'use client';

import React, { useState } from 'react';
import { Terminal, Shield, RotateCcw, Download, Menu, X, ExternalLink } from 'lucide-react';

interface NavbarProps {
  onReboot: () => void;
}

export default function Navbar({ onReboot }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: '01. //ABOUT', href: '#about' },
    { name: '02. //SPECIALIZATIONS', href: '#specializations' },
    { name: '03. //ARSENAL', href: '#arsenal' },
    { name: '04. //PROJECTS', href: '#projects' },
    { name: '05. //TERMINAL', href: '#terminal' },
    { name: '06. //CERTS', href: '#certs' },
    { name: '07. //CONTACT', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#030712]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand: Kali Dragon + Hasib */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 rounded border border-cyan-500/30 bg-slate-900/80 flex items-center justify-center overflow-hidden group-hover:border-cyan-400 transition-colors">
            <img
              src="/kali-dragon-white.png"
              alt="Kali Logo"
              className="w-6 h-6 object-contain filter group-hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.8)] transition-all"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold tracking-wider text-slate-100 text-sm group-hover:text-cyan-400 transition-colors">
                HASIB<span className="text-cyan-400">.SEC</span>
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1" />
                SEC_ACTIVE
              </span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 hidden sm:block">
              CYBERSECURITY SPECIALIST
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-mono text-slate-400 hover:text-cyan-400 tracking-wider transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions: Replay Boot & Resume */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onReboot}
            title="Replay Kali Linux Boot Animation"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 text-xs font-mono transition-all cursor-pointer shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
            <span>KALI_BOOT</span>
          </button>

          <a
            href="#contact"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-mono text-xs font-bold tracking-wider transition-all shadow-[0_0_15px_rgba(0,229,255,0.3)] hover:shadow-[0_0_20px_rgba(0,229,255,0.5)]"
          >
            <span>TRANSMIT_MSG</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onReboot}
            className="p-1.5 rounded bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono"
            title="Reboot Animation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#030712]/98 border-b border-slate-800 px-4 py-4 space-y-3 font-mono text-xs">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300 hover:text-cyan-400 py-1.5 border-b border-slate-800/40"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onReboot();
              }}
              className="w-full py-2 rounded bg-slate-900 border border-cyan-500/40 text-cyan-300 font-mono text-xs flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              REPLAY KALI BOOT ANIMATION
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
