import React, { useState } from 'react';
import { JOBS } from '../data';
import { Briefcase, MapPin, Calendar, Building2, ChevronRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function CareerTimeline() {
  const [selectedJobId, setSelectedJobId] = useState(JOBS[0].id);

  const selectedJob = JOBS.find(j => j.id === selectedJobId) || JOBS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="career-timeline-container">
      {/* Sidebar Selector */}
      <div className="lg:col-span-4 space-y-3" id="job-selector-list">
        <div className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-2 px-1">
          // Employment Index
        </div>
        {JOBS.map((job) => {
          const isActive = job.id === selectedJobId;
          return (
            <button
              key={job.id}
              id={`btn-${job.id}`}
              onClick={() => setSelectedJobId(job.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                isActive
                  ? 'bg-slate-900 border-emerald-500/50 shadow-lg shadow-emerald-950/20'
                  : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/40'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className={`font-semibold text-sm transition-colors ${isActive ? 'text-emerald-400' : 'text-slate-200'}`}>
                    {job.role}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-slate-500" />
                    {job.company}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-slate-500 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800 self-start shrink-0">
                  {job.period.split(' – ')[0]}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Experience Panel */}
      <div className="lg:col-span-8" id="job-details-panel">
        <motion.div
          key={selectedJob.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 lg:p-8 backdrop-blur-sm relative overflow-hidden"
        >
          {/* Subtle background circuit decoration */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-mono text-emerald-400 mb-2">
                <ShieldCheck className="w-3 h-3 animate-pulse" />
                Verified Mission Record
              </div>
              <h3 className="text-2xl font-bold text-slate-100 tracking-tight">
                {selectedJob.role}
              </h3>
              <p className="text-emerald-400 font-medium text-sm mt-1">
                {selectedJob.company}
              </p>
            </div>

            <div className="text-right space-y-1.5 md:self-end">
              <div className="flex items-center md:justify-end gap-1.5 text-xs text-slate-400">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>{selectedJob.period}</span>
              </div>
              <div className="flex items-center md:justify-end gap-1.5 text-xs text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>{selectedJob.location}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <h4 className="text-xs font-mono text-emerald-500 uppercase tracking-widest">// Operations Conducted</h4>
            <ul className="space-y-3">
              {selectedJob.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                  <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-800/80 pt-5">
            <h4 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-3">// Configured Systems & Tech</h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedJob.skillsUsed.map((skill, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono bg-slate-950 text-slate-300 px-3 py-1 rounded-md border border-slate-800 hover:border-emerald-500/30 hover:text-emerald-300 transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
