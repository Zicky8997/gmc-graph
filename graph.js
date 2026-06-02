class Graph {
  constructor(directed = false) {
    this.directed = directed;
    this.adjacencyList = new Map();
  }

  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }

  addEdge(source, destination) {
    this.addVertex(source);
    this.addVertex(destination);

    if (!this.adjacencyList.get(source).includes(destination)) {
      this.adjacencyList.get(source).push(destination);
    }

    if (!this.directed && !this.adjacencyList.get(destination).includes(source)) {
      this.adjacencyList.get(destination).push(source);
    }
  }

  removeEdge(source, destination) {
    if (!this.adjacencyList.has(source)) {
      return;
    }

    this.adjacencyList.set(
      source,
      this.adjacencyList.get(source).filter((neighbor) => neighbor !== destination)
    );

    if (!this.directed && this.adjacencyList.has(destination)) {
      this.adjacencyList.set(
        destination,
        this.adjacencyList.get(destination).filter((neighbor) => neighbor !== source)
      );
    }
  }

  hasEdge(source, destination) {
    if (!this.adjacencyList.has(source)) {
      return false;
    }

    return this.adjacencyList.get(source).includes(destination);
  }

  printGraph() {
    for (const [vertex, neighbors] of this.adjacencyList.entries()) {
      console.log(`${vertex} -> ${neighbors.join(", ")}`);
    }
  }

  dfs(startVertex) {
    if (!this.adjacencyList.has(startVertex)) {
      return [];
    }

    const visited = new Set();
    const traversalOrder = [];

    const visit = (vertex) => {
      visited.add(vertex);
      traversalOrder.push(vertex);

      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visit(neighbor);
        }
      }
    };

    visit(startVertex);
    return traversalOrder;
  }

  bfs(startVertex) {
    if (!this.adjacencyList.has(startVertex)) {
      return [];
    }

    const visited = new Set([startVertex]);
    const queue = [startVertex];
    const traversalOrder = [];

    while (queue.length > 0) {
      const vertex = queue.shift();
      traversalOrder.push(vertex);

      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return traversalOrder;
  }
}

module.exports = Graph;
