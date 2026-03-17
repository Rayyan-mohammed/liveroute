import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Activity, Shield, Network, RefreshCw, Download, FastForward, Pause } from 'lucide-react';

export default function Controls({ onGenerate, onStart, onStep, onReset, onAlgorithmChange, onExport, algorithm }) {
  const [autoPlay, setAutoPlay] = useState(false);
  const [params, setParams] = useState({
    n: 80,
    density: 3,
    topology: 'random',
    beta: 0.25,
    gamma: 0.1,
    immunityPct: 5
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setParams(p => ({ ...p, [name]: ['topology'].includes(name) ? value : Number(value) }));
  };

  useEffect(() => {
    let interval;
    if (autoPlay) {
      interval = setInterval(() => {
        onStep(1);
      }, 800); // 800ms per step
    }
    return () => clearInterval(interval);
  }, [autoPlay, onStep]);

  return (
    <div className="bg-slate-800 text-slate-100 p-5 rounded-xl shadow-xl flex flex-col h-full overflow-hidden border border-slate-700/50">
      <div className="flex items-center gap-2 mb-6 border-b border-slate-700 pb-3 shrink-0">
        <Activity className="w-5 h-5 text-indigo-400" />
        <h3 className="font-semibold text-lg tracking-wide">Simulation Engine</h3>
      </div>
      
      <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        
        {/* Core Algorithm */}
        <div className="space-y-2 bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Network className="w-3 h-3 text-emerald-400" /> Algorithm
          </label>
          <select 
            value={algorithm || 'BFS'} 
            onChange={(e) => onAlgorithmChange(e.target.value)}
            className="w-full p-2.5 bg-slate-800 border border-slate-600 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
          >
            <option value="BFS">BFS (Community Rings)</option>
            <option value="DFS">DFS (Deep Chains)</option>
            <option value="PQ">Priority Queue (Target Weak)</option>
            <option value="DIJKSTRA">Dijkstra (Least Resistance)</option>
          </select>
        </div>

        {/* Network Generator */}
        <div className="space-y-4">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Network Blueprint</label>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-medium">Nodes</span>
              <input type="number" name="n" value={params.n} onChange={handleChange} className="w-full p-2 bg-slate-900 border border-slate-700 rounded text-sm focus:border-indigo-500 outline-none transition-colors" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 font-medium">Density Factor</span>
              <input type="number" name="density" value={params.density} onChange={handleChange} className="w-full p-2 bg-slate-900 border border-slate-700 rounded text-sm focus:border-indigo-500 outline-none transition-colors" />
            </div>
            <div className="col-span-2 space-y-1">
              <span className="text-[10px] text-slate-500 font-medium">Topology</span>
              <select name="topology" value={params.topology} onChange={handleChange} className="w-full p-2 bg-slate-900 border border-slate-700 rounded text-sm focus:border-indigo-500 outline-none transition-colors">
                <option value="random">Erdős-Rényi (Random)</option>
                <option value="small-world">Watts-Strogatz (Small World)</option>
                <option value="scale-free">Barabási-Albert (Scale-Free)</option>
              </select>
            </div>
          </div>
          
          <button onClick={() => onGenerate(params.n, params.density, params.topology)} className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm font-medium rounded-md transition-colors flex justify-center items-center gap-2 border border-slate-600">
            <RefreshCw className="w-4 h-4" /> Synthesize Graph
          </button>
        </div>

        <hr className="border-slate-700" />

        {/* Epidemic Logic */}
        <div className="space-y-4">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Epidemic Dynamics</label>

          <div className="space-y-1.5 focus-within:text-indigo-400 transition-colors">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-300">Transmission (β)</span>
              <span className="font-mono text-indigo-400">{params.beta}</span>
            </div>
            <input type="range" name="beta" min="0" max="1" step="0.05" value={params.beta} onChange={handleChange} className="w-full accent-indigo-500 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer" />
          </div>

          <div className="space-y-1.5 focus-within:text-blue-400 transition-colors">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-300">Recovery (γ)</span>
              <span className="font-mono text-blue-400">{params.gamma}</span>
            </div>
            <input type="range" name="gamma" min="0" max="1" step="0.05" value={params.gamma} onChange={handleChange} className="w-full accent-blue-500 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer" />
          </div>
          
          <div className="space-y-1.5 focus-within:text-green-400 transition-colors">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-300 flex items-center gap-1"><Shield className="w-3 h-3 text-green-500"/> Population Immunity</span>
              <span className="font-mono text-green-400">{params.immunityPct}%</span>
            </div>
            <input type="range" name="immunityPct" min="0" max="100" step="5" value={params.immunityPct} onChange={handleChange} className="w-full accent-green-500 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer" />
          </div>
        </div>

      </div>

      {/* Action Footers */}
      <div className="pt-5 mt-4 border-t border-slate-700 space-y-3 shrink-0">
        <button 
          onClick={() => { setAutoPlay(false); onStart(0, params.beta, params.gamma, params.immunityPct, algorithm); }} 
          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-md shadow-lg shadow-indigo-900/20 transition-all flex items-center justify-center gap-2"
        >
          <Play fill="currentColor" className="w-4 h-4" /> Initialize Outbreak
        </button>
        
        <div className="grid grid-cols-2 gap-3 mb-3">
          <button 
            onClick={() => onStep(1)} 
            className="py-2 bg-slate-700 hover:bg-slate-600 text-slate-100 font-medium rounded-md transition-colors flex justify-center items-center gap-2 border border-slate-600 shadow-sm"
          >
            <FastForward className="w-4 h-4" /> Next Tick
          </button>
          <button 
            onClick={() => setAutoPlay(!autoPlay)} 
            className={`py-2 text-slate-100 font-medium rounded-md transition-all flex justify-center items-center gap-2 border shadow-sm ${autoPlay ? 'bg-amber-600 hover:bg-amber-500 border-amber-500' : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-500'}`}
          >
            {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {autoPlay ? 'Pause' : 'Auto Play'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <button 
            onClick={() => { setAutoPlay(false); onReset(); }} 
            className="py-2 bg-red-900/30 hover:bg-red-800/50 text-red-400 font-medium rounded-md transition-colors flex justify-center items-center gap-2 border border-red-900/50"
          >
            <RotateCcw className="w-4 h-4" /> Wipe Event State
          </button>
        </div>

        <button 
          onClick={onExport} 
          className="w-full py-2 bg-slate-900 hover:bg-slate-950 text-slate-400 hover:text-slate-300 font-medium text-sm rounded-md transition-colors border border-slate-800 flex justify-center items-center gap-2"
        >
          <Download className="w-3 h-3" /> Export Telemetry CSV
        </button>
      </div>

    </div>
  );
}
