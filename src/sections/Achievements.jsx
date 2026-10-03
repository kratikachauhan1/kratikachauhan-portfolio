import React from 'react';
import { Award, Flame, Target, ShieldCheck } from 'lucide-react';
import { achievementsData, certificationsData } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-slate-900/40 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" /> Milestones & Badges
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white tracking-tight">
            Key <span className="gradient-text">Achievements</span>
          </h2>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {achievementsData.map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-slate-800 hover:border-amber-500/30 transition-all flex items-start gap-4 group"
            >
              <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:scale-105 transition-transform flex-shrink-0">
                {item.icon === 'Flame' ? <Flame className="w-6 h-6" /> : <Target className="w-6 h-6" />}
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-amber-400">
                    {item.issuer}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {item.date}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-outfit text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Placeholder */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 max-w-2xl mx-auto text-center space-y-2">
          <h4 className="text-sm font-bold font-outfit text-white flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" /> Certifications Ready
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Certifications can be added anytime in <code className="text-cyan-300 bg-slate-900 px-1 py-0.5 rounded">src/data/portfolioData.js</code>.
          </p>
        </div>

      </div>
    </section>
  );
}
