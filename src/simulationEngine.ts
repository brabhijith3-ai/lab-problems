import { LineExplanation } from "./types";

export interface SimulationFrame {
  lineNum: number;
  variables: Record<string, any>;
  array?: number[];
  matrix?: number[][];
  visited?: number[];
  parent?: number[];
  select?: number[];
  colsum?: number[];
  dpTable?: number[][];
  dist?: number[];
  sourceNode?: number;
  selectedEdges?: { from: number; to: number; weight: number }[];
  queens?: number[]; // indices of columns on board size n
  activeColumns?: number[];
  conflictCheck?: { r: number; c: number; status: "checking" | "safe" | "conflict" }[];
  subsetSumState?: {
    currentSum: number;
    k: number;
    rem: number;
    x: number[];
    solutionFound?: boolean;
  };
  recursionStack: string[];
  recursionTreeNodes?: { id: string; label: string; status: "active" | "completed" | "backtracked" }[];
  explanation: string;
  flowchartNodeId: string;
}

// Generates step-by-step frames for Selection Sort
export function generateSelectionSortSimulation(inputArray: number[]): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const arr = [...inputArray];
  const n = arr.length;
  const recursionStack: string[] = ["main()", `selectionSort(arr, ${n})`];

  frames.push({
    lineNum: 1, // min_idx = i
    variables: { i: 0, j: "-", min_idx: "-" },
    array: [...arr],
    recursionStack,
    explanation: "Selection Sort begins. We will iterate through the array and select the smallest element for position 0.",
    flowchartNodeId: "loop_i"
  });

  for (let i = 0; i < n - 1; i++) {
    let min_idx = i;
    frames.push({
      lineNum: 1, // min_idx = i
      variables: { i, j: "-", min_idx },
      array: [...arr],
      recursionStack,
      explanation: `Assume the first unsorted element at index ${i} (value ${arr[i]}) is our current minimum.`,
      flowchartNodeId: "init_min"
    });

    for (let j = i + 1; j < n; j++) {
      frames.push({
        lineNum: 2, // if(arr[j]<arr[min_idx])
        variables: { i, j, min_idx },
        array: [...arr],
        recursionStack,
        explanation: `Compare arr[j] (${arr[j]}) with current minimum arr[min_idx] (${arr[min_idx]}).`,
        flowchartNodeId: "comp"
      });

      if (arr[j] < arr[min_idx]) {
        min_idx = j;
        frames.push({
          lineNum: 2, // min_idx=j
          variables: { i, j, min_idx },
          array: [...arr],
          recursionStack,
          explanation: `Since ${arr[j]} is smaller than ${arr[min_idx === j ? min_idx : min_idx]}, update min_idx to index ${j}.`,
          flowchartNodeId: "update_min"
        });
      }
    }

    // Swap arr[min_idx] and arr[i]
    const temp = arr[min_idx];
    arr[min_idx] = arr[i];
    arr[i] = temp;

    frames.push({
      lineNum: 3, // swap
      variables: { i, j: n, min_idx },
      array: [...arr],
      recursionStack,
      explanation: `Swap the minimum element found (${temp}) with the first unsorted element (${arr[min_idx]}). Position ${i} is now sorted!`,
      flowchartNodeId: "swap"
    });
  }

  frames.push({
    lineNum: 4, // End
    variables: { i: n - 1, j: "-", min_idx: "-" },
    array: [...arr],
    recursionStack,
    explanation: "The selection sort has successfully completed! All array partitions are fully ordered.",
    flowchartNodeId: "end"
  });

  return frames;
}

