import React, { useState } from 'react';
import { INITIAL_PURDUE_NODES } from '../data';
import { PurdueNode } from '../types';
import { ShieldAlert, ShieldCheck, Activity, Terminal, RefreshCw, Layers, Cpu, Server, Lock, AlertTriangle } from 'lucide-react';

export default function PurdueModelSim() {
  const [nodes, setNodes] = useState<PurdueNode[]>(INITIAL_PURDUE_NODES);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(INITIAL_PURDUE_NODES[4].id); // default to PLC-04
  const [isAlertActive, setIsAlertActive] = useState(true);
  const [logs, setLogs] = useState<string[]>([
    "SYS_INIT: Purdue model active monitoring initialized.",
    "NOZOMI_OT: Deep packet inspection listener attached to Hirschmann port 14.",
    "WARN: Active threat located! Level 1 Condenser Coolant PLC-04 is detecting unsegmented write cycles from Level 3."
  ]);
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  const handleApplySegmentation = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    
    const steps = [
      `CMD: Connecting to Hirschmann Switch RS-01...`,
      `CMD: Verifying current VLAN configuration on Port 14...`,
      `CMD: Executing security rule: Isolate PLC-04 subsegment [VLAN 50]`,
      `CMD: Appending air-gap rules to Level 2-to-Level 1 industrial firewall`,
      `SUCCESS: Modbus command filter policy deployed. Unverified writes dropped.`,
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 600));
      setLogs(prev => [...prev, steps[i]]);
    }

    // Update node status
    setNodes(prev => prev.map(node => {
      if (node.id === 'p-5') { // PLC-04
        return { ...node, status: 'secure' };
      }
      if (node.id === 'p-4') { // Hirschmann switch
        return { ...node, status: 'secure' };
      }
      return node;
    }));

    setIsAlertActive(false);
    setIsProcessing(false);
    setLogs(prev => [...prev, "SYSTEM_SECURE: All Purdue Model nodes aligned to IEC 62443 parameters."]);
  };

  const handleRunNozomiScan = async (nodeId: string) => {
    if (isProcessing) return;
    setIsProcessing(true);
    const target = nodes.find(n => n.id === nodeId);
    if (!target) return;

    setLogs(prev => [...prev, `NOZOMI: Initiating passive asset diagnostic on ${target.name} [IP: ${target.ipAddress}]...`]);
    
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setLogs(prev => [...prev, `NOZOMI: Asset match: DeltaV standard configuration. No active shell code found. CVE threat index: 0.0`]);
    setIsProcessing(false);
  };

  return (
    <div className="space-y-6" id="purdue-sim-container">
      {/* Simulation Banner Notice */}
      {isAlertActive ? (
        <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" id="purdue-alert-banner">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
              <AlertTriangle className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h4 className="font-bold text-slate-200 text-sm font-mono uppercase tracking-tight">Active OT Intrusion Threat</h4>
              <p className="text-xs text-slate-400 leading-normal max-w-xl">
                Level 1 Condenser Coolant PLC-04 is receiving unsegmented Modbus write instructions from unauthorized workstation IP 10.142.34.89 in Level 3.
              </p>
            </div>
          </div>
          <button
            onClick={handleApplySegmentation}
            disabled={isProcessing}
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs font-mono transition-all duration-300 shadow-md shadow-amber-500/10 cursor-pointer self-stretch sm:self-center"
          >
            {isProcessing ? "ENFORCING..." : "DEPLOY PORT SEGMENTATION"}
          </button>
        </div>
      ) : (
        <div className="bg-emerald-950/15 border border-emerald-500/30 rounded-xl p-4 flex items-center gap-3" id="purdue-safe-banner">
          <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-200 text-sm font-mono uppercase tracking-tight">Industrial Control Grid Secure</h4>
            <p className="text-xs text-slate-400">
              All plant zones segmented. Passive DPI monitors report zero active threat indicators. System compliant with IEC 62443 standards.
            </p>
          </div>
        </div>
      )}

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visual Map (Purdue Levels) */}
        <div className="lg:col-span-7 bg-slate-950/50 border border-slate-800 rounded-2xl p-5 relative flex flex-col justify-between overflow-hidden" id="purdue-visual-map">
          {/* Grid ambient background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#020617_1px,transparent_1px),linear-gradient(to_bottom,#020617_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

          <div className="relative mb-4">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">// Industrial Purdue Topology Map</span>
          </div>

          <div className="space-y-3 relative z-10">
            {/* Render levels from 4 down to 0 */}
            {[3, 2, 1, 0].map((level) => {
              const levelNodes = nodes.filter(n => n.level === level);
              return (
                <div key={level} className="border border-slate-900/60 bg-slate-950/20 rounded-xl p-3 relative">
                  {/* Label on level */}
                  <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Level {level} - {level === 3 ? 'Operations & Control (DMZ)' : level === 2 ? 'Local Control Systems' : level === 1 ? 'Process Controllers' : 'Physical Field Devices'}</span>
                    <span className="text-slate-600 font-mono text-[8px]">SEGMENTED-ZONE-{level}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {levelNodes.map((node) => {
                      const isSelected = node.id === selectedNodeId;
                      const isCompromised = isAlertActive && node.id === 'p-5';
                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`w-full text-left p-3 rounded-lg border text-xs font-mono transition-all duration-300 relative flex items-center justify-between gap-2 ${
                            isSelected
                              ? 'bg-slate-900 border-emerald-500/50 shadow-lg shadow-emerald-950/30'
                              : 'bg-slate-950/80 border-slate-900 hover:border-slate-800'
                          }`}
                        >
                          <div className="space-y-1 truncate">
                            <div className="flex items-center gap-1.5 font-bold text-slate-200">
                              <span className={`w-1.5 h-1.5 rounded-full ${isCompromised ? 'bg-amber-500 animate-ping' : node.status === 'secure' ? 'bg-emerald-500' : 'bg-cyan-500'}`} />
                              <span className="truncate">{node.name}</span>
                            </div>
                            <div className="text-[10px] text-slate-500">{node.ipAddress}</div>
                          </div>
                          <span className="text-[8px] uppercase tracking-widest text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 shrink-0">
                            {node.type}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Node Inspector & Live logs console */}
        <div className="lg:col-span-5 flex flex-col gap-6" id="purdue-sidebar">
          {/* Node Inspector */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4 flex-1 flex flex-col justify-between" id="node-inspector">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">// Node Inspector</span>
                <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  REF: {selectedNode.id.toUpperCase()}
                </span>
              </div>

              <div className="p-4 bg-slate-950/80 border border-slate-900 rounded-xl space-y-2 relative overflow-hidden">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm tracking-tight">{selectedNode.name}</h4>
                    <p className="text-[10px] font-mono text-emerald-500">Purdue Level {selectedNode.level}</p>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                    isAlertActive && selectedNode.id === 'p-5'
                      ? 'border-amber-500/30 text-amber-400 bg-amber-950/20'
                      : selectedNode.status === 'secure'
                      ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20'
                      : 'border-cyan-500/30 text-cyan-400 bg-cyan-950/20'
                  }`}>
                    {isAlertActive && selectedNode.id === 'p-5' ? "WARN" : selectedNode.status.toUpperCase()}
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-normal font-sans pt-1">
                  {selectedNode.description}
                </p>

                <div className="border-t border-slate-900 pt-2 mt-2 grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-500">
                  <div>IP Addr: <span className="text-slate-300">{selectedNode.ipAddress}</span></div>
                  <div>Protocol: <span className="text-slate-300">{selectedNode.level < 2 ? "Modbus/TCP" : "TCP/IP"}</span></div>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <button
                onClick={() => handleRunNozomiScan(selectedNode.id)}
                disabled={isProcessing}
                className="w-full bg-slate-950 border border-slate-800 hover:border-emerald-500/40 text-slate-300 font-bold py-2 rounded-lg text-xs font-mono transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 text-emerald-400 ${isProcessing ? 'animate-spin' : ''}`} />
                TRIGGER NOZOMI PASSIVE SCAN
              </button>
            </div>
          </div>

          {/* Diagnostic Console */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-56" id="purdue-logs-panel">
            <div className="bg-slate-900 border-b border-slate-850 px-4 py-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">Passive Sensor Feed</span>
              </div>
              <span className="text-[9px] font-mono text-slate-600 bg-slate-950 px-1.5 py-0.2 rounded border border-slate-900">ttyS001</span>
            </div>

            <div className="p-4 bg-slate-950 font-mono text-[10px] text-emerald-400/80 space-y-1.5 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-900">
              {logs.map((log, idx) => (
                <div key={idx} className="leading-relaxed">
                  {log.startsWith("SYS_INIT") && <span className="text-slate-500">{log}</span>}
                  {log.startsWith("WARN") && <span className="text-amber-400 font-bold">{log}</span>}
                  {log.startsWith("SUCCESS") && <span className="text-cyan-400 font-bold">{log}</span>}
                  {log.startsWith("SYSTEM_SECURE") && <span className="text-emerald-400 font-bold bg-emerald-950/20 p-1 rounded border border-emerald-900/40 block mt-1">{log}</span>}
                  {!log.startsWith("SYS_INIT") && !log.startsWith("WARN") && !log.startsWith("SUCCESS") && !log.startsWith("SYSTEM_SECURE") && <span>{log}</span>}
                </div>
              ))}
              {isProcessing && (
                <div className="text-emerald-400 flex items-center gap-1 text-[10px]">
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
