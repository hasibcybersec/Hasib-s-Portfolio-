'use client';

import React from 'react';
import { 
  ExternalLink, 
  CheckCircle2, 
  FolderGit2, 
  ShieldAlert, 
  Globe,
  ArrowUpRight,
  Lock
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
      description: 'An advanced client-side web application security auditor that scans target websites for critical HTTP security headers, analyzes Content-Security-Policy (CSP) syntax to detect bypasses (such as unsafe-inline, unsafe-eval), and validates DNS security posture (CAA, DMARC) via DNS-over-HTTPS.',
      features: [
        'Content-Security-Policy (CSP) Analyzer & Bypass Detector',
        'HTTP Headers, CORS & Cookies Security Posture Audit',
        'Interactive DOM XSS Sink & Source vulnerability scanner',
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
    <section id="projects" className="py-20 md:py-24 bg-[#09090b] border-t border-zinc-800/80 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 mb-3">
            <FolderGit2 className="w-4 h-4 text-zinc-400" />
            <span>Featured projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
            Live security tools and web platforms
          </h2>
          <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
            Real-world security auditing tools and cryptographic suites designed, engineered, and maintained by Hasib Hossain.
          </p>
        </div>

        {/* Featured Projects Cards */}
        <div className="space-y-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-zinc-900/40 border border-zinc-800 overflow-hidden hover:border-zinc-700 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                
                {/* Browser Frame with 100% Full Visible Screenshot */}
                <div className="lg:col-span-7 bg-zinc-950 p-4 sm:p-6 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-zinc-800">
                  
                  {/* macOS Browser Chrome Window */}
                  <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
                    <div className="px-4 py-2.5 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 inline-block" />
                      </div>
                      
                      {/* URL address mockup */}
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400 truncate max-w-[280px]">
                        <Lock className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span className="truncate">{project.liveUrl.replace('https://', '')}</span>
                      </div>
                      
                      <div className="w-8" />
                    </div>

                    {/* Screenshot Window (100% visible, no crop) */}
                    <div className="w-full bg-zinc-950 flex items-center justify-center p-2 sm:p-3">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-auto max-h-[380px] object-contain rounded-lg border border-zinc-800/60"
                      />
                    </div>
                  </div>

                </div>

                {/* Project Info & Direct Actions */}
                <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
                  <div className="space-y-4">
                    
                    {/* Status Pill */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium">
                        {project.tag === 'FLAGSHIP APPSEC TOOL' ? 'AppSec tool' : 'Crypto suite'}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Live deployed
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-zinc-100">
                        {project.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 font-mono leading-relaxed">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Core Capabilities */}
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-medium text-zinc-400">
                        Core capabilities
                      </div>
                      {project.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-3">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-400 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-6 mt-6 border-t border-zinc-800/80">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-xs transition-colors cursor-pointer"
                    >
                      <span>Launch live demo</span>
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