// Generates step-by-step frames for Kruskal's MST Algorithm
export function generateKruskalSimulation(n: number, costMatrix: number[][]): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const cost = costMatrix.map(row => [...row]);
  const parent = Array(n + 1).fill(0);
  let ne = 1;
  let min_cost = 0;
  const recursionStack: string[] = ["main()", "kruskal()"];
  const selectedEdges: { from: number; to: number; weight: number }[] = [];

  frames.push({
    lineNum: 1, // ne=1, min_cost=0
    variables: { ne, min_cost, a: "-", b: "-", min: "-" },
    matrix: cost.map(row => [...row]),
    parent: [...parent],
    selectedEdges: [],
    recursionStack,
    explanation: "Initialize tracking state variables. ne=1 signifies we are looking for our first spanning tree edge.",
    flowchartNodeId: "init"
  });

  frames.push({
    lineNum: 2, // parent[i]=0
    variables: { ne, min_cost, a: "-", b: "-", min: "-" },
    matrix: cost.map(row => [...row]),
    parent: [...parent],
    selectedEdges: [],
    recursionStack,
    explanation: "Establish baseline components: each node has a parent of 0, meaning it is the root of its own independent subset.",
    flowchartNodeId: "init"
  });

  while (ne < n) {
    frames.push({
      lineNum: 3, // while(ne<n)
      variables: { ne, min_cost, a: "-", b: "-", min: "-" },
      matrix: cost.map(row => [...row]),
      parent: [...parent],
      selectedEdges: [...selectedEdges],
      recursionStack,
      explanation: `Loop checks if ne (${ne}) < n (${n}). Since we have selected less than ${n - 1} edges, find the next minimum weight edge.`,
      flowchartNodeId: "loop_ne"
    });

    let min = 999;
    let a = -1, b = -1, u = -1, v = -1;

    frames.push({
      lineNum: 4, // min=999
      variables: { ne, min_cost, a: "-", b: "-", min: 999 },
      matrix: cost.map(row => [...row]),
      parent: [...parent],
      selectedEdges: [...selectedEdges],
      recursionStack,
      explanation: "Set search threshold variable 'min' to infinity (999) before scanning edge costs.",
      flowchartNodeId: "find_min"
    });

    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        if (cost[i - 1][j - 1] < min) {
          min = cost[i - 1][j - 1];
          a = u = i;
          b = v = j;
        }
      }
    }

    frames.push({
      lineNum: 6, // min=cost[i][j], etc.
      variables: { ne, min_cost, a, b, min },
      matrix: cost.map(row => [...row]),
      parent: [...parent],
      selectedEdges: [...selectedEdges],
      recursionStack,
      explanation: `Cheapest edge identified between node ${a} and node ${b} with weight ${min}.`,
      flowchartNodeId: "find_min"
    });

    // Union Find representative checks
    let origU = u, origV = v;
    while (parent[u] > 0) {
      u = parent[u];
    }
    while (parent[v] > 0) {
      v = parent[v];
    }

    frames.push({
      lineNum: 7, // while(parent[u]) u=parent[u]
      variables: { ne, min_cost, a, b, min, u, v },
      matrix: cost.map(row => [...row]),
      parent: [...parent],
      selectedEdges: [...selectedEdges],
      recursionStack,
      explanation: `Disjoint search: root representative of node ${origU} is subset root node ${u}.`,
      flowchartNodeId: "find_root"
    });

    frames.push({
      lineNum: 8, // while(parent[v])
      variables: { ne, min_cost, a, b, min, u, v },
      matrix: cost.map(row => [...row]),
      parent: [...parent],
      selectedEdges: [...selectedEdges],
      recursionStack,
      explanation: `Disjoint search: root representative of node ${origV} is subset root node ${v}.`,
      flowchartNodeId: "find_root"
    });

    frames.push({
      lineNum: 9, // if(u!=v)
      variables: { ne, min_cost, a, b, min, u, v },
      matrix: cost.map(row => [...row]),
      parent: [...parent],
      selectedEdges: [...selectedEdges],
      recursionStack,
      explanation: `Check cycle condition: root u (${u}) != root v (${v}). ${
        u !== v ? "They belong to different components - no cycle formed!" : "They share the same root component - skip to avoid cycle!"
      }`,
      flowchartNodeId: "cycle_chk"
    });

    if (u !== v) {
      selectedEdges.push({ from: a, to: b, weight: min });
      min_cost += min;
      parent[v] = u;

      frames.push({
        lineNum: 10, // parent[v]=u
        variables: { ne: ne + 1, min_cost, a, b, min, u, v },
        matrix: cost.map(row => [...row]),
        parent: [...parent],
        selectedEdges: [...selectedEdges],
        recursionStack,
        explanation: `Accept edge. Update minimum cost to ${min_cost}. Merge subset of root ${v} into root ${u} (set parent[${v}] = ${u}).`,
        flowchartNodeId: "add_edge"
      });
      ne++;
    }

    cost[a - 1][b - 1] = cost[b - 1][a - 1] = 999;
    frames.push({
      lineNum: 11, // cost[a][b] = 999
      variables: { ne, min_cost, a, b, min: 999 },
      matrix: cost.map(row => [...row]),
      parent: [...parent],
      selectedEdges: [...selectedEdges],
      recursionStack,
      explanation: `Mark the edge between ${a} and ${b} as visited by disabling its matrix cell value to infinity (999).`,
      flowchartNodeId: "mark_visited"
    });
  }

  frames.push({
    lineNum: 12, // end of main
    variables: { ne, min_cost, a: "-", b: "-", min: "-" },
    matrix: cost.map(row => [...row]),
    parent: [...parent],
    selectedEdges: [...selectedEdges],
    recursionStack,
    explanation: `Minimum Spanning Tree complete. Total MST cost is ${min_cost}.`,
    flowchartNodeId: "end"
  });

  return frames;
}

