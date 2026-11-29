'use client';

import React, { useState } from 'react';
import { Terminal, Shield, Layers, Code, Server, Wrench } from 'lucide-react';

interface ToolItem {
  name: string;
  icon: string;
  category: string;
}

const skillCategories = [
  {
    id: 'web-sec',
    title: 'Web Security, Recon & AppSec Tools',
    icon: Shield,
    tools: [
      { name: 'Burp Suite', icon: '/assets/icons/burpsuite.svg', category: 'AppSec' },
      { name: 'OWASP ZAP', icon: '/assets/icons/zaproxy.svg', category: 'DAST' },
      { name: 'OWASP', icon: '/assets/icons/owasp.svg', category: 'Standards' },
      { name: 'SQLmap', icon: '/assets/icons/sqlmap.svg', category: 'Database Exploitation' },
      { name: 'Nikto', icon: '/assets/icons/nikto.svg', category: 'Web Scanner' },
      { name: 'Gobuster', icon: '/assets/icons/gobuster.svg', category: 'Directory Recon' },
      { name: 'ffuf', icon: '/assets/icons/ffuf.svg', category: 'Fuzzing' },
      { name: 'Dirb', icon: '/assets/icons/dirb.svg', category: 'Content Scanner' },
      { name: 'WPScan', icon: '/assets/icons/wpscan.svg', category: 'WordPress Audit' },
      { name: 'Commix', icon: '/assets/icons/commix.svg', category: 'Command Injection' },
      { name: 'SSLScan', icon: '/assets/icons/sslscan.svg', category: 'SSL/TLS Audit' },
      { name: 'Wappalyzer', icon: '/assets/icons/wappalyzer.svg', category: 'Technology Profiler' },
      { name: 'OpenSSL', icon: '/assets/icons/openssl.svg', category: 'PKI & Cryptography' },
      { name: 'Let\'s Encrypt', icon: '/assets/icons/letsencrypt.svg', category: 'TLS Certificates' },
      { name: 'Cloudflare', icon: '/assets/icons/cloudflare.svg', category: 'WAF & Protection' },
      { name: 'Postman', icon: '/assets/icons/postman.svg', category: 'API Security' },
    ],
  },
  {
    id: 'kali-network',
    title: 'Kali Linux, Network & Exploitation Tools',
    icon: Terminal,
    tools: [
      { name: 'Kali Linux', icon: '/assets/icons/kalilinux.svg', category: 'Offensive OS' },
      { name: 'Nmap', icon: '/assets/icons/nmap.svg', category: 'Port Scanner & NSE' },
      { name: 'Metasploit', icon: '/assets/icons/metasploit.svg', category: 'Exploit Framework' },
      { name: 'Wireshark', icon: '/assets/icons/wireshark.svg', category: 'Packet Analysis' },
      { name: 'THC Hydra', icon: '/assets/icons/hydra.svg', category: 'Auth Bruteforcer' },
      { name: 'John the Ripper', icon: '/assets/icons/john.svg', category: 'Password Cracking' },
      { name: 'Aircrack-ng', icon: '/assets/icons/aircrack-ng.svg', category: 'Wireless Security' },
      { name: 'Tor', icon: '/assets/icons/tor.svg', category: 'Anonymity Network' },
      { name: 'TryHackMe', icon: '/assets/icons/tryhackme.svg', category: 'Hands-on Labs' },
      { name: 'Hack The Box', icon: '/assets/icons/hackthebox.svg', category: 'Adversary Labs' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming & Scripting Languages',
    icon: Code,
    tools: [
      { name: 'Python', icon: '/assets/icons/python.svg', category: 'Security Automation' },
      { name: 'Bash', icon: '/assets/icons/bash.svg', category: 'Shell Scripting' },
      { name: 'PHP', icon: '/assets/icons/php.svg', category: 'Web Backend & Audits' },
      { name: 'JavaScript', icon: '/assets/icons/javascript.svg', category: 'DOM / Frontend' },
      { name: 'TypeScript', icon: '/assets/icons/typescript.svg', category: 'Type-Safe AppSec' },
      { name: 'C', icon: '/assets/icons/c.svg', category: 'Systems & Memory' },
      { name: 'C++', icon: '/assets/icons/cplusplus.svg', category: 'Low-Level Security' },
    ],
  },
  {
    id: 'web-stack',
    title: 'Web Stack & Databases',
    icon: Layers,
    tools: [
      { name: 'HTML5', icon: '/assets/icons/html5.svg', category: 'Markup' },
      { name: 'CSS3', icon: '/assets/icons/css3.svg', category: 'Styling' },
      { name: 'React', icon: '/assets/icons/react.svg', category: 'UI Library' },
      { name: 'Next.js', icon: '/assets/icons/nextdotjs.svg', category: 'Fullstack Framework' },
      { name: 'Node.js', icon: '/assets/icons/nodejs.svg', category: 'Server Runtime' },
      { name: 'Tailwind CSS', icon: '/assets/icons/tailwindcss.svg', category: 'Design System' },
      { name: 'MySQL', icon: '/assets/icons/mysql.svg', category: 'Relational DB' },
      { name: 'PostgreSQL', icon: '/assets/icons/postgresql.svg', category: 'SQL Hardening' },
      { name: 'MongoDB', icon: '/assets/icons/mongodb.svg', category: 'NoSQL Database' },
    ],
  },
  {
    id: 'infra-dev',
    title: 'OS, Infrastructure & Dev Tools',
    icon: Server,
    tools: [
      { name: 'Linux', icon: '/assets/icons/linux.svg', category: 'OS & Kernel Hardening' },
      { name: 'VirtualBox', icon: '/assets/icons/virtualbox.svg', category: 'Lab Sandboxing' },
      { name: 'Docker', icon: '/assets/icons/docker.svg', category: 'Container Isolation' },
      { name: 'Nginx', icon: '/assets/icons/nginx.svg', category: 'Reverse Proxy' },
      { name: 'Git', icon: '/assets/icons/git.svg', category: 'Version Control' },
      { name: 'GitHub', icon: '/assets/icons/github.svg', category: 'CI/CD & Secret Scan' },
      { name: 'VS Code', icon: '/assets/icons/vscode.svg', category: 'Development Environment' },
    ],
  },
];

export default function SkillsSlider() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredCategories = activeCategory === 'all' 
    ? skillCategories 
    : skillCategories.filter(c => c.id === activeCategory);

  return (
    <section id="arsenal" className="py-20 md:py-28 bg-[#000000] border-t border-zinc-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-sky-400 uppercase mb-3">
              <Wrench className="w-4 h-4" />
              <span>TECHNICAL ARSENAL</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Languages, Recon & Exploitation Tools
            </h2>
            <p className="text-zinc-400 text-sm mt-3 max-w-2xl leading-relaxed">
              Official offensive security toolset, penetration testing frameworks, full-stack technologies, and server infrastructure utilized daily.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0 text-xs">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer font-medium ${
                activeCategory === 'all'
                  ? 'bg-white text-zinc-950 font-semibold shadow-sm'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              All Tools ({skillCategories.reduce((acc, c) => acc + c.tools.length, 0)})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer font-medium ${
                  activeCategory === cat.id
                    ? 'bg-white text-zinc-950 font-semibold shadow-sm'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {cat.title.split(',')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Grouped Tool Categories */}
        <div className="space-y-10">
          {filteredCategories.map((category) => {
            const CatIcon = category.icon;
            return (
              <div 
                key={category.id}
                className="rounded-2xl bg-zinc-950/50 border border-zinc-800/80 p-6 sm:p-8"
              >
                {/* Category Header */}
                <div className="flex items-center gap-2.5 pb-5 mb-6 border-b border-zinc-900">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-sky-400">
                    <CatIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white tracking-tight">
                      {category.title}
                    </h3>
                    <p className="text-xs text-zinc-500">
                      {category.tools.length} verified tools and technologies
                    </p>
                  </div>
                </div>

                {/* Icons Grid (Displaying the EXACT SVG Icons from user's image) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                  {category.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex flex-col items-center justify-center p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 hover:border-zinc-700 hover:bg-zinc-900/80 transition-all text-center group"
                    >
                      <div className="w-12 h-12 flex items-center justify-center mb-3">
                        <img
                          src={tool.icon}
                          alt={tool.name}
                          title={tool.name}
                          className="max-w-[42px] max-h-[42px] object-contain transition-transform duration-200"
                        />
                      </div>
                      <span className="text-xs font-medium text-zinc-200 group-hover:text-white transition-colors">
                        {tool.name}
                      </span>
                      <span className="text-[10px] text-zinc-500 mt-0.5">
                        {tool.category}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
