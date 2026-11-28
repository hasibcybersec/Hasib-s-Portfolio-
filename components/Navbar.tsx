'use client';

import React, { useState, useEffect } from 'react';
import { Shield, Download, Menu, X, ExternalLink, Terminal, FileText, Sparkles, ChevronRight } from 'lucide-react';
import GithubIcon from './GithubIcon';

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = ['about', 'specializations', 'arsenal', 'projects', 'terminal', 'certs', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', name: 'ABOUT', href: '#about' },
    { id: 'specializations', name: 'EXPERTISE', href: '#specializations' },
    { id: 'arsenal', name: 'ARSENAL', href: '#arsenal' },
    { id: 'projects', name: 'RESEARCH', href: '#projects' },
    { id: 'terminal', name: 'TERMINAL', href: '#terminal' },
    { id: 'certs', name: 'CERTS', href: '#certs' },
    { id: 'contact', name: 'CONTACT', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 select-none transition-all">
      <div 
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 px-4 sm:px-6 h-16 flex items-center justify-between border ${
          scrolled 
            ? 'bg-[#02050f]/90 backdrop-blur-2xl border-cyan-500/30 shadow-[0_12px_40px_rgba(0,0,0,0.9),0_0_20px_rgba(0,229,255,0.12)]' 
            : 'bg-[#030612]/75 backdrop-blur-xl border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.7)]'
        }`}
      >
        
        {/* Brand: Kali Dragon Glyphs + Hasib Security Seal */}
        <a 
          href="#about" 
          onClick={(e) => handleLinkClick(e, '#about')}
          className="flex items-center gap-3 group cursor-pointer"
        >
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
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-mono bg-emerald-950/90 text-emerald-400 border border-emerald-800/70">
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
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium tracking-wider transition-all relative ${
                  isActive 
                    ? 'text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 shadow-[0_0_12px_rgba(0,229,255,0.15)]' 
                    : 'text-slate-300 hover:text-cyan-300 hover:bg-slate-900/60'
                }`}
              >
                <span>// {link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Right CTA Actions: Download Resume & GitHub */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Direct GitHub Profile */}
          <a
            href="https://github.com/hasibcybersec"
            target="_blank"
            rel="noopener noreferrer"
            title="Hasib's GitHub Profile"
            className="p-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 transition-all cursor-pointer shadow-sm flex items-center gap-1.5 text-xs font-mono group"
          >
            <GithubIcon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="hidden xl:inline">GITHUB</span>
          </a>

          {/* Download Resume Button */}
          <button
            type="button"
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-mono text-xs font-extrabold tracking-wider transition-all shadow-[0_0_20px_rgba(0,229,255,0.35)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>RESUME / CV</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="px-2.5 py-1.5 rounded-lg bg-cyan-500 text-slate-950 text-xs font-mono font-bold flex items-center gap-1"
          >
            <FileText className="w-3 h-3" />
            <span>CV</span>
          </button>
          
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 mx-auto max-w-7xl rounded-2xl bg-[#030610]/98 backdrop-blur-2xl border border-cyan-500/30 p-4 space-y-3 font-mono text-xs shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="flex items-center justify-between text-slate-300 hover:text-cyan-400 py-2.5 border-b border-slate-800/60"
            >
              <span>// {link.name}</span>
              <ChevronRight className="w-3.5 h-3.5 text-cyan-400/60" />
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              type="button"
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
