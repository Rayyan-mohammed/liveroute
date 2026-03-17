import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000'
});

export const generateGraph = (n, density, topology) => api.post('/graph/generate', { n, density, topology });
export const startSim = (source_id, beta, gamma, immunity_pct, algorithm) => api.post('/sim/start', { source_id, beta, gamma, immunity_pct, algorithm });
export const stepSim = (steps = 1) => api.post('/sim/step', { steps });
export const setAlgorithm = (algorithm) => api.post('/sim/algorithm', { algorithm });
export const getState = () => api.get('/sim/state');
export const resetSim = () => api.post('/sim/reset');
// export is a GET for download, handled differently in code
export const getDijkstra = (source_id) => api.post('/sim/dijkstra', { source_id });
