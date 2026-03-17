from src.min_heap import MinHeap, Item

def dijkstra(graph, source):
    dist = {n: float('inf') for n in graph.nodes}
    dist[source] = 0
    prev = {n: None for n in graph.nodes}
    
    heap = MinHeap()
    heap.push(Item(priority=0, node=source))
    visited = set()
    
    while heap.size > 0:
        curr = heap.pop()
        
        if curr.node in visited:
            continue
        visited.add(curr.node)
        
        for nb, weight in graph.adj[curr.node]:
            new_dist = dist[curr.node] + weight
            if new_dist < dist[nb]:
                dist[nb] = new_dist
                prev[nb] = curr.node
                heap.push(Item(priority=new_dist, node=nb))
                
    return dist, prev

def get_risk_map(graph, source):
    dist, _ = dijkstra(graph, source)
    return dist

def reconstruct_path(prev, target):
    path = []
    curr = target
    while curr is not None:
        path.append(curr)
        curr = prev[curr]
    return path[::-1]
