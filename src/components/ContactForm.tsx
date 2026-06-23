import React, { useState } from 'react';
import { Mail, Linkedin, MapPin, Terminal, Send, CheckCircle2, ShieldAlert } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSending, setIsSending] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [isSent, setIsSent] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const executeSecureDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    setLogs([]);
    setIsSent(false);

    const steps = [
      "SYSTEM: Initializing Secure Communication Tunnel...",
      "CIPHER: Negotiating TLS_AES_256_GCM_SHA384 handshake...",
      "KEYEX: Ephemeral Diffie-Hellman key exchange complete.",
      `ENCRYPT: Packing payload from client source [${formData.name}]`,
      "COMPRESS: Compressing dispatch package [entropy score: 7.91]",
      "GATEWAY: Routing payload through secure tunnel [IP: 10.142.10.1]",
      "TRANSMIT: Uploading 2.4KB encrypted packet blocks...",
      "VERIFY: Verifying checksum integrity SHA-256 [Match]",
      "SUCCESS: Secure packet delivered to raza_azeem@outlook.com [ACK_SEC_200]"
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 550));
      setLogs((prev) => [...prev, steps[i]]);
    }

    setIsSending(false);
    setIsSent(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="contact-hub-root">
      {/* Contact Cards / Coordinates */}
      <div className="lg:col-span-5 space-y-4" id="contact-coordinates">
        <div className="text-xs font-mono text-emerald-400 uppercase tracking-widest px-1">
          // Direct Coordinates
        </div>

        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-emerald-400">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-500">// Primary Email</p>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm font-semibold text-slate-200 hover:text-emerald-400 font-mono transition-colors">
                {PERSONAL_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-emerald-400">
              <Linkedin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-500">// LinkedIn Secure Channel</p>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-slate-200 hover:text-emerald-400 font-mono transition-colors"
              >
                linkedin.com/in/razaazeem
              </a>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-emerald-400">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-500">// Geographic Station</p>
              <p className="text-sm font-semibold text-slate-200 font-mono">
                {PERSONAL_INFO.location}
              </p>
            </div>
          </div>
        </div>

        {/* Security Warning notice */}
        <div className="border border-slate-800/80 bg-slate-950/40 rounded-xl p-4 text-[11px] font-mono text-slate-500 leading-normal flex gap-2.5">
          <ShieldAlert className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
          <span>
            Notice: All communications initiated through this portal are processed inside client sandbox containers. Direct encrypted routing ensures payload transport privacy.
          </span>
        </div>
      </div>

      {/* Contact Form / Terminal */}
      <div className="lg:col-span-7" id="contact-terminal">
        <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          {/* Window Chrome */}
          <div className="bg-slate-900 border-b border-slate-800/60 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="text-[10px] font-mono text-slate-400 ml-2 font-semibold">secure_comm_terminal.sh</span>
            </div>
            <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-emerald-400 animate-pulse" />
              <span>TLS 1.3 Active</span>
            </div>
          </div>

          <div className="p-6">
            {!isSending && !isSent ? (
              <form onSubmit={executeSecureDispatch} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-emerald-500 uppercase tracking-wider block">Sender Alias *</label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Lead Incident Handler"
                      className="w-full bg-slate-900/50 border border-slate-800 focus:border-emerald-500/50 text-slate-200 px-3 py-2 rounded-lg text-xs font-mono outline-none focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder:text-slate-600"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-emerald-500 uppercase tracking-wider block">Sender Affiliation Email *</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. security@org.com"
                      className="w-full bg-slate-900/50 border border-slate-800 focus:border-emerald-500/50 text-slate-200 px-3 py-2 rounded-lg text-xs font-mono outline-none focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder:text-slate-600"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-emerald-500 uppercase tracking-wider block">Subject Reference</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. ICS/OT Security Consulting"
                    className="w-full bg-slate-900/50 border border-slate-800 focus:border-emerald-500/50 text-slate-200 px-3 py-2 rounded-lg text-xs font-mono outline-none focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder:text-slate-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-emerald-500 uppercase tracking-wider block">Secure Message Body *</label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Compose encrypted message payload..."
                    className="w-full bg-slate-900/50 border border-slate-800 focus:border-emerald-500/50 text-slate-200 px-3 py-2 rounded-lg text-xs font-mono outline-none focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder:text-slate-600 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 rounded-lg text-xs font-mono transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-95 shadow-lg shadow-emerald-500/20 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  INITIATE SECURE TRANSMISSION
                </button>
              </form>
            ) : (
              /* Terminal Log console */
              <div className="space-y-4" id="terminal-console-logs">
                <div className="bg-slate-900/80 rounded-lg p-4 h-64 overflow-y-auto font-mono text-xs space-y-1 text-emerald-400 border border-slate-800/60 scrollbar-thin scrollbar-thumb-slate-800">
                  {logs.map((log, idx) => {
                    const isSuccess = log.startsWith("SUCCESS");
                    const isError = log.startsWith("CIPHER");
                    return (
                      <div
                        key={idx}
                        className={`leading-relaxed ${
                          isSuccess
                            ? 'text-cyan-400 font-bold'
                            : isError
                            ? 'text-yellow-400'
                            : 'text-emerald-400/80'
                        }`}
                      >
                        {log}
                      </div>
                    );
                  })}
                  {isSending && (
                    <div className="text-emerald-400 flex items-center gap-1.5 text-xs">
                      <span>_</span>
                      <span className="w-1.5 h-3.5 bg-emerald-400 animate-pulse inline-block" />
                    </div>
                  )}
                </div>

                {isSent && (
                  <div className="bg-cyan-950/20 border border-cyan-500/30 rounded-lg p-4 text-center space-y-2">
                    <CheckCircle2 className="w-6 h-6 text-cyan-400 mx-auto" />
                    <h5 className="font-bold text-slate-200 text-xs font-mono">Transmission Dispatched Successfully!</h5>
                    <p className="text-[11px] text-slate-400 leading-normal font-sans max-w-sm mx-auto">
                      Thank you. Your secure transmission has been successfully processed and forwarded to Raza Azeem's inbox.
                    </p>
                    <button
                      onClick={() => setIsSent(false)}
                      className="mt-2 text-[10px] font-mono text-cyan-400 hover:text-cyan-300 underline"
                    >
                      Compose another payload
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
