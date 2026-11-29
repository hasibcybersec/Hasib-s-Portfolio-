'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ChevronRight } from 'lucide-react';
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

      const sections = ['about', 'specializations', 'arsenal', 'projects', 'terminal', 'certs', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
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
    { id: 'about', name: 'About', href: '#about' },
    { id: 'specializations', name: 'Expertise', href: '#specializations' },
    { id: 'arsenal', name: 'Arsenal', href: '#arsenal' },
    { id: 'projects', name: 'Projects', href: '#projects' },
    { id: 'terminal', name: 'Terminal', href: '#terminal' },
    { id: 'contact', name: 'Contact', href: '#contact' },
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
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 select-none">
      <div 
        className={`max-w-6xl mx-auto rounded-full transition-all duration-300 px-5 sm:px-6 h-14 flex items-center justify-between border ${
          scrolled 
            ? 'bg-[#030611]/90 backdrop-blur-xl border-cyan-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_15px_rgba(0,229,255,0.08)]' 
            : 'bg-[#030611]/70 backdrop-blur-md border-white/10 shadow-lg'
        }`}
      >
        {/* Brand: Logo + Hasib */}
        <a 
          href="#about" 
          onClick={(e) => handleLinkClick(e, '#about')}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full border border-cyan-500/40 bg-slate-900/90 flex items-center justify-center p-1 group-hover:border-cyan-400 group-hover:shadow-[0_0_12px_rgba(0,229,255,0.4)] transition-all">
            <img
              src="/kali-dragon-white.png"
              alt="Logo"
              className="w-5 h-5 object-contain"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-mono font-bold tracking-wide text-white text-sm group-hover:text-cyan-300 transition-colors">
              HASIB<span className="text-cyan-400">.SEC</span>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-1" title="Security Ops Online" />
          </div>
        </a>

        {/* Clean Minimal Desktop Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all ${
                  isActive 
                    ? 'text-cyan-300 bg-cyan-950/50 border border-cyan-500/30 shadow-[0_0_10px_rgba(0,229,255,0.15)] font-semibold' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: GitHub + Resume */}
        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href="https://github.com/hasibcybersec"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub Profile"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-cyan-300 transition-all cursor-pointer"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs font-bold tracking-wider transition-all shadow-[0_0_15px_rgba(0,229,255,0.3)] hover:shadow-[0_0_20px_rgba(0,229,255,0.5)] cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="px-2.5 py-1 rounded-full bg-cyan-500 text-slate-950 text-xs font-mono font-bold"
          >
            CV
          </button>
          
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg bg-white/5 text-slate-300 hover:text-cyan-400 border border-white/10"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-6xl mx-auto rounded-2xl bg-[#030611]/98 backdrop-blur-2xl border border-cyan-500/20 p-4 space-y-2 font-mono text-xs shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="flex items-center justify-between text-slate-300 hover:text-cyan-400 py-2 px-3 rounded-lg hover:bg-white/5 transition-colors"
            >
              <span>{link.name}</span>
              <ChevronRight className="w-3.5 h-3.5 text-cyan-400/50" />
            </a>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-2 rounded-xl bg-cyan-500 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              View & Download Resume
            </button>
            <a
              href="https://github.com/hasibcybersec"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-cyan-400 font-mono text-xs flex items-center justify-center gap-2"
            >
              <GithubIcon className="w-4 h-4 text-cyan-400" />
              GitHub: hasibcybersec
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
