'use client';

import React from 'react';
import { 
  ExternalLink, 
  CheckCircle2, 
  FolderGit2, 
  ShieldAlert, 
  Globe,
  ArrowUpRight
} from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Projects() {
  const projects = [
    {
      id: 'websec-shield',
      title: 'WebSec Shield Audit',
      subtitle: 'Live Website Security Scanner, CSP Analyzer, Header/CORS Auditor & DOM XSS Lab',
      tag: 'FLAGSHIP APPSEC TOOL',
      image: '/projects/websec-shield.jpg',
      liveUrl: 'https://hasibcybersec.github.io/WebSec-Shield-Audit/',
      githubUrl: 'https://github.com/hasibcybersec/WebSec-Shield-Audit',
      description: 'A client-side web application security auditor that scans target websites for critical HTTP security headers, analyzes Content-Security-Policy (CSP) syntax to detect bypasses (such as unsafe-inline, unsafe-eval), and validates DNS security posture (CAA, DMARC) via DNS-over-HTTPS.',
      features: [
        'Content-Security-Policy (CSP) Analyzer & Bypass Detector',
        'HTTP Headers, CORS & Cookies Posture Audit',
        'DOM XSS Sink & Source vulnerability scanner',
        'Subresource Integrity (SRI) and security.txt compliance validator',
      ],
      technologies: ['Client-Side AppSec', 'CSP Engine', 'DoH / DNS', 'DOM XSS Lab', 'MDN Observatory'],
    },
    {
      id: 'cybersec-toolkit',
      title: 'CyberSec Toolkit',
      subtitle: 'Ethical Hacking, OSINT Recon & Cryptographic Audit Suite',
      tag: 'ZERO-KNOWLEDGE CRYPTO SUITE',
      image: '/projects/cybersec-toolkit.jpg',
      liveUrl: 'https://hasibcybersec.github.io/CyberSec-Toolkit/',
      githubUrl: 'https://github.com/hasibcybersec/CyberSec-Toolkit',
      description: 'A client-side zero-knowledge cryptographic & offensive recon suite. Calculates Shannon entropy and keyspace estimates for passwords, safely checks HaveIBeenPwned breaches via k-Anonymity without leaking user data, and identifies cryptographic hashes across multiple algorithms.',
      features: [
        'Password Entropy & Breach Analyzer with Shannon mathematical calculation',
        'Privacy-preserving HIBP k-Anonymity breach verification (only 5 SHA-1 hash chars dispatched)',
        'Hash Lab & Algorithm Identifier (MD5, SHA-1, SHA-256, NTLM, Bcrypt)',
        'Live DNS & Email Reconnaissance alongside JWT and payload toolkits',
      ],
      technologies: ['Zero-Knowledge Cryptography', 'Shannon Entropy', 'k-Anonymity API', 'Hash Lab', 'OSINT Recon'],
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 bg-[#030712] border-t border-zinc-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-sky-400 uppercase mb-3">
            <FolderGit2 className="w-4 h-4" />
            <span>FEATURED PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Live Security Tools & Web Platforms
          </h2>
          <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
            Real-world security auditing tools and cryptographic suites designed, engineered, and maintained by Hasib Hossain.
          </p>
        </div>

        {/* Featured Projects Cards */}
        <div className="space-y-16">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-3xl bg-zinc-950/70 border border-zinc-800/80 overflow-hidden shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                
                {/* Browser Frame with Full Visible Screenshot (No crop / No cut off) */}
                <div className="lg:col-span-7 bg-zinc-950 p-4 sm:p-6 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-zinc-800/80">
                  
                  {/* Clean Browser Chrome Header */}
                  <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900/90 shadow-2xl">
                    <div className="px-4 py-2.5 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                        <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                        <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                      </div>
                      <div className="px-3 py-0.5 rounded bg-zinc-950 text-[11px] font-mono text-zinc-400 truncate max-w-[280px]">
                        {project.liveUrl.replace('https://', '')}
                      </div>
                      <div className="w-8" />
                    </div>

                    {/* Screenshot Container — Fully visible with clean aspect ratio */}
                    <div className="w-full bg-zinc-950 flex items-center justify-center p-2 sm:p-3">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-auto max-h-[380px] object-contain rounded-lg"
                      />
                    </div>
                  </div>

                </div>

                {/* Project Info & Direct Actions */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    
                    {/* Status Badge */}
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-sky-400 font-medium">
                        {project.tag}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Live Deployed
                      </span>
                    </div>

                    {/* Title */}
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 font-mono">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Capabilities */}
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                        Core Capabilities:
                      </div>
                      {project.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-3">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800/80 text-[11px] text-zinc-400 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-6 mt-6 border-t border-zinc-900">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs transition-colors shadow-sm cursor-pointer"
                    >
                      <span>Open Live Tool</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
                      title="View GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>Source</span>
                    </a>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