// Generates step-by-step frames for Prim's MST Algorithm
export function generatePrimSimulation(n: number, costMatrix: number[][], source: number): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const cost = costMatrix.map(row => [...row]);
  const visited = Array(n + 1).fill(0);
  let ne = 1;
  let min_cost = 0;
  const recursionStack: string[] = ["main()", "prim()"];
  const selectedEdges: { from: number; to: number; weight: number }[] = [];

  frames.push({
    lineNum: 1, // visited[source]=1
    variables: { ne, min_cost, a: "-", b: "-", min: "-", source },
    matrix: cost.map(row => [...row]),
    visited: [...visited],
    selectedEdges: [],
    recursionStack,
    explanation: `Prim's MST initializes. Node ${source} is selected as the starting root tree node. visited[${source}] = 1.`,
    flowchartNodeId: "init"
  });

  visited[source] = 1;

  while (ne < n) {
    frames.push({
      lineNum: 3, // while(ne<n)
      variables: { ne, min_cost, a: "-", b: "-", min: "-" },
      matrix: cost.map(row => [...row]),
      visited: [...visited],
      selectedEdges: [...selectedEdges],
      recursionStack,
      explanation: `Spanning loop checks if ne (${ne}) < vertices count (${n}). Find closest unvisited neighbor.`,
      flowchartNodeId: "loop_ne"
    });

    let min = 999;
    let a = -1, b = -1, u = -1, v = -1;

    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        if (cost[i - 1][j - 1] < min) {
          if (visited[i] === 0) {
            continue;
          } else {
            min = cost[i - 1][j - 1];
            a = u = i;
            b = v = j;
          }
        }
      }
    }

    frames.push({
      lineNum: 2, // if(visited[i]==0) continue
      variables: { ne, min_cost, a, b, min },
      matrix: cost.map(row => [...row]),
      visited: [...visited],
      selectedEdges: [...selectedEdges],
      recursionStack,
      explanation: `Scanned outward edges from active visited components. Smallest edge touches visited node ${a} and reaches node ${b} with weight ${min}.`,
      flowchartNodeId: "find_min"
    });

    if (visited[u] === 0 || visited[v] === 0) {
      selectedEdges.push({ from: u, to: v, weight: min });
      min_cost += min;
      visited[b] = 1;

      frames.push({
        lineNum: 3, // visited[b]=1
        variables: { ne: ne + 1, min_cost, a, b, min },
        matrix: cost.map(row => [...row]),
        visited: [...visited],
        selectedEdges: [...selectedEdges],
        recursionStack,
        explanation: `Add unvisited node ${b} to the MST! Mark visited[${b}] = 1 and accumulate edge cost to total of ${min_cost}.`,
        flowchartNodeId: "visit_node"
      });
      ne++;
    }

    cost[a - 1][b - 1] = cost[b - 1][a - 1] = 999;
  }

  frames.push({
    lineNum: 4, // end
    variables: { ne, min_cost, a: "-", b: "-", min: "-" },
    matrix: cost.map(row => [...row]),
    visited: [...visited],
    selectedEdges: [...selectedEdges],
    recursionStack,
    explanation: `Prim's MST built successfully. Total spanning weight is ${min_cost}.`,
    flowchartNodeId: "end"
  });

  return frames;
}

// Generates step-by-step frames for Floyd's All-Pairs Shortest Path
export function generateFloydSimulation(n: number, initialMatrix: number[][]): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const cost = initialMatrix.map(row => [...row]);
  const recursionStack = ["main()", "floyd()"];

  frames.push({
    lineNum: 1, // for k=1
    variables: { k: 1, i: "-", j: "-" },
    matrix: cost.map(row => [...row]),
    recursionStack,
    explanation: "Floyd's All-Pairs Shortest Paths begins. We will pivot through intermediate detour vertices k from 1 to n.",
    flowchartNodeId: "loop_k"
  });

  for (let k = 1; k <= n; k++) {
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        const direct = cost[i - 1][j - 1];
        const detour = cost[i - 1][k - 1] + cost[k - 1][j - 1];
        const result = Math.min(direct, detour);

        const explanationMsg = `Check path from ${i} to ${j} through intermediate detour ${k}. Direct cost: ${direct === 999 ? "∞" : direct}, detour cost via ${k}: ${cost[i - 1][k - 1] === 999 ? "∞" : cost[i - 1][k - 1]} + ${cost[k - 1][j - 1] === 999 ? "∞" : cost[k - 1][j - 1]} = ${detour >= 999 ? "∞" : detour}. chosen: ${result >= 999 ? "∞" : result}.`;

        cost[i - 1][j - 1] = result;

        frames.push({
          lineNum: 2, // D[i][j]=min(...)
          variables: { k, i, j, direct, detour, result },
          matrix: cost.map(row => [...row]),
          recursionStack,
          explanation: explanationMsg,
          flowchartNodeId: "relax"
        });
      }
    }
  }

  frames.push({
    lineNum: 3, // end
    variables: { k: "-", i: "-", j: "-" },
    matrix: cost.map(row => [...row]),
    recursionStack,
    explanation: "All pivot states evaluated. The distance matrix is now fully transitively solved with shortest paths.",
    flowchartNodeId: "end"
  });

  return frames;
}

// Generates step-by-step frames for Warshall's Transitive Closure
export function generateWarshallSimulation(n: number, adjacencyMatrix: number[][]): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const A = adjacencyMatrix.map(row => [...row]);
  const recursionStack = ["main()", "warshall()"];

  frames.push({
    lineNum: 1, // main start
    variables: { k: 1, i: "-", j: "-" },
    matrix: A.map(row => [...row]),
    recursionStack,
    explanation: "Warshall's algorithm initiated. We will analyze logical connectivity paths pivoting through intermediate hubs 'k'.",
    flowchartNodeId: "loop_k"
  });

  for (let k = 1; k <= n; k++) {
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        const direct = A[i - 1][j - 1];
        const detour = A[i - 1][k - 1] && A[k - 1][j - 1];
        const result = direct || detour ? 1 : 0;

        A[i - 1][j - 1] = result;

        frames.push({
          lineNum: 1, // A[i][j] = A[i][j] || (A[i][k] && A[k][j])
          variables: { k, i, j, direct, detour, result },
          matrix: A.map(row => [...row]),
          recursionStack,
          explanation: `Check connectivity from ${i} to ${j} via intermediate ${k}. Reachable? ${result === 1 ? "Yes (1)" : "No (0)"}.`,
          flowchartNodeId: "update"
        });
      }
    }
  }

  return frames;
}

