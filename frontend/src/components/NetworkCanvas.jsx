import React, { useRef } from 'react';
import { useGraph } from '../hooks/useGraph';
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react';

export default function NetworkCanvas({ nodes, edges, riskMap }) {
  const canvasRef = useRef(null);
  useGraph(canvasRef, nodes, edges, riskMap);

  return (
    <div className="w-full h-full bg-slate-900 rounded-xl shadow-2xl border border-slate-700/50 relative overflow-hidden group">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />
      
      {/* Legend overlay */}
      <div className="absolute top-4 left-4 bg-slate-800/80 backdrop-blur-md p-3 rounded-lg border border-slate-700/50 shadow-xl pointer-events-none transition-opacity">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-widest mb-2 border-b border-slate-700 pb-1">Legend</h4>
        <div className="space-y-1.5 text-xs text-slate-200">
          <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 bg-slate-500 rounded-full border-2 border-slate-400"></div> Susceptible</div>
          <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-red-300 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div> Infected</div>
          <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-blue-300 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div> Recovered</div>
          <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-green-300 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div> Immune</div>
          <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 bg-purple-500 rounded-full border-2 border-purple-300 shadow-[0_0_8px_rgba(168,85,247,0.8)]"></div> Patient Zero</div>
        </div>
      </div>
      
      {/* Interaction Hint */}
      <div className="absolute bottom-4 right-4 bg-slate-800/60 backdrop-blur text-slate-400 text-[10px] px-2 py-1 rounded border border-slate-700 pointer-events-none">
        Scroll to Zoom • Drag to Pan
      </div>
    </div>
  );
}
