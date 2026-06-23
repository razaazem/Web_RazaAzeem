import React, { useState } from 'react';
import { SEED_ALERTS } from '../data';
import { ThreatAlert } from '../types';
import { AlertCircle, Terminal, CheckSquare, Square, Play, ShieldAlert, CheckCircle2, ShieldCheck, Activity, Search } from 'lucide-react';

export default function SocDashboard() {
  const [alerts, setAlerts] = useState<ThreatAlert[]>(SEED_ALERTS);
  const [selectedAlertId, setSelectedAlertId] = useState<string>(SEED_ALERTS[0].id);
  const [playbookProgress, setPlaybookProgress] = useState<Record<string, number>>({
    "ALT-8042": 0,
    "ALT-7120": 0,
    "ALT-5412": 0
  });
  const [isExecuting, setIsExecuting] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<Record<string, string[]>>({
    "ALT-8042": ["SOC_FEED: Loaded Nozomi alert ALT-8042."],
    "ALT-7120": ["SOC_FEED: Loaded CrowdStrike Falcon telemetry."],
    "ALT-5412": ["SOC_FEED: Loaded Firewall gateway logs."]
  });

  const selectedAlert = alerts.find(a => a.id === selectedAlertId) || alerts[0];
  const currentProgress = playbookProgress[selectedAlert.id] || 0;
  const currentLogs = terminalLogs[selectedAlert.id] || [];

  const handleExecuteStep = async () => {
    if (isExecuting) return;
    const totalSteps = selectedAlert.playbook.length;
    if (currentProgress >= totalSteps) return;

    setIsExecuting(true);
    const activeStepText = selectedAlert.playbook[currentProgress];
    
    // Simulate API execution
    const newLogMsg = `ACTION: Deploying playbook mitigation - "${activeStepText}"`;
    setTerminalLogs(prev => ({
      ...prev,
      [selectedAlert.id]: [...(prev[selectedAlert.id] || []), newLogMsg]
    }));

    await new Promise(resolve => setTimeout(resolve, 800));

    const updatedProgress = currentProgress + 1;
    setPlaybookProgress(prev => ({
      ...prev,
      [selectedAlert.id]: updatedProgress
    }));

    const resultLogMsg = `SUCCESS: Remediation action verified. Status: SECURE.`;
    setTerminalLogs(prev => ({
      ...prev,
      [selectedAlert.id]: [...(prev[selectedAlert.id] || []), resultLogMsg]
    }));

    // Update alert status
    if (updatedProgress === totalSteps) {
      setAlerts(prev => prev.map(a => {
        if (a.id === selectedAlert.id) {
          return { ...a, status: 'RESOLVED' };
        }
        return a;
      }));
      setTerminalLogs(prev => ({
        ...prev,
        [selectedAlert.id]: [...(prev[selectedAlert.id] || []), `SYSTEM_INCIDENT_RESOLVED: Alert ${selectedAlert.id} is now safe and archived.`]
      }));
    } else {
      setAlerts(prev => prev.map(a => {
        if (a.id === selectedAlert.id && a.status === 'OPEN') {
          return { ...a, status: 'INVESTIGATING' };
        }
        return a;
      }));
    }

    setIsExecuting(false);
  };

  const severityColor = (sev: string) => {
    switch (sev) {
      case 'CRITICAL': return 'text-red-400 bg-red-950/35 border-red-900/40';
      case 'HIGH': return 'text-orange-400 bg-orange-950/25 border-orange-900/30';
      case 'MEDIUM': return 'text-yellow-400 bg-yellow-950/25 border-yellow-900/30';
      default: return 'text-blue-400 bg-blue-950/25 border-blue-900/30';
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6" id="soc-dashboard-root">
      {/* Sidebar List of Alerts */}
      <div className="xl:col-span-4 space-y-3" id="alerts-sidebar-pane">
        <div className="text-xs font-mono text-emerald-400 uppercase tracking-widest px-1 flex items-center justify-between">
          <span>// Security Operations Alerts</span>
          <span className="text-[10px] text-slate-500 font-normal">{alerts.filter(a => a.status !== 'RESOLVED').length} Active</span>
        </div>

        <div className="space-y-2.5">
          {alerts.map((alert) => {
            const isActive = alert.id === selectedAlertId;
            const progress = playbookProgress[alert.id] || 0;
            const isResolved = alert.status === 'RESOLVED';
            return (
              <button
                key={alert.id}
                onClick={() => setSelectedAlertId(alert.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 relative overflow-hidden flex flex-col gap-2 ${
                  isActive
                    ? 'bg-slate-900 border-emerald-500/50 shadow-lg shadow-emerald-950/15'
                    : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Active selection bar */}
                {isActive && <div className="absolute top-0 bottom-0 left-0 w-1 bg-emerald-500" />}

                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border ${severityColor(alert.severity)}`}>
                    {alert.severity}
                  </span>
                  <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded ${
                    isResolved
                      ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-900/40'
                      : alert.status === 'INVESTIGATING'
                      ? 'bg-amber-950/30 text-amber-400 border border-amber-900/40'
                      : 'bg-slate-900 text-slate-400 border border-slate-800'
                  }`}>
                    {alert.status}
                  </span>
                </div>

                <div className="truncate">
                  <h4 className="font-semibold text-xs text-slate-200 truncate group-hover:text-emerald-400">
                    {alert.title}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">// {alert.source}</p>
                </div>

                <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 border-t border-slate-900/50 pt-2 mt-1">
                  <span>ID: {alert.id}</span>
                  <span>{alert.timestamp}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Alert Investigation & Playbook Console */}
      <div className="xl:col-span-8 flex flex-col gap-6" id="alert-mitigation-panel">
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between h-full min-h-[500px]">
          {/* Top Info section */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${severityColor(selectedAlert.severity)}`}>
                    {selectedAlert.severity}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">// Category: {selectedAlert.category}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-100 tracking-tight mt-2">
                  {selectedAlert.title}
                </h3>
              </div>

              <div className="text-right sm:self-center">
                <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                  {selectedAlert.id}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <h4 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">// Briefing</h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {selectedAlert.description}
              </p>
            </div>

            {/* Split layout: Raw JSON payload vs. Playbook actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
              {/* Event payload */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5" />
                  Telemetry Source Output
                </h4>
                <div className="bg-slate-950 border border-slate-850 rounded-xl p-3 h-60 overflow-y-auto font-mono text-[10px] text-cyan-400/90 leading-relaxed scrollbar-thin scrollbar-thumb-slate-900">
                  <pre className="whitespace-pre-wrap">{selectedAlert.rawPayload}</pre>
                </div>
              </div>

              {/* Playbook checklist */}
              <div className="space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest flex items-center gap-1">
                    <CheckSquare className="w-3.5 h-3.5" />
                    Incident Playbook Steps
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {selectedAlert.playbook.map((step, idx) => {
                      const isCompleted = idx < currentProgress;
                      const isActiveStep = idx === currentProgress;
                      return (
                        <div
                          key={idx}
                          className={`flex items-start gap-2.5 p-2 rounded-lg border transition-all ${
                            isCompleted
                              ? 'bg-emerald-950/10 border-emerald-950/20 text-slate-400'
                              : isActiveStep
                              ? 'bg-slate-900 border-slate-700 text-slate-200'
                              : 'bg-slate-950/30 border-slate-950 text-slate-600'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <Square className={`w-4 h-4 shrink-0 mt-0.5 ${isActiveStep ? 'text-emerald-400 animate-pulse' : 'text-slate-700'}`} />
                          )}
                          <span className="text-xs font-sans leading-normal">
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Remediation controls */}
                <div className="pt-2">
                  {selectedAlert.status === 'RESOLVED' ? (
                    <div className="bg-emerald-950/25 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-center gap-2 text-emerald-400 text-xs font-mono font-bold">
                      <ShieldCheck className="w-4 h-4 animate-pulse" />
                      INCIDENT MITIGATION COMPLETE
                    </div>
                  ) : (
                    <button
                      onClick={handleExecuteStep}
                      disabled={isExecuting}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold py-2.5 rounded-xl text-xs font-mono tracking-wider flex items-center justify-center gap-1.5 active:scale-98 transition-all shadow-md shadow-emerald-500/15 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      {isExecuting ? "EXECUTING COMMAND..." : "EXECUTE PLAYBOOK STEP"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Mini-Console for Live Actions output */}
          <div className="bg-slate-950 border border-slate-850 rounded-xl overflow-hidden mt-5" id="soc-logs-console">
            <div className="bg-slate-900 px-3 py-1.5 border-b border-slate-850 flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-1 text-emerald-400/90 font-bold">
                <Terminal className="w-3 h-3" />
                Active Playbook Execution Shell
              </span>
              <span>PID: 1042</span>
            </div>
            <div className="p-3 font-mono text-[9px] text-emerald-400/75 h-24 overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-slate-900">
              {currentLogs.map((log, idx) => (
                <div key={idx} className="leading-relaxed">
                  {log.startsWith("SOC_FEED") && <span className="text-slate-500">{log}</span>}
                  {log.startsWith("ACTION") && <span className="text-cyan-400">{log}</span>}
                  {log.startsWith("SUCCESS") && <span className="text-emerald-400 font-semibold">{log}</span>}
                  {log.startsWith("SYSTEM_INCIDENT_RESOLVED") && <span className="text-emerald-400 font-bold bg-emerald-950/25 p-1 rounded border border-emerald-900/40 block mt-1">{log}</span>}
                  {!log.startsWith("SOC_FEED") && !log.startsWith("ACTION") && !log.startsWith("SUCCESS") && !log.startsWith("SYSTEM_INCIDENT_RESOLVED") && <span>{log}</span>}
                </div>
              ))}
              {isExecuting && (
                <div className="flex items-center gap-1 text-emerald-400 text-[10px]">
                  <span>_</span>
                  <span className="w-1.5 h-3 bg-emerald-400 animate-pulse inline-block" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
