import React, { useState } from 'react';
import { useSimulation } from './hooks/useSimulation';
import Controls from './components/Controls';
import StatsBar from './components/StatsBar';
import NetworkCanvas from './components/NetworkCanvas';
import SIRChart from './components/SIRChart';
import LogPanel from './components/LogPanel';
import { Share2, Code2 } from 'lucide-react';

function App() {
  const { state, riskMap, generate, start, step, setAlgo, reset, getRiskMap } = useSimulation();
  const [algorithm, setAlgorithmLocal] = useState('BFS');

  const handleAlgorithmChange = (algo) => {
    setAlgorithmLocal(algo);
    setAlgo(algo);
    if (algo === 'DIJKSTRA') {
        getRiskMap(0);
    }
  };

  const handleExport = () => {
      window.open((import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/sim/export', '_blank');
  };

  return (
    <div className="h-screen w-screen bg-slate-950 text-slate-200 font-sans flex flex-col overflow-hidden selection:bg-indigo-500/30">
      {/* Top Navigation / Header */}
      <header className="bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="px-6 py-4 flex items-center justify-between mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Share2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 tracking-tight">
                LiveRoute
              </h1>
              <p className="text-[10px] text-indigo-400 font-semibold tracking-widest uppercase">Epidemic Simulator</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
            <div className="flex items-center gap-2 bg-slate-800 py-1.5 px-3 rounded-full border border-slate-700">
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span>O(V+E) Engine</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <main className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto lg:overflow-hidden mx-auto w-full max-w-[1920px]">
        
        {/* Top Stats Strip */}
        <section className="shrink-0">
          <StatsBar stats={state.stats} step={state.step} />
        </section>

        {/* Responsive Grid */}
        <section className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0 lg:overflow-hidden">
          
          {/* Left Column: Controls (3/12 width) */}
          <div className="lg:col-span-3 h-[600px] lg:h-full overflow-hidden flex flex-col">
            <Controls 
              onGenerate={generate} 
              onStart={start} 
              onStep={step} 
              onReset={reset}
              onAlgorithmChange={handleAlgorithmChange}
              onExport={handleExport}
              algorithm={algorithm}
            />
          </div>
          
          {/* Center Column: Network Visualization (6/12 width) */}
          <div className="lg:col-span-6 h-[800px] lg:h-full flex flex-col gap-4 min-h-0 lg:overflow-hidden">
            <div className="flex-[2] min-h-[400px] lg:min-h-0 h-full w-full">
              <NetworkCanvas nodes={state.nodes} edges={state.edges} riskMap={riskMap} />
            </div>
            {/* Chart below the canvas */}
            <div className="flex-[1] min-h-[250px] lg:min-h-0 h-full w-full">
               <SIRChart log={state.log} />
            </div>
          </div>

          {/* Right Column: Analytics & Logs (3/12 width) */}
          <div className="lg:col-span-3 h-[400px] lg:h-full min-h-0 overflow-hidden flex flex-col">
            <LogPanel log={state.log} />
          </div>

        </section>
      </main>
    </div>
  );
}

export default App;
