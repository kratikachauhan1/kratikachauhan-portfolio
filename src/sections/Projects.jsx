import React, { useState } from 'react';
import { FolderGit2, Github, ExternalLink, Info, ArrowRight } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ProjectModal from '../components/ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 bg-white/60 dark:bg-slate-900/40 relative border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-amber-600 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <FolderGit2 className="w-3.5 h-3.5" /> Project Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-slate-900 dark:text-white tracking-tight">
            Featured <span className="gradient-text">Software Projects</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Practical software applications covering full-stack integration, AI/ML inference wrappers, and data processing.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between group shadow-lg"
            >
              <div>
                {/* Banner / Visual Header */}
                <div
                  className="h-44 p-6 relative flex flex-col justify-between overflow-hidden"
                  style={{ background: project.imagePlaceholder }}
                >
                  <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]" />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md text-[10px] uppercase font-mono font-bold tracking-wider bg-slate-900/90 text-amber-400 border border-slate-800">
                        {project.technologies[0]}
                      </span>
                      {project.timeline && (
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-medium bg-slate-900/80 text-slate-300 border border-slate-800">
                          {project.timeline}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-slate-300 hover:text-white transition-colors"
                      aria-label={`View details for ${project.name}`}
                    >
                      <Info className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold font-outfit text-white group-hover:text-amber-300 transition-colors">
                      {project.name}
                    </h3>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 space-y-4">
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 block mb-1">
                      Problem Solved
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug line-clamp-2">
                      {project.problemSolved}
                    </p>
                  </div>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 pt-0">
                <div className="flex items-center justify-between gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                    >
                      <Github className="w-4 h-4" /> Repository
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500">Repository</span>
                  )}

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 dark:hover:text-amber-300 transition-colors"
                    >
                      Live Demo <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : null}

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 dark:hover:text-amber-300 transition-colors"
                  >
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
