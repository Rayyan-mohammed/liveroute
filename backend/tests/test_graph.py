import pytest
from src.graph import Graph, Node

def test_add_node():
    g = Graph()
    g.add_node(1, weight=5)
    assert 1 in g.nodes
    assert g.nodes[1].weight == 5

def test_add_edge_undirected():
    g = Graph()
    g.add_node(1)
    g.add_node(2)
    g.add_edge(1, 2, weight=3)
    
    # Both adj[1] and adj[2] should contain the other
    assert (2, 3) in g.adj[1]
    assert (1, 3) in g.adj[2]

def test_get_neighbors_empty():
    g = Graph()
    g.add_node(1)
    # Edge case - no segfault, should return empty list
    assert g.get_neighbors(1) == []

def test_remove_node():
    g = Graph()
    g.add_node(1)
    g.add_node(2)
    g.add_edge(1, 2)
    g.remove_node(1)
    assert 1 not in g.nodes
    assert 1 not in g.adj
    # Ensure edge is removed from neighbor
    assert len(g.adj[2]) == 0
