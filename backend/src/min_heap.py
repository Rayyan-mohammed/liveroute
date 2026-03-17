class Item:
    def __init__(self, priority, node):
        self.priority = priority
        self.node = node

    def __lt__(self, other):
        return self.priority < other.priority

class MinHeap:
    def __init__(self):
        self.h = []

    def push(self, item):
        self.h.append(item)
        self._up(len(self.h) - 1)

    def pop(self):
        if not self.h:
            return None
        top = self.h[0]
        last = self.h.pop()
        if self.h:
            self.h[0] = last
            self._down(0)
        return top

    def peek(self):
        if not self.h:
            return None
        return self.h[0]

    def _up(self, i):
        while i > 0:
            p = (i - 1) // 2
            if self.h[p].priority <= self.h[i].priority:
                break
            self.h[p], self.h[i] = self.h[i], self.h[p]
            i = p

    def _down(self, i):
        size = len(self.h)
        while True:
            left = 2 * i + 1
            right = 2 * i + 2
            smallest = i
            
            if left < size and self.h[left].priority < self.h[smallest].priority:
                smallest = left
            if right < size and self.h[right].priority < self.h[smallest].priority:
                smallest = right
                
            if smallest == i:
                break
                
            self.h[i], self.h[smallest] = self.h[smallest], self.h[i]
            i = smallest

    def __bool__(self):
        return len(self.h) > 0

    @property
    def size(self):
        return len(self.h)