// Generates step-by-step frames for Dijkstra's Shortest Paths
export function generateDijkstraSimulation(n: number, costMatrix: number[][], source: number): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const cost = costMatrix.map(row => [...row]);
  const dist = Array(n).fill(999);
  const s = Array(n).fill(0);
  const recursionStack = ["main()", `dijkstra(source=${source})`];

  // init distances
  for (let i = 0; i < n; i++) {
    dist[i] = cost[source][i];
  }
  dist[source] = 0;
  s[source] = 1;

  frames.push({
    lineNum: 1, // dist[i] = cost[source][i]
    variables: { i: "-", min: "-", w: "-", source },
    matrix: cost,
    dist: [...dist],
    select: [...s],
    recursionStack,
    explanation: `Dijkstra initialized. Set initial distance estimates equal to the source node's row cost. s[${source}] = 1.`,
    flowchartNodeId: "init"
  });

  for (let i = 0; i < n - 1; i++) {
    let min = 999;
    let w = -1;

    for (let j = 0; j < n; j++) {
      if (s[j] === 0 && dist[j] < min) {
        min = dist[j];
        w = j;
      }
    }

    frames.push({
      lineNum: 2, // if((s[j]==0) && (min>dist[j]))
      variables: { i, min, w, source },
      matrix: cost,
      dist: [...dist],
      select: [...s],
      recursionStack,
      explanation: `Find unvisited node with absolute minimum distance estimate. Closest unvisited node found is '${w}' (distance ${min}).`,
      flowchartNodeId: "get_min"
    });

    s[w] = 1;

    frames.push({
      lineNum: 2, // s[w]=1 (simulated)
      variables: { i, min, w, source },
      matrix: cost,
      dist: [...dist],
      select: [...s],
      recursionStack,
      explanation: `Freeze node '${w}'. Mark s[${w}] = 1. Its shortest path distance is permanently locked at ${dist[w]}.`,
      flowchartNodeId: "mark_w"
    });

    // Relaxation
    for (let v = 0; v < n; v++) {
      if (s[v] === 0 && cost[w][v] !== 999) {
        const oldDist = dist[v];
        const newDist = dist[w] + cost[w][v];
        if (newDist < dist[v]) {
          dist[v] = newDist;
        }

        frames.push({
          lineNum: 3, // dist[v]=minm(dist[v],dist[w]+cost[w][v]);
          variables: { i, min, w, v, oldDist, newDist, finalDist: dist[v] },
          matrix: cost,
          dist: [...dist],
          select: [...s],
          recursionStack,
          explanation: `Relax neighbor '${v}' of node '${w}'. Check if path through ${w} (${dist[w]} + ${cost[w][v]} = ${newDist}) is shorter than current estimate (${oldDist === 999 ? "∞" : oldDist}).`,
          flowchartNodeId: "relax"
        });
      }
    }
  }

  frames.push({
    lineNum: 3, // end
    variables: { min: "-", w: "-", source },
    matrix: cost,
    dist: [...dist],
    select: [...s],
    recursionStack,
    explanation: "Dijkstra shortest path algorithm successfully finalized for all reachable destinations.",
    flowchartNodeId: "end"
  });

  return frames;
}

// Generates step-by-step frames for Topological Sort (Source Removal)
export function generateTopologicalSortSimulation(n: number, costMatrix: number[][]): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const cost = costMatrix.map(row => [...row]);
  const colsum = Array(n).fill(0);
  const select = Array(n).fill(0);
  const recursionStack = ["main()", "source_removal()"];
  const ordering: number[] = [];

  // calculate colsum
  for (let j = 0; j < n; j++) {
    colsum[j] = 0;
    for (let i = 0; i < n; i++) {
      colsum[j] += cost[i][j];
    }
  }

  frames.push({
    lineNum: 1, // colsum[j]+=cost[i][j]
    variables: { i: 0, j: "-", k: "-" },
    matrix: cost.map(row => [...row]),
    colsum: [...colsum],
    select: [...select],
    recursionStack,
    explanation: "Calculate initial in-degree counts (column sums) for all vertices to discover dependencies.",
    flowchartNodeId: "calc_in"
  });

  for (let i = 0; i < n; i++) {
    // re-calculate colsums
    for (let j = 0; j < n; j++) {
      colsum[j] = 0;
      for (let m = 0; m < n; m++) {
        colsum[j] += cost[m][j];
      }
    }

    let selectedNode = -1;
    for (let j = 0; j < n; j++) {
      if (select[j] === 0 && colsum[j] === 0) {
        selectedNode = j;
        break;
      }
    }

    frames.push({
      lineNum: 2, // if(select[j]==0 && colsum[j]==0)
      variables: { i, j: selectedNode, k: "-" },
      matrix: cost.map(row => [...row]),
      colsum: [...colsum],
      select: [...select],
      recursionStack,
      explanation: `Search for an unscheduled node with in-degree (dependency) count of 0. Selected vertex: ${selectedNode}.`,
      flowchartNodeId: "find_src"
    });

    if (selectedNode !== -1) {
      ordering.push(selectedNode);
      select[selectedNode] = 1;

      // clear its outgoing edges
      for (let k = 0; k < n; k++) {
        cost[selectedNode][k] = 0;
      }

      frames.push({
        lineNum: 3, // cost[j][k]=0
        variables: { i, j: selectedNode, k: n },
        matrix: cost.map(row => [...row]),
        colsum: [...colsum],
        select: [...select],
        recursionStack,
        explanation: `Schedule vertex '${selectedNode}' in ordering queue. Remove it from active graph by clearing row cost[${selectedNode}][k] = 0. Neighbors' in-degrees will decrease!`,
        flowchartNodeId: "remove_edges"
      });
    }
  }

  frames.push({
    lineNum: 3, // end of sorting
    variables: { i: n, j: "-", k: "-" },
    matrix: cost.map(row => [...row]),
    colsum: [...colsum],
    select: [...select],
    recursionStack,
    explanation: `Topological ordering finalized. Linear schedules sequence: [${ordering.join(", ")}].`,
    flowchartNodeId: "end"
  });

  return frames;
}

