import networkx as nx
import random
from collections import deque
from src.graph import Graph
from src.min_heap import MinHeap, Item

class Simulation:
    def __init__(self):
        self.graph = Graph()
        self.beta = 0.3
        self.gamma = 0.1
        self.algorithm = 'BFS'
        self.step_count = 0
        self.log = []

    def generate_graph(self, n, density, topology):
        # We use networkx just for generation, graph engine is custom
        if topology == 'random':
            ng = nx.erdos_renyi_graph(n, p=density/10.0)
        elif topology == 'small-world':
            ng = nx.watts_strogatz_graph(n, k=max(2, int(density*n/10)), p=0.1)
        else: # scale-free / barabasi
            ng = nx.barabasi_albert_graph(n, m=max(1, int(density/2)))

        self.graph = Graph()
        for i in ng.nodes:
            self.graph.add_node(i, weight=random.randint(1, 10))
        for u, v in ng.edges:
            self.graph.add_edge(u, v, weight=random.randint(1, 10))
            
    def start(self, source_id, beta, gamma, immunity_pct, algorithm):
        self.beta = beta
        self.gamma = gamma
        self.algorithm = algorithm
        self.step_count = 0
        self.log = []
        
        for n in self.graph.nodes.values():
            n.state = 'S'
            n.infected_at = -1
            
        immune_count = int(len(self.graph.nodes) * immunity_pct / 100)
        available_nodes = [id for id in self.graph.nodes.keys() if id != source_id]
        immune_nodes = random.sample(available_nodes, min(immune_count, len(available_nodes)))
        
        for id in immune_nodes:
            self.graph.nodes[id].state = 'M'
            
        self.graph.nodes[source_id].state = 'P'
        self.graph.nodes[source_id].infected_at = 0
        
        self._log_state()

    def tick(self):
        infected = [n for n in self.graph.nodes.values() if n.state in ('I', 'P')]
        
        # Determine frontier and pop function based on algorithm
        if self.algorithm == 'BFS':
            frontier = deque(infected)
            pop_fn = frontier.popleft
        elif self.algorithm == 'DFS':
            frontier = list(infected)
            pop_fn = frontier.pop
        else: # Dijkstra / PQ
            heap = MinHeap()
            for n in infected:
                heap.push(Item(priority=n.weight, node=n))
            frontier = heap
            pop_fn = lambda: heap.pop().node

        new_infected = set()
        recovered = set()
        
        # Traverse from frontier
        while True:
             if self.algorithm in ['BFS', 'DFS']:
                 if len(frontier) == 0: break
             else:
                 if frontier.size == 0: break
                 
             node = pop_fn()
             
             for nb_id, _ in self.graph.get_neighbors(node.id):
                 nb = self.graph.nodes[nb_id]
                 if nb.state == 'S' and random.random() < self.beta:
                     new_infected.add(nb_id)
                     
             if random.random() < self.gamma and node.state != 'P':
                 recovered.add(node.id)

        # Apply state changes
        for id in new_infected:
            self.graph.nodes[id].state = 'I'
            self.graph.nodes[id].infected_at = self.step_count + 1
        for id in recovered:
            self.graph.nodes[id].state = 'R'
            
        self.step_count += 1
        self._log_state()
        
        return {
            'new_infected': list(new_infected),
            'recovered': list(recovered),
            'stats': self.get_stats()
        }

    def _log_state(self):
        stats = self.get_stats()
        self.log.append({
            'step': self.step_count,
            'S': stats['S'],
            'I': stats['I'] + stats['P'],
            'R': stats['R'],
            'M': stats['M']
        })

    def get_stats(self):
        counts = {'S': 0, 'I': 0, 'R': 0, 'M': 0, 'P': 0}
        for n in self.graph.nodes.values():
            counts[n.state] += 1
        return counts

    def get_snapshot(self):
        nodes = []
        for n in self.graph.nodes.values():
            nodes.append({
                'id': n.id,
                'state': n.state,
                'weight': n.weight
            })
            
        edges = []
        visited_edges = set()
        for u in self.graph.adj:
            for v, w in self.graph.adj[u]:
                if (u, v) not in visited_edges and (v, u) not in visited_edges:
                    edges.append({'source': u, 'target': v, 'weight': w})
                    visited_edges.add((u, v))
                    
        return {
            'nodes': nodes,
            'edges': edges,
            'stats': self.get_stats(),
            'log': self.log,
            'step': self.step_count
        }

    def get_dijkstra_risk(self, source_id):
        from src.dijkstra import get_risk_map
        risk_map = get_risk_map(self.graph, source_id)
        # Normalize to 0-100 or convert to clean dictionary handles
        return {k: (v if v != float('inf') else -1) for k, v in risk_map.items()}
