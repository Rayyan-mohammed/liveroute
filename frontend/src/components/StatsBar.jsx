import React from 'react';
import { Users, AlertTriangle, ShieldCheck, ActivitySquare, BrainCircuit, Hash } from 'lucide-react';

export default function StatsBar({ stats, step }) {
  const total = (stats.S || 0) + (stats.I || 0) + (stats.R || 0) + (stats.M || 0) + (stats.P || 0);
  const I_total = (stats.I || 0) + (stats.P || 0);
  const R0 = I_total > 0 ? ((I_total + (stats.R || 0)) / I_total).toFixed(2) : "0.00";

  const cards = [
    { label: 'Time Step', value: step, icon: Hash, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
    { label: 'Susceptible', value: stats.S || 0, icon: Users, color: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/20' },
    { label: 'Infected', value: I_total, icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
    { label: 'Recovered', value: stats.R || 0, icon: ActivitySquare, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { label: 'Immune', value: stats.M || 0, icon: ShieldCheck, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
    { label: 'Est. R₀', value: R0, icon: BrainCircuit, color: 'text-fuchsia-400', bg: 'bg-fuchsia-500/10', border: 'border-fuchsia-500/20' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div key={i} className={`flex flex-col p-4 rounded-xl border relative overflow-hidden backdrop-blur-sm bg-slate-800/40 ${c.border} shadow-lg`}>
            <div className="flex justify-between items-start z-10 w-full mb-2">
              <span className={`text-[10px] font-bold uppercase tracking-wider ${c.color} opacity-80`}>{c.label}</span>
              <Icon className={`w-4 h-4 ${c.color} opacity-50`} />
            </div>
            <div className="text-3xl font-light font-mono text-white tracking-tight z-10">
              {c.value}
            </div>
            {/* Ambient Background Glow based on card theme */}
            <div className={`absolute -right-4 -bottom-4 w-20 h-20 rounded-full blur-2xl ${c.bg} pointer-events-none`}></div>
          </div>
        );
      })}
    </div>
  );
}