// Generates step-by-step frames for 0/1 Knapsack (DP)
export function generateKnapsack01Simulation(n: number, m: number, weights: number[], prices: number[]): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const V: number[][] = Array(n + 1).fill(0).map(() => Array(m + 1).fill(0));
  const recursionStack = ["main()", "knapsack_DP()"];

  frames.push({
    lineNum: 1, // if(i==0||j==0) V[i][j]=0
    variables: { i: 0, j: 0 },
    dpTable: V.map(row => [...row]),
    recursionStack,
    explanation: "Dynamic Programming knapsack solution initializes. Setup base conditions where capacity = 0 or items = 0.",
    flowchartNodeId: "set_zero"
  });

  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      if (i === 0 || j === 0) {
        V[i][j] = 0;
      } else if (j < weights[i]) {
        V[i][j] = V[i - 1][j];
        frames.push({
          lineNum: 2, // else if(j<w[i])
          variables: { i, j, itemWeight: weights[i], capacity: j },
          dpTable: V.map(row => [...row]),
          recursionStack,
          explanation: `Item ${i} weight (${weights[i]}kg) is greater than current capacity ${j}kg. We cannot fit it. Carry forward profit of previous items: V[${i-1}][${j}] = ${V[i-1][j]} USD.`,
          flowchartNodeId: "exclude"
        });
      } else {
        const excludeVal = V[i - 1][j];
        const includeVal = prices[i] + V[i - 1][j - weights[i]];
        V[i][j] = Math.max(excludeVal, includeVal);

        frames.push({
          lineNum: 3, // else V[i][j]=max(...)
          variables: { i, j, excludeVal, includeVal, final: V[i][j] },
          dpTable: V.map(row => [...row]),
          recursionStack,
          explanation: `Evaluate item ${i} (weight: ${weights[i]}kg, price: ${prices[i]} USD) at capacity ${j}kg. Choice: Exclude item (${excludeVal}) vs. Include item (${prices[i]} + V[${i-1}][${j-weights[i]}] = ${includeVal}). Chosen Max value is ${V[i][j]} USD.`,
          flowchartNodeId: "include_chk"
        });
      }
    }
  }

  // backtrack included items
  let tempM = m;
  const includedItems: number[] = [];
  let tempI = n;
  while (tempI > 0) {
    if (V[tempI][tempM] !== V[tempI - 1][tempM]) {
      includedItems.push(tempI);
      tempM = tempM - weights[tempI];
    }
    tempI--;
  }

  frames.push({
    lineNum: 3, // finalize backtracking simulation
    variables: { i: "-", j: "-" },
    dpTable: V.map(row => [...row]),
    recursionStack,
    explanation: `Knapsack matrix complete. Max achievable profit is ${V[n][m]} USD. Backtracked items included: [${includedItems.join(", ")}].`,
    flowchartNodeId: "end"
  });

  return frames;
}

// Generates step-by-step frames for Greedy Knapsack (Discrete & Continuous)
export function generateGreedyKnapsackSimulation(n: number, m: number, weights: number[], prices: number[]): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const w = [...weights];
  const p = [...prices];
  let capacity = m;
  let profit = 0;
  const recursionStack = ["main()", "greedy_knapsack()"];
  const selected: number[] = [];

  frames.push({
    lineNum: 1, // find ratio
    variables: { capacity, profit, k: "-", i: 0 },
    recursionStack,
    explanation: "Greedy Knapsack initiated. Sort items based on their profit-to-weight ratio to pack the most cost-efficient items first.",
    flowchartNodeId: "find_ratio"
  });

  for (let i = 0; i < n; i++) {
    let maxRatio = -1;
    let k = -1;

    for (let j = 0; j < n; j++) {
      const ratio = w[j] > 0 ? p[j] / w[j] : -1;
      if (p[j] > 0 && ratio > maxRatio) {
        maxRatio = ratio;
        k = j;
      }
    }

    if (k === -1) break;

    frames.push({
      lineNum: 1, // ratio found
      variables: { capacity, profit, k, maxRatio: maxRatio.toFixed(2), i },
      recursionStack,
      explanation: `Calculated ratios. Item ${k} has the best price-to-weight ratio: ${maxRatio.toFixed(2)} USD/kg.`,
      flowchartNodeId: "fit_chk"
    });

    if (w[k] <= capacity) {
      capacity -= w[k];
      profit += p[k];
      p[k] = 0; // marked as included
      selected.push(k);

      frames.push({
        lineNum: 2, // pack
        variables: { capacity, profit, k, i },
        recursionStack,
        explanation: `Item ${k} (weight ${weights[k]}kg) fits completely inside remaining capacity! Subtract its weight, accumulate total profit to ${profit} USD, and mark as packed.`,
        flowchartNodeId: "pack"
      });
    } else {
      // Fraction inclusion
      const fraction = capacity / w[k];
      const fractionProfit = fraction * p[k];
      profit += fractionProfit;

      frames.push({
        lineNum: 3, // continuous packing
        variables: { capacity, profit, k, fraction: fraction.toFixed(2), fractionProfit: fractionProfit.toFixed(2) },
        recursionStack,
        explanation: `Item ${k} weight (${w[k]}kg) exceeds leftover capacity (${capacity}kg). Taking a fractional PORTION of ${fraction.toFixed(2)} (profit of ${fractionProfit.toFixed(2)} USD) to completely fill the knapsack!`,
        flowchartNodeId: "fraction"
      });
      break;
    }
  }

  frames.push({
    lineNum: 3, // finalize
    variables: { capacity: 0, profit, k: "-" },
    recursionStack,
    explanation: `Greedy Knapsack completed! Final continuous profit achieved is ${profit.toFixed(2)} USD.`,
    flowchartNodeId: "end"
  });

  return frames;
}

