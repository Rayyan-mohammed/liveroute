class Node:
    def __init__(self, id, weight=1):
        self.id = id
        self.state = 'S'   # S, I, R, M (immune), P (source)
        self.weight = weight   # resistance score 1-10
        self.infected_at = -1

class Graph:
    def __init__(self):
        self.nodes = {}   # id -> Node
        self.adj = {}     # id -> [(neighbor_id, edge_weight)]

    def add_node(self, id, weight=1):
        self.nodes[id] = Node(id, weight)
        self.adj[id] = []

    def add_edge(self, u, v, weight=1):
        self.adj[u].append((v, weight))
        self.adj[v].append((u, weight))

    def get_neighbors(self, id):
        return self.adj[id]   # O(degree)

    def remove_node(self, id):
        if id in self.nodes:
            del self.nodes[id]
            for nb, _ in self.adj[id]:
                self.adj[nb] = [(n, w) for n, w in self.adj[nb] if n != id]
            del self.adj[id]
