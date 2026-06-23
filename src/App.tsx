import React, { useState } from 'react';
import { PERSONAL_INFO } from './data';
import CareerTimeline from './components/CareerTimeline';
import SkillsMatrix from './components/SkillsMatrix';
import CertificationsGrid from './components/CertificationsGrid';
import ContactForm from './components/ContactForm';
import PurdueModelSim from './components/PurdueModelSim';
import SocDashboard from './components/SocDashboard';
import ProjectsGrid from './components/ProjectsGrid';
import {
  Shield,
  Activity,
  Award,
  Briefcase,
  Mail,
  Linkedin,
  MapPin,
  Terminal,
  Cpu,
  Server,
  FileText,
  Bookmark,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Zap,
  BookOpen,
  FolderGit
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const avatarImg = new URL('./assets/images/raza_cyber_avatar_1782239740946.jpg', import.meta.url).href;

type TabId = 'timeline' | 'skills' | 'projects' | 'lab' | 'certs' | 'contact';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('timeline');
  const [labView, setLabView] = useState<'purdue' | 'soc'>('purdue');
  const [isScanning, setIsScanning] = useState(true);
  const [scanState, setScanState] = useState<'SECURE' | 'SCANNING'>('SECURE');
  const [scanMessage, setScanMessage] = useState('INTEGRITY LEVEL 100%');

  const triggerManualScan = async () => {
    if (scanState === 'SCANNING') return;
    setIsScanning(true);
    setScanState('SCANNING');
    setScanMessage('DEEP ANOMALY SCANNING...');
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsScanning(false);
    setScanState('SECURE');
    setScanMessage('ASSET VERIFIED // SECURE');
  };

  const stats = [
    { label: "Valid Certifications", value: "10+", icon: Award, color: "text-cyan-400" },
    { label: "Converged Zones Secured", value: "SCADA/IT", icon: Cpu, color: "text-emerald-400" },
    { label: "Threat Platforms", value: "Nozomi/Crowdstrike", icon: Activity, color: "text-orange-400" },
    { label: "Geographic Hub", value: "Qatar", icon: MapPin, color: "text-pink-400" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-300 relative">
      {/* Abstract Glowing Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#090d16_1px,transparent_1px),linear-gradient(to_bottom,#090d16_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-md border-b border-slate-900/80 px-4 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-900 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold shadow-md shadow-emerald-950/30">
              RA
            </div>
            <div>
              <h1 className="font-display font-bold text-slate-100 text-sm tracking-tight">{PERSONAL_INFO.name}</h1>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">// Operational Technology & SOC</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-emerald-400 transition-colors p-1"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-slate-400 hover:text-emerald-400 transition-colors p-1"
              title="Email Direct"
            >
              <Mail className="w-4 h-4" />
            </a>
            <div className="hidden sm:flex items-center gap-1 text-slate-500 bg-slate-900/60 border border-slate-850 px-2.5 py-1 rounded-md text-[10px]">
              <Lock className="w-3 h-3 text-emerald-500" />
              <span>TLS 1.3 SECURE</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-10 px-4 max-w-7xl mx-auto w-full border-b border-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-[11px] font-mono text-emerald-400">
              <Shield className="w-3.5 h-3.5" />
              <span>ICS/OT & SOC Cybersecurity Specialist</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-4xl sm:text-5xl font-black font-display text-slate-100 tracking-tight leading-none bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </h2>
              <p className="text-lg sm:text-xl font-mono text-emerald-400/90 font-semibold tracking-tight">
                {PERSONAL_INFO.title}
              </p>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed font-sans max-w-3xl">
              {PERSONAL_INFO.summary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-slate-400 bg-slate-900/40 border border-slate-850 px-3 py-1.5 rounded-lg">
                <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                <span>Qatar / Pakistan</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 bg-slate-900/40 border border-slate-850 px-3 py-1.5 rounded-lg">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>SCADA Compliance Lead</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 bg-slate-900/40 border border-slate-850 px-3 py-1.5 rounded-lg">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
                <span>IEC 62443 / NIST CSF</span>
              </div>
            </div>
          </div>

          {/* Interactive Profile Avatar & Stats Dashboard */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch" id="profile-dashboard-grid">
            {/* Holographic Avatar Display */}
            <div className="sm:col-span-7 bg-slate-900/30 border border-slate-850 rounded-2xl p-4 flex flex-col justify-between backdrop-blur-sm relative overflow-hidden group" id="hologram-avatar-card">
              {/* Scanline active visual block */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/3 to-transparent pointer-events-none opacity-60 z-10" />
              
              <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                <img
                  src={avatarImg}
                  alt="Raza Azeem Cyber Profile"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-90 contrast-110 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                />
                
                {/* Cyber Scanner Laser Line */}
                {isScanning && (
                  <motion.div
                    initial={{ top: '0%' }}
                    animate={{ top: '100%' }}
                    transition={{
                      repeat: Infinity,
                      repeatType: 'reverse',
                      duration: 2.2,
                      ease: 'easeInOut'
                    }}
                    className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_rgba(52,211,153,0.8)] z-20"
                  />
                )}

                {/* Corner crosshairs */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-emerald-500/40 pointer-events-none" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-emerald-500/40 pointer-events-none" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-emerald-500/40 pointer-events-none" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-emerald-500/40 pointer-events-none" />

                {/* Badge Overlay */}
                <div className="absolute bottom-3 left-3 bg-slate-950/85 backdrop-blur-sm border border-slate-800 rounded px-2 py-0.5 text-[8px] font-mono text-emerald-400/90 tracking-widest uppercase shadow">
                  {scanState === 'SCANNING' ? 'SCAN_RUNNING' : 'SYSTEM_OPERATIONAL'}
                </div>
              </div>

              {/* Status bar & interactive trigger */}
              <div className="mt-3.5 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono border-b border-slate-900 pb-1.5">
                  <span className="text-slate-500">INTEGRITY_CHECK:</span>
                  <span className={`font-bold ${scanState === 'SCANNING' ? 'text-amber-400 animate-pulse' : 'text-emerald-400'}`}>
                    {scanMessage}
                  </span>
                </div>
                
                <button
                  onClick={triggerManualScan}
                  disabled={scanState === 'SCANNING'}
                  className="w-full bg-slate-950 hover:bg-slate-900 text-slate-300 border border-slate-800 hover:border-emerald-500/40 transition-all font-mono text-[9px] py-1.5 rounded-lg font-bold tracking-widest flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
                >
                  <Activity className={`w-3.5 h-3.5 text-emerald-400 ${scanState === 'SCANNING' ? 'animate-spin' : ''}`} />
                  {scanState === 'SCANNING' ? 'RUNNING ANOMALY SCANS...' : 'RE-SCAN SYSTEMS'}
                </button>
              </div>
            </div>

            {/* Quick Metrics (Compact stacked form) */}
            <div className="sm:col-span-5 flex flex-col justify-between gap-3" id="quick-metrics-container">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={idx}
                    className="bg-slate-900/20 border border-slate-850 p-3 rounded-xl hover:border-slate-800 transition-all flex flex-col justify-center flex-1"
                  >
                    <div className="flex items-center gap-1.5 mb-1 text-[9px] font-mono text-slate-500">
                      <Icon className={`w-3 h-3 ${stat.color}`} />
                      <span>TELEMETRY_0{idx + 1}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-200 tracking-tight leading-none">
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Tabbed Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-slate-900/80 overflow-x-auto scrollbar-none pb-px" id="navigation-tabs-row">
          <div className="flex gap-2 min-w-max">
            {(
              [
                { id: 'timeline', label: 'Experience History', icon: Briefcase },
                { id: 'skills', label: 'Competency Matrix', icon: Cpu },
                { id: 'projects', label: 'Projects & Case Studies', icon: FolderGit },
                { id: 'lab', label: 'Interactive Cyber Lab', icon: Terminal },
                { id: 'certs', label: 'Credentials & Certs', icon: Award },
                { id: 'contact', label: 'Secure Dispatch', icon: Mail }
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 outline-none cursor-pointer ${
                    isActive
                      ? 'border-emerald-500 text-emerald-400 font-semibold'
                      : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Contents */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'timeline' && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold font-display text-slate-100 tracking-tight">Employment & Missions Record</h2>
                    <p className="text-xs font-mono text-slate-500">// Timeline of official professional assignments.</p>
                  </div>
                  <CareerTimeline />
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold font-display text-slate-100 tracking-tight">Cybersecurity Technology Stack</h2>
                    <p className="text-xs font-mono text-slate-500">// Categorized telemetry of protocols, systems, and defense suites.</p>
                  </div>
                  <SkillsMatrix />
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold font-display text-slate-100 tracking-tight">Defensive & Analytical Repositories</h2>
                    <p className="text-xs font-mono text-slate-500">// Showcase of digital utilities, open-source code, and secure applications.</p>
                  </div>
                  <ProjectsGrid />
                </div>
              )}

              {activeTab === 'lab' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-bold font-display text-slate-100 tracking-tight">Interactive Cyber Lab</h2>
                      <p className="text-xs font-mono text-slate-500">// Live simulation of high-consequence OT environment & SOC triage drills.</p>
                    </div>

                    {/* Sub-selector for Cyber Labs */}
                    <div className="flex bg-slate-900 border border-slate-850 p-1 rounded-xl self-start font-mono" id="lab-toggle-row">
                      <button
                        onClick={() => setLabView('purdue')}
                        className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                          labView === 'purdue'
                            ? 'bg-emerald-500 text-slate-950 font-bold'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        Purdue Model ICS
                      </button>
                      <button
                        onClick={() => setLabView('soc')}
                        className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                          labView === 'soc'
                            ? 'bg-emerald-500 text-slate-950 font-bold'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        SOC Incident Response
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-900/10 border border-slate-900 rounded-2xl p-6">
                    {labView === 'purdue' ? <PurdueModelSim /> : <SocDashboard />}
                  </div>
                </div>
              )}

              {activeTab === 'certs' && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold font-display text-slate-100 tracking-tight">Professional Credentials</h2>
                    <p className="text-xs font-mono text-slate-500">// Accredited certifications in networks, systems, and offensive/defensive domains.</p>
                  </div>
                  <CertificationsGrid />
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold font-display text-slate-100 tracking-tight">Secure Communications Center</h2>
                    <p className="text-xs font-mono text-slate-500">// Connect securely using digital dispatch channels.</p>
                  </div>
                  <ContactForm />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900/90 py-8 px-4 mt-12 bg-slate-950/40 text-xs font-mono text-slate-500 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-emerald-400 transition-colors">Direct channel</a>
            <span>•</span>
            <a href={PERSONAL_INFO.linkedin} target="_blank" referrerPolicy="no-referrer" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">LinkedIn Profile</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
