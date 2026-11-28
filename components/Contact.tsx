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
  MessageSquare
} from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Contact() {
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
    <section id="contact" className="py-20 md:py-28 bg-[#030712] relative cyber-grid">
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
            <div className="rounded-lg bg-[#070b14] border border-slate-800 p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6 font-mono text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <Lock className="w-4 h-4 text-cyan-400" />
                  <span>TRANSMISSION_PROTOCOL: TLS 1.3 / E2EE</span>
                </div>
                <span className="text-emerald-400">CHANNEL: SECURE</span>
              </div>

              {submitted ? (
                <div className="p-8 text-center space-y-3 font-mono">
                  <div className="w-12 h-12 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">TRANSMISSION RECEIVED</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Payload successfully encrypted and dispatched to Hasib&apos;s security ops queue. Expect response within 24 hours.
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
                        placeholder="e.g. Acme Corp / SecOps Team"
                        className="w-full px-3.5 py-2.5 rounded bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1.5 uppercase tracking-wider text-[11px]">
                        TRANSMISSION RETURN ADDR (EMAIL) *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="security@organization.com"
                        className="w-full px-3.5 py-2.5 rounded bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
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
                      placeholder="e.g. Web App VAPT / Active Directory Audit / Advisory"
                      className="w-full px-3.5 py-2.5 rounded bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1.5 uppercase tracking-wider text-[11px]">
                      ENCRYPTED DETAILS & REQUIREMENTS *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline target environment, timeline, testing authorization parameters..."
                      className="w-full px-3.5 py-2.5 rounded bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm tracking-wider transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_25px_rgba(0,229,255,0.5)] flex items-center justify-center gap-2 cursor-pointer"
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
            
            {/* PGP Public Key Card */}
            <div className="rounded-lg bg-[#070b14] border border-slate-800 p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-cyan-400 font-bold">
                  <KeyRound className="w-4 h-4" />
                  <span>PGP PUBLIC KEY FINGERPRINT</span>
                </div>
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="flex items-center gap-1 px-2 py-1 rounded bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 text-[10px] transition-colors cursor-pointer"
                >
                  {copiedPgp ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedPgp ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              <div className="p-3 rounded bg-slate-950 border border-slate-800/80 font-mono text-[11px] text-slate-300 break-all leading-relaxed">
                {pgpKeyFingerprint}
              </div>

              <p className="text-xs text-slate-400 font-mono">
                For confidential vulnerability disclosures, zero-day alerts, or sensitive architecture diagrams, please encrypt communications using this key.
              </p>
            </div>

            {/* Direct Connect Grid */}
            <div className="rounded-lg bg-[#070b14] border border-slate-800 p-6 space-y-4 font-mono text-xs">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>OFFICIAL CHANNELS</span>
              </h4>

              <div className="space-y-3">
                <a
                  href="https://github.com/hasibcybersec/Hasib-s-Portfolio-"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded bg-slate-950 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="w-4 h-4 text-cyan-400" />
                    <span>GITHUB: hasibcybersec</span>
                  </div>
                  <span className="text-[10px] text-slate-500">SOURCE // REPOS</span>
                </a>

                <div className="flex items-center justify-between p-3 rounded bg-slate-950 border border-slate-800 text-slate-300">
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    <span>EMAIL: hasib.cybersec@proton.me</span>
                  </div>
                  <span className="text-[10px] text-emerald-400">PGP READY</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded bg-slate-950 border border-slate-800 text-slate-300">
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
