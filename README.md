<div align="center">
  <img src="frontend/public/icons.svg" alt="LiveRoute Logo" width="120" />
</div>

<h1 align="center">LiveRoute — Epidemic Spread Simulator</h1>

<p align="center">
  <strong>A high-performance algorithmic visualization dashboard for simulating discrete disease spread models over complex network topologies.</strong>
</p>

<div align="center">
  <img src="https://img.shields.io/badge/Python-3.11-3776AB.svg?style=flat&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/React-19-61DAFB.svg?style=flat&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8.0-646CFF.svg?style=flat&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Algorithms-O(V%2BE)-10B981.svg?style=flat" alt="Algorithms" />
</div>

<br/>

## 🦠 Overview

**LiveRoute** is a comprehensive full-stack platform designed to visually and mathematically simulate how an epidemic (SIR Model: Susceptible, Infected, Recovered, Immune) propagates through a network of connected nodes. Built entirely from scratch with custom implementations for Graph constraints and Priority Queues, LiveRoute avoids heavy reliance on external graphical network libraries, instead providing its own interactive **HTML5 Canvas 60FPS physics engine**.

## ✨ Key Features

- **Custom Physics Engine:** Real-time spring, repulsion, and gravity force calculations applied to Network nodes enabling panning, dragging, and zooming out of the box.
- **Topological Generation:** Synthesize dynamic graphs representing populations via *Erdős–Rényi (Random)*, *Watts–Strogatz (Small World)*, or *Barabási–Albert (Scale-Free)* rulesets.
- **Classic Algorithms:** Visualize spread strategies using backend Python implementations of:
  - **BFS (Breadth-First Search):** Simulates uniform outgoing radial spread (community rings).
  - **DFS (Depth-First Search):** Models long, deep isolated chain interactions.
  - **Priority Queue / Min-Heap:** Models intelligent spread focusing on vulnerable/weak edges first.
  - **Dijkstra's Algorithm:** Calculates the path of least resistance through heterogeneous weighted nodes.
- **Dynamic Dashboard:** A premium dark-mode glassmorphism dashboard featuring real-time log telemetry and synchronized `Chart.js` tracking.
- **Auto-Play & Frame stepping:** Pause, play, or advance the temporal simulation frame-by-frame. 

---

## 🛠 Tech Stack

### Client (Frontend)
- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v3.4 
- **Visualization:** Native HTML5 Canvas API + `requestAnimationFrame` hooks
- **Charts & Icons:** Chart.js, Lucide React

### Server (Backend)
- **Environment:** Node / Python 3.11+ Virtual Environment
- **Server:** Flask & Flask-CORS
- **Core Architecture:** Raw Object-Oriented Graph & Min-Heap structure (No `NetworkX` used for core simulation logic paths to guarantee academic algorithmic authenticity)

---

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- Node.js LTS (18.x or 20.x+)

### 1. Backend Setup (Flask API)

Open a terminal in the root directory:

```bash
cd backend
# Create and activate a virtual environment
python -m venv venv
source venv/Scripts/activate  # On Windows: .\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the Python Simulation Engine
python app.py
```
> The API will bind to `http://localhost:5000`

### 2. Frontend Setup (React/Vite Dashboard)

Open a **separate** split-terminal:

```bash
cd frontend

# Install Node dependencies
npm install

# Start the Vite development server
npm run dev
```

> The Frontend dashboard will become available at `http://localhost:5173`. The backend will automatically seed a 40-node Scale-Free graph so valid data appears instantly.

---

## 🎮 Usage 

1. **Algorithm Switching:** Select between BFS, DFS, Priority Queue, or Dijkstra's from the Control Panel. 
2. **Configure Parameters:** Adjust the Transmission Rate (β), Recovery Rate (γ), and Base Immunity %.
3. **Simulate:** Click "Initialize Outbreak" and press the **Auto Play** button to watch the visualization unfold frame-by-frame.
4. **Interact:** You can click and drag individual nodes on the network canvas to restructure them locally while they drift.
5. **Data Export:** Click "Export Telemetry CSV" to generate an artifact tracking statistical S-I-R-M metrics over every time step.

---

## 📝 License

No license file is currently included.

If you plan to publish this project, add a LICENSE file and update this section.
Feel free to use, fork, or modify for educational purposes.