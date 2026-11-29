'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  ExternalLink, 
  Terminal, 
  Lock, 
  Eye, 
  CheckCircle2, 
  Sparkles,
  Search,
  KeyRound,
  ShieldCheck
} from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Projects() {
  const featuredProjects = [
    {
      id: 'websec-shield',
      title: 'WebSec Shield Audit',
      subtitle: 'Live Website Security Scanner, CSP Analyzer, Header/CORS Auditor & DOM XSS Lab',
      tag: 'FLAGSHIP APPSEC TOOL',
      badgeColor: 'border-cyan-500/30 text-cyan-400 bg-cyan-950/30',
      image: '/projects/websec-shield.jpg',
      liveUrl: 'https://hasibcybersec.github.io/WebSec-Shield-Audit/',
      githubUrl: 'https://github.com/hasibcybersec/WebSec-Shield-Audit',
      description: 'An advanced client-side web application security auditor. Fetches live HTTP security headers, analyzes Content-Security-Policy (CSP) syntax for bypasses (unsafe-inline, unsafe-eval), and validates DNS security posture (CAA, DMARC) via DNS-over-HTTPS.',
      highlights: [
        'Content-Security-Policy (CSP) Analyzer & Bypass Detector',
        'HTTP Headers, CORS & Cookies Audit (HSTS, X-Frame-Options, SameSite)',
        'DOM XSS Sink & Source Scanner with interactive payload testing',
        'Subresource Integrity (SRI) & security.txt compliance validator',
      ],
      technologies: ['Client-Side AppSec', 'CSP Engine', 'DoH / DNS', 'DOM XSS Lab', 'MDN Observatory'],
    },
    {
      id: 'cybersec-toolkit',
      title: 'CyberSec Toolkit',
      subtitle: 'Ethical Hacking, OSINT Recon & Cryptographic Audit Suite',
      tag: 'ZERO-KNOWLEDGE CRYPTO SUITE',
      badgeColor: 'border-emerald-500/30 text-emerald-400 bg-emerald-950/30',
      image: '/projects/cybersec-toolkit.jpg',
      liveUrl: 'https://hasibcybersec.github.io/CyberSec-Toolkit/',
      githubUrl: 'https://github.com/hasibcybersec/CyberSec-Toolkit',
      description: 'A comprehensive zero-knowledge cryptographic & offensive security toolkit. Computes Shannon entropy, estimates GPU brute-force crack time across clusters, and safely queries HaveIBeenPwned breaches via k-Anonymity without exposing passwords.',
      highlights: [
        'Password Entropy & Breach Analyzer with Shannon math & charset calculations',
        'Privacy-preserving HIBP k-Anonymity check (only 5 SHA-1 chars dispatched)',
        'Hash Lab & Identifier (MD5, SHA-1, SHA-256, NTLM, Bcrypt identification)',
        'Live DNS & Email Reconnaissance alongside JWT & offensive payload generators',
      ],
      technologies: ['Zero-Knowledge Cryptography', 'Shannon Entropy', 'k-Anonymity API', 'Hash Lab', 'OSINT Recon'],
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 bg-[#02050f] relative border-t border-white/5">
      
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
              <ShieldAlert className="w-4 h-4" />
              <span>LIVE SECURITY RESEARCH & TOOLS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
              Featured Security Platforms
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl leading-relaxed">
              Production web applications and auditing suites engineered by Hasib Hossain for penetration testers, security engineers, and developers.
            </p>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-emerald-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>LIVE & DEPLOYED ON GITHUB PAGES</span>
          </div>
        </div>

        {/* Featured Projects Showcase */}
        <div className="space-y-12">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-3xl bg-[#030713]/90 border border-white/10 hover:border-cyan-500/40 transition-all overflow-hidden shadow-2xl group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                
                {/* Visual Preview / Screenshot (Lg: 7 cols) */}
                <div className="lg:col-span-7 relative overflow-hidden bg-slate-950 min-h-[260px] sm:min-h-[340px] flex items-center justify-center p-3 sm:p-5 border-b lg:border-b-0 lg:border-r border-white/10">
                  <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/10 group-hover:border-cyan-400/40 transition-colors shadow-inner bg-black">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-700"
                    />
                    
                    {/* Subtle Overlay & Scanning Lines */}
                    <div className="absolute inset-0 scanlines opacity-20 pointer-events-none" />

                    {/* Corner Reticles */}
                    <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-400/80" />
                    <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan-400/80" />
                    <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan-400/80" />
                    <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan-400/80" />

                    {/* Quick Live Preview Tag */}
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-cyan-500/40 text-[11px] font-mono text-cyan-300 flex items-center gap-1.5 hover:bg-cyan-500 hover:text-black font-semibold transition-all shadow-lg"
                    >
                      <span>Open Live Tool</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Details & Action (Lg: 5 cols) */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    
                    {/* Badge Pill */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${project.badgeColor} font-semibold uppercase tracking-wider`}>
                        {project.tag}
                      </span>
                      <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        ONLINE
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold font-mono text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-cyan-400/90 font-mono mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {project.description}
                    </p>

                    {/* Key Capabilities */}
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                        Core Security Modules:
                      </div>
                      {project.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.map((t) => (
                        <span 
                          key={t}
                          className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Bottom Action Buttons */}
                  <div className="flex items-center gap-3 pt-6 mt-4 border-t border-white/5 font-mono text-xs">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(0,229,255,0.3)] cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Launch Live Demo</span>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 text-slate-200 flex items-center justify-center gap-2 transition-all cursor-pointer"
                      title="View GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4 text-cyan-400" />
                      <span>Source</span>
                    </a>
                  </div>

                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
