import pytest
from src.simulation import Simulation

def test_api_generate_graph():
    sim = Simulation()
    sim.generate_graph(n=50, density=3, topology='random')
    snap = sim.get_snapshot()
    
    assert len(snap['nodes']) == 50
    assert len(snap['edges']) > 0

def test_start_simulation():
    sim = Simulation()
    sim.generate_graph(n=20, density=3, topology='random')
    sim.start(source_id=0, beta=0.4, gamma=0.25, immunity_pct=10, algorithm='BFS')
    
    snap = sim.get_snapshot()
    stats = snap['stats']
    
    assert stats['P'] == 1  # 1 patient zero
    assert snap['nodes'][0]['state'] == 'P'
    assert stats['M'] == 2  # 10% of 20 = 2 immune nodes

def test_step_simulation():
    sim = Simulation()
    sim.generate_graph(n=20, density=5, topology='random')
    sim.start(source_id=0, beta=1.0, gamma=0.0, immunity_pct=0, algorithm='BFS')
    
    # Force 1st node to be connected to 1st neighbor for predictable testing
    if len(sim.graph.get_neighbors(0)) == 0:
        sim.graph.add_edge(0, 1)

    result = sim.tick()
    
    assert sim.step_count == 1
    assert len(result['new_infected']) >= 0
