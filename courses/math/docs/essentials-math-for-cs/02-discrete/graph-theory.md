# Graph Theory

## Motivation

Networks, dependencies, social graphs, state machines, compilers’ CFGs, routing, garbage collection, and countless interview problems are graphs. Graph vocabulary lets you recognize the same problem in different clothes.

## Core definitions and notation

A **graph** $G=(V,E)$ has vertex set $V$ and edge set $E$.

| Variant | Edges |
|---------|-------|
| Undirected | Unordered pairs $\{u,v\}$ |
| Directed (digraph) | Ordered pairs $(u,v)$ |
| Weighted | Edges carry weights $w(e)$ |
| Simple | No loops/multiedges (unless stated) |
| Multigraph | Parallel edges allowed |

**Degree** $\deg(v)$: number of incident edges (undirected). For digraphs: in-degree / out-degree.

**Path:** sequence of vertices with consecutive edges. **Simple path:** no repeated vertices. **Cycle:** closed path with no repeated vertices except start/end.

**Connected** (undirected): path between every pair. **Weakly / strongly connected** (directed): ignore directions / path both ways.

**Tree:** connected acyclic undirected graph. Equivalently: $|E|=|V|-1$ and connected (or acyclic).  
**DAG:** directed acyclic graph.  
**Bipartite:** $V=L\cup R$, edges only between $L$ and $R$.

**Subgraph, induced subgraph, spanning tree, component, SCC** (strongly connected component): standard structural pieces.

### Representations

- Adjacency list: $O(|V|+|E|)$ space; natural for sparse graphs
- Adjacency matrix: $O(|V|^2)$; $O(1)$ edge queries; dense or bitset-friendly

## Key theorems / identities

- **Handshaking lemma:** $\sum_v \deg(v) = 2|E|$
- **Tree facts:** unique path between vertices; removing any edge disconnects; adding any edge creates a cycle
- **Eulerian circuit** (undirected): exists iff connected (ignore isolates) and every degree even
- **Bipartite ⇔** no odd cycle
- **Topological order** exists iff the digraph is a DAG
- **DAG longest/shortest paths:** DP in topo order in $O(|V|+|E|)$
- **Cut / bridge / articulation point:** edges/vertices whose removal increases components — basis of connectivity
- **Max-flow min-cut:** in a flow network, maximum $s$–$t$ flow value equals the minimum capacity of an $s$–$t$ cut. Augmenting-path algorithms terminate with a min cut as a certificate.
- **SCC condensation:** contracting each strongly connected component of a digraph yields a DAG — schedule / component reasoning reduces to the DAG case.

### Shortest-path correctness sketch (Dijkstra)

For nonnegative weights, when a vertex $u$ is dequeued, $\mathrm{dist}[u]$ is final: any alternate path would have to leave the settled set through an edge, and nonnegative weights forbid a cheaper path. Negative weights break this; use Bellman–Ford (detect negative cycles if a relaxation still improves on pass $|V|$).

Classic algorithm families (math object first, then code):

| Problem | Math object | Algorithms |
|---------|-------------|------------|
| Reachability / levels | BFS layers | BFS |
| Exploration / back edges | DFS forest | DFS |
| Shortest paths (nonneg.) | Metric on weighted graph | Dijkstra |
| Shortest paths (general) | Same, allow neg. | Bellman–Ford |
| All-pairs | Distance matrix | Floyd–Warshall, Johnson |
| MST | Min-weight spanning tree | Kruskal, Prim |
| Flow | $s$–$t$ flow / cut | Ford–Fulkerson, Dinic |
| Matching (bipartite) | Matching size | Hopcroft–Karp, flow reduction |

## Worked CS examples

### 1. Dependency resolution as a DAG

Packages or build targets: edge $A\to B$ means “$A$ depends on $B$” (or the reverse—pick a convention and stick to it). Cycle ⇒ impossible install/build. Topo sort ⇒ valid order.

### 2. Union–find and Kruskal

Kruskal sorts edges by weight and adds if endpoints are in different components. Correctness rests on the **cut property** of MSTs: the lightest edge across a cut is safe.

### 3. PageRank as a graph walk

Web graph: directed edges are links. PageRank is a stationary distribution of a random walk with teleportation — linear algebra on the adjacency structure ([Eigenvalues & SVD](../04-linear-algebra/eigenvalues-and-svd.md)).

### 4. Interview pattern map

| Story | Graph view |
|-------|------------|
| Word ladder | Unweighted shortest path (BFS) |
| Course schedule | Cycle detection in digraph |
| Number of islands | Connected components |
| Network delay time | Dijkstra |
| Critical connections | Bridges |

### 5. Planarity / coloring (awareness)

Four color theorem and Kuratowski’s characterization are deeper; CS interviews mostly need: bipartite = 2-colorable; greedy coloring uses at most $\Delta+1$ colors ($\Delta$ max degree).

## Common pitfalls

- Directed vs undirected algorithms (SCC ≠ CC)
- $O(|V|^2)$ matrix habits on sparse graphs
- BFS vs Dijkstra confusion (BFS only for unweighted / equal weights)
- Forgetting that DFS “visited” semantics differ for undirected back-edges vs directed cross/forward edges
- Assuming a unique MST (weights may tie)
- Off-by-one in “tree has $n-1$ edges” when the graph is disconnected (forest: $n-c$ edges for $c$ components)

## Practice checklist

- [ ] Prove handshaking for a small graph by direct count
- [ ] State three equivalent definitions of a tree
- [ ] Explain why topo sort fails iff a directed cycle exists
- [ ] Model “alien dictionary” / “course schedule” as digraph problems
- [ ] Given adjacency list vs matrix, pick one for $|V|=10^5$, $|E|=2\cdot10^5$ and justify

## Next

[Number theory](number-theory.md)
