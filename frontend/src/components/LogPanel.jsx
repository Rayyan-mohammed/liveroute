import React, { useRef, useEffect } from 'react';
import { Activity, ShieldAlert, HeartPulse } from 'lucide-react';

export default function LogPanel({ log }) {
  const scrollRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [log]);

  if (!log || log.length === 0) {
    return (
      <div className="h-full bg-slate-800/40 rounded-xl border border-slate-700/50 p-4 flex flex-col items-center justify-center text-slate-500">
        <Activity className="w-8 h-8 mb-2 opacity-50" />
        <span className="text-xs">Awaiting Simulation Start</span>
      </div>
    );
  }

  return (
    <div className="h-full bg-slate-800/40 rounded-xl border border-slate-700/50 flex flex-col overflow-hidden shadow-lg backdrop-blur-sm">
      <div className="p-3 border-b border-slate-700/50 bg-slate-800/80 shrink-0">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Activity className="w-3 h-3 text-indigo-400" /> Event Telemetry
        </h3>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
        {log.map((entry, idx) => {
          
          let deltaI = 0;
          let deltaR = 0;
          if (idx > 0) {
              const prev = log[idx-1];
              deltaI = entry.I - prev.I;
              deltaR = entry.R - prev.R;
          } else {
              deltaI = entry.I; // first step patient zero
          }

          return (
            <div key={idx} className="bg-slate-900/60 p-2.5 rounded border border-slate-700/30 text-xs flex flex-col gap-1.5 font-mono">
              <div className="flex justify-between items-center text-slate-400">
                <span>Step {entry.step}</span>
                <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 border border-slate-700/50">T+{idx}</span>
              </div>
              
              <div className="flex gap-3">
                {deltaI > 0 && (
                  <div className="text-red-400 flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> +{deltaI} Infected
                  </div>
                )}
                {deltaR > 0 && (
                   <div className="text-blue-400 flex items-center gap-1">
                     <HeartPulse className="w-3 h-3" /> +{deltaR} Recovered
                   </div>
                )}
                {deltaI === 0 && deltaR === 0 && (
                  <div className="text-slate-500">No state changes.</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
