import React from 'react';
import { ArrowDown, Github, Linkedin, Download, Code2, MapPin } from 'lucide-react';
import { personalData, dsaData } from '../data/portfolioData';
import ProfileImage from '../components/ProfileImage';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] lg:min-h-screen pt-32 pb-16 flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300"
    >
      {/* Background Lighting Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-yellow-500/15 via-amber-500/10 to-yellow-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium tracking-wide shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-500 dark:bg-amber-400 animate-pulse" />
              <span>Hi, I'm</span>
              <span className="text-slate-400 dark:text-slate-600">•</span>
              <span className="text-amber-600 dark:text-amber-400 font-semibold">CSE Student</span>
            </div>

            {/* Name & Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-outfit text-slate-900 dark:text-white tracking-tight leading-tight">
                <span className="gradient-text">{personalData.name}</span>
              </h1>
              <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-slate-700 dark:text-slate-300 font-outfit">
                {personalData.role}
              </h2>
            </div>

            {/* Bio */}
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              {personalData.bio}
            </p>

            {/* College & Stats Badges */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400 font-mono pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Galgotia College • Greater Noida
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 shadow-sm">
                <Code2 className="w-3.5 h-3.5 text-amber-600 dark:text-yellow-400" /> {dsaData.problemsSolved}+ LeetCode Solved
              </span>
            </div>

            {/* CTA Buttons & Social Icons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 w-full">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-yellow-400 via-amber-500 to-amber-600 hover:from-yellow-300 hover:to-amber-500 shadow-lg shadow-amber-500/20 transition-all duration-300 hover:-translate-y-0.5"
                >
                  View My Projects
                </a>

                <a
                  href={personalData.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-800 hover:border-amber-500/50 transition-all duration-300 shadow-sm"
                >
                  <Download className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Download Resume
                </a>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-3 pt-2 sm:pt-0 sm:ml-2">
                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 border border-slate-200 dark:border-slate-800 transition-colors shadow-sm"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 border border-slate-200 dark:border-slate-800 transition-colors shadow-sm"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href={personalData.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 border border-slate-200 dark:border-slate-800 transition-colors shadow-sm"
                  aria-label="LeetCode Profile"
                >
                  <Code2 className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Hero Visual: Profile Photo Frame */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 group">
              
              {/* Gold / Amber Glow Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-amber-500/30 via-yellow-500/20 to-amber-600/30 blur-xl opacity-70 group-hover:opacity-100 transition duration-500" />
              
              {/* Photo Frame */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-900 border-2 border-amber-500/40 dark:border-amber-500/30 shadow-2xl shadow-amber-950/20 dark:shadow-amber-950/40">
                <ProfileImage
                  className="w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                  alt="Kratika Chauhan Profile Photo"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                
                {/* Corner Tag */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-xs font-semibold font-outfit text-white">Kratika Chauhan</span>
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-amber-300 px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/30">
                    BTech CSE
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 flex justify-center">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors text-xs font-medium"
          >
            <span>Learn More About Me</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>

      </div>
    </section>
  );
}
