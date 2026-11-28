'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ThreatArsenal from '@/components/ThreatArsenal';
import Specializations from '@/components/Specializations';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';
import InteractiveTerminal from '@/components/InteractiveTerminal';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ResumeModal from '@/components/ResumeModal';

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#010308] text-slate-100 relative selection:bg-cyan-400 selection:text-slate-950 overflow-x-hidden">
      {/* Dynamic Cyber Grid Background */}
      <div className="fixed inset-0 cyber-grid opacity-35 pointer-events-none z-0" />
      <div className="fixed inset-0 scanlines opacity-60 pointer-events-none z-0" />
      
      {/* Ambient Radial Lights */}
      <div 
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] pointer-events-none rounded-full blur-[160px] opacity-25 z-0"
        style={{ background: 'radial-gradient(circle, rgba(0, 229, 255, 0.25) 0%, rgba(2, 132, 199, 0.12) 50%, transparent 80%)' }}
      />

      {/* Main Content - Loads Instantly */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <Specializations />
        <ThreatArsenal />
        <Projects />
        <InteractiveTerminal />
        <Certifications />
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
        <Footer />
      </div>

      {/* Interactive Resume Modal & Download */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </main>
  );
}
