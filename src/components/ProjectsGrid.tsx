import React from 'react';
import { PROJECTS } from '../data';
import { Terminal, FolderGit, Cpu, ArrowUpRight, Github } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProjectsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="projects-grid-container">
      {PROJECTS.map((project, idx) => {
        return (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="group relative bg-slate-900/40 border border-slate-850 hover:border-emerald-500/40 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 flex flex-col justify-between"
            id={`project-card-${project.id}`}
          >
            {/* Corner cyber-brackets decoration */}
            <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-slate-800/60 group-hover:border-emerald-500/30 transition-colors pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-slate-800/60 group-hover:border-emerald-500/30 transition-colors pointer-events-none" />
            
            <div className="space-y-4">
              {/* Header metadata row */}
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span className="flex items-center gap-1">
                  <Terminal className="w-3 h-3 text-emerald-400" />
                  <span>SEC_REPOSITORY_0{idx + 1}</span>
                </span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-850 text-emerald-400 font-bold uppercase tracking-wider text-[9px]">
                  {project.category}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold font-display text-slate-100 group-hover:text-emerald-300 transition-colors flex items-center gap-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">
                  {project.description}
                </p>
                {project.detailedDescription && (
                  <p className="text-slate-500 text-[11px] leading-relaxed font-sans border-l-2 border-slate-800/80 pl-2.5 mt-2">
                    {project.detailedDescription}
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Tech Tags & Links */}
            <div className="mt-5 pt-4 border-t border-slate-900/60 space-y-4">
              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="text-[10px] font-mono bg-slate-950/80 text-slate-300 px-2 py-0.5 rounded border border-slate-900 group-hover:border-slate-800 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links Action Row */}
              <div className="flex items-center justify-between pt-1">
                <div className="text-[9px] font-mono text-slate-500">
                  STATUS: <span className="text-emerald-500 font-semibold animate-pulse">ACTIVE_DEPLOY</span>
                </div>
                
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 bg-slate-950 hover:bg-slate-900 text-slate-300 hover:text-emerald-400 border border-slate-850 hover:border-emerald-500/30 px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer"
                      title="View GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer"
                    >
                      <span>Launch</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <a
                      href={project.githubUrl || "https://github.com/razaazem/Portfolio"}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer"
                    >
                      <span>Showcase</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
