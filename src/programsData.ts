import { Program } from "./types";

export const programs: Program[] = [
  {
    id: "kruskal",
    name: "Kruskal's MST Algorithm",
    tag: "Program 1",
    problemStatement: "Design and implement C/C++ program to find Minimum Cost Spanning Tree of a given connected undirected graph using Kruskal's algorithm.",
    objective: "To find a spanning tree of a connected, undirected, weighted graph that has the minimum total edge weight, by selecting edges in increasing order of weight without forming cycles.",
    applications: [
      "Telecommunication Networks (minimizing cable cost)",
      "LAN Connection layouts",
      "Power grids construction",
      "Approximation algorithms for Traveling Salesperson Problem"
    ],
    advantages: [
      "Simple to implement with Union-Find.",
      "Extremely efficient for sparse graphs.",
      "Works perfectly with sorted edge lists."
    ],
    disadvantages: [
      "Forming cycles check is costly if Union-Find is not optimized.",
      "Requires sorting all edges first, which takes O(E log E) time."
    ],
    analogy: "Connecting a series of remote islands with underwater cables. You sort all cable routes by cost, start laying down the cheapest cables, and skip any connection that connects islands already connected, preventing wasteful loops.",
    timeComplexity: {
      best: "O(E log E)",
      average: "O(E log E)",
      worst: "O(E log E)",
      space: "O(V + E)"
    },
    defaultInput: {
      vertices: 6,
      matrix: [
        [999, 3, 999, 999, 6, 5],
        [3, 999, 1, 999, 999, 4],
        [999, 1, 999, 6, 999, 4],
        [999, 999, 6, 999, 8, 5],
        [6, 999, 999, 8, 999, 2],
        [5, 4, 4, 5, 2, 999]
      ]
    },
    originalCCode: `#include<stdio.h>
int ne=1, min_cost=0;
void main() {
    int n,i,j,min,a,u,b,v,cost[20][20],parent[20];
    printf("Enter number of vertices: ");
    scanf("%d", &n);
    printf("Enter cost matrix:\\n");
    // Matrix input ...
    for(i=1;i<=n;i++)
        parent[i]=0;
    while(ne<n) {
        min=999;
        for(i=1;i<=n;i++) {
            for(j=1;j<=n;j++) {
                if(cost[i][j]<min) {
                    min=cost[i][j];
                    a=u=i;
                    b=v=j;
                }
            }
        }
        while(parent[u])
            u=parent[u];
        while(parent[v])
            v=parent[v];
        if(u!=v) {
            printf("Edge %d(%d->%d)=%d\\n",ne++,a,b,min);
            min_cost+=min;
            parent[v]=u;
        }
        cost[a][b]=cost[b][a]=999;
    }
    printf("Minimum cost=%d\\n",min_cost);
}`,
    lines: [
      {
        lineNum: 1,
        code: 'int ne=1, min_cost=0;',
        english: "Initialize the number of edges to 1 and the minimum cost of the spanning tree to 0.",
        technical: "Declares global state tracking variables: 'ne' (number of edges selected) and 'min_cost' (accumulated MST weight).",
        purpose: "Provides tracking variables to control the outer loop limit and accumulate the final answer.",
        removedEffect: "Compiler will complain about undeclared variables 'ne' and 'min_cost' in loop and accumulation logic.",
        variablesAffected: ["ne", "min_cost"],
        memoryEffect: "Saves two 4-byte integers in global memory.",
        complexityImpact: "O(1) - executed exactly once during startup.",
        relatedConcept: "Global State Management",
        mistake: "Resetting 'ne' inside the loop will cause an infinite loop because ne < n condition will never become false."
      },
      {
        lineNum: 2,
        code: 'for(i=1;i<=n;i++) parent[i]=0;',
        english: "Set the initial parent of each vertex to 0 (each vertex forms its own subset).",
        technical: "Initializes the disjoint-set array structure 'parent' with zeros for all valid vertices from 1 to n.",
        purpose: "Establish the base condition for Union-Find, where every vertex is an independent tree root.",
        removedEffect: "Vertices will have garbage parent values, causing Cycle Detection to break immediately.",
        variablesAffected: ["parent"],
        memoryEffect: "Sets n elements of the parent array to 0.",
        complexityImpact: "O(n) linear complexity to clear elements.",
        relatedConcept: "Disjoint Set Union (DSU)",
        mistake: "Starting from index 0 instead of 1 will skip vertex 'n' if loop is off-by-one."
      },
      {
        lineNum: 3,
        code: 'while(ne<n)',
        english: "Loop until we have selected exactly n-1 edges for the minimum spanning tree.",
        technical: "While-loop condition that runs as long as the selected edge count 'ne' is less than the vertex count 'n'.",
        purpose: "Ensures we terminate exactly when a fully spanning tree is formed (a tree with V vertices has exactly V-1 edges).",
        removedEffect: "The algorithm will loop indefinitely or exit early without completing the spanning tree.",
        variablesAffected: [],
        memoryEffect: "Uses status register to test 'ne < n'.",
        complexityImpact: "Runs V-1 times. Outer container loop.",
        relatedConcept: "Spanning Tree Properties",
        mistake: "Using '<=' instead of '<' will force an extra iteration, attempting to find a non-existent nth edge, leading to bugs."
      },
      {
        lineNum: 4,
        code: 'min=999;',
        english: "Reset the minimum edge weight to a large placeholder infinity value (999) before scanning.",
        technical: "Assigns 999 to variable 'min' at the start of each iteration to search for the current smallest edge weight.",
        purpose: "Acts as a sentinel value for finding the minimum. All valid weights must be smaller than this value.",
        removedEffect: "The previous iteration's 'min' will persist, meaning we can't find edges with weights larger than the last selected edge.",
        variablesAffected: ["min"],
        memoryEffect: "Writes 999 to register/memory location of 'min'.",
        complexityImpact: "O(1) per outer loop iteration.",
        relatedConcept: "Sentinel Value Pattern",
        mistake: "Using too small a value (e.g. 10) when graph contains edge weights of 12; those edges will never be selected."
      },
      {
        lineNum: 5,
        code: 'if(cost[i][j]<min)',
        english: "If the cost of edge between vertex i and j is less than the current minimum, record it.",
        technical: "Compares current matrix cell 'cost[i][j]' with the stored minimum weight 'min'.",
        purpose: "Identifies the next candidate edge with the absolute lowest cost in the entire graph.",
        removedEffect: "We cannot scan edges or identify the minimum, resulting in Kruskal selecting random or incorrect edges.",
        variablesAffected: [],
        memoryEffect: "Reads from 2D array 'cost' and variable 'min'.",
        complexityImpact: "O(V^2) comparisons to search the entire matrix.",
        relatedConcept: "Minimum Element Search",
        mistake: "Not handling self-loops (i == j) which might have small weight. Self-loop weights must be pre-set to 999."
      },
      {
        lineNum: 6,
        code: 'min=cost[i][j]; a=u=i; b=v=j;',
        english: "Update the minimum weight and save the endpoint vertices i and j.",
        technical: "Updates 'min' to cost[i][j] and saves indices 'i' and 'j' into pointers/registers 'a', 'u', 'b', and 'v'.",
        purpose: "Saves both the cost and the endpoints of the cheapest edge found so far.",
        removedEffect: "The algorithm fails to track which vertices correspond to the minimum edge weight.",
        variablesAffected: ["min", "a", "u", "b", "v"],
        memoryEffect: "Overwrites values of 5 local variables.",
        complexityImpact: "O(1) when executed conditionally.",
        relatedConcept: "State Tracking",
        mistake: "Assigning 'i=a' instead of 'a=i' (reversing the assignment direction)."
      },
      {
        lineNum: 7,
        code: 'while(parent[u]) u=parent[u];',
        english: "Find the absolute root representative of vertex u's subset.",
        technical: "Traverses up the subset tree by checking 'parent[u]' recursively until reaching a node with parent = 0.",
        purpose: "Finds the 'representative' of the disjoint subset containing vertex 'u' to perform cycle checking.",
        removedEffect: "We cannot determine if vertices form a cycle, leading to cycles in the spanning tree.",
        variablesAffected: ["u"],
        memoryEffect: "Repeatedly reads 'parent' array entries.",
        complexityImpact: "Worst case O(V) if tree is a linear chain, O(log V) on average.",
        relatedConcept: "Union-Find Find Operation",
        mistake: "Forgetting to initialize parent array to 0, causing infinite loops with random values."
      },
      {
        lineNum: 8,
        code: 'while(parent[v]) v=parent[v];',
        english: "Find the absolute root representative of vertex v's subset.",
        technical: "Traverses up the subset tree for vertex 'v' until parent = 0.",
        purpose: "Identifies the representative of the disjoint subset containing vertex 'v'.",
        removedEffect: "Breaks union find representative matching for the target vertex 'v'.",
        variablesAffected: ["v"],
        memoryEffect: "Repeatedly reads 'parent' array entries.",
        complexityImpact: "Worst case O(V) without path compression.",
        relatedConcept: "Union-Find Representative",
        mistake: "Confusing variables 'u' and 'v', resulting in wrong representative mappings."
      },
      {
        lineNum: 9,
        code: 'if(u!=v)',
        english: "If the roots are different, the edge does not form a cycle. Accept it.",
        technical: "Compares representatives 'u' and 'v'. If they are unequal, they belong to different disjoint subsets.",
        purpose: "Prevents cycles. If the roots were identical, connecting them would bridge already-connected components.",
        removedEffect: "The algorithm will include cycle-forming edges, turning the output graph into a cyclic graph, not a tree.",
        variablesAffected: [],
        memoryEffect: "Compares register values.",
        complexityImpact: "O(1) comparison.",
        relatedConcept: "Cycle Detection",
        mistake: "Connecting vertices with identical root values, violating the primary definition of a tree."
      },
      {
        lineNum: 10,
        code: 'parent[v]=u;',
        english: "Union operation: Point the root of subset v to the root of subset u.",
        technical: "Sets the parent of root representative 'v' to be 'u' in the disjoint-set representation.",
        purpose: "Merges the two disjoint components into a single subset, recording that they are now connected.",
        removedEffect: "The components remain disjoint in memory, causing future iterations to select redundant edges.",
        variablesAffected: ["parent"],
        memoryEffect: "Writes 'u' to 'parent[v]'.",
        complexityImpact: "O(1) tree union pointer update.",
        relatedConcept: "Union-Find Union Operation",
        mistake: "Setting parent[b] = a instead of parent[v] = u. Always union roots, not original endpoints, or tree structures collapse."
      },
      {
        lineNum: 11,
        code: 'cost[a][b]=cost[b][a]=999;',
        english: "Mark this edge as visited by setting its weight to infinity (999) in the cost matrix.",
        technical: "Updates matrix cells cost[a][b] and cost[b][a] to the sentinel value 999.",
        purpose: "Ensures this edge is never selected again in subsequent iterations.",
        removedEffect: "Kruskal will repeatedly select the same cheapest edge forever, creating an infinite loop.",
        variablesAffected: ["cost"],
        memoryEffect: "Writes 999 to two elements in the 'cost' 2D array.",
        complexityImpact: "O(1) cell write.",
        relatedConcept: "Edge Removal / Visited Mark",
        mistake: "Only modifying cost[a][b] but not cost[b][a] for an undirected graph, causing back-scanning issues."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "What is the primary visual cue that Kruskal's algorithm is progressing?",
        options: [
          "A single tree grows outward from a root vertex.",
          "A collection of small forest trees gradually merge together.",
          "Vertices are visited in DFS order.",
          "Edges are relaxed one by one starting from vertex 0."
        ],
        answer: "A collection of small forest trees gradually merge together.",
        explanation: "Kruskal's is a forest-growing algorithm: it builds independent small component trees which eventually merge into a single MST.",
        type: "mcq"
      },
      {
        id: 2,
        question: "If parent[u] = 0, what does it signify in Kruskal's algorithm?",
        options: [
          "Vertex u is not part of any component.",
          "Vertex u is an absolute root representative of its component.",
          "Vertex u forms a loop.",
          "Vertex u is the source vertex."
        ],
        answer: "Vertex u is an absolute root representative of its component.",
        explanation: "A parent value of 0 indicates that a vertex represents itself and is currently the root of its own tree component.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "Kruskal's Algorithm Complexity",
        back: "O(E log E) or O(E log V) because we sort all edges. Union-Find operations take nearly O(1) time using path compression.",
        category: "Complexity"
      },
      {
        id: 2,
        front: "Kruskal vs Prim",
        back: "Kruskal selects the globally cheapest edge everywhere (forest approach), while Prim grows a single tree continuously from a root vertex.",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "Why do we set parent values to 0 initially?",
        answer: "Setting parent[i] = 0 means each vertex 'i' is its own root representative, signifying that they start as independent subsets with no connections.",
        difficulty: "Easy"
      },
      {
        id: 2,
        question: "What happens if we do not set cost[a][b] = 999?",
        answer: "The algorithm will repeatedly find the same minimum cost edge in the cost matrix, resulting in an infinite loop where the same edge is chosen and ne never reaches n.",
        difficulty: "Medium"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [1] },
      { id: "init", label: "Initialize parents to 0, ne=1", type: "process", lines: [2] },
      { id: "loop_ne", label: "While (ne < n)", type: "decision", lines: [3] },
      { id: "find_min", label: "Find min edge cost[i][j]", type: "process", lines: [4, 5, 6] },
      { id: "find_root", label: "Find roots of endpoints (u, v)", type: "process", lines: [7, 8] },
      { id: "cycle_chk", label: "Are roots different? (u != v)", type: "decision", lines: [9] },
      { id: "add_edge", label: "Print edge, accumulate cost, union parent[v]=u", type: "process", lines: [10] },
      { id: "mark_visited", label: "Mark cost[a][b] = 999", type: "process", lines: [11] },
      { id: "end", label: "Print min cost & End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "init" },
      { from: "init", to: "loop_ne" },
      { from: "loop_ne", to: "find_min", label: "True" },
      { from: "loop_ne", to: "end", label: "False" },
      { from: "find_min", to: "find_root" },
      { from: "find_root", to: "cycle_chk" },
      { from: "cycle_chk", to: "add_edge", label: "Yes" },
      { from: "cycle_chk", to: "mark_visited", label: "No" },
      { from: "add_edge", to: "mark_visited" },
      { from: "mark_visited", to: "loop_ne" }
    ]
  },
  {
    id: "prim",
    name: "Prim's MST Algorithm",
    tag: "Program 2",
    problemStatement: "Design and implement C/C++ Program to find Minimum Cost Spanning Tree of a given connected undirected graph using Prim's algorithm.",
    objective: "To grow a minimum spanning tree from a chosen root vertex by greedily adding the cheapest edge connecting a visited vertex to an unvisited vertex.",
    applications: [
      "In-memory cable routing optimizer",
      "Sewer pipe network layovers",
      "Designing fiber optic circuits in localized campuses"
    ],
    advantages: [
      "Extremely fast for dense graphs using priority queues O(E + V log V).",
      "Spanning tree is always connected during every incremental stage."
    ],
    disadvantages: [
      "Harder to parallelize compared to Kruskal.",
      "Requires cost matrix matrix reads of all neighbors at every step."
    ],
    analogy: "Spreading an oil spill or laying down a brick pathway. You start at one spot, and always lay down the next brick on the cheapest path touching your already built pathway, never floating isolated in space.",
    timeComplexity: {
      best: "O(V^2)",
      average: "O(V^2)",
      worst: "O(V^2)",
      space: "O(V + E)"
    },
    defaultInput: {
      vertices: 5,
      matrix: [
        [999, 3, 999, 999, 6],
        [3, 999, 1, 999, 999],
        [999, 1, 999, 6, 999],
        [999, 999, 6, 999, 8],
        [6, 999, 999, 8, 999]
      ],
      source: 1
    },
    originalCCode: `#include<stdio.h>
int ne=1,min_cost=0;
void main() {
    int n,i,j,min,cost[20][20],a,u,b,v,source,visited[20];
    // Input parameters...
    for(i=1;i<=n;i++) visited[i]=0;
    visited[source]=1;
    while(ne<n) {
        min=999;
        for(i=1;i<=n;i++) {
            for(j=1;j<=n;j++) {
                if(cost[i][j]<min) {
                    if(visited[i]==0) continue;
                    else {
                        min=cost[i][j];
                        a=u=i; b=v=j;
                    }
                }
            }
        }
        if(visited[u]==0 || visited[v]==0) {
            printf("Edge %d(%d->%d)=%d\\n",ne++,a,b,min);
            min_cost+=min;
            visited[b]=1;
        }
        cost[a][b]=cost[b][a]=999;
    }
}`,
    lines: [
      {
        lineNum: 1,
        code: 'visited[source]=1;',
        english: "Mark the chosen source node as visited (adds it to the growing spanning tree).",
        technical: "Sets index 'source' of the visited array to 1.",
        purpose: "Initializes the growing tree with the single starting vertex.",
        removedEffect: "The algorithm will find no active vertices to start from, making loop skip everything.",
        variablesAffected: ["visited"],
        memoryEffect: "Writes 1 to visited[source].",
        complexityImpact: "O(1)",
        relatedConcept: "MST Root Selection",
        mistake: "Skipping root visited marking causes search to fail completely."
      },
      {
        lineNum: 2,
        code: 'if(visited[i]==0) continue;',
        english: "If vertex i has not been visited yet, skip searching its outward edges.",
        technical: "Checks if 'visited[i]' is 0. If so, skips edge scanning for index i.",
        purpose: "Ensures we only grow the tree outwards from already active/visited nodes.",
        removedEffect: "The algorithm searches globally (like Kruskal) but without cycle tracking, generating disconnected components.",
        variablesAffected: [],
        memoryEffect: "Reads visited array.",
        complexityImpact: "Conditional branch, avoids scanning isolated edges.",
        relatedConcept: "Tree Connectivity Guard",
        mistake: "Skipping this check allows building disjoint edges which violates Prim's connectivity."
      },
      {
        lineNum: 3,
        code: 'visited[b]=1;',
        english: "Add the new endpoint vertex 'b' of the minimum edge to the visited set.",
        technical: "Updates visited array at position 'b' to 1.",
        purpose: "Officially registers the newly reached vertex as a part of the expanding spanning tree.",
        removedEffect: "The node is never added, so its neighboring edges will never be scanned in subsequent runs.",
        variablesAffected: ["visited"],
        memoryEffect: "Writes 1 to visited[b].",
        complexityImpact: "O(1)",
        relatedConcept: "Spanning Tree Set Expansion",
        mistake: "Setting visited[a]=1 instead of visited[b]=1. Node 'a' was already visited; 'b' is the new node!"
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "What is the key structural difference between Prim's and Kruskal's MST execution?",
        options: [
          "Prim's tree is always contiguous; Kruskal's can have multiple disconnected segments during execution.",
          "Prim's uses a sorting step; Kruskal's does not.",
          "Prim's works only on directed graphs.",
          "Kruskal's is a dynamic programming algorithm."
        ],
        answer: "Prim's tree is always contiguous; Kruskal's can have multiple disconnected segments during execution.",
        explanation: "Prim's builds a single tree outward from a source, meaning it is contiguous. Kruskal's joins a forest of isolated trees, resulting in disconnected segments initially.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "Prim's Complexity",
        back: "O(V^2) with cost matrix; O(E log V) with adjacency lists and binary heap; O(E + V log V) with Fibonacci heap.",
        category: "Complexity"
      }
    ],
    viva: [
      {
        id: 1,
        question: "Under what conditions is Prim's algorithm preferred over Kruskal's?",
        answer: "Prim's is highly preferred for dense graphs (where E is close to V^2) because its complexity O(V^2) or O(E + V log V) works better when edge density is extremely high.",
        difficulty: "Medium"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "init", label: "Set visited[i]=0, set visited[source]=1", type: "process", lines: [1] },
      { id: "loop_ne", label: "While (ne < n)", type: "decision", lines: [] },
      { id: "find_min", label: "Find smallest cost[i][j] where i is visited", type: "process", lines: [2] },
      { id: "visit_node", label: "Mark visited[b] = 1, add weight, print edge", type: "process", lines: [3] },
      { id: "end", label: "Print total cost & End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "init" },
      { from: "init", to: "loop_ne" },
      { from: "loop_ne", to: "find_min", label: "True" },
      { from: "loop_ne", to: "end", label: "False" },
      { from: "find_min", to: "visit_node" },
      { from: "visit_node", to: "loop_ne" }
    ]
  },
  {
    id: "floyd",
    name: "Floyd's All-Pairs Shortest Paths",
    tag: "Program 3A",
    problemStatement: "Design and implement C/C++ Program to solve All-Pairs Shortest Paths problem using Floyd's algorithm.",
    objective: "To compute the shortest path distances between every pair of vertices in a weighted graph, supporting negative weights (but no negative cycles).",
    applications: [
      "GPS Navigation systems for multi-stop schedules",
      "Network routing tables in complex subnetworks",
      "Game development pathfinders for NPC clusters"
    ],
    advantages: [
      "Extremely simple code with three nested loops.",
      "Solves shortest paths between ALL vertices in one execution."
    ],
    disadvantages: [
      "High computational complexity O(V^3).",
      "Impractical for graphs with thousands of nodes."
    ],
    analogy: "Creating a complete distance chart on a road atlas. For every pair of cities A and B, you check if taking a detour through a third city K is shorter than the direct highway. You repeat this for all possible detour cities K.",
    timeComplexity: {
      best: "O(V^3)",
      average: "O(V^3)",
      worst: "O(V^3)",
      space: "O(V^2)"
    },
    defaultInput: {
      vertices: 4,
      matrix: [
        [0, 8, 999, 1],
        [999, 0, 1, 999],
        [4, 999, 0, 999],
        [999, 2, 9, 0]
      ]
    },
    originalCCode: `#include<stdio.h>
int min(int a, int b) {
    return(a<b?a:b);
}
void floyd(int D[][10],int n) {
    for(int k=1;k<=n;k++)
        for(int i=1;i<=n;i++)
            for(int j=1;j<=n;j++)
                D[i][j]=min(D[i][j],D[i][k]+D[k][j]);
}
int main() {
    int n, cost[10][10];
    // Input cost matrix and invoke floyd...
}`,
    lines: [
      {
        lineNum: 1,
        code: "for(int k=1;k<=n;k++)",
        english: "Check every vertex 'k' as a possible intermediate detour point.",
        technical: "Outer loop indexing variable 'k' from 1 to n representing the pivot detour node.",
        purpose: "Dynamic programming state transition: establishes intermediate nodes step by step.",
        removedEffect: "Detours through vertices won't be considered, keeping direct edge weights only.",
        variablesAffected: ["k"],
        memoryEffect: "Initializes loop counter register 'k'.",
        complexityImpact: "Forces loop block to run V times.",
        relatedConcept: "DP Pivot Vertex",
        mistake: "Placing 'k' as the innermost loop instead of the outermost. Floyd's fails completely if detours are not accumulated outermost."
      },
      {
        lineNum: 2,
        code: "D[i][j]=min(D[i][j],D[i][k]+D[k][j]);",
        english: "Update path from i to j if going through intermediate k is shorter than direct.",
        technical: "Calculates cost of detour D[i][k] + D[k][j] and assigns the minimum back to D[i][j].",
        purpose: "Main dynamic programming relation of Floyd-Warshall: D(k)[i][j] = min( D(k-1)[i][j], D(k-1)[i][k] + D(k-1)[k][j] ).",
        removedEffect: "Shortest paths are never computed, matrix remains static.",
        variablesAffected: ["D"],
        memoryEffect: "Reads two cells, writes to one cell in D matrix.",
        complexityImpact: "O(1) comparison and addition done V^3 times.",
        relatedConcept: "Path Relaxation",
        mistake: "Overlooking potential integer overflow when adding D[i][k] + D[k][j] if infinity is represented by INT_MAX."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "Why must the loop over intermediate node 'k' be the outermost loop in Floyd's?",
        options: [
          "To ensure we fully relax all paths using the subset of vertices {1..k} before moving to k+1.",
          "To optimize CPU cache locality.",
          "To allow easy matrix swapping in C.",
          "Because 'k' represents the destination node."
        ],
        answer: "To ensure we fully relax all paths using the subset of vertices {1..k} before moving to k+1.",
        explanation: "Floyd's algorithm builds its solution on intermediate nodes step by step. If k is inside, we relax incorrectly, getting incomplete paths.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "Floyd-Warshall Formula",
        back: "D[i][j] = min( D[i][j], D[i][k] + D[k][j] )",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "How does Floyd's algorithm handle negative cycles?",
        answer: "If there is a negative cycle, a diagonal element D[i][i] will become negative. We can check for negative cycles by inspecting D[i][i] < 0.",
        difficulty: "Hard"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "loop_k", label: "For k = 1 to n (intermediate)", type: "decision", lines: [1] },
      { id: "loop_i", label: "For i = 1 to n (start)", type: "decision", lines: [] },
      { id: "loop_j", label: "For j = 1 to n (end)", type: "decision", lines: [] },
      { id: "relax", label: "D[i][j] = min(D[i][j], D[i][k] + D[k][j])", type: "process", lines: [2] },
      { id: "end", label: "End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "loop_k" },
      { from: "loop_k", to: "loop_i", label: "Next k" },
      { from: "loop_k", to: "end", label: "Done" },
      { from: "loop_i", to: "loop_j", label: "Next i" },
      { from: "loop_i", to: "loop_k", label: "Done i" },
      { from: "loop_j", to: "relax", label: "Next j" },
      { from: "loop_j", to: "loop_i", label: "Done j" },
      { from: "relax", to: "loop_j" }
    ]
  },
  {
    id: "warshall",
    name: "Warshall's Transitive Closure",
    tag: "Program 3B",
    problemStatement: "Design and implement C/C++ Program to find the transitive closure of a given graph using Warshall's algorithm.",
    objective: "To compute the boolean reachability matrix of a graph, indicating whether a path exists between any two vertices.",
    applications: [
      "Reachability detection in social network graphs",
      "Deadlock checking in operating systems",
      "Garbage collection reference-trace checks"
    ],
    advantages: [
      "Very fast boolean evaluation.",
      "Space-efficient matrix manipulation."
    ],
    disadvantages: [
      "O(V^3) time regardless of sparsity.",
      "Doesn't give details about the exact path or hops."
    ],
    analogy: "Establishing direct and connecting flights. If you can fly from Delhi to Dubai (A->K) AND from Dubai to London (K->B), then there exists a valid air travel route from Delhi to London (A->B), even if it has a layover.",
    timeComplexity: {
      best: "O(V^3)",
      average: "O(V^3)",
      worst: "O(V^3)",
      space: "O(V^2)"
    },
    defaultInput: {
      vertices: 4,
      matrix: [
        [0, 1, 0, 0],
        [0, 0, 0, 1],
        [0, 0, 0, 0],
        [1, 0, 1, 0]
      ]
    },
    originalCCode: `#include<stdio.h>
void warshal(int A[][10], int n) {
    for(int k=1;k<=n;k++)
        for(int i=1;i<=n;i++)
            for(int j=1;j<=n;j++)
                A[i][j]=A[i][j] || (A[i][k] && A[k][j]);
}`,
    lines: [
      {
        lineNum: 1,
        code: "A[i][j]=A[i][j] || (A[i][k] && A[k][j]);",
        english: "If node i can reach j directly OR if i can reach intermediate k AND k can reach j, then mark i as capable of reaching j.",
        technical: "Applies boolean logical OR to current cell and logical AND of transit cells A[i][k] and A[k][j].",
        purpose: "Boolean reachability propagation formula.",
        removedEffect: "Matrix remains unchanged, reachability pathways will not propagate.",
        variablesAffected: ["A"],
        memoryEffect: "Reads two boolean values, writes boolean to A[i][j].",
        complexityImpact: "O(1) logic gate executed V^3 times.",
        relatedConcept: "Transitive Closure Reachability",
        mistake: "Using arithmetic '+' and '*' instead of boolean '||' and '&&', which can cause numerical overflows if not careful."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "What values are stored in the transitive closure matrix?",
        options: [
          "Actual path costs/distances",
          "Binary bits (1 if path exists, 0 if not)",
          "Parent node indices",
          "The count of edges between nodes"
        ],
        answer: "Binary bits (1 if path exists, 0 if not)",
        explanation: "Warshall's algorithm is concerned only with reachability, hence the matrix contains binary values (1 or 0).",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "Warshall's formula",
        back: "A[i][j] = A[i][j] || (A[i][k] && A[k][j])",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "What is transitive closure?",
        answer: "Transitive closure represents the reachability relation. A transitively closed matrix has a 1 at index (i, j) if and only if there is a directed path of any length from vertex i to vertex j.",
        difficulty: "Easy"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "loop_k", label: "For k = 1 to n", type: "decision", lines: [] },
      { id: "loop_i", label: "For i = 1 to n", type: "decision", lines: [] },
      { id: "loop_j", label: "For j = 1 to n", type: "decision", lines: [] },
      { id: "update", label: "A[i][j] = A[i][j] || (A[i][k] && A[k][j])", type: "process", lines: [1] },
      { id: "end", label: "End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "loop_k" },
      { from: "loop_k", to: "loop_i", label: "Next k" },
      { from: "loop_k", to: "end", label: "Done" },
      { from: "loop_i", to: "loop_j", label: "Next i" },
      { from: "loop_i", to: "loop_k", label: "Done i" },
      { from: "loop_j", to: "update", label: "Next j" },
      { from: "loop_j", to: "loop_i", label: "Done j" },
      { from: "update", to: "loop_j" }
    ]
  },
  {
    id: "dijkstra",
    name: "Dijkstra's Single Source Shortest Paths",
    tag: "Program 4",
    problemStatement: "Design and implement C/C++ program to find shortest path from a given vertex in a weighted connected graph to other vertices using Dijkstra's algorithm.",
    objective: "To compute the shortest paths from a single starting source vertex to all other vertices in a weighted graph with non-negative edge weights.",
    applications: [
      "GPS Navigation (mapping routes from current location)",
      "IP Routing protocols (OSPF - Open Shortest Path First)",
      "Flight cost minimizers"
    ],
    advantages: [
      "Highly efficient with binary min-heaps O(E log V).",
      "Finds exact shortest paths to all reachable destinations."
    ],
    disadvantages: [
      "Fails in graphs containing negative weight edges.",
      "Can get stuck in infinite processing if negative weights form loops."
    ],
    analogy: "Using water ripple speed or sound waves. You blow a whistle at node 0. The sound waves travel outwards along pathways at speeds proportional to path weights. The time sound first reaches each landmark is its absolute shortest distance.",
    timeComplexity: {
      best: "O(V^2)",
      average: "O(V^2)",
      worst: "O(V^2)",
      space: "O(V)"
    },
    defaultInput: {
      vertices: 5,
      matrix: [
        [0, 3, 1, 999, 999],
        [3, 0, 7, 5, 1],
        [1, 7, 0, 2, 999],
        [999, 5, 2, 0, 7],
        [999, 1, 999, 7, 0]
      ],
      source: 0
    },
    originalCCode: `#include<stdio.h>
int cost[10][10],n,dist[10];
void dijkstra(int source) {
    int s[10]={0}, min, w=0;
    for(int i=0;i<n;i++) dist[i]=cost[source][i];
    dist[source]=0; s[source]=1;
    for(int i=0;i<n-1;i++) {
        min=999;
        for(int j=0;j<n;j++) {
            if((s[j]==0) && (min>dist[j])) {
                min=dist[j]; w=j;
            }
        }
        s[w]=1;
        for(int v=0;v<n;v++) {
            if(s[v]==0 && cost[w][v]!=999) {
                dist[v]=minm(dist[v],dist[w]+cost[w][v]);
            }
        }
    }
}`,
    lines: [
      {
        lineNum: 1,
        code: "dist[i]=cost[source][i];",
        english: "Initially set each node's shortest distance estimate to its direct edge cost from the source node.",
        technical: "Initializes 'dist' array slots with corresponding cells from row 'source' of 'cost' matrix.",
        purpose: "Establishes first-iteration upper bounds for shortest path estimates.",
        removedEffect: "All distances default to zero or garbage values, causing relaxation checks to behave incorrectly.",
        variablesAffected: ["dist"],
        memoryEffect: "Writes n elements into the 'dist' array.",
        complexityImpact: "O(n) overhead.",
        relatedConcept: "Distance Matrix Initialization",
        mistake: "Assuming dist values can remain uninitialized; compiler junk will prevent comparison logic from relaxing correctly."
      },
      {
        lineNum: 2,
        code: "if((s[j]==0) && (min>dist[j]))",
        english: "If vertex j is not finalized (unselected) and its current path distance is less than the current minimum, choose it.",
        technical: "Checks if s[j] == 0 (not in finalized shortest-path tree) and dist[j] < min.",
        purpose: "Identifies the next closest unvisited node to greedily freeze its shortest distance.",
        removedEffect: "Nodes will be selected out of order, violating the greedy invariant and yielding incorrect paths.",
        variablesAffected: [],
        memoryEffect: "Reads 's' and 'dist' array elements.",
        complexityImpact: "Requires scanning V vertices in linear search.",
        relatedConcept: "Greedy Node Selection",
        mistake: "Selecting already finalized nodes (forgetting s[j] == 0 check), causing infinite cycles or wrong priorities."
      },
      {
        lineNum: 3,
        code: "dist[v]=minm(dist[v],dist[w]+cost[w][v]);",
        english: "Relaxation: Update the distance to node 'v' if reaching it through selected 'w' is shorter than current estimate.",
        technical: "Performs Edge Relaxation: updates dist[v] with min of dist[v] and dist[w] + cost[w][v].",
        purpose: "Propagates newly frozen shortest path benefits to all adjacent unvisited nodes.",
        removedEffect: "Distances to downstream neighbors are never updated, resulting in outdated path calculations.",
        variablesAffected: ["dist"],
        memoryEffect: "Reads from dist and cost, conditionally writes to dist[v].",
        complexityImpact: "O(1) comparison and math.",
        relatedConcept: "Edge Relaxation",
        mistake: "Updating finalized nodes, which does not affect correctness but is redundant and slows execution."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "Dijkstra's algorithm fails to find correct paths when the graph contains:",
        options: [
          "Cycles",
          "Disconnected components",
          "Negative weight edges",
          "Self-loops"
        ],
        answer: "Negative weight edges",
        explanation: "Dijkstra's is greedy and assumes once a node is locked, its distance can never decrease. Negative weight edges break this assumption.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "Dijkstra relaxation step",
        back: "dist[v] = min(dist[v], dist[w] + cost[w][v])",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "How does Dijkstra's differ from Prim's algorithm?",
        answer: "Prim's focuses on the distance to the growing MST tree as a whole. Dijkstra's focuses on total path distance accumulated all the way back to the source vertex.",
        difficulty: "Medium"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "init", label: "Init dist[] = cost[src][], set s[src]=1", type: "process", lines: [1] },
      { id: "loop_v", label: "For i = 0 to n-2", type: "decision", lines: [] },
      { id: "get_min", label: "Find unvisited node 'w' with min dist", type: "process", lines: [2] },
      { id: "mark_w", label: "Set s[w] = 1 (finalize)", type: "process", lines: [] },
      { id: "relax", label: "Relax unvisited neighbors 'v' of 'w'", type: "process", lines: [3] },
      { id: "end", label: "Print shortest distances & End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "init" },
      { from: "init", to: "loop_v" },
      { from: "loop_v", to: "get_min", label: "True" },
      { from: "loop_v", to: "end", label: "False" },
      { from: "get_min", to: "mark_w" },
      { from: "mark_w", to: "relax" },
      { from: "relax", to: "loop_v" }
    ]
  },
  {
    id: "toposort",
    name: "Topological Sort (Source Removal)",
    tag: "Program 5",
    problemStatement: "Design and implement C/C++ program to obtain the Topological ordering of vertices in a given digraph.",
    objective: "To find a linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge uv, vertex u comes before v in the ordering.",
    applications: [
      "Job scheduling pipelines (build dependencies)",
      "Academic course pre-requisite planning",
      "Instruction pipeline scheduling in modern CPUs"
    ],
    advantages: [
      "Intuitive source removal strategy.",
      "Identifies cycles if we cannot schedule all vertices."
    ],
    disadvantages: [
      "Re-calculating columns sums at each step takes extra O(V^2) time in this simple C version.",
      "Works only on Directed Acyclic Graphs (DAGs)."
    ],
    analogy: "Dressing up in the morning. You cannot put on your shoes (B) before putting on your socks (A). You compile a list of clothes, find things with NO prerequisites, wear them, remove them from your requirements list, and repeat.",
    timeComplexity: {
      best: "O(V^2)",
      average: "O(V^2)",
      worst: "O(V^2)",
      space: "O(V)"
    },
    defaultInput: {
      vertices: 5,
      matrix: [
        [0, 1, 1, 0, 0],
        [0, 0, 0, 1, 1],
        [0, 0, 0, 1, 0],
        [0, 0, 0, 0, 1],
        [0, 0, 0, 0, 0]
      ]
    },
    originalCCode: `#include<stdio.h>
int cost[10][10],n,colsum[10];
void cal_colsum() {
    for(int j=0;j<n;j++) {
        colsum[j]=0;
        for(int i=0;i<n;i++) colsum[j]+=cost[i][j];
    }
}
void source_removal() {
    int i,j,k,select[10]={0};
    for(i=0;i<n;i++) {
        cal_colsum();
        for(j=0;j<n;j++) {
            if(select[j]==0 && colsum[j]==0) break;
        }
        printf("%d ",j);
        select[j]=1;
        for(k=0;k<n;k++) cost[j][k]=0;
    }
}`,
    lines: [
      {
        lineNum: 1,
        code: "colsum[j]+=cost[i][j];",
        english: "Sum up incoming edges for vertex j to compute its in-degree.",
        technical: "Sums column 'j' entries of adjacent cost matrix into 'colsum[j]' representing current in-degree count.",
        purpose: "Identifies whether a vertex has active dependencies (prerequisites). In-degree of 0 means zero dependencies.",
        removedEffect: "We cannot identify sources (in-degree=0), making topological ordering impossible.",
        variablesAffected: ["colsum"],
        memoryEffect: "Modifies colsum array entries.",
        complexityImpact: "Contributes to O(V^2) calculation inside helper.",
        relatedConcept: "In-Degree Calculation",
        mistake: "Summing row values instead of columns. Row sums represent out-degree (outgoing edges), not in-degree!"
      },
      {
        lineNum: 2,
        code: "if(select[j]==0 && colsum[j]==0)",
        english: "Locate a vertex that hasn't been ordered yet AND has an in-degree of 0 (no prerequisites remaining).",
        technical: "Finds the first unselected vertex 'j' where in-degree is zero.",
        purpose: "Selects the next 'Source' node to remove and print in the topological sequence.",
        removedEffect: "We will select vertices with unsatisfied dependencies, generating an invalid topological sort.",
        variablesAffected: [],
        memoryEffect: "Reads 'select' and 'colsum' arrays.",
        complexityImpact: "O(V) scan inside loop.",
        relatedConcept: "Source Detection",
        mistake: "Missing the 'select[j]==0' guard will make the algorithm repeatedly select the same node over and over."
      },
      {
        lineNum: 3,
        code: "for(k=0;k<n;k++) cost[j][k]=0;",
        english: "Remove the selected vertex 'j' by clearing all its outgoing edges in the adjacency matrix.",
        technical: "Sets row 'j' entries of cost matrix to 0, severing connections to neighboring vertices.",
        purpose: "Simulates removing vertex 'j' from the graph, which reduces the in-degrees of its dependent children.",
        removedEffect: "Incoming degrees of dependent nodes never decrease, leading to failure in scheduling remaining nodes.",
        variablesAffected: ["cost"],
        memoryEffect: "Writes 0 to n elements of row 'j' of cost matrix.",
        complexityImpact: "O(V) row-clearing loop.",
        relatedConcept: "Graph Edge Deletion",
        mistake: "Clearing column instead of row. Clearing column clears incoming edges, which does nothing for deleting node 'j's outgoing influence."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "Topological Sort can be performed only on which of the following graph types?",
        options: [
          "Undirected graphs",
          "Directed graphs with cycles",
          "Directed Acyclic Graphs (DAGs)",
          "Bipartite graphs"
        ],
        answer: "Directed Acyclic Graphs (DAGs)",
        explanation: "If there is a cycle, no node can be scheduled first because they are co-dependent. Therefore, Topological Sort requires a Directed Acyclic Graph (DAG).",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "DAG definition",
        back: "Directed Acyclic Graph. A directed graph containing zero directed cycles, making linear topological scheduling possible.",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "What is an in-degree of a vertex?",
        answer: "In-degree is the count of incoming directed edges pointing to a vertex. In topological sorting, a node can only be processed when its in-degree becomes 0.",
        difficulty: "Easy"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "loop_v", label: "For i = 0 to n-1", type: "decision", lines: [] },
      { id: "calc_in", label: "Calculate in-degrees (colsum)", type: "process", lines: [1] },
      { id: "find_src", label: "Find unselected node 'j' with colsum=0", type: "process", lines: [2] },
      { id: "print_node", label: "Print node 'j', set select[j]=1", type: "process", lines: [] },
      { id: "remove_edges", label: "Clear row cost[j][k] = 0", type: "process", lines: [3] },
      { id: "end", label: "End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "loop_v" },
      { from: "loop_v", to: "calc_in", label: "True" },
      { from: "loop_v", to: "end", label: "False" },
      { from: "calc_in", to: "find_src" },
      { from: "find_src", to: "print_node" },
      { from: "print_node", to: "remove_edges" },
      { from: "remove_edges", to: "loop_v" }
    ]
  },
  {
    id: "knapsack01",
    name: "0/1 Knapsack (DP)",
    tag: "Program 6",
    problemStatement: "Design and implement C/C++ program to solve 0/1 Knapsack Problem using Dynamic Programming method.",
    objective: "To fill a knapsack of capacity W with a subset of items to maximize the total profit, where fractional items are not allowed (either pick 0 or 1 of each item).",
    applications: [
      "Cargo loading optimizations under capacity bounds",
      "Financial portfolio budget selections",
      "Resource allocation in servers with memory limits"
    ],
    advantages: [
      "Guarantees the mathematically absolute global optimum.",
      "Solves subproblems exactly once, avoiding exponential backtracking."
    ],
    disadvantages: [
      "Takes O(N * W) time and space, which scales poorly with large capacities.",
      "Cannot solve problems with float/real numbers as weight capacities easily."
    ],
    analogy: "Robbing a museum with a backpack that can support 10kg. You can't slice paintings in half (no continuous fractional cuts). For every item, you decide whether carrying it yields more value than leaving it behind, given your remaining capacity.",
    timeComplexity: {
      best: "O(N * W)",
      average: "O(N * W)",
      worst: "O(N * W)",
      space: "O(N * W)"
    },
    defaultInput: {
      items: 4,
      capacity: 10,
      weights: [0, 3, 4, 3, 5], // 1-indexed helper
      prices: [0, 12, 12, 40, 25]
    },
    originalCCode: `#include<stdio.h>
int n,m,p[10],w[10];
void knapsack_DP() {
    int V[10][10],i,j;
    for(i=0;i<=n;i++) {
        for(j=0;j<=m;j++) {
            if(i==0||j==0) V[i][j]=0;
            else if(j<w[i]) V[i][j]=V[i-1][j];
            else V[i][j]=max(V[i-1][j], p[i]+V[i-1][j-w[i]]);
        }
    }
    // Prints items included...
}`,
    lines: [
      {
        lineNum: 1,
        code: "if(i==0||j==0) V[i][j]=0;",
        english: "Base Case: If there are 0 items or the knapsack capacity is 0, the maximum profit is 0.",
        technical: "Initializes row 0 and column 0 of DP matrix 'V' to 0.",
        purpose: "Sets up the boundary conditions for recurrence relations.",
        removedEffect: "Garbage memory cells will corrupt the bottom-up DP table propagation.",
        variablesAffected: ["V"],
        memoryEffect: "Writes 0 to DP table cell.",
        complexityImpact: "O(1) per boundary element.",
        relatedConcept: "DP Boundary Conditions",
        mistake: "Starting loops at i=1, j=1 without first zeroing out the boundary, corrupting lookbacks."
      },
      {
        lineNum: 2,
        code: "else if(j<w[i]) V[i][j]=V[i-1][j];",
        english: "If current item's weight is more than the knapsack's current capacity 'j', we cannot include it. Carry forward the profit from previous items.",
        technical: "If j < w[i], sets V[i][j] equal to the cell directly above: V[i-1][j].",
        purpose: "Prevents item selection if weight limit is exceeded.",
        removedEffect: "Array index out of bounds error will occur on subtraction, or overweight items will be selected.",
        variablesAffected: ["V"],
        memoryEffect: "Reads V[i-1][j], writes to V[i][j].",
        complexityImpact: "O(1) logic check.",
        relatedConcept: "DP Weight Guard",
        mistake: "Incorrect comparison (e.g. j <= w[i] instead of j < w[i]), which might skip cases where weight exactly matches capacity."
      },
      {
        lineNum: 3,
        code: "else V[i][j]=max(V[i-1][j], p[i]+V[i-1][j-w[i]]);",
        english: "Otherwise, choose the maximum value between: 1) Excluding the item (V[i-1][j]), or 2) Including the item (item price + remaining capacity profit).",
        technical: "Calculates maximum of V[i-1][j] and p[i] + V[i-1][j-w[i]], and writes result to V[i][j].",
        purpose: "Core 0/1 Knapsack recurrence relation.",
        removedEffect: "Algorithm cannot evaluate item selection decisions, profit remains unoptimized.",
        variablesAffected: ["V"],
        memoryEffect: "Reads two separate DP slots, writes result to V[i][j].",
        complexityImpact: "O(1) state lookup and math.",
        relatedConcept: "DP State Transition",
        mistake: "Forgetting to subtract w[i] from the capacity index: writing p[i]+V[i-1][j] which allows infinite reuse of items."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "In 0/1 Knapsack DP formula, why do we look back at V[i-1][j-w[i]]?",
        options: [
          "To find the profit of remaining capacity after taking the current item.",
          "To select the next item with similar weight.",
          "To undo our previous choice.",
          "To clear cache registers."
        ],
        answer: "To find the profit of remaining capacity after taking the current item.",
        explanation: "By subtracting the current item's weight 'w[i]' from current capacity 'j', we find the maximum profit obtainable from the first i-1 items with the remaining capacity.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "0/1 Knapsack DP Formula",
        back: "V[i][j] = max( V[i-1][j], p[i] + V[i-1][j - w[i]] )",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "What is the difference between 0/1 and Fractional Knapsack?",
        answer: "In 0/1 Knapsack, items cannot be broken; you must take them completely or leave them (Dynamic Programming). In Fractional Knapsack, you can take fractions of items (Greedy approach).",
        difficulty: "Easy"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "loop_i", label: "For i = 0 to n", type: "decision", lines: [] },
      { id: "loop_j", label: "For j = 0 to m", type: "decision", lines: [] },
      { id: "base_chk", label: "Is i==0 or j==0?", type: "decision", lines: [1] },
      { id: "set_zero", label: "V[i][j] = 0", type: "process", lines: [1] },
      { id: "wt_chk", label: "Is current capacity j < item weight w[i]?", type: "decision", lines: [2] },
      { id: "exclude", label: "V[i][j] = V[i-1][j]", type: "process", lines: [2] },
      { id: "include_chk", label: "V[i][j] = max(exclude, include)", type: "process", lines: [3] },
      { id: "end", label: "Backtrack items included & End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "loop_i" },
      { from: "loop_i", to: "loop_j", label: "Next i" },
      { from: "loop_i", to: "end", label: "Done i" },
      { from: "loop_j", to: "base_chk", label: "Next j" },
      { from: "loop_j", to: "loop_i", label: "Done j" },
      { from: "base_chk", to: "set_zero", label: "Yes" },
      { from: "base_chk", to: "wt_chk", label: "No" },
      { from: "wt_chk", to: "exclude", label: "Yes" },
      { from: "wt_chk", to: "include_chk", label: "No" },
      { from: "set_zero", to: "loop_j" },
      { from: "exclude", to: "loop_j" },
      { from: "include_chk", to: "loop_j" }
    ]
  },
  {
    id: "knapsack_greedy",
    name: "Greedy Knapsack (Discrete & Continuous)",
    tag: "Program 7",
    problemStatement: "Design and implement C/C++ program to solve discrete Knapsack and continuous Knapsack problems using greedy approximation method.",
    objective: "To fill a knapsack with maximum possible profit using the greedy heuristic of sorting items by their profit-to-weight ratio.",
    applications: [
      "Liquid cargo transfers (unbounded continuous parts)",
      "Bandwidth allocation prioritizing high benefit-cost streams",
      "Resource scheduling under linear cost restrictions"
    ],
    advantages: [
      "Extremely fast O(N log N) running time.",
      "Gives mathematically perfect solutions for the Continuous (Fractional) Knapsack variant."
    ],
    disadvantages: [
      "For the Discrete (0/1) Knapsack variant, it only gives an approximation, not necessarily the optimal answer."
    ],
    analogy: "Shopping during a warehouse blowout. You want the most expensive items per ounce. You sort everything by gold-per-gram value, grab as many whole items of highest value as you can, and then slice/shave the last item to completely fill your carry pouch.",
    timeComplexity: {
      best: "O(N^2)",
      average: "O(N^2)",
      worst: "O(N^2)",
      space: "O(N)"
    },
    defaultInput: {
      items: 4,
      capacity: 5,
      weights: [2, 1, 3, 2],
      prices: [12, 10, 20, 15]
    },
    originalCCode: `#include<stdio.h>
int n,m,p[10],w[10];
void greedy_knapsack() {
    float max, profit=0;
    int k=0,i,j;
    for(i=0;i<n;i++) {
        max=0;
        for(j=0;j<n;j++) {
            if(((float)p[j])/w[j]>max) {
                k=j; max=((float)p[j])/w[j];
            }
        }
        if(w[k]<=m) {
            m=m-w[k]; profit+=p[k]; p[k]=0;
        } else break;
    }
    // Discrete and Continuous summaries...
}`,
    lines: [
      {
        lineNum: 1,
        code: "if(((float)p[j])/w[j]>max)",
        english: "Find the unselected item with the highest price-to-weight ratio.",
        technical: "Divides price of item j by its weight and compares against maximum registered ratio.",
        purpose: "Identifies the most 'cost-efficient' item available in the remaining pool.",
        removedEffect: "Item selection becomes arbitrary, turning it into a random knapsack search.",
        variablesAffected: ["k", "max"],
        memoryEffect: "Reads from arrays, performs floating point divisions.",
        complexityImpact: "Triggers comparison checks inside O(N^2) double loop.",
        relatedConcept: "Greedy Ratio Selection",
        mistake: "Forgetting to cast integers to 'float', causing integer division (e.g., 5/3 becomes 1 instead of 1.66)."
      },
      {
        lineNum: 2,
        code: "m=m-w[k]; profit=profit+p[k]; p[k]=0;",
        english: "If item fits, subtract its weight from remaining capacity, add its value to profit, and mark as selected by setting its price to 0.",
        technical: "Updates remaining capacity 'm', accumulates profit, and sets selected item price p[k] = 0.",
        purpose: "Packs a complete item into the knapsack.",
        removedEffect: "Item can be selected repeatedly in future scans, resulting in infinite loops.",
        variablesAffected: ["m", "profit", "p"],
        memoryEffect: "Modifies scale fields, updates p[k] to 0 in memory array.",
        complexityImpact: "O(1) operations.",
        relatedConcept: "State Exhaustion",
        mistake: "Not setting p[k] = 0, causing the greedy scan to select the absolute best item infinitely."
      },
      {
        lineNum: 3,
        code: "profit=profit+((float)m)/w[k]*p[k];",
        english: "For Continuous Knapsack: Fill the remaining empty space by taking a fraction of the next best item.",
        technical: "Calculates fraction of remaining capacity m divided by item weight w[k] and multiplies by item price.",
        purpose: "Calculates the maximum value possible when item slicing is permitted.",
        removedEffect: "Continuous Knapsack will yield the same profit as Discrete, losing the fractional optimal result.",
        variablesAffected: ["profit"],
        memoryEffect: "Performs math and saves to profit accumulator.",
        complexityImpact: "O(1) execution step.",
        relatedConcept: "Continuous Profit Optimization",
        mistake: "Performing calculation with modified 'm' from previous loops. Ensure 'm' represents the leftover fraction capacity."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "Why is Greedy approach guaranteed to find the optimum for Continuous but not for Discrete Knapsack?",
        options: [
          "Continuous allows arbitrary fractions, filling capacity perfectly with high-ratio items.",
          "Discrete weights can only be prime numbers.",
          "Continuous does not use sorting.",
          "Discrete has no optimal solution."
        ],
        answer: "Continuous allows arbitrary fractions, filling capacity perfectly with high-ratio items.",
        explanation: "Since you can slice any item, you can take exactly what remains of your space from the highest value-per-weight item. In Discrete, leaving gaps might make greedy selections worse than picking other items that combine better.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "Greedy Ratio Formula",
        back: "Value Ratio = Price / Weight",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "What is an approximation algorithm?",
        answer: "An approximation algorithm is a way of finding a near-optimal solution to hard optimization problems (like Discrete Knapsack) quickly.",
        difficulty: "Medium"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "loop_i", label: "For i = 0 to n-1", type: "decision", lines: [] },
      { id: "find_ratio", label: "Find unselected item 'k' with max ratio p[j]/w[j]", type: "process", lines: [1] },
      { id: "fit_chk", label: "Does item 'k' fit in capacity 'm'?", type: "decision", lines: [] },
      { id: "pack", label: "m = m - w[k], profit += p[k], p[k] = 0", type: "process", lines: [2] },
      { id: "fraction", label: "Continuous profit = discrete + fraction of 'k'", type: "process", lines: [3] },
      { id: "end", label: "Print profits & End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "loop_i" },
      { from: "loop_i", to: "find_ratio", label: "True" },
      { from: "loop_i", to: "end", label: "False" },
      { from: "find_ratio", to: "fit_chk" },
      { from: "fit_chk", to: "pack", label: "Yes" },
      { from: "fit_chk", to: "fraction", label: "No (Break loop)" },
      { from: "pack", to: "loop_i" },
      { from: "fraction", to: "end" }
    ]
  },
  {
    id: "subset_sum",
    name: "Sum of Subsets (Backtracking)",
    tag: "Program 8",
    problemStatement: "Design and implement C/C++ program to find a subset of a given set S of positive integers whose sum is equal to a given positive integer d.",
    objective: "To find all subsets of a given sorted set S of numbers whose elements sum up exactly to a target sum 'd', using backtracking to prune search branches that cannot succeed.",
    applications: [
      "Cryptographic knapsack cryptosystems",
      "Cash register drawer combinations",
      "Load balancing across containers with target capacities"
    ],
    advantages: [
      "Prunes exponential branches early, which is significantly faster than brute force.",
      "Identifies ALL valid combinations that satisfy the target sum."
    ],
    disadvantages: [
      "Worst-case complexity remains O(2^N).",
      "Requires input array to be sorted in increasing order."
    ],
    analogy: "Cracking a combination lock or picking items in a pantry to total exactly $10. You walk down a tree of decisions: 'Do I add bread ($3)?' If yes, your sum grows. If your current total exceeds $10, you immediately stop, backtrack, remove the bread, and try milk instead.",
    timeComplexity: {
      best: "O(N log N) - for sorting",
      average: "O(2^N)",
      worst: "O(2^N)",
      space: "O(N) - recursion depth"
    },
    defaultInput: {
      elements: 5,
      array: [1, 2, 3, 4, 5],
      target: 10
    },
    originalCCode: `#include<stdio.h>
int x[10],w[10],count,d;
void sum_of_subsets(int s, int k, int rem) {
    x[k]=1;
    if(s+w[k]==d) {
        printf("subset=%d\\n",++count);
        for(int i=0;i<=k;i++) if(x[i]==1) printf("%d ",w[i]);
        printf("\\n");
    } else if(s+w[k]+w[k+1]<=d) {
        sum_of_subsets(s+w[k], k+1, rem-w[k]);
    }
    if((s+rem-w[k]>=d) && (s+w[k+1]<=d)) {
        x[k]=0;
        sum_of_subsets(s, k+1, rem-w[k]);
    }
}`,
    lines: [
      {
        lineNum: 1,
        code: "x[k]=1;",
        english: "Greedily assume we include the current item 'w[k]' in the subset.",
        technical: "Sets flag 'x[k]' to 1 to signify inclusion of element index k.",
        purpose: "Decision branch entry: explore the 'Left Child' (inclusion of item).",
        removedEffect: "We cannot track which elements belong to the currently matching subset.",
        variablesAffected: ["x"],
        memoryEffect: "Writes 1 to x[k].",
        complexityImpact: "O(1) state setup.",
        relatedConcept: "Backtracking Branch Inclusion",
        mistake: "Never resetting x[k] = 0 when backtracking, causing garbage selections to print."
      },
      {
        lineNum: 2,
        code: "else if(s+w[k]+w[k+1]<=d)",
        english: "If current sum + current item + next item is still within target limit, recursively search left.",
        technical: "Pruning condition: branches recursively if cumulative sum is guaranteed not to exceed d immediately.",
        purpose: "Avoids traversing deep recursion branches that are guaranteed to fail.",
        removedEffect: "Algorithm executes brute-force and will overflow the stack or print overweight subsets.",
        variablesAffected: [],
        memoryEffect: "Reads elements from w array.",
        complexityImpact: "Saves exponential branch executions.",
        relatedConcept: "Search Branch Pruning",
        mistake: "Not sorting elements first; if unsorted, w[k+1] could be small or negative, invalidating the pruning assertion."
      },
      {
        lineNum: 3,
        code: "if((s+rem-w[k]>=d)&&(s+w[k+1])<=d)",
        english: "If excluding this item leaves enough remaining potential sum to reach target 'd', AND taking the next item does not exceed target, traverse the right branch (exclude item).",
        technical: "Pruning assertion for exclusion branch: checks s + remaining - w[k] >= d.",
        purpose: "Prunes right-branch recursion if there aren't enough leftover values to make up the target sum.",
        removedEffect: "The algorithm searches useless paths where the target can never be reached.",
        variablesAffected: [],
        memoryEffect: "Reads multiple integers, performs comparison checks.",
        complexityImpact: "Dramatically reduces average-case tree exploration.",
        relatedConcept: "Exclusion Pruning Condition",
        mistake: "Forgetting the second condition 's+w[k+1]<=d', attempting to call on overweight branches."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "Why must elements be sorted in increasing order for Sum of Subsets backtracking?",
        options: [
          "To ensure the bounding conditions correctly prune branches when values exceed target.",
          "Because binary search is used to scan elements.",
          "To allow duplicate values.",
          "To speed up local printer buffers."
        ],
        answer: "To ensure the bounding conditions correctly prune branches when values exceed target.",
        explanation: "Sorting elements smallest to largest ensures if s + w[k] + w[k+1] exceeds d, then any subsequent item index after k+1 will also exceed d, allowing us to safely prune the entire tree branch.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "Bounding Condition",
        back: "A rule used in backtracking/branch-and-bound to stop exploring a branch if it is mathematically impossible to reach the goal from there.",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "Explain the parameter 'rem' in sum of subsets.",
        answer: "'rem' represents the sum of all remaining elements that haven't been considered yet. It helps check if there are enough elements left to reach the target sum.",
        difficulty: "Medium"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "include", label: "Assume include element: x[k] = 1", type: "process", lines: [1] },
      { id: "chk_target", label: "Does current sum s+w[k] == d?", type: "decision", lines: [] },
      { id: "print_sol", label: "Subset Found! Print elements", type: "process", lines: [] },
      { id: "prune_left", label: "Is s + w[k] + w[k+1] <= d?", type: "decision", lines: [2] },
      { id: "recurse_left", label: "Recurse: sum_of_subsets(s+w[k], k+1, rem-w[k])", type: "process", lines: [2] },
      { id: "prune_right", label: "Is s + rem - w[k] >= d and s + w[k+1] <= d?", type: "decision", lines: [3] },
      { id: "exclude_node", label: "Set x[k] = 0, Recurse: sum_of_subsets(s, k+1, rem-w[k])", type: "process", lines: [3] },
      { id: "end", label: "Return", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "include" },
      { from: "include", to: "chk_target" },
      { from: "chk_target", to: "print_sol", label: "Yes" },
      { from: "chk_target", to: "prune_left", label: "No" },
      { from: "print_sol", to: "prune_right" },
      { from: "prune_left", to: "recurse_left", label: "Yes" },
      { from: "prune_left", to: "prune_right", label: "No" },
      { from: "recurse_left", to: "prune_right" },
      { from: "prune_right", to: "exclude_node", label: "Yes" },
      { from: "prune_right", to: "end", label: "No" },
      { from: "exclude_node", to: "end" }
    ]
  },
  {
    id: "selectionsort",
    name: "Selection Sort",
    tag: "Program 9",
    problemStatement: "Design and implement C/C++ program to sort a given set of n integer elements using selection sort method and compute its time complexity.",
    objective: "To sort an array by repeatedly finding the minimum element from the unsorted part and swapping it with the first element of the unsorted part.",
    applications: [
      "In-memory small arrays sorting where writes are expensive",
      "Flash card memory updates (reduces swap writing wear)"
    ],
    advantages: [
      "Does a maximum of O(N) memory writes/swaps.",
      "Extremely simple to code, in-place sorting."
    ],
    disadvantages: [
      "Terrible performance O(N^2) even if array is already fully sorted."
    ],
    analogy: "Sorting playing cards in your hand. You scan your hand to find the lowest card, swap it with the leftmost card. Then you look at the remaining cards, find the lowest, and swap with second position.",
    timeComplexity: {
      best: "O(N^2)",
      average: "O(N^2)",
      worst: "O(N^2)",
      space: "O(1)"
    },
    defaultInput: {
      n: 8,
      array: [29, 10, 14, 37, 13, 2, 25, 8]
    },
    originalCCode: `#include<stdio.h>
void selectionSort(int arr[], int n) {
    int i,j,min_idx;
    for(i=0;i<n-1;i++) {
        min_idx=i;
        for(j=i+1;j<n;j++) {
            if(arr[j]<arr[min_idx]) {
                min_idx=j;
            }
        }
        int temp=arr[min_idx];
        arr[min_idx]=arr[i];
        arr[i]=temp;
    }
}`,
    lines: [
      {
        lineNum: 1,
        code: "min_idx=i;",
        english: "Assume the first element of the unsorted region is the minimum.",
        technical: "Initializes min_idx pointer with the current loop index i.",
        purpose: "Establishes a baseline candidate index for finding the minimum.",
        removedEffect: "min_idx will hold previous iteration stale values, ruining subsequent searches.",
        variablesAffected: ["min_idx"],
        memoryEffect: "Writes 'i' to local variable 'min_idx'.",
        complexityImpact: "O(1) initialization.",
        relatedConcept: "Minimum index hypothesis",
        mistake: "Setting min_idx = 0 which searches the already sorted region and ruins everything."
      },
      {
        lineNum: 2,
        code: "if(arr[j]<arr[min_idx]) min_idx=j;",
        english: "If we find an element smaller than our current minimum, update min_idx.",
        technical: "Checks if cell 'j' is smaller than cell 'min_idx'. If yes, updates 'min_idx' to j.",
        purpose: "Tracks the index of the absolute minimum element in the unsorted region.",
        removedEffect: "Cannot identify smaller values, array remains unsorted.",
        variablesAffected: ["min_idx"],
        memoryEffect: "Reads two slots, conditionally writes min_idx.",
        complexityImpact: "O(1) comparison.",
        relatedConcept: "Tracking Minimum Element",
        mistake: "Using '>' which will sort the array in descending order instead of ascending."
      },
      {
        lineNum: 3,
        code: "int temp=arr[min_idx]; arr[min_idx]=arr[i]; arr[i]=temp;",
        english: "Swap the minimum element found with the first element of the unsorted region.",
        technical: "Standard 3-step value swap using a temporary variable 'temp'.",
        purpose: "Places the minimum element into its finalized sorted position.",
        removedEffect: "Elements are never relocated, array remains unordered.",
        variablesAffected: ["arr"],
        memoryEffect: "Performs three memory writes and reads.",
        complexityImpact: "O(1) swap logic, executed n times.",
        relatedConcept: "In-Place Exchange",
        mistake: "Swapping inside the inner loop 'j' instead of the outer loop 'i', causing redundant swaps and running slow."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "What is the key advantage of Selection Sort over Bubble Sort?",
        options: [
          "It has a better worst-case time complexity.",
          "It makes a maximum of O(N) swaps, which is much lower.",
          "It is stable.",
          "It can sort in O(N) time if array is already sorted."
        ],
        answer: "It makes a maximum of O(N) swaps, which is much lower.",
        explanation: "Selection Sort only performs 1 swap per outer loop iteration, making at most N-1 swaps. Bubble sort can make up to O(N^2) swaps.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "Selection Sort Swaps",
        back: "O(N) swaps max, which makes it ideal when physical memory writes are highly expensive.",
        category: "Complexity"
      }
    ],
    viva: [
      {
        id: 1,
        question: "Is selection sort stable?",
        answer: "No, selection sort is not stable because swapping can change the relative order of identical elements.",
        difficulty: "Medium"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "loop_i", label: "For i = 0 to n-2", type: "decision", lines: [] },
      { id: "init_min", label: "min_idx = i", type: "process", lines: [1] },
      { id: "loop_j", label: "For j = i+1 to n-1", type: "decision", lines: [] },
      { id: "comp", label: "Is arr[j] < arr[min_idx]?", type: "decision", lines: [2] },
      { id: "update_min", label: "min_idx = j", type: "process", lines: [2] },
      { id: "swap", label: "Swap arr[min_idx] and arr[i]", type: "process", lines: [3] },
      { id: "end", label: "End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "loop_i" },
      { from: "loop_i", to: "init_min", label: "True" },
      { from: "loop_i", to: "end", label: "False" },
      { from: "init_min", to: "loop_j" },
      { from: "loop_j", to: "comp", label: "True" },
      { from: "loop_j", to: "swap", label: "False" },
      { from: "comp", to: "update_min", label: "Yes" },
      { from: "comp", to: "loop_j", label: "No" },
      { from: "update_min", to: "loop_j" },
      { from: "swap", to: "loop_i" }
    ]
  },
  {
    id: "quicksort",
    name: "Quick Sort",
    tag: "Program 10",
    problemStatement: "Design and implement C/C++ program to sort a given set of n integer elements using Quick Sort method and compute its time complexity.",
    objective: "To sort an array by choosing a pivot element, partitioning the array such that smaller elements go left and larger go right, then recursively sorting the halves.",
    applications: [
      "In-memory system-level quick sorting routines (qsort in C)",
      "Database sorting engines",
      "Priority queue schedulers"
    ],
    advantages: [
      "Extremely fast in practice with low overhead and in-place sorting.",
      "Average time complexity of O(N log N) with small constant factors."
    ],
    disadvantages: [
      "Worst-case is O(N^2) if pivot choices are highly skewed (e.g. sorted arrays).",
      "Unstable sort."
    ],
    analogy: "Organizing students by height. You pick one student as the 'Pivot'. You tell everyone shorter than them to stand on the left, and taller on the right. Now, that pivot is in their correct final spot. You repeat the process for both groups.",
    timeComplexity: {
      best: "O(N log N)",
      average: "O(N log N)",
      worst: "O(N^2)",
      space: "O(log N)"
    },
    defaultInput: {
      n: 8,
      array: [42, 12, 89, 23, 11, 7, 56, 30]
    },
    originalCCode: `#include<stdio.h>
void fnSwap(int *a, int *b) {
    int t=*a; *a=*b; *b=t;
}
int fnPartition(int a[], int l, int r) {
    int i=l, j=r+1, p=a[l];
    do {
        do{ i++; } while(a[i]<p);
        do{ j--; } while(a[j]>p);
        fnSwap(&a[i], &a[j]);
    } while(i<j);
    fnSwap(&a[i], &a[j]); // undo swap
    fnSwap(&a[l], &a[j]); // swap pivot
    return j;
}
void fnQuickSort(int a[], int l, int r) {
    if(l<r) {
        int s = fnPartition(a, l, r);
        fnQuickSort(a, l, s-1);
        fnQuickSort(a, s+1, r);
    }
}`,
    lines: [
      {
        lineNum: 1,
        code: "p=a[l];",
        english: "Choose the leftmost element 'a[l]' of the current partition as the pivot.",
        technical: "Assigns the value at the starting partition index 'l' to the variable 'p'.",
        purpose: "Acts as the comparison threshold for partitioning elements.",
        removedEffect: "Pivot is random/unassigned, rendering partitioning completely broken.",
        variablesAffected: ["p"],
        memoryEffect: "Reads array cell, writes to variable 'p'.",
        complexityImpact: "O(1)",
        relatedConcept: "Pivot Selection Strategy",
        mistake: "Choosing a fixed pivot on pre-sorted arrays, triggering worst-case O(N^2) complexity. Randomized pivots are safer."
      },
      {
        lineNum: 2,
        code: "do{i++;} while(a[i]<p);",
        english: "Move pointer 'i' to the right until we find an element greater than or equal to the pivot.",
        technical: "Increments pointer 'i' and loops while array value remains strictly less than pivot 'p'.",
        purpose: "Finds an out-of-order large element that belongs in the right-hand partition.",
        removedEffect: "The pointer does not advance, causing a loop hang or incorrect division.",
        variablesAffected: ["i"],
        memoryEffect: "Reads array cells and checks CPU condition flags.",
        complexityImpact: "O(1) loop iteration, part of the linear O(N) scan.",
        relatedConcept: "Left-Scanner Advance",
        mistake: "Missing boundary guards if 'i' runs past the right index limit 'r'."
      },
      {
        lineNum: 3,
        code: "do{j--;} while(a[j]>p);",
        english: "Move pointer 'j' to the left until we find an element smaller than or equal to the pivot.",
        technical: "Decrements pointer 'j' and loops while array value remains strictly greater than 'p'.",
        purpose: "Finds an out-of-order small element that belongs in the left-hand partition.",
        removedEffect: "Scanner hangs or skips smaller elements.",
        variablesAffected: ["j"],
        memoryEffect: "Reads array cells.",
        complexityImpact: "O(1) loop iteration.",
        relatedConcept: "Right-Scanner Advance",
        mistake: "If j reaches index l, it must stop since a[l] == p, which prevents falling out of bounds."
      },
      {
        lineNum: 4,
        code: "fnSwap(&a[l],&a[j]);",
        english: "Swap the pivot element with the element at cross pointer index 'j' to place the pivot in its finalized sorted position.",
        technical: "Swaps elements at original pivot index 'l' and final crossover point 'j'.",
        purpose: "Establishes pivot partition divide: everything left of 'j' is <= pivot; everything right is >= pivot.",
        removedEffect: "Pivot remains at the starting index, preventing correct division of subproblems.",
        variablesAffected: ["a"],
        memoryEffect: "Performs exchange in physical array memory.",
        complexityImpact: "O(1)",
        relatedConcept: "Pivot Final Placement",
        mistake: "Swapping with index 'i' instead of 'j'. 'i' represents the larger elements; swapping with 'i' would corrupt the left partition."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "When does Quick Sort exhibit its worst-case O(N^2) complexity?",
        options: [
          "When elements are already sorted or reverse-sorted, and we select extreme-endpoint pivots.",
          "When elements are completely randomized.",
          "When the array size is a power of 2.",
          "When sorting strings instead of numbers."
        ],
        answer: "When elements are already sorted or reverse-sorted, and we select extreme-endpoint pivots.",
        explanation: "Selecting the leftmost/rightmost element of a pre-sorted array as pivot causes highly skewed partitioning (one side gets 0 elements, the other gets N-1), leading to V levels of recursion instead of log V.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "Quick Sort Partitioning",
        back: "Divides array around a pivot. Moves smaller to left, larger to right. Pivot ends up in its exact correct sorted position.",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "Is Quick Sort in-place? What about space complexity?",
        answer: "Yes, Quick Sort is in-place because it swaps elements inside the existing array. Its space complexity is O(log N) due to the call stack of recursive partitions.",
        difficulty: "Medium"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "check_lr", label: "Is l < r?", type: "decision", lines: [] },
      { id: "init_pivot", label: "Set pivot p=a[l], i=l, j=r+1", type: "process", lines: [1] },
      { id: "loop_i", label: "Increment i while a[i] < p", type: "process", lines: [2] },
      { id: "loop_j", label: "Decrement j while a[j] > p", type: "process", lines: [3] },
      { id: "cross_chk", label: "Has i crossed over j? (i >= j)", type: "decision", lines: [] },
      { id: "swap_ij", label: "Swap a[i] and a[j]", type: "process", lines: [] },
      { id: "final_swaps", label: "Undo cross-swap & swap pivot a[l] with a[j]", type: "process", lines: [4] },
      { id: "recurse", label: "Recurse left: (l, j-1) and right: (j+1, r)", type: "process", lines: [] },
      { id: "end", label: "End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "check_lr" },
      { from: "check_lr", to: "init_pivot", label: "Yes" },
      { from: "check_lr", to: "end", label: "No" },
      { from: "init_pivot", to: "loop_i" },
      { from: "loop_i", to: "loop_j" },
      { from: "loop_j", to: "cross_chk" },
      { from: "cross_chk", to: "swap_ij", label: "No" },
      { from: "cross_chk", to: "final_swaps", label: "Yes" },
      { from: "swap_ij", to: "loop_i" },
      { from: "final_swaps", to: "recurse" },
      { from: "recurse", to: "check_lr" }
    ]
  },
  {
    id: "mergesort",
    name: "Merge Sort",
    tag: "Program 11",
    problemStatement: "Design and implement C/C++ program to sort a given set of n integer elements using Merge Sort method and compute its time complexity.",
    objective: "To sort an array by recursively splitting it into two equal halves, sorting those halves, and merging them back together using a temporary buffer.",
    applications: [
      "External sorting (sorting data files larger than RAM)",
      "Highly parallelized cloud sorting jobs",
      "Stable sorting libraries (e.g. Timsort in Python/Java)"
    ],
    advantages: [
      "Guarantees highly stable sorting.",
      "Consistently runs in O(N log N) time regardless of input ordering."
    ],
    disadvantages: [
      "Requires extra auxiliary memory space O(N) for copying and merging.",
      "Slower for small arrays compared to Quick/Insertion sort."
    ],
    analogy: "Sorting huge files. You split the pages into two stacks, hand them to two assistants. Once both assistants return sorted stacks, you perform a zipper-like merge, constantly comparing the top page of each stack and piling them in order.",
    timeComplexity: {
      best: "O(N log N)",
      average: "O(N log N)",
      worst: "O(N log N)",
      space: "O(N)"
    },
    defaultInput: {
      n: 8,
      array: [38, 27, 43, 3, 9, 82, 10, 19]
    },
    originalCCode: `#include<stdio.h>
void merge(int a[], int low, int mid, int high) {
    int i=low, j=mid+1, k=0, c[10000];
    while ((i<=mid) && (j<=high)) {
        if(a[i]<a[j]) c[k++]=a[i++];
        else c[k++]=a[j++];
    }
    while(i<=mid) c[k++]=a[i++];
    while(j<=high) c[k++]=a[j++];
    for(i=low,j=0;j<k;i++,j++) a[i]=c[j];
}
void merge_sort(int a[], int low, int high) {
    if(low<high) {
        int mid = (low+high)/2;
        merge_sort(a, low, mid);
        merge_sort(a, mid+1, high);
        merge(a, low, mid, high);
    }
}`,
    lines: [
      {
        lineNum: 1,
        code: "mid=(low+high)/2;",
        english: "Calculate the middle index of the current array segment.",
        technical: "Finds the floor division point of segment bounds 'low' and 'high'.",
        purpose: "Splits the sorting problem into two balanced, independent sub-problems.",
        removedEffect: "Recursion cannot split bounds, causing a stack overflow or failure to sort.",
        variablesAffected: ["mid"],
        memoryEffect: "Saves middle index to local variable 'mid'.",
        complexityImpact: "O(1) execution.",
        relatedConcept: "Divide and Conquer division",
        mistake: "In languages with huge indices, (low+high) can overflow. Writing low + (high-low)/2 prevents integer overflow."
      },
      {
        lineNum: 2,
        code: "if(a[i]<a[j]) c[k++]=a[i++];",
        english: "Zipper-Merge: Compare elements at current pointers. If left-side is smaller, copy it to temporary buffer 'c'.",
        technical: "Performs comparison. Copies a[i] to temporary array 'c[k]', then increments both counters 'i' and 'k'.",
        purpose: "Arranges elements in sorted order into the auxiliary holding array.",
        removedEffect: "Merging is scrambled, generating un-ordered or corrupted arrays.",
        variablesAffected: ["c", "k", "i"],
        memoryEffect: "Reads from array 'a', writes to auxiliary array 'c'.",
        complexityImpact: "O(1) comparison and write.",
        relatedConcept: "Auxiliary Zipper Merge",
        mistake: "Using `<=` instead of `<` affects the stability of Merge Sort, though it remains numerically correct."
      },
      {
        lineNum: 3,
        code: "for(i=low,j=0;j<k;i++,j++) a[i]=c[j];",
        english: "Copy the fully merged and sorted elements from the temporary buffer back into the original array.",
        technical: "Loops k times to overwrite segment indices in array 'a' starting at 'low' with values from 'c'.",
        purpose: "Finalizes the sorted state of this recursive partition block.",
        removedEffect: "Sorting is lost because the sorted values only exist in local temp buffer 'c' which is discarded.",
        variablesAffected: ["a"],
        memoryEffect: "Writes the temporary buffer 'c' elements back to original array 'a'.",
        complexityImpact: "O(N) memory writes.",
        relatedConcept: "State Synchronization",
        mistake: "Copying to incorrect indices in original array (e.g. copying starting at index 0 instead of index 'low')."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "Which of the following is a key drawback of Merge Sort over Quick Sort?",
        options: [
          "It is not stable.",
          "It takes O(N) auxiliary space, making it heavy on memory.",
          "Its worst-case complexity is O(N^2).",
          "It is extremely slow for pre-sorted arrays."
        ],
        answer: "It takes O(N) auxiliary space, making it heavy on memory.",
        explanation: "Merge sort requires copying elements into a secondary buffer during the merge phase, taking O(N) additional memory space. Quick sort is sorted in-place.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "Merge Sort Stability",
        back: "Merge Sort is highly STABLE. It preserves the relative input order of identical key values.",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "Why is merge sort preferred for sorting linked lists?",
        answer: "In linked lists, we can insert elements in O(1) time without extra memory copying, which completely overcomes Merge Sort's main drawback of auxiliary space O(N).",
        difficulty: "Hard"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "chk_low", label: "Is low < high?", type: "decision", lines: [] },
      { id: "calc_mid", label: "mid = (low + high) / 2", type: "process", lines: [1] },
      { id: "recurse_left", label: "Sort left half: merge_sort(low, mid)", type: "process", lines: [] },
      { id: "recurse_right", label: "Sort right half: merge_sort(mid+1, high)", type: "process", lines: [] },
      { id: "merge_call", label: "Merge sorted halves: merge(low, mid, high)", type: "process", lines: [2, 3] },
      { id: "end", label: "End", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "chk_low" },
      { from: "chk_low", to: "calc_mid", label: "Yes" },
      { from: "chk_low", to: "end", label: "No" },
      { from: "calc_mid", to: "recurse_left" },
      { from: "recurse_left", to: "recurse_right" },
      { from: "recurse_right", to: "merge_call" },
      { from: "merge_call", to: "end" }
    ]
  },
  {
    id: "nqueens",
    name: "N-Queens (Backtracking)",
    tag: "Program 12",
    problemStatement: "Design and implement C/C++ program for N Queen's problem using Backtracking.",
    objective: "To place N chess queens on an N×N chessboard such that no two queens attack each other (no two queens share the same row, column, or diagonal).",
    applications: [
      "VLSI chip layout designing",
      "Camera positioning systems for maximum coverage without overlaps",
      "Constraint satisfaction programming platforms"
    ],
    advantages: [
      "Searches massive state spaces elegantly.",
      "Prunes conflict states early before visiting full row branches."
    ],
    disadvantages: [
      "Combinatorial explosion of placements: O(N!) complexity limits solver sizes."
    ],
    analogy: "Scheduling exams for N student groups. No two exams can overlap in time slots or rooms. You assign a slot for the first group. Then try assigning a slot for the second. If a scheduling clash happens, you cancel and slide the previous exam to a different slot.",
    timeComplexity: {
      best: "O(N)",
      average: "O(N!)",
      worst: "O(N!)",
      space: "O(N)"
    },
    defaultInput: {
      boardSize: 4
    },
    originalCCode: `#include<stdio.h>
#include<math.h>
int place(int x[], int k) {
    for(int i=1;i<k;i++) {
        if((x[i] == x[k]) || (abs(x[i]-x[k]) == abs(i-k)))
            return 0;
    }
    return 1;
}
int nqueens(int n) {
    int x[10],k,count=0;
    k=1; x[k]=0;
    while(k!=0) {
        x[k]++;
        while((x[k]<=n) && (!place(x,k))) x[k]++;
        if(x[k]<=n) {
            if(k==n) {
                printf("Solution found!\\n");
                // Prints grid...
            } else {
                ++k; x[k]=0;
            }
        } else k--;
    }
}`,
    lines: [
      {
        lineNum: 1,
        code: "if((x[i] == x[k]) || (abs(x[i]-x[k]) == abs(i-k))) return 0;",
        english: "Conflict Detection: Check if a queen placed in previous row 'i' is in the same column OR diagonal as the current queen in row 'k'.",
        technical: "Compares column coordinates: x[i] == x[k] (same column), and diagonal differences: |x[i]-x[k]| == |i-k|.",
        purpose: "Ensures queen placement satisfies chess attack rules before proceeding.",
        removedEffect: "Queens will attack each other diagonally and column-wise, yielding invalid solutions.",
        variablesAffected: [],
        memoryEffect: "Reads coordinates and performs absolute mathematics.",
        complexityImpact: "Runs inside an O(K) loop for each check.",
        relatedConcept: "Diagonal and Column Collision",
        mistake: "Using normal division instead of absolute difference, or forgetting the diagonal comparison entirely."
      },
      {
        lineNum: 2,
        code: "while((x[k]<=n) && (!place(x,k))) x[k]++;",
        english: "If placing queen on row 'k' column 'x[k]' causes conflicts, slide her to the next column (x[k]++) until we find a safe spot.",
        technical: "Advances current queen column index 'x[k]' iteratively while placing is illegal and within board size.",
        purpose: "Scans horizontally across chessboard slots for a viable column position.",
        removedEffect: "Queens will be placed on conflicting squares without checking, causing backtracks to crash.",
        variablesAffected: ["x"],
        memoryEffect: "Updates 'x[k]' entries in coordinate list.",
        complexityImpact: "Loops up to N times.",
        relatedConcept: "Column-Scanning Constraint",
        mistake: "Forgetting 'x[k]<=n' check, leading to infinite column scans out-of-bounds."
      },
      {
        lineNum: 3,
        code: "else k--;",
        english: "Backtrack: If all columns on row 'k' are exhausted without finding a safe spot, step back to the previous row (k--) and relocate that queen.",
        technical: "Decrements row counter 'k' (steps back in depth-first search tree).",
        purpose: "Escapes dead-end branches in recursive search.",
        removedEffect: "The algorithm gets stuck on dead ends and can never find solutions on row grids.",
        variablesAffected: ["k"],
        memoryEffect: "Modifies counter register 'k'.",
        complexityImpact: "Triggers state backtracks.",
        relatedConcept: "Backtracking Depth Escape",
        mistake: "Relocating to row k-1 but not clearing the column values, which leads to outdated state loops."
      }
    ],
    quizzes: [
      {
        id: 1,
        question: "How does N-Queens backtracking check for diagonal conflicts without a 2D matrix?",
        options: [
          "Using row index differences: abs(x[i] - x[k]) == abs(i - k).",
          "By checking if both are odd numbers.",
          "Using a secondary stack list.",
          "It is not possible without a 2D matrix."
        ],
        answer: "Using row index differences: abs(x[i] - x[k]) == abs(i - k).",
        explanation: "Mathematically, two cells (i, col1) and (k, col2) are on the same diagonal if the vertical distance |i - k| equals the horizontal distance |col1 - col2|.",
        type: "mcq"
      }
    ],
    flashcards: [
      {
        id: 1,
        front: "N-Queens Diagonal Test",
        back: "abs(x[i] - x[k]) == abs(i - k)",
        category: "Definition"
      }
    ],
    viva: [
      {
        id: 1,
        question: "What does the 1D array 'x' store in N-Queens?",
        answer: "Array entry x[i] stores the column number where the queen of row 'i' is placed, avoiding the need for a full 2D grid representation.",
        difficulty: "Medium"
      }
    ],
    flowchartNodes: [
      { id: "start", label: "Start", type: "start", lines: [] },
      { id: "init", label: "Set k=1, x[k]=0", type: "process", lines: [] },
      { id: "loop_k", label: "While (k != 0)", type: "decision", lines: [] },
      { id: "inc_col", label: "x[k]++ (Slide Queen)", type: "process", lines: [] },
      { id: "chk_safe", label: "Find safe column on row k", type: "process", lines: [2] },
      { id: "board_chk", label: "Is x[k] <= n?", type: "decision", lines: [] },
      { id: "chk_full", label: "Are all queens placed? (k == n)", type: "decision", lines: [] },
      { id: "print_sol", label: "Solution Found! Print board", type: "process", lines: [] },
      { id: "next_row", label: "Advance to next row: k++, x[k]=0", type: "process", lines: [] },
      { id: "backtrack", label: "Backtrack to previous row: k--", type: "process", lines: [3] },
      { id: "end", label: "End solver", type: "end", lines: [] }
    ],
    flowchartEdges: [
      { from: "start", to: "init" },
      { from: "init", to: "loop_k" },
      { from: "loop_k", to: "inc_col", label: "True" },
      { from: "loop_k", to: "end", label: "False" },
      { from: "inc_col", to: "chk_safe" },
      { from: "chk_safe", to: "board_chk" },
      { from: "board_chk", to: "chk_full", label: "Yes" },
      { from: "board_chk", to: "backtrack", label: "No" },
      { from: "chk_full", to: "print_sol", label: "Yes" },
      { from: "chk_full", to: "next_row", label: "No" },
      { from: "print_sol", to: "inc_col" },
      { from: "next_row", to: "loop_k" },
      { from: "backtrack", to: "loop_k" }
    ]
  }
];
