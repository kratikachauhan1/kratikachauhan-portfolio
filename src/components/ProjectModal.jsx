import React, { useEffect } from 'react';
import { X, Github, ExternalLink, CheckCircle, Code, Layers, UserCheck } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl shadow-amber-950/30 text-slate-200 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors focus:outline-none"
          aria-label="Close Project Details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-slate-800 pb-6 mb-6">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
              Project Details
            </span>
            {project.timeline && (
              <span className="px-3 py-1 text-xs font-mono rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                {project.timeline}
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-outfit text-white">
            {project.name}
          </h2>
          <p className="text-sm text-amber-300 font-medium">
            {project.tagline}
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-6">
          {/* Overview */}
          <div>
            <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-400 mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" /> Overview
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-800">
              <h4 className="text-xs uppercase tracking-wider font-bold text-amber-400 mb-2">
                Problem Solved
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {project.problemSolved}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-800">
              <h4 className="text-xs uppercase tracking-wider font-bold text-amber-300 mb-2">
                Implementation Focus
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Focused on functional logic, modular software patterns, clean API interfaces, and optimal performance.
              </p>
            </div>
          </div>

          {/* Contribution Details */}
          {project.contribution && (
            <div className="p-5 rounded-xl bg-amber-950/20 border border-amber-500/20">
              <h3 className="text-sm font-semibold text-amber-300 mb-3 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-amber-400" /> My Contributions: {project.contribution.title}
              </h3>
              <ul className="space-y-2">
                {project.contribution.details.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          <div>
            <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-2">
              <Code className="w-4 h-4 text-amber-400" /> Technologies & Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 border border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm border border-slate-600 transition-all shadow-md"
              >
                <Github className="w-4 h-4" /> View Repository
              </a>
            )}
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-500 to-amber-600 hover:from-yellow-300 hover:to-amber-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-amber-500/20"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
