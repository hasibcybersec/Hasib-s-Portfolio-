'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Terminal, Cpu } from 'lucide-react';

interface KaliBootLoaderProps {
  onComplete: () => void;
}

const bootLogs = [
  'Initializing Kali Linux Kernel 6.12.0-kali1-amd64...',
  'Mounting Security Filesystem /sys/kernel/security...',
  'Starting Cryptographic Engine & Hash Verification [AES-256]...',
  'Scanning Network Interfaces (eth0, wlan0mon in monitor mode)...',
  'Initializing Offensive Security Frameworks & Metasploit modules...',
  'Loading Web Application Security Scanner & Burp Suite API...',
  'Intrusion Detection System (Snort/Suricata) running in active defense...',
  'Authenticating Security Specialist: MD. HASIB [RED TEAM OPERATOR]...',
  'Target Authorization Verified. Establishing encrypted session...',
  'Starting Graphical Shell & Security Dashboard...',
];

export default function KaliBootLoader({ onComplete }: KaliBootLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [currentLogIndex, setCurrentLogIndex] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);

  useEffect(() => {
    // Progress counter over ~3.4 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Accelerate slightly near middle and end
        const increment = prev < 30 ? 2 : prev < 75 ? 3 : 4;
        return Math.min(prev + increment, 100);
      });
    }, 65);

    return () => clearInterval(interval);
  }, []);

  // Update boot log based on progress
  useEffect(() => {
    const logIdx = Math.min(
      Math.floor((progress / 100) * bootLogs.length),
      bootLogs.length - 1
    );
    setCurrentLogIndex(logIdx);

    if (progress >= 100 && !isFinishing) {
      setIsFinishing(true);
      const timeout = setTimeout(() => {
        onComplete();
      }, 700);
      return () => clearTimeout(timeout);
    }
  }, [progress, isFinishing, onComplete]);

  // Keyboard shortcut ESC to skip boot
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setIsFinishing(true);
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinishing ? (
        <motion.div
          key="kali-boot-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#02040a] text-slate-100 select-none overflow-hidden px-4 py-8"
        >
          {/* Subtle Cyber Grid Background */}
          <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

          {/* CRT Scanline Effect */}
          <div className="absolute inset-0 scanlines pointer-events-none" />

          {/* Ambient Radial Glow behind the Dragon */}
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none blur-[90px]"
            style={{
              background: 'radial-gradient(circle, rgba(0, 229, 255, 0.16) 0%, rgba(2, 132, 199, 0.08) 50%, transparent 75%)',
            }}
          />

          {/* Top Status Header */}
          <div className="w-full max-w-4xl flex items-center justify-between text-xs font-mono text-slate-400 z-10 border-b border-slate-800/60 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping inline-block" />
              <span className="text-cyan-400 font-semibold tracking-wider">KALI LINUX 2026.4 // PLYMOUTH BOOT</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline-block text-slate-500">SYS_ARCH: x86_64</span>
              <button
                onClick={() => {
                  setIsFinishing(true);
                  onComplete();
                }}
                className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 hover:border-cyan-400 hover:text-cyan-300 transition-colors text-[11px] font-mono tracking-wider cursor-pointer"
              >
                SKIP BOOT [ESC]
              </button>
            </div>
          </div>

          {/* Center: The Kali Dragon with Official White Shimmer Sweep */}
          <div className="relative flex flex-col items-center justify-center my-auto z-10">
            {/* The Dragon Container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center">
              
              {/* Layer 1: Ambient Cyan Silhouette Glow */}
              <img
                src="/kali-dragon-cyan.png"
                alt="Kali Linux Dragon Ambient Glow"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none opacity-25 blur-[12px]"
              />

              {/* Layer 2: Base Dragon Silhouette (Subtle Dark Slate/Cyan) */}
              <img
                src="/kali-dragon-white.png"
                alt="Kali Linux Dragon Base"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none opacity-20 filter drop-shadow(0 0 10px rgba(0, 229, 255, 0.3))"
              />

              {/* Layer 3: Official Kali Dragon Shimmer Sweep Animation using CSS Mask */}
              <div 
                className="absolute inset-0 w-full h-full kali-dragon-mask overflow-hidden pointer-events-none"
                style={{
                  WebkitMaskImage: "url('/kali-dragon-white.png')",
                  maskImage: "url('/kali-dragon-white.png')",
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              >
                {/* Background base inside mask */}
                <div className="absolute inset-0 bg-slate-800/30" />

                {/* Sweeping Light Beam across the dragon */}
                <div 
                  className="absolute inset-y-0 -left-full w-[200%] pointer-events-none kali-beam"
                  style={{
                    background: 'linear-gradient(115deg, transparent 20%, rgba(255, 255, 255, 0.2) 38%, rgba(255, 255, 255, 0.98) 50%, rgba(0, 229, 255, 0.95) 58%, rgba(14, 165, 233, 0.4) 66%, transparent 80%)',
                    filter: 'drop-shadow(0 0 25px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 40px rgba(0, 229, 255, 0.8))',
                  }}
                />
              </div>

              {/* Layer 4: Highlight Pulse when beam passes */}
              <motion.div
                animate={{
                  opacity: [0.3, 0.7, 0.3],
                  scale: [0.99, 1.01, 0.99],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center"
              >
                <img
                  src="/kali-dragon-white.png"
                  alt="Kali Dragon Pulse"
                  className="w-full h-full object-contain opacity-15 filter blur-[1px]"
                />
              </motion.div>
            </div>

            {/* Kali Linux Typography */}
            <div className="text-center mt-3 space-y-1">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-[0.35em] text-white font-mono text-glow-cyan">
                KALI LINUX
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-400 font-mono tracking-widest uppercase">
                &ldquo;The quieter you become, the more you are able to hear.&rdquo;
              </p>
            </div>
          </div>

          {/* Bottom Boot Progress & Systemd Diagnostic Logs */}
          <div className="w-full max-w-2xl z-10 flex flex-col items-center space-y-4">
            
            {/* Plymouth Loading Progress Bar */}
            <div className="w-full space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <Cpu className="w-3.5 h-3.5 animate-spin" />
                  LOADING SECURITY ARSENAL...
                </span>
                <span className="font-bold text-cyan-300">{progress}%</span>
              </div>

              {/* Progress track */}
              <div className="w-full h-1.5 bg-slate-900 border border-slate-800 rounded-full overflow-hidden relative">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-white rounded-full relative"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut', duration: 0.1 }}
                >
                  {/* Glowing head of progress bar */}
                  <div className="absolute right-0 top-0 bottom-0 w-4 bg-white blur-[2px]" />
                </motion.div>
              </div>
            </div>

            {/* Terminal Diagnostic Stream */}
            <div className="w-full bg-[#030712]/80 border border-slate-800/80 rounded px-3 py-2 text-[11px] sm:text-xs font-mono h-14 overflow-hidden flex flex-col justify-end shadow-inner">
              <div className="text-emerald-400 flex items-center gap-2 truncate">
                <span className="font-bold text-emerald-300">[  OK  ]</span>
                <span className="text-slate-300 truncate">
                  {bootLogs[currentLogIndex]}
                </span>
              </div>
              <div className="text-slate-500 text-[10px] truncate flex items-center gap-1">
                <span>target@sec-ops:~$ auth_token_verified</span>
                <span className="terminal-cursor text-cyan-400">_</span>
              </div>
            </div>

            {/* Bottom Signature */}
            <div className="text-[10px] text-slate-500 font-mono flex items-center gap-3">
              <span>PORTFOLIO OS // MD. HASIB</span>
              <span>•</span>
              <span className="text-cyan-500/80">OFFENSIVE SECURITY ARCHITECT</span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