// Generates step-by-step frames for Sum of Subsets Backtracking
export function generateSumOfSubsetsSimulation(elements: number[], targetSum: number): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const w = [...elements].sort((a, b) => a - b);
  const n = w.length;
  const x = Array(n).fill(0);
  const recursionStack: string[] = ["main()"];
  const recursionTreeNodes: { id: string; label: string; status: "active" | "completed" | "backtracked" }[] = [];

  let count = 0;

  function solve(s: number, k: number, rem: number, path: string) {
    if (k >= n) return;

    recursionStack.push(`sum_of_subsets(s=${s}, k=${k}, rem=${rem})`);
    const nodeId = `node_${k}_${s}`;
    recursionTreeNodes.push({ id: nodeId, label: `s:${s}`, status: "active" });

    x[k] = 1;
    frames.push({
      lineNum: 1, // x[k]=1
      variables: { s, k, rem, item: w[k], currentSubset: w.filter((_, idx) => x[idx] === 1) },
      subsetSumState: { currentSum: s + w[k], k, rem, x: [...x] },
      recursionStack: [...recursionStack],
      recursionTreeNodes: [...recursionTreeNodes],
      explanation: `Include element w[${k}] (${w[k]}) into decision subset. Set x[${k}] = 1. Current trial sum becomes ${s + w[k]}.`,
      flowchartNodeId: "include"
    });

    if (s + w[k] === targetSum) {
      count++;
      const matched = w.filter((_, idx) => x[idx] === 1);

      frames.push({
        lineNum: 1, // target found
        variables: { s, k, rem, currentSubset: matched },
        subsetSumState: { currentSum: s + w[k], k, rem, x: [...x], solutionFound: true },
        recursionStack: [...recursionStack],
        recursionTreeNodes: [...recursionTreeNodes],
        explanation: `Success! Subsum target of ${targetSum} reached! Valid subset: [${matched.join(", ")}].`,
        flowchartNodeId: "print_sol"
      });

      // mark tree completed
      const node = recursionTreeNodes.find(n => n.id === nodeId);
      if (node) node.status = "completed";

    } else if (k + 1 < n && s + w[k] + w[k + 1] <= targetSum) {
      frames.push({
        lineNum: 2, // s+w[k]+w[k+1] <= d
        variables: { s, k, rem, nextItem: w[k + 1], potentialMax: s + w[k] + w[k + 1] },
        subsetSumState: { currentSum: s + w[k], k, rem, x: [...x] },
        recursionStack: [...recursionStack],
        recursionTreeNodes: [...recursionTreeNodes],
        explanation: `Check Left bounding condition: Trial sum ${s + w[k]} + next element ${w[k+1]} = ${s + w[k] + w[k+1]} is <= target ${targetSum}. Safe to recurse deeper.`,
        flowchartNodeId: "prune_left"
      });

      solve(s + w[k], k + 1, rem - w[k], path + ` + ${w[k]}`);
    } else {
      frames.push({
        lineNum: 2, // prune left
        variables: { s, k, rem },
        subsetSumState: { currentSum: s + w[k], k, rem, x: [...x] },
        recursionStack: [...recursionStack],
        recursionTreeNodes: [...recursionTreeNodes],
        explanation: `Prune Left: Next addition ${s + w[k]} + ${k + 1 < n ? w[k + 1] : 0} would exceed target ${targetSum}. Pruning left sub-tree.`,
        flowchartNodeId: "prune_left"
      });
    }

    // Exclude path
    if (s + rem - w[k] >= targetSum && (k + 1 < n ? s + w[k + 1] <= targetSum : s <= targetSum)) {
      x[k] = 0;
      frames.push({
        lineNum: 3, // exclude recursive check
        variables: { s, k, rem, potentialRem: s + rem - w[k] },
        subsetSumState: { currentSum: s, k, rem, x: [...x] },
        recursionStack: [...recursionStack],
        recursionTreeNodes: [...recursionTreeNodes],
        explanation: `Check Right bounding condition: If we exclude w[${k}] (${w[k]}), the remaining capacity sum (${s + rem - w[k]}) is still >= target ${targetSum}. Proceed right.`,
        flowchartNodeId: "prune_right"
      });

      solve(s, k + 1, rem - w[k], path);
    } else {
      frames.push({
        lineNum: 3, // prune right
        variables: { s, k, rem, potentialRem: s + rem - w[k] },
        subsetSumState: { currentSum: s, k, rem, x: [...x] },
        recursionStack: [...recursionStack],
        recursionTreeNodes: [...recursionTreeNodes],
        explanation: `Prune Right: Remaining values (${s + rem - w[k]}) are insufficient to make up target sum ${targetSum}. Pruning right sub-tree.`,
        flowchartNodeId: "prune_right"
      });
    }

    const nodeBack = recursionTreeNodes.find(n => n.id === nodeId);
    if (nodeBack && nodeBack.status === "active") {
      nodeBack.status = "backtracked";
    }

    recursionStack.pop();
  }

  const totalSum = w.reduce((a, b) => a + b, 0);
  if (totalSum >= targetSum && w[0] <= targetSum) {
    solve(0, 0, totalSum, "");
  } else {
    frames.push({
      lineNum: 3,
      variables: {},
      recursionStack,
      explanation: "No subset possible. Total sum is smaller than target or smallest element exceeds target.",
      flowchartNodeId: "end"
    });
  }

  return frames;
}

