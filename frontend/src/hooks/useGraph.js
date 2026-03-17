import { useEffect, useRef } from 'react';

const COLORS = {
  S: { fill: '#334155', stroke: '#64748b', glow: 'transparent' }, // Slate
  I: { fill: '#ef4444', stroke: '#fca5a5', glow: '#ef4444' }, // Neon Red
  R: { fill: '#3b82f6', stroke: '#93c5fd', glow: '#3b82f6' }, // Neon Blue
  M: { fill: '#22c55e', stroke: '#86efac', glow: '#22c55e' }, // Neon Green
  P: { fill: '#a855f7', stroke: '#d8b4fe', glow: '#a855f7' }  // Neon Purple
};

export function useGraph(canvasRef, nodes, edges, riskMap) {
  const stateRef = useRef({
    positions: {},
    velocities: {},
    transform: { x: 0, y: 0, k: 1 },
    isDragging: false,
    dragNode: null,
    mouse: { x: 0, y: 0 },
    width: 0,
    height: 0
  });

  // Initialize nodes and run physics
  useEffect(() => {
    const s = stateRef.current;
    
    // Initialize new nodes
    nodes.forEach(n => {
      if (!s.positions[n.id]) {
        s.positions[n.id] = {
          x: (Math.random() - 0.5) * 400,
          y: (Math.random() - 0.5) * 400
        };
        s.velocities[n.id] = { x: 0, y: 0 };
      }
    });

    let animationFrameId;

    const tick = () => {
      // Physics Constants
      const REPULSION = 1200;
      const SPRING_LENGTH = 60;
      const SPRING_K = 0.05;
      const DAMPING = 0.85;
      const GRAVITY = 0.02;

      // Reset accelerations
      const ax = {};
      const ay = {};
      nodes.forEach(n => { ax[n.id] = 0; ay[n.id] = 0; });

      // Apply Repulsion (O(n^2) - optimize if n is large, but fine for N~100)
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i].id;
          const n2 = nodes[j].id;
          const dx = s.positions[n2].x - s.positions[n1].x;
          const dy = s.positions[n2].y - s.positions[n1].y;
          let distSq = dx * dx + dy * dy;
          if (distSq === 0) distSq = 0.01;
          
          if (distSq < 40000) { // cut-off optimization
            const force = REPULSION / distSq;
            const dist = Math.sqrt(distSq);
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            ax[n1] -= fx; ay[n1] -= fy;
            ax[n2] += fx; ay[n2] += fy;
          }
        }
      }

      // Apply Springs (Edges)
      edges.forEach(e => {
        const p1 = s.positions[e.source];
        const p2 = s.positions[e.target];
        if (!p1 || !p2) return;
        
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.01;
        
        const force = (dist - SPRING_LENGTH) * SPRING_K;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        
        ax[e.source] += fx; ay[e.source] += fy;
        ax[e.target] -= fx; ay[e.target] -= fy;
      });

      // Apply Gravity towards center
      nodes.forEach(n => {
        ax[n.id] -= s.positions[n.id].x * GRAVITY;
        ay[n.id] -= s.positions[n.id].y * GRAVITY;
      });

      // Update Velocities & Positions
      nodes.forEach(n => {
        if (s.dragNode === n.id) return; // Don't apply physics to dragged node
        
        s.velocities[n.id].x = (s.velocities[n.id].x + ax[n.id]) * DAMPING;
        s.velocities[n.id].y = (s.velocities[n.id].y + ay[n.id]) * DAMPING;
        
        s.positions[n.id].x += s.velocities[n.id].x;
        s.positions[n.id].y += s.velocities[n.id].y;
      });
      
      draw();
      animationFrameId = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(animationFrameId);
  }, [nodes, edges, riskMap]);

  // Render function
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const s = stateRef.current;
    
    // Auto-resize
    const parent = canvas.parentElement;
    if (parent.clientWidth !== s.width || parent.clientHeight !== s.height) {
      canvas.width = parent.clientWidth * window.devicePixelRatio;
      canvas.height = parent.clientHeight * window.devicePixelRatio;
      s.width = parent.clientWidth;
      s.height = parent.clientHeight;
    }
    
    // Clear and set background
    ctx.save();
    ctx.fillStyle = '#0f172a'; // slate-900
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Apply transformations
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    ctx.translate(s.width / 2 + s.transform.x, s.height / 2 + s.transform.y);
    ctx.scale(s.transform.k, s.transform.k);
    
    // Draw Edges
    ctx.lineWidth = 1 / s.transform.k; // keep line width consistent regardless of zoom
    edges.forEach(e => {
      const p1 = s.positions[e.source];
      const p2 = s.positions[e.target];
      if (!p1 || !p2) return;
      
      const isPath = riskMap && riskMap[e.source] !== undefined && riskMap[e.target] !== undefined 
          && (riskMap[e.source] !== -1 && riskMap[e.target] !== -1);

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      
      if (isPath) {
        ctx.strokeStyle = 'rgba(234, 179, 8, 0.4)'; // Amber glow for Dijkstra paths
        ctx.lineWidth = 2 / s.transform.k;
      } else {
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.3)'; // Faint slate
        ctx.lineWidth = 1 / s.transform.k;
      }
      ctx.stroke();
    });

    // Draw Nodes
    nodes.forEach(n => {
      const p = s.positions[n.id];
      if (!p) return;
      
      const theme = COLORS[n.state] || COLORS.S;
      
      // Node Hitbox radius
      const radius = 8;
      
      // Glow Effect for Infected / Patient Zero / Immune
      ctx.shadowBlur = ['I', 'P', 'M'].includes(n.state) ? 15 : 0;
      ctx.shadowColor = theme.glow;
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = theme.fill;
      ctx.fill();
      
      // Stroke
      ctx.shadowBlur = 0; // turn off shadow for stroke and text
      ctx.strokeStyle = theme.stroke;
      ctx.lineWidth = 1.5 / s.transform.k;
      ctx.stroke();
      
      // Text / Data
      ctx.font = `${6/s.transform.k}px Inter, sans-serif`;
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      if (riskMap && riskMap[n.id] !== undefined && riskMap[n.id] !== -1) {
        // Show Dijkstra cost
        ctx.fillStyle = '#fef08a'; // yellow-200
        ctx.fillText(`${riskMap[n.id].toFixed(0)}`, p.x, p.y - (14/s.transform.k));
      } else if (n.weight > 1) {
        // Show node priority/weight for PQ
        ctx.fillText(n.weight, p.x, p.y);
      }
    });

    ctx.restore();
  };

  // Interactions (Zoom, Pan, Drag)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const s = stateRef.current;

    const getPtr = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const toWorld = (px, py) => {
      const cx = s.width / 2;
      const cy = s.height / 2;
      return {
        x: (px - cx - s.transform.x) / s.transform.k,
        y: (py - cy - s.transform.y) / s.transform.k
      };
    };

    const handleDown = (e) => {
      s.isDragging = true;
      const ptr = getPtr(e);
      s.mouse = ptr;
      
      const w = toWorld(ptr.x, ptr.y);
      
      // Check node intersection
      s.dragNode = null;
      for (let i=0; i<nodes.length; i++) {
        const n = nodes[i];
        const p = s.positions[n.id];
        if (!p) continue;
        const dx = p.x - w.x;
        const dy = p.y - w.y;
        if (dx*dx + dy*dy < 100 / (s.transform.k * s.transform.k)) { // hit config
          s.dragNode = n.id;
          break;
        }
      }
    };

    const handleMove = (e) => {
      if (!s.isDragging) return;
      const ptr = getPtr(e);
      const dx = ptr.x - s.mouse.x;
      const dy = ptr.y - s.mouse.y;
      
      if (s.dragNode) {
        s.positions[s.dragNode].x += dx / s.transform.k;
        s.positions[s.dragNode].y += dy / s.transform.k;
        s.velocities[s.dragNode] = { x: 0, y: 0 };
      } else {
        s.transform.x += dx;
        s.transform.y += dy;
      }
      
      s.mouse = ptr;
    };

    const handleUp = () => {
      s.isDragging = false;
      s.dragNode = null;
    };

    const handleWheel = (e) => {
      e.preventDefault();
      const zoomSensitivity = 0.001;
      const delta = -e.deltaY * zoomSensitivity;
      const k = Math.max(0.1, Math.min(5, s.transform.k * Math.exp(delta)));
      s.transform.k = k;
    };

    canvas.addEventListener('mousedown', handleDown);
    canvas.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    canvas.addEventListener('wheel', handleWheel, { passive: false });
    
    canvas.addEventListener('touchstart', handleDown);
    canvas.addEventListener('touchmove', handleMove);
    window.addEventListener('touchend', handleUp);

    return () => {
      canvas.removeEventListener('mousedown', handleDown);
      canvas.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
      canvas.removeEventListener('wheel', handleWheel);
      
      canvas.removeEventListener('touchstart', handleDown);
      canvas.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleUp);
    };
  }, [nodes]);
}
