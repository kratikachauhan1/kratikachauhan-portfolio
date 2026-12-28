import React from 'react';
import { User, MapPin } from 'lucide-react';
import { personalData } from '../data/portfolioData';
import ProfileImage from '../components/ProfileImage';

export default function About() {
  const { aboutMe } = personalData;

  return (
    <section id="about" className="py-24 bg-white/60 dark:bg-slate-900/40 relative border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-amber-600 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <User className="w-3.5 h-3.5" /> About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-slate-900 dark:text-white tracking-tight">
            Background & <span className="gradient-text">Student Journey</span>
          </h2>
        </div>

        {/* Two-Column About Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Left Column: Profile Photo Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md rounded-3xl overflow-hidden glass-card p-4 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 transition-all shadow-xl group">
              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-950">
                <ProfileImage
                  className="w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                  alt="Kratika Chauhan About Portrait"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <span className="text-xs font-mono font-semibold text-amber-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Greater Noida, UP, India
                  </span>
                  <p className="text-sm font-bold font-outfit text-white">
                    Galgotia College of Engineering and Technology
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Info Cards */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-slate-900 dark:text-white">
                Hi, I'm <span className="text-amber-600 dark:text-amber-400">Kratika</span>
              </h3>
              <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed">
                {aboutMe.intro}
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                I am deeply interested in software development, data structures & algorithmic problem solving, web technologies, and applied AI/ML. My focus is on building practical, real-world projects while continuously improving my engineering skills.
              </p>
            </div>

            {/* 4 Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {aboutMe.infoCards.map((card, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 transition-all space-y-1 shadow-sm"
                >
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
                    {card.label}
                  </span>
                  <h4 className="text-sm font-bold font-outfit text-slate-900 dark:text-white">
                    {card.value}
                  </h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block">
                    {card.detail}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
