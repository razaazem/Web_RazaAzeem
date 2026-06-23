import React, { useState } from 'react';
import { CERTIFICATIONS } from '../data';
import { Award, Search, CheckCircle2, ShieldCheck, Bookmark, ShieldAlert } from 'lucide-react';

export default function CertificationsGrid() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIssuer, setSelectedIssuer] = useState<string | null>(null);

  // Extract unique issuers
  const issuers = Array.from(new Set(CERTIFICATIONS.map(c => c.issuer)));

  const filteredCerts = CERTIFICATIONS.filter((cert) => {
    const matchesSearch = cert.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          cert.issuer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIssuer = selectedIssuer === null || cert.issuer === selectedIssuer;
    return matchesSearch && matchesIssuer;
  });

  return (
    <div className="space-y-6" id="certs-root">
      {/* Search & Filter Header */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between" id="certs-filters">
        <div className="flex flex-wrap gap-1.5" id="issuer-buttons">
          <button
            onClick={() => setSelectedIssuer(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all duration-300 ${
              selectedIssuer === null
                ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            All Credentials
          </button>
          {issuers.map((issuer) => (
            <button
              key={issuer}
              onClick={() => setSelectedIssuer(issuer)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all duration-300 ${
                selectedIssuer === issuer
                  ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {issuer}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64" id="certs-search">
          <input
            type="text"
            placeholder="Search credentials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500/50 text-slate-200 pl-9 pr-4 py-1.5 rounded-lg text-xs font-mono outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all placeholder:text-slate-600"
          />
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Grid of Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="certs-grid">
        {filteredCerts.map((cert) => (
          <div
            key={cert.id}
            className="bg-slate-900/30 border border-slate-800/80 rounded-xl p-4 hover:bg-slate-900/60 hover:border-slate-700/60 transition-all duration-300 relative overflow-hidden flex flex-col justify-between group"
          >
            {/* Ambient indicator */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-cyan-500/10 transition-all duration-300" />
            
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="p-1.5 bg-slate-950 rounded-lg border border-slate-800/50 text-cyan-400 group-hover:border-cyan-500/30 transition-all duration-300">
                  <Award className="w-4 h-4" />
                </div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 flex items-center gap-1 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800">
                  <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                  {cert.year}
                </span>
              </div>

              <div>
                <h4 className="font-semibold text-slate-200 text-xs sm:text-sm tracking-tight leading-snug min-h-[40px] group-hover:text-cyan-300 transition-colors">
                  {cert.name}
                </h4>
                <p className="text-[11px] font-mono text-slate-400 mt-1">
                  Issued by: <span className="text-cyan-400">{cert.issuer}</span>
                </p>
              </div>
            </div>

            <div className="border-t border-slate-800/50 mt-3 pt-2.5 flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span>REF: SEC-V-{cert.id.toUpperCase()}</span>
              <span className="text-emerald-500/85 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Status: Valid
              </span>
            </div>
          </div>
        ))}

        {filteredCerts.length === 0 && (
          <div className="col-span-full py-12 text-center bg-slate-900/20 border border-dashed border-slate-800 rounded-2xl" id="certs-empty-state">
            <ShieldAlert className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-xs font-mono text-slate-400">No matching certified records located.</p>
          </div>
        )}
      </div>
    </div>
  );
}
