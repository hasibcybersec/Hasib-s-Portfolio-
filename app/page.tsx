'use client';

import React, { useState } from 'react';
import KaliBootLoader from '@/components/KaliBootLoader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ThreatArsenal from '@/components/ThreatArsenal';
import Specializations from '@/components/Specializations';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';
import InteractiveTerminal from '@/components/InteractiveTerminal';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  const [booting, setBooting] = useState(true);

  const handleBootComplete = () => {
    setBooting(false);
  };

  const handleReboot = () => {
    setBooting(true);
  };

  return (
    <main className="min-h-screen bg-[#030712] text-slate-100 relative selection:bg-cyan-400 selection:text-slate-950">
      {/* Kali Linux Official Boot Loader Animation */}
      {booting && <KaliBootLoader onComplete={handleBootComplete} />}

      {/* Main Portfolio Layout (Loaded after boot completes) */}
      <div className={`transition-opacity duration-700 ${booting ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <Navbar onReboot={handleReboot} />
        <Hero />
        <Specializations />
        <ThreatArsenal />
        <Projects />
        <InteractiveTerminal onReboot={handleReboot} />
        <Certifications />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
