import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data';
import { Search, Shield, Cpu, Activity, Zap, FileText, Server, AlertCircle } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Cpu,
  Activity,
  Shield,
  Zap,
  FileText,
  Server,
};

export default function SkillsMatrix() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredCategories = SKILL_CATEGORIES.map((cat) => {
    const filteredSkills = cat.skills.filter(
      (skill) =>
        skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        skill.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return { ...cat, skills: filteredSkills };
  }).filter(
    (cat) =>
      (selectedCategory === null || cat.id === selectedCategory) &&
      cat.skills.length > 0
  );

  return (
    <div className="space-y-6" id="skills-matrix-root">
      {/* Controls: Search and Filter Tabs */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between" id="skills-filter-row">
        {/* Category filters */}
        <div className="flex flex-wrap gap-1.5 order-2 md:order-1" id="category-filter-buttons">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all duration-300 ${
              selectedCategory === null
                ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            All Sectors
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const IconComponent = iconMap[cat.iconName] || Shield;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-all duration-300 ${
                  isSelected
                    ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                {cat.title.split(' & ')[0]}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 order-1 md:order-2" id="skills-search-box">
          <input
            type="text"
            placeholder="Search security modules..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950/60 border border-slate-800 focus:border-emerald-500/50 text-slate-200 pl-9 pr-4 py-1.5 rounded-lg text-xs font-mono outline-none focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder:text-slate-600"
          />
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="skills-categories-grid">
        {filteredCategories.map((cat) => {
          const IconComponent = iconMap[cat.iconName] || Shield;
          return (
            <div
              key={cat.id}
              className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700/50 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Sleek edge status bar */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-slate-800 group-hover:bg-emerald-500/40 transition-all duration-300" />
              
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 bg-slate-950 rounded-xl border border-slate-800/80 text-emerald-400 group-hover:border-emerald-500/30 transition-all duration-300">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-200 text-sm tracking-tight">{cat.title}</h3>
                  <p className="text-[10px] font-mono text-slate-500">// {cat.skills.length} active configurations</p>
                </div>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-semibold text-slate-300 font-mono">{skill.name}</span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/45 border border-emerald-900/40 px-1.5 py-0.2 rounded">
                        {skill.level === 5 ? 'L5 (Expert)' : skill.level === 4 ? 'L4 (Advanced)' : 'L3 (Proficient)'}
                      </span>
                    </div>

                    <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-900">
                      <div
                        className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${(skill.level / 5) * 100}%` }}
                      />
                    </div>

                    <p className="text-[11px] text-slate-400 leading-normal font-sans pl-1">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {filteredCategories.length === 0 && (
          <div className="col-span-full py-12 text-center bg-slate-900/20 border border-dashed border-slate-800 rounded-2xl" id="skills-empty-state">
            <AlertCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-xs font-mono text-slate-400">No matching security technologies or frameworks located.</p>
          </div>
        )}
      </div>
    </div>
  );
}
