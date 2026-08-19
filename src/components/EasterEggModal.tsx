import React, { useState } from 'react';
import { Activity, X, Terminal, CheckCircle2, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface EasterEggModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSimulateEvent: () => void;
}

export const EasterEggModal: React.FC<EasterEggModalProps> = ({
  isOpen,
  onClose,
  onSimulateEvent,
}) => {
  const [logs, setLogs] = useState<string[]>([
    '[INIT] Telemetry sidecar connected (port 9090)',
    '[PULSE] Heartbeat OK - 24 nodes active',
    '[CONFIG] Mode: Read-Only Telemetry Ingestion',
    '[EASTER_EGG] Developer mode unlocked! 🚀',
  ]);
  const [isSimulating, setIsSimulating] = useState(false);

  if (!isOpen) return null;

  const handleRunDiagnostics = () => {
    setIsSimulating(true);
    const newLog = `[TEST_${Date.now().toString().slice(-4)}] Diagnostic sweep completed: 0 metrics dropped, TLS 1.3 verified.`;
    
    setTimeout(() => {
      setLogs((prev) => [...prev, newLog]);
      setIsSimulating(false);
      onSimulateEvent();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass-panel w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-cyan-500/30 cyan-glow space-y-6 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -right-12 -top-12 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-500/30 text-cyan-400">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                CloudPulse Diagnostic Easter Egg
              </h3>
              <p className="text-xs font-mono text-cyan-300">Secret Developer Telemetry Console</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <p className="text-sm text-slate-300 leading-relaxed">
          You discovered the CloudPulse easter egg! Trigger a simulated telemetry pulse event to update the live dashboard data in real-time.
        </p>

        {/* Terminal Log Output */}
        <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 font-mono text-xs text-slate-300 h-40 overflow-y-auto space-y-1.5">
          <div className="flex items-center gap-2 text-slate-500 border-b border-slate-900 pb-2 mb-2">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>cloudpulse-daemon.log</span>
          </div>
          {logs.map((log, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-cyan-400 shrink-0">&gt;</span>
              <span className={idx === logs.length - 1 ? 'text-emerald-400 font-medium' : 'text-slate-400'}>
                {log}
              </span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleRunDiagnostics}
            disabled={isSimulating}
            icon={
              isSimulating ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <CheckCircle2 className="w-4 h-4" />
              )
            }
          >
            {isSimulating ? 'Simulating...' : 'Simulate Telemetry Pulse'}
          </Button>
        </div>
      </div>
    </div>
  );
};
