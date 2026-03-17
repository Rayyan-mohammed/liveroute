from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from src.simulation import Simulation
import pandas as pd
import io

app = Flask(__name__)
CORS(app)

sim = Simulation()
# Auto-generate an initial graph so the UI has immediate data to display
sim.generate_graph(40, 0.15, 'scale-free')
sim.start(0, 0.4, 0.1, 0, 'BFS')

@app.route('/graph/generate', methods=['POST'])
def generate_graph():
    data = request.json
    n = data.get('n', 50)
    density = data.get('density', 3)
    topology = data.get('topology', 'random')
    
    sim.generate_graph(n, density, topology)
    return jsonify(sim.get_snapshot())

@app.route('/sim/start', methods=['POST'])
def start_simulation():
    data = request.json
    source_id = data.get('source_id', 0)
    beta = data.get('beta', 0.4)
    gamma = data.get('gamma', 0.1)
    immunity_pct = data.get('immunity_pct', 0)
    algorithm = data.get('algorithm', 'BFS')
    
    sim.start(source_id, beta, gamma, immunity_pct, algorithm)
    return jsonify(sim.get_snapshot())

@app.route('/sim/step', methods=['POST'])
def step_simulation():
    data = request.json
    steps = data.get('steps', 1)
    
    last_res = None
    for _ in range(steps):
        last_res = sim.tick()
        
    res = sim.get_snapshot()
    res.update(last_res) # inject step specific info
    return jsonify(res)

@app.route('/sim/algorithm', methods=['POST'])
def set_algorithm():
    data = request.json
    sim.algorithm = data.get('algorithm', 'BFS')
    return jsonify({'ok': True, 'algorithm': sim.algorithm})

@app.route('/sim/state', methods=['GET'])
def get_state():
    return jsonify(sim.get_snapshot())

@app.route('/sim/reset', methods=['POST'])
def reset_simulation():
    # just quick reset using same initial param without changing graph shape
    # for simplicity we rely on start with same source_id and properties if requested
    # or just clean states
    for n in sim.graph.nodes.values():
        if n.state != 'M':
            n.state = 'S'
            n.infected_at = -1
    sim.step_count = 0
    return jsonify(sim.get_snapshot())

@app.route('/sim/export', methods=['GET'])
def export_csv():
    df = pd.DataFrame(sim.log)
    output = io.StringIO()
    df.to_csv(output, index=False)
    output.seek(0)
    
    return send_file(
        io.BytesIO(output.getvalue().encode()),
        mimetype='text/csv',
        as_attachment=True,
        download_name='liveroute_simulation.csv'
    )

@app.route('/sim/dijkstra', methods=['POST'])
def run_dijkstra():
    data = request.json
    source_id = data.get('source_id', 0)
    risk_map = sim.get_dijkstra_risk(source_id)
    return jsonify({'risk_map': risk_map})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