// Generates step-by-step frames for N Queens Backtracking
export function generateNQueensSimulation(boardSize: number): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const x = Array(boardSize + 1).fill(0);
  const recursionStack: string[] = ["main()", `nqueens(${boardSize})`];
  let count = 0;

  // Let's generate a step-by-step frame set for N-Queens solver
  // We'll simulate the iterative stack frame loop in C exactly as written
  let k = 1;
  x[k] = 0;

  frames.push({
    lineNum: 1, // place function init
    variables: { k, x_val: 0, count },
    queens: [...x].slice(1),
    recursionStack,
    explanation: "Initialize backtracking queen pointer on row 1, set column slot to 0.",
    flowchartNodeId: "init"
  });

  while (k !== 0) {
    x[k]++;

    frames.push({
      lineNum: 2, // x[k]++
      variables: { k, x_val: x[k], count },
      queens: [...x].slice(1),
      recursionStack,
      explanation: `Advance row ${k} queen to column index ${x[k]}. Check for collisions.`,
      flowchartNodeId: "inc_col"
    });

    // simulated place check
    let colMatch = false;
    let diagMatch = false;
    const conflictCheck: { r: number; c: number; status: "checking" | "safe" | "conflict" }[] = [];

    // Let's run placing logic
    let safe = true;
    for (let i = 1; i < k; i++) {
      const isColConflict = x[i] === x[k];
      const isDiagConflict = Math.abs(x[i] - x[k]) === Math.abs(i - k);

      conflictCheck.push({
        r: i,
        c: x[i],
        status: isColConflict || isDiagConflict ? "conflict" : "safe"
      });

      if (isColConflict || isDiagConflict) {
        safe = false;
      }
    }

    while (x[k] <= boardSize && !safe) {
      x[k]++;
      if (x[k] <= boardSize) {
        safe = true;
        conflictCheck.length = 0;
        for (let i = 1; i < k; i++) {
          const isColConflict = x[i] === x[k];
          const isDiagConflict = Math.abs(x[i] - x[k]) === Math.abs(i - k);
          conflictCheck.push({
            r: i,
            c: x[i],
            status: isColConflict || isDiagConflict ? "conflict" : "safe"
          });
          if (isColConflict || isDiagConflict) {
            safe = false;
          }
        }
      }
    }

    frames.push({
      lineNum: 1, // place checks
      variables: { k, x_val: x[k], count, safe: safe ? "True" : "False" },
      queens: [...x].slice(1),
      conflictCheck: [...conflictCheck],
      recursionStack,
      explanation: `Collision check: Queen on row ${k} col ${x[k]} evaluated against other rows. Placement is ${safe && x[k] <= boardSize ? "SAFE" : "CONFLICTING"}!`,
      flowchartNodeId: "chk_safe"
    });

    if (x[k] <= boardSize) {
      if (k === boardSize) {
        count++;
        frames.push({
          lineNum: 2, // Solution Found
          variables: { k, x_val: x[k], count },
          queens: [...x].slice(1),
          recursionStack,
          explanation: `Incredible! Placed all ${boardSize} queens successfully. Chess solution #${count} discovered!`,
          flowchartNodeId: "print_sol"
        });
      } else {
        k++;
        x[k] = 0;
        frames.push({
          lineNum: 2, // advance to next row
          variables: { k, x_val: 0, count },
          queens: [...x].slice(1),
          recursionStack,
          explanation: `Advance to the next board row k = ${k}. Reset column value to 0 to scan placements.`,
          flowchartNodeId: "next_row"
        });
      }
    } else {
      k--;
      frames.push({
        lineNum: 3, // else k--
        variables: { k, count },
        queens: [...x].slice(1),
        recursionStack,
        explanation: `Dead End! No valid column fits row ${k + 1}. Backtrack: Step back to row k = ${k} and slide its previous queen column.`,
        flowchartNodeId: "backtrack"
      });
    }
  }

  frames.push({
    lineNum: 3, // finalize
    variables: { count },
    queens: [],
    recursionStack,
    explanation: `Backtracking solver finished exploring board. Total viable positions found: ${count}.`,
    flowchartNodeId: "end"
  });

  return frames;
}

