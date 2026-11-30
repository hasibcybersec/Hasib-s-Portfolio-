'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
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

      const sections = ['about', 'focus', 'experience', 'arsenal', 'projects', 'contact'];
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
    { id: 'focus', name: 'Focus', href: '#focus' },
    { id: 'experience', name: 'Experience', href: '#experience' },
    { id: 'arsenal', name: 'Arsenal', href: '#arsenal' },
    { id: 'projects', name: 'Projects', href: '#projects' },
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
            ? 'bg-black/90 backdrop-blur-xl border-zinc-800 shadow-xl' 
            : 'bg-zinc-950/70 backdrop-blur-md border-zinc-800/80 shadow-md'
        }`}
      >
        {/* Brand: Logo + Hasib */}
        <a 
          href="#about" 
          onClick={(e) => handleLinkClick(e, '#about')}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-900 flex items-center justify-center p-1.5 group-hover:border-zinc-600 transition-colors">
            <img
              src="/kali-dragon-white.png"
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-white text-sm tracking-tight group-hover:text-zinc-200 transition-colors">
              Hasib Hossain
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-1" title="Available for audits" />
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
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive 
                    ? 'text-white bg-zinc-900 border border-zinc-800' 
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Action: GitHub Profile & Resume */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="https://github.com/hasibcybersec"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
            title="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="px-4 py-2 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs transition-colors cursor-pointer shadow-sm flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-6xl mx-auto rounded-2xl bg-zinc-950/95 backdrop-blur-xl border border-zinc-800 p-4 space-y-2 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="block px-4 py-2 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-zinc-800 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2 rounded-xl bg-white text-zinc-950 font-semibold text-xs text-center"
            >
              Download CV
            </button>
            <a
              href="https://github.com/hasibcybersec"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-zinc-900 text-zinc-300 hover:text-white"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
