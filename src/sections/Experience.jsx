import React from 'react';
import { Briefcase, Calendar, Code, Sparkles, Building2, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-900/40 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" /> Development Timeline
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white tracking-tight">
            Projects & <span className="gradient-text">Learning Journey</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            {experienceData.summary}
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-8">
            {experienceData.timeline.map((item, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col sm:flex-row items-start ${
                  idx % 2 === 0 ? 'sm:flex-row-reverse' : ''
                } gap-6 group`}
              >
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 w-3.5 h-3.5 rounded-full bg-slate-950 border-2 border-cyan-400 z-10 hidden sm:block group-hover:scale-125 transition-transform" />

                <div className="w-full sm:w-[calc(50%-2rem)] glass-card p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition-all space-y-4 shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-950/60 text-cyan-400 border border-cyan-500/30">
                      {item.type}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" /> {item.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold font-outfit text-white">
                      {item.role}
                    </h3>
                    <p className="text-xs font-semibold text-slate-400 mt-0.5">
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.skillsUsed.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