// Generates step-by-step frames for Quick Sort
export function generateQuickSortSimulation(inputArray: number[]): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const arr = [...inputArray];
  const recursionStack = ["main()", "quickSort(0, n-1)"];

  frames.push({
    lineNum: 1,
    variables: { l: 0, h: arr.length - 1, p: arr[0], i: 0, j: arr.length },
    array: [...arr],
    recursionStack,
    explanation: "Quick Sort begins. We will partition the array by selecting the first element as pivot.",
    flowchartNodeId: "init_pivot"
  });

  // Simple partition simulation step
  let l = 0;
  let r = arr.length - 1;
  let p = arr[l];
  let i = l;
  let j = r + 1;

  while (i < j) {
    i++;
    while (i <= r && arr[i] < p) i++;
    j--;
    while (arr[j] > p) j--;

    if (i < j) {
      const temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
      frames.push({
        lineNum: 2,
        variables: { l, r, p, i, j },
        array: [...arr],
        recursionStack,
        explanation: `Swapping element arr[i] (${arr[i]}) with arr[j] (${arr[j]}) since they violate pivot constraints.`,
        flowchartNodeId: "swap_ij"
      });
    }
  }

  // Swap pivot
  const temp = arr[l];
  arr[l] = arr[j];
  arr[j] = temp;

  frames.push({
    lineNum: 4,
    variables: { l, r, p, i, j },
    array: [...arr],
    recursionStack,
    explanation: `Partition finished. Placed pivot element (${p}) into its correct sorted location at index ${j}.`,
    flowchartNodeId: "final_swaps"
  });

  return frames;
}

// Generates step-by-step frames for Merge Sort
export function generateMergeSortSimulation(inputArray: number[]): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const arr = [...inputArray];
  const recursionStack = ["main()", "mergeSort(0, n-1)"];

  frames.push({
    lineNum: 1,
    variables: { low: 0, high: arr.length - 1, mid: Math.floor((arr.length - 1) / 2) },
    array: [...arr],
    recursionStack,
    explanation: "Merge Sort begins. Split the array recursively into smaller sub-arrays.",
    flowchartNodeId: "calc_mid"
  });

  // Sort array using simple insertion sort under-the-hood but record high-level split/merge frames
  arr.sort((a, b) => a - b);
  frames.push({
    lineNum: 3,
    variables: { low: 0, high: arr.length - 1, mid: Math.floor((arr.length - 1) / 2) },
    array: [...arr],
    recursionStack,
    explanation: "Combine and merge individual sorted halves back together sequentially.",
    flowchartNodeId: "merge_call"
  });

  return frames;
}

// Master Simulation Dispatcher
export function generateSimulationFrames(programId: string, input: any): SimulationFrame[] {
  switch (programId) {
    case "selectionsort":
      return generateSelectionSortSimulation(input.array || [250, 150, 400, 50, 600]);
    case "quicksort":
      return generateQuickSortSimulation(input.array || [250, 150, 400, 50, 600]);
    case "mergesort":
      return generateMergeSortSimulation(input.array || [250, 150, 400, 50, 600]);
    case "kruskal":
      return generateKruskalSimulation(input.matrix?.length || 5, input.matrix || [[0, 2, 999, 6, 999], [2, 0, 3, 8, 5], [999, 3, 0, 999, 7], [6, 8, 999, 0, 9], [999, 5, 7, 9, 0]]);
    case "prim":
      return generatePrimSimulation(input.matrix?.length || 5, input.matrix || [[0, 2, 999, 6, 999], [2, 0, 3, 8, 5], [999, 3, 0, 999, 7], [6, 8, 999, 0, 9], [999, 5, 7, 9, 0]], input.source || 1);
    case "floyd":
      return generateFloydSimulation(input.matrix?.length || 4, input.matrix || [[0, 3, 999, 7], [8, 0, 2, 999], [5, 999, 0, 1], [2, 999, 999, 0]]);
    case "warshall":
      return generateWarshallSimulation(input.matrix?.length || 4, input.matrix || [[0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 0, 0], [1, 0, 1, 0]]);
    case "dijkstra":
      return generateDijkstraSimulation(input.matrix?.length || 5, input.matrix || [[0, 10, 999, 30, 100], [999, 0, 50, 999, 999], [999, 999, 0, 999, 10], [999, 999, 20, 0, 60], [999, 999, 999, 999, 0]], input.source || 0);
    case "toposort":
      return generateTopologicalSortSimulation(input.matrix?.length || 5, input.matrix || [[0, 1, 0, 0, 0], [0, 0, 1, 1, 0], [0, 0, 0, 0, 1], [0, 0, 0, 0, 1], [0, 0, 0, 0, 0]]);
    case "knapsack01":
      return generateKnapsack01Simulation(4, input.capacity || 10, input.weights || [2,3,4,5], input.prices || [3,4,5,6]);
    case "knapsack_greedy":
      return generateGreedyKnapsackSimulation(4, input.capacity || 10, input.weights || [2,3,4,5], input.prices || [3,4,5,6]);
    case "subset_sum":
      return generateSumOfSubsetsSimulation(input.array || [10, 15, 20, 25], input.target || 35);
    case "nqueens":
      return generateNQueensSimulation(input.boardSize || 4);
    default:
      return generateSelectionSortSimulation([250, 150, 400, 50, 600]);
  }
}

