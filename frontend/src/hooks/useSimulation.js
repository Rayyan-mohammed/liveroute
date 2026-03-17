import { useState, useCallback, useEffect } from 'react';
import * as client from '../api/client';

export function useSimulation() {
  const [state, setState] = useState({
    nodes: [],
    edges: [],
    stats: { S: 0, I: 0, R: 0, M: 0, P: 0 },
    log: [],
    step: 0
  });
  
  const [riskMap, setRiskMap] = useState(null);

  const fetchState = useCallback(async () => {
    try {
      const res = await client.getState();
      setState(res.data);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const generate = async (n, density, top) => {
    const res = await client.generateGraph(n, density, top);
    setState(res.data);
    setRiskMap(null);
  };

  const start = async (sourceId, beta, gamma, immunityPct, algorithm) => {
    const res = await client.startSim(sourceId, beta, gamma, immunityPct, algorithm);
    setState(res.data);
    setRiskMap(null);
  };

  const step = async (count = 1) => {
    const res = await client.stepSim(count);
    setState(res.data);
  };

  const setAlgo = async (algorithm) => {
    await client.setAlgorithm(algorithm);
  };

  const reset = async () => {
    const res = await client.resetSim();
    setState(res.data);
  };
  
  const getRiskMap = async (sourceId) => {
      const res = await client.getDijkstra(sourceId);
      setRiskMap(res.data.risk_map);
  };

  useEffect(() => {
    fetchState();
  }, [fetchState]);

  return { state, riskMap, generate, start, step, setAlgo, reset, fetchState, getRiskMap };
}
