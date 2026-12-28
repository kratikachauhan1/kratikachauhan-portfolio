import React from 'react';
import { Code2, Award, ExternalLink, Target, Flame } from 'lucide-react';
import { dsaData } from '../data/portfolioData';

export default function CodingDSA() {
  return (
    <section id="dsa" className="py-24 bg-slate-50 dark:bg-slate-950 relative border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-amber-600 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <Code2 className="w-3.5 h-3.5" /> Problem Solving & DSA
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-slate-900 dark:text-white tracking-tight">
            Algorithmic <span className="gradient-text">Practice</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Developing analytical thinking and problem-solving skills through consistent data structures and algorithms practice.
          </p>
        </div>

        {/* Stats Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Solved Problems Card */}
          <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4 relative overflow-hidden group shadow-sm">
            <div className="p-4 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 group-hover:scale-105 transition-transform">
              <Target className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                Problems Solved
              </span>
              <div className="text-3xl font-extrabold font-outfit text-slate-900 dark:text-white flex items-baseline gap-1">
                {dsaData.problemsSolved}
                <span className="text-amber-600 dark:text-amber-400 text-base font-normal">+</span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">LeetCode Platform</span>
            </div>
          </div>

          {/* 100 Days Achievement Card */}
          <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4 relative overflow-hidden group shadow-sm">
            <div className="p-4 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 group-hover:scale-105 transition-transform">
              <Flame className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                Milestone Streak
              </span>
              <div className="text-xl font-extrabold font-outfit text-amber-600 dark:text-amber-300">
                {dsaData.achievementBadge}
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">Daily Consistency</span>
            </div>
          </div>

          {/* Profile Card & Action */}
          <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-4 shadow-sm">
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                LeetCode Profile
              </span>
              <div className="text-base font-bold font-outfit text-slate-900 dark:text-white">
                @{dsaData.username}
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">Primary Languages: C++ & Python</span>
            </div>

            <a
              href={dsaData.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-xs font-bold text-slate-950 transition-all shadow-md"
            >
              View LeetCode Profile <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Topics Grid */}
        <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
          <h3 className="text-base font-bold font-outfit text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Core Problem Solving Topics
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {dsaData.topicsCovered.map((topic, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center"
              >
                <span className="text-xs font-medium text-slate-700 dark:text-slate-200 block">{topic}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
