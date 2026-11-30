'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Specializations from '@/components/Specializations';
import ExperienceEducation from '@/components/ExperienceEducation';
import SkillsSlider from '@/components/SkillsSlider';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ResumeModal from '@/components/ResumeModal';

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#000000] text-zinc-100 relative selection:bg-white selection:text-black overflow-x-hidden">
      {/* Refined subtle ambient background lighting */}
      <div 
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] pointer-events-none rounded-full blur-[180px] opacity-10 z-0"
        style={{ background: 'radial-gradient(circle, rgba(56, 189, 248, 0.4) 0%, rgba(2, 132, 199, 0.15) 50%, transparent 80%)' }}
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <Specializations />
        <ExperienceEducation />
        <SkillsSlider />
        <Projects />
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
        <Footer />
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </main>
  );
}
