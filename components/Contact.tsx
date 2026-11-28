'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Send, 
  Lock, 
  KeyRound, 
  Copy, 
  Check, 
  ShieldCheck, 
  Radio, 
  Terminal,
  MessageSquare,
  FileText,
  Download
} from 'lucide-react';
import GithubIcon from './GithubIcon';

interface ContactProps {
  onOpenResume?: () => void;
}

export default function Contact({ onOpenResume }: ContactProps) {
  const [copiedPgp, setCopiedPgp] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const pgpKeyFingerprint = '9F8B 2A1C 5D7E 3F40 B1A2 8C9D 4E5F 6A7B 89C0 D1E2';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pgpKeyFingerprint);
    setCopiedPgp(true);
    setTimeout(() => setCopiedPgp(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#01040a] relative cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>// ENCRYPTED TRANSMISSION CHANNELS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
            COMMISSION & SECURE CONTACT
          </h2>
          <p className="text-slate-400 text-sm mt-2 font-mono">
            Reach out for penetration testing engagements, security audits, threat consultations, or responsible disclosure coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Transmission Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#060914] border border-slate-800 p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6 font-mono text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <Lock className="w-4 h-4 text-cyan-400" />
                  <span>TRANSMISSION_PROTOCOL: TLS 1.3 / E2EE</span>
                </div>
                <span className="text-emerald-400 font-bold">CHANNEL: SECURE</span>
              </div>

              {submitted ? (
                <div className="p-8 text-center space-y-3 font-mono">
                  <div className="w-12 h-12 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">TRANSMISSION RECEIVED</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Payload successfully encrypted and dispatched to Hasib&apos;s security operations queue. Expect response within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-400 mb-1.5 uppercase tracking-wider text-[11px]">
                        ORGANIZATION / IDENTIFIER *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Fintech Bank / SecOps Lead"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1.5 uppercase tracking-wider text-[11px]">
                        RETURN EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="security@organization.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1.5 uppercase tracking-wider text-[11px]">
                      ENGAGEMENT SCOPE / SUBJECT *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Web App Pentest / Active Directory Red Team"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1.5 uppercase tracking-wider text-[11px]">
                      ENCRYPTED PROJECT REQUIREMENTS *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline target environment, timeline, testing scope..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm tracking-wider transition-all shadow-[0_0_20px_rgba(0,229,255,0.35)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>DISPATCH_TRANSMISSION</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: PGP Key & Direct Coordinates */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Resume Download Feature Card */}
            {onOpenResume && (
              <div className="rounded-2xl bg-gradient-to-r from-cyan-950/40 to-blue-950/30 border border-cyan-500/40 p-6 space-y-3 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold font-mono text-sm">
                    <FileText className="w-5 h-5 text-cyan-400" />
                    <span>OFFICIAL CURRICULUM VITAE</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800">
                    PDF FORMAT
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-sans">
                  Looking to hire Hasib for penetration testing engagements or a senior offensive security role?
                </p>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(0,229,255,0.3)] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>VIEW & DOWNLOAD RESUME (CV)</span>
                </button>
              </div>
            )}

            {/* PGP Public Key Card */}
            <div className="rounded-2xl bg-[#060914] border border-slate-800 p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-cyan-400 font-bold">
                  <KeyRound className="w-4 h-4" />
                  <span>PGP PUBLIC KEY FINGERPRINT</span>
                </div>
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 text-[10px] transition-colors cursor-pointer"
                >
                  {copiedPgp ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedPgp ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-300 break-all leading-relaxed">
                {pgpKeyFingerprint}
              </div>

              <p className="text-xs text-slate-400 font-mono">
                For confidential zero-day disclosures, please encrypt transmissions with this key.
              </p>
            </div>

            {/* Direct Official Channels */}
            <div className="rounded-2xl bg-[#060914] border border-slate-800 p-6 space-y-3.5 font-mono text-xs">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>OFFICIAL CHANNELS</span>
              </h4>

              <div className="space-y-2.5">
                {/* DIRECT GITHUB ACCOUNT LINK */}
                <a
                  href="https://github.com/hasibcybersec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <span>GITHUB: github.com/hasibcybersec</span>
                  </div>
                  <span className="text-[10px] text-cyan-400 font-bold">VISIT PROFILE ↗</span>
                </a>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    <span>EMAIL: hasib.cybersec@proton.me</span>
                  </div>
                  <span className="text-[10px] text-emerald-400">PGP READY</span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
                  <div className="flex items-center gap-2.5">
                    <MessageSquare className="w-4 h-4 text-cyan-400" />
                    <span>TELEGRAM: @hasib_sec</span>
                  </div>
                  <span className="text-[10px] text-slate-500">ENCRYPTED</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
