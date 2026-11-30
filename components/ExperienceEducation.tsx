'use client';

import React, { useState } from 'react';
import { Briefcase, GraduationCap, Building2, Gamepad2, Calendar, MapPin } from 'lucide-react';

interface LogoImageProps {
  src: string;
  alt: string;
  fallback: React.ReactNode;
}

function LogoImage({ src, alt, fallback }: LogoImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="w-full h-full object-contain select-none"
    />
  );
}

export default function ExperienceEducation() {
  const experiences = [
    {
      organization: 'Etarnity Global Innovation',
      role: 'Co-Founder & Chief Information Security Officer (CISO)',
      period: 'Current',
      location: 'Khulna, Bangladesh',
      logo: '/logos/etarnity.webp',
      fallbackIcon: <Building2 className="w-5 h-5 text-zinc-300" />,
      description:
        'Leading information security architecture, web application penetration testing, vulnerability assessments, and secure full-stack platform engineering.',
    },
    {
      organization: 'Obsesni7 Game Studio',
      role: 'Game Alpha Tester & Planning / HR Department',
      period: 'Experience',
      location: 'Remote / Studio',
      logo: '/logos/obsesni7.webp',
      fallbackIcon: <Gamepad2 className="w-5 h-5 text-zinc-300" />,
      description:
        'Executed pre-release game alpha testing, gameplay QA, and issue reproduction while supporting team planning and human resources coordination.',
    },
  ];

  const education = [
    {
      institution: 'Khulna Polytechnic Institute (KPI)',
      degree: 'Diploma in Engineering — Computer Science & Technology (CST)',
      session: 'Session 2025–2026 (Currently Running)',
      location: 'Khulna, Bangladesh',
      logo: '/logos/kpi.webp',
      fallbackIcon: <GraduationCap className="w-5 h-5 text-zinc-300" />,
      description:
        'Pursuing a Diploma in Computer Science & Technology with a focus on software engineering, networking, and cybersecurity fundamentals.',
    },
  ];

  return (
    <section id="experience" className="py-20 md:py-24 bg-[#09090b] border-t border-zinc-800/80 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        
        {/* Work Experience */}
        <div>
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 mb-3">
              <Briefcase className="w-4 h-4 text-zinc-400" />
              <span>Work experience</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
              Professional journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((exp) => (
              <div
                key={exp.organization}
                className="rounded-2xl bg-zinc-900/40 border border-zinc-800 p-6 sm:p-7 flex flex-col justify-between hover:border-zinc-700 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 p-2 flex items-center justify-center shrink-0 overflow-hidden">
                      <LogoImage
                        src={exp.logo}
                        alt={exp.organization}
                        fallback={exp.fallbackIcon}
                      />
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="text-lg font-medium text-zinc-100 tracking-tight">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-zinc-300 mt-1 font-medium">
                    {exp.organization}
                  </p>
                  <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-zinc-800/60 flex items-center gap-2 text-xs text-zinc-500">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{exp.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Educational Qualification */}
        <div>
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 mb-3">
              <GraduationCap className="w-4 h-4 text-zinc-400" />
              <span>Educational qualification</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
              Academic background
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-2xl bg-zinc-900/40 border border-zinc-800 p-6 sm:p-7 hover:border-zinc-700 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 p-2 flex items-center justify-center shrink-0 overflow-hidden">
                      <LogoImage
                        src={edu.logo}
                        alt={edu.institution}
                        fallback={edu.fallbackIcon}
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-zinc-100 tracking-tight">
                        {edu.institution}
                      </h3>
                      <p className="text-sm text-zinc-300 mt-0.5 font-medium">
                        {edu.degree}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium self-start sm:self-center">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{edu.session}</span>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                  {edu.description}
                </p>

                <div className="pt-4 mt-4 border-t border-zinc-800/60 flex items-center gap-2 text-xs text-zinc-500">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{edu.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
