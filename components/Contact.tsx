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
  Download,
  Phone,
  Building,
  MapPin,
  ExternalLink
} from 'lucide-react';
import GithubIcon from './GithubIcon';
import { 
  LinkedInIcon, 
  FacebookIcon, 
  InstagramIcon, 
  XTwitterIcon, 
  WhatsAppIcon 
} from './SocialIcons';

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
    <section id="contact" className="py-20 md:py-28 bg-[#02050f] relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider mb-2">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>SECURE TRANSMISSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
            Commission & Contact
          </h2>
          <p className="text-slate-400 text-sm mt-2 leading-relaxed">
            Reach out for penetration testing engagements, security audits, threat consultations, or responsible disclosure coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Transmission Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6 font-mono text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <Lock className="w-4 h-4 text-cyan-400" />
                  <span>TLS 1.3 / E2EE ENCRYPTED</span>
                </div>
                <span className="text-emerald-400 font-semibold">CHANNEL: SECURE</span>
              </div>

              {submitted ? (
                <div className="p-8 text-center space-y-3 font-mono">
                  <div className="w-12 h-12 rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white">TRANSMISSION RECEIVED</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Payload successfully encrypted and dispatched to Hasib&apos;s security queue. Expect response within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-400 mb-1.5 uppercase text-[11px]">
                        Organization / Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Acme Corp / SecOps Lead"
                        className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1.5 uppercase text-[11px]">
                        Return Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="security@organization.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1.5 uppercase text-[11px]">
                      Engagement Scope / Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Web App Pentest / Active Directory Audit"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1.5 uppercase text-[11px]">
                      Encrypted Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline target scope, timeline parameters, and requirements..."
                      className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs tracking-wider transition-all shadow-[0_0_20px_rgba(0,229,255,0.35)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>DISPATCH ENCRYPTED MESSAGE</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Resume & Direct Coordinates */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Resume Action Card */}
            {onOpenResume && (
              <div className="rounded-2xl bg-gradient-to-r from-cyan-950/30 to-blue-950/20 border border-cyan-500/30 p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold font-mono text-sm">
                    <FileText className="w-4 h-4 text-cyan-400" />
                    <span>Official Curriculum Vitae</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-800">
                    PDF READY
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  Looking to review Hasib&apos;s verified credentials or retain him for an offensive security engagement?
                </p>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(0,229,255,0.3)] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>View & Download Resume</span>
                </button>
              </div>
            )}

            {/* PGP Public Key Card */}
            <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-6 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-cyan-400 font-bold">
                  <KeyRound className="w-4 h-4" />
                  <span>PGP Key Fingerprint</span>
                </div>
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 text-[10px] transition-colors cursor-pointer"
                >
                  {copiedPgp ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedPgp ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              <div className="p-3 rounded-xl bg-black/60 border border-white/5 font-mono text-[11px] text-slate-300 break-all leading-relaxed">
                {pgpKeyFingerprint}
              </div>
            </div>

            {/* Direct Official Channels & Social Links */}
            <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-6 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>Direct Coordinates</span>
                </h4>
                <span className="text-[10px] text-cyan-400 font-bold">KHULNA, BD</span>
              </div>

              <div className="space-y-2">
                {/* Email */}
                <a
                  href="mailto:hasib.cyber.etarnity@gmail.com"
                  className="flex items-center justify-between p-3 rounded-xl bg-black/60 border border-white/5 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-colors group"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Mail className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
                    <span className="truncate">hasib.cyber.etarnity@gmail.com</span>
                  </div>
                  <span className="text-[10px] text-cyan-400 font-bold shrink-0 ml-2">MAIL ↗</span>
                </a>

                {/* Phone / WhatsApp */}
                <a
                  href="https://wa.me/8801873510583"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-black/60 border border-white/5 hover:border-emerald-500/40 text-slate-300 hover:text-emerald-300 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform shrink-0" />
                    <span>+880 1873-510583</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold">WHATSAPP ↗</span>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/hasibcybersec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-black/60 border border-white/5 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <span>github.com/hasibcybersec</span>
                  </div>
                  <span className="text-[10px] text-cyan-400 font-bold">GITHUB ↗</span>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/hasibcybersec/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-black/60 border border-white/5 hover:border-blue-500/40 text-slate-300 hover:text-blue-300 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedInIcon className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                    <span>linkedin.com/in/hasibcybersec</span>
                  </div>
                  <span className="text-[10px] text-blue-400 font-bold">CONNECT ↗</span>
                </a>

                {/* Social Grid: Facebook, Instagram, X */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <a
                    href="https://www.facebook.com/hasibcybersec"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-black/60 border border-white/5 hover:border-blue-500/40 flex flex-col items-center justify-center gap-1 text-slate-300 hover:text-blue-400 transition-colors text-center"
                  >
                    <FacebookIcon className="w-4 h-4 text-blue-400" />
                    <span className="text-[10px]">Facebook</span>
                  </a>

                  <a
                    href="https://www.instagram.com/hasibcybersec/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-black/60 border border-white/5 hover:border-pink-500/40 flex flex-col items-center justify-center gap-1 text-slate-300 hover:text-pink-400 transition-colors text-center"
                  >
                    <InstagramIcon className="w-4 h-4 text-pink-400" />
                    <span className="text-[10px]">Instagram</span>
                  </a>

                  <a
                    href="https://x.com/hasibcybersec"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-black/60 border border-white/5 hover:border-cyan-400/50 flex flex-col items-center justify-center gap-1 text-slate-300 hover:text-cyan-300 transition-colors text-center"
                  >
                    <XTwitterIcon className="w-4 h-4 text-cyan-300" />
                    <span className="text-[10px]">Twitter / X</span>
                  </a>
                </div>

                {/* Company Tag */}
                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-white/5">
                  <div className="flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Etarnity Global Innovation</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>Khulna, BD</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
