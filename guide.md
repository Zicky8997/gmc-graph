# Graph Test Guide

This guide explains what the test script does in this project.

## Purpose

The file test.js validates the Graph implementation from graph.js.
It checks core graph operations and traversal algorithms on two graph types:

- Undirected graph
- Directed graph

## What Is Being Tested

The test script verifies these behaviors:

- addEdge: creates links between vertices
- removeEdge: removes an existing link
- hasEdge: checks whether a link exists
- printGraph: prints the adjacency list
- dfs: Depth-First Search traversal order
- bfs: Breadth-First Search traversal order

## Test Flow

### 1. Undirected Graph Scenario

The script creates an undirected graph and adds these edges:

- A-B
- A-C
- B-D
- C-D

Then it:

- Prints the graph
- Confirms that edge A-B exists
- Confirms that edge A-D does not exist
- Removes edge A-C
- Prints the graph again after removal
- Runs DFS from A
- Runs BFS from A

Expected traversal order after removing A-C:

- DFS: A -> B -> D -> C
- BFS: A -> B -> D -> C

### 2. Directed Graph Scenario

The script creates a directed graph and adds these edges:

- A -> B
- A -> C
- C -> D
- B -> D

Then it:

- Prints the graph
- Runs DFS from A
- Runs BFS from A

Expected traversal order:

- DFS: A -> B -> D -> C
- BFS: A -> B -> C -> D

## Validation Method

The script uses console.assert to compare actual traversal arrays with expected arrays.
If an order is incorrect, an assertion message is shown.
If everything is correct, the script ends with:

All checks passed.

## How To Run

From the project folder, run:

node test.js

If all assertions succeed, the output confirms that graph operations and traversals are working as expected.
