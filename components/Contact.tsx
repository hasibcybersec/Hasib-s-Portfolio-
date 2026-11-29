'use client';

import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Phone, 
  Building, 
  MapPin, 
  Download, 
  CheckCircle2, 
  ArrowUpRight,
  MessageSquare,
  Copy,
  Check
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
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hasib.cyber.etarnity@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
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
    <section id="contact" className="py-20 md:py-28 bg-[#000000] border-t border-zinc-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-sky-400 uppercase mb-3">
            <MessageSquare className="w-4 h-4" />
            <span>COMMISSION & CONTACT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Get in Touch for Security Engagements
          </h2>
          <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
            Have a project or security inquiry? Feel free to reach out directly via email, WhatsApp, or through the contact form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left: Clean Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-zinc-950/60 border border-zinc-800/80 p-6 sm:p-8 shadow-xl">
              
              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-950/80 border border-emerald-800 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold text-white">Message Dispatched Successfully</h3>
                  <p className="text-sm text-zinc-400 max-w-sm mx-auto">
                    Thank you for reaching out. Hasib will review your message and respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-zinc-400 mb-1.5 uppercase tracking-wider font-mono text-[11px]">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-400 mb-1.5 uppercase tracking-wider font-mono text-[11px]">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-zinc-400 mb-1.5 uppercase tracking-wider font-mono text-[11px]">
                      Subject / Security Scope *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Web App Penetration Test / Security Audit"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-sky-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 mb-1.5 uppercase tracking-wider font-mono text-[11px]">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your platform, target scope, or security collaboration details..."
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-sky-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}

            </div>
          </div>

          {/* Right: Direct Coordinates */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Direct Official Channels */}
            <div className="rounded-3xl bg-zinc-950/60 border border-zinc-800/80 p-6 sm:p-7 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider">
                  Direct Coordinates
                </h4>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 text-[11px] font-mono text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {/* Email */}
                <a
                  href="mailto:hasib.cyber.etarnity@gmail.com"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3 truncate">
                    <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="text-xs font-medium truncate">hasib.cyber.etarnity@gmail.com</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors shrink-0" />
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/8801873510583"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs font-medium">+880 1873-510583</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-mono font-medium">WhatsApp ↗</span>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/hasibcybersec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span className="text-xs font-medium">github.com/hasibcybersec</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors shrink-0" />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/hasibcybersec/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="text-xs font-medium">linkedin.com/in/hasibcybersec</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors shrink-0" />
                </a>
              </div>

              {/* Company & Location Note */}
              <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Etarnity Global Innovation</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Khulna, BD</span>
                </div>
              </div>

            </div>

            {/* Resume Action Card */}
            {onOpenResume && (
              <div className="rounded-3xl bg-zinc-950/60 border border-zinc-800/80 p-6 flex items-center justify-between gap-4 shadow-lg">
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Official Curriculum Vitae
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1">
                    Download complete CV in PDF format.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs transition-all shrink-0 cursor-pointer shadow-sm"
                >
                  Download CV
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
