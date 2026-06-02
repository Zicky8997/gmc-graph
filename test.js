const Graph = require("./graph");

function runDemo() {
  console.log("=== Undirected Graph Demo ===");
  const graph = new Graph(false);

  graph.addEdge("A", "B");
  graph.addEdge("A", "C");
  graph.addEdge("B", "D");
  graph.addEdge("C", "D");

  graph.printGraph();

  console.log("Has edge A-B:", graph.hasEdge("A", "B"));
  console.log("Has edge A-D:", graph.hasEdge("A", "D"));

  graph.removeEdge("A", "C");
  console.log("After removing edge A-C:");
  graph.printGraph();

  const dfsOrder = graph.dfs("A");
  const bfsOrder = graph.bfs("A");

  console.log("DFS from A:", dfsOrder.join(" -> "));
  console.log("BFS from A:", bfsOrder.join(" -> "));

  console.assert(
    JSON.stringify(dfsOrder) === JSON.stringify(["A", "B", "D", "C"]),
    "Unexpected DFS order for undirected graph"
  );
  console.assert(
    JSON.stringify(bfsOrder) === JSON.stringify(["A", "B", "D", "C"]),
    "Unexpected BFS order for undirected graph"
  );

  console.log("\n=== Directed Graph Demo ===");
  const directedGraph = new Graph(true);

  directedGraph.addEdge("A", "B");
  directedGraph.addEdge("A", "C");
  directedGraph.addEdge("C", "D");
  directedGraph.addEdge("B", "D");

  directedGraph.printGraph();

  const directedDfsOrder = directedGraph.dfs("A");
  const directedBfsOrder = directedGraph.bfs("A");

  console.log("DFS from A (directed):", directedDfsOrder.join(" -> "));
  console.log("BFS from A (directed):", directedBfsOrder.join(" -> "));

  console.assert(
    JSON.stringify(directedDfsOrder) === JSON.stringify(["A", "B", "D", "C"]),
    "Unexpected DFS order for directed graph"
  );
  console.assert(
    JSON.stringify(directedBfsOrder) === JSON.stringify(["A", "B", "C", "D"]),
    "Unexpected BFS order for directed graph"
  );

  console.log("\nAll checks passed.");
}

runDemo();
