import pytest
from src.min_heap import MinHeap, Item

def test_heap_single():
    h = MinHeap()
    h.push(Item(5, "NodeA"))
    top = h.pop()
    assert top.priority == 5
    assert top.node == "NodeA"

def test_heap_property():
    h = MinHeap()
    items = [(10, 'A'), (5, 'B'), (20, 'C'), (1, 'D'), (8, 'E')]
    
    for pri, node in items:
        h.push(Item(pri, node))
        
    popped = []
    while h.size > 0:
        popped.append(h.pop().priority)
        
    # After N pushes, pop sequence must be ascending
    assert popped == sorted([item[0] for item in items])

def test_heap_peek():
    h = MinHeap()
    h.push(Item(10, 'A'))
    h.push(Item(2, 'B'))
    
    # Peek should return minimum without removing
    top = h.peek()
    assert top.priority == 2
    assert h.size == 2
