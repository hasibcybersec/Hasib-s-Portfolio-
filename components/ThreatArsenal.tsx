'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Terminal, 
  Bug, 
  Search, 
  Network, 
  Key, 
  Database, 
  Wifi, 
  Layers, 
  Crosshair,
  Code2
} from 'lucide-react';

interface Tool {
  name: string;
  category: string;
  desc: string;
  command: string;
  proficiency: number;
  icon: any;
  color: string;
}

export default function ThreatArsenal() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const tools: Tool[] = [
    {
      name: 'NMAP',
      category: 'RECON',
      desc: 'Network discovery and vulnerability scanning with custom NSE scripts.',
      command: 'nmap -sC -sV -p- -T4 target.infra',
      proficiency: 98,
      icon: Search,
      color: '#00e5ff',
    },
    {
      name: 'METASPLOIT',
      category: 'EXPLOITATION',
      desc: 'Modular exploit development, payload delivery, and post-exploitation.',
      command: 'msfconsole -q -x "use exploit/multi/handler"',
      proficiency: 95,
      icon: Crosshair,
      color: '#ef4444',
    },
    {
      name: 'BURP SUITE PRO',
      category: 'WEB',
      desc: 'Advanced web application testing, Turbo Intruder, and custom BApp extensions.',
      command: 'burpsuite --project-file=audit.burp',
      proficiency: 96,
      icon: Bug,
      color: '#f97316',
    },
    {
      name: 'WIRESHARK',
      category: 'NETWORK',
      desc: 'Deep packet inspection, protocol analysis, and malware traffic extraction.',
      command: 'tshark -i eth0 -f "tcp port 443" -w capture.pcap',
      proficiency: 92,
      icon: Network,
      color: '#3b82f6',
    },
    {
      name: 'SQLMAP',
      category: 'WEB',
      desc: 'Automatic SQL injection detection, database takeover, and shell access.',
      command: 'sqlmap -u "https://target.com/api?id=1" --batch --dbs',
      proficiency: 94,
      icon: Database,
      color: '#eab308',
    },
    {
      name: 'HASHCAT',
      category: 'CRYPTOGRAPHY',
      desc: 'GPU-accelerated password recovery, NTLM/Kerberos hash cracking.',
      command: 'hashcat -m 1000 -a 0 hashes.txt rockyou.txt -O',
      proficiency: 90,
      icon: Key,
      color: '#a855f7',
    },
    {
      name: 'BLOODHOUND',
      category: 'RED_TEAM',
      desc: 'Active Directory attack path discovery via graph theory modeling.',
      command: 'bloodhound-python -c All -u user -p pass -d domain.local',
      proficiency: 91,
      icon: Layers,
      color: '#ec4899',
    },
    {
      name: 'AIRCRACK-NG',
      category: 'WIRELESS',
      desc: '802.11 wireless security auditing, WPA3/WPA2 handshake capture.',
      command: 'airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF wlan0mon',
      proficiency: 88,
      icon: Wifi,
      color: '#10b981',
    },
  ];

  const categories = ['ALL', 'RECON', 'EXPLOITATION', 'WEB', 'NETWORK', 'RED_TEAM', 'CRYPTOGRAPHY'];

  const filteredTools = activeFilter === 'ALL' 
    ? tools 
    : tools.filter(t => t.category === activeFilter);

  return (
    <section id="arsenal" className="py-20 md:py-28 bg-[#02050c] border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
              <Terminal className="w-4 h-4" />
              <span>// SECURITY TOOLKIT & CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
              KALI LINUX ARSENAL
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl font-mono">
              Field-proven industry standards utilized daily for penetration testing, adversary simulation, and defensive forensics.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 mt-6 md:mt-0 font-mono text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(0,229,255,0.4)]'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTools.map((tool, idx) => {
            const IconComponent = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-lg bg-[#070b14] border border-slate-800/80 p-5 hover:border-cyan-500/50 transition-all flex flex-col justify-between group shadow-lg hover:shadow-[0_0_20px_rgba(0,229,255,0.1)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div 
                      className="w-10 h-10 rounded border border-slate-800 flex items-center justify-center bg-slate-900/80 group-hover:border-cyan-400 transition-colors"
                      style={{ color: tool.color }}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                      {tool.category}
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-mono text-white group-hover:text-cyan-300 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>

                <div className="mt-5 space-y-3 pt-3 border-t border-slate-800/60 font-mono">
                  {/* Proficiency Bar */}
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>MASTERY</span>
                      <span className="text-cyan-400 font-bold">{tool.proficiency}%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                        style={{ width: `${tool.proficiency}%` }}
                      />
                    </div>
                  </div>

                  {/* Command Line Preview */}
                  <div className="p-2 rounded bg-black/60 border border-slate-900 text-[10px] text-slate-400 truncate flex items-center gap-1.5">
                    <span className="text-cyan-400 select-none">$</span>
                    <span className="font-mono truncate">{tool.command}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
