import React, { useState } from "react";
import { Layers, Award, Info, Zap, ArrowRightLeft } from "lucide-react";

export default function ComparisonView() {
  const [comparisonPair, setComparisonPair] = useState<"sort" | "mst" | "knapsack" | "shortest">("sort");

  const comparisons = {
    sort: {
      title: "Merge Sort vs Quick Sort",
      subtitle: "Divide and Conquer sorting algorithm approaches",
      metricA: "Merge Sort",
      metricB: "Quick Sort",
      details: [
        { feature: "Time Complexity (Average)", valA: "O(N log N)", valB: "O(N log N)", highlight: "draw" },
        { feature: "Time Complexity (Worst Case)", valA: "O(N log N)", valB: "O(N^2)", highlight: "A" },
        { feature: "Auxiliary Space Complexity", valA: "O(N) (needs temp copies)", valB: "O(log N) (call stack only)", highlight: "B" },
        { feature: "Stability", valA: "Stable (preserves input order)", valB: "Unstable (can swap equals)", highlight: "A" },
        { feature: "In-Place Sorting", valA: "No (requires copy buffers)", valB: "Yes (in-place swaps)", highlight: "B" },
        { feature: "Preferred for", valA: "Linked Lists / External Large files", valB: "Arrays / General-purpose system sort", highlight: "B" }
      ],
      concept: "Merge Sort consistently guarantees O(N log N) performance regardless of data distribution, but requires extra O(N) memory. Quick Sort is in-place and runs slightly faster on average due to small cache coefficients, but can degrade to O(N^2) if pivot selections are poor."
    },
    mst: {
      title: "Prim's vs Kruskal's MST",
      subtitle: "Minimum Spanning Tree greedy solutions",
      metricA: "Prim's Algorithm",
      metricB: "Kruskal's Algorithm",
      details: [
        { feature: "Strategy Focus", valA: "Grows a single contiguous tree", valB: "Joins forests of disjoint edges", highlight: "draw" },
        { feature: "Best suited for", valA: "Dense Graphs (high edge count)", valB: "Sparse Graphs (low edge count)", highlight: "draw" },
        { feature: "Data Structure Used", valA: "Priority Queue / Adjacency Matrix", valB: "Union-Find (DSU) / Sorted Edges list", highlight: "draw" },
        { feature: "Time Complexity (Standard Matrix)", valA: "O(V^2)", valB: "O(E log E) (due to sorting)", highlight: "draw" },
        { feature: "Incremental connectivity", valA: "Always fully connected at each stage", valB: "Can have disconnected segments", highlight: "A" }
      ],
      concept: "Prim's expands outward from a single starting vertex, keeping the active tree connected at every single clock cycle. Kruskal's searches globally for the cheapest edges, allowing disjoint islands to merge together using Union-Find."
    },
    knapsack: {
      title: "Greedy Knapsack vs DP Knapsack",
      subtitle: "Fractional (continuous) vs Discrete item allocation",
      metricA: "Greedy Knapsack (Fractional)",
      metricB: "DP Knapsack (0/1)",
      details: [
        { feature: "Item Fractions allowed?", valA: "Yes (items can be sliced/broken)", valB: "No (binary item selection: 0 or 1)", highlight: "A" },
        { feature: "Time Complexity", valA: "O(N log N) (requires ratio sorting)", valB: "O(N * Capacity) (DP Table computations)", highlight: "A" },
        { feature: "Guarantees Global Optimum?", valA: "Yes, for Fractional variant only", valB: "Yes, for both Fractional and 0/1", highlight: "B" },
        { feature: "Main limitation", valA: "Yields suboptimal results for 0/1", valB: "Space capacity scaling issue", highlight: "draw" }
      ],
      concept: "Fractional Knapsack can be solved optimally in fast linear-logarithmic time by sorting the value/weight density ratio. 0/1 Knapsack requires bottom-up Dynamic Programming to search all subset states, running in pseudo-polynomial time."
    },
    shortest: {
      title: "Dijkstra vs Floyd-Warshall",
      subtitle: "Single-source vs All-pairs shortest path methods",
      metricA: "Dijkstra's Algorithm",
      metricB: "Floyd-Warshall Algorithm",
      details: [
        { feature: "Goal", valA: "Shortest paths from ONE source vertex", valB: "Shortest paths between ALL vertices pairs", highlight: "draw" },
        { feature: "Time Complexity", valA: "O(V^2) or O(E log V)", valB: "O(V^3)", highlight: "A" },
        { feature: "Supports Negative edge weights?", valA: "No (can loop infinitely)", valB: "Yes (handles negative values)", highlight: "B" },
        { feature: "Dynamic Programming used?", valA: "No (Greedy approach)", valB: "Yes (bottom-up detour matrices)", highlight: "draw" }
      ],
      concept: "Dijkstra is a highly optimized greedy search focused purely on paths starting from a chosen root. Floyd-Warshall computes the full routing matrix for every pair of vertices by evaluating intermediate detours using bottom-up DP."
    }
  };

  const activeComp = comparisons[comparisonPair];

  return (
    <div className="flex-1 overflow-y-auto bg-neutral-950 text-neutral-100 font-sans">
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-10">
        
        {/* Header Title */}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-white tracking-tight">Algorithm Tradeoffs Comparator</h1>
          <p className="text-xs text-neutral-500">Analyze and compare space-time complexities, execution strategies, and best use-cases side-by-side.</p>
        </div>

        {/* Quick select tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-neutral-900/60 border border-neutral-900 w-fit">
          <button
            onClick={() => setComparisonPair("sort")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              comparisonPair === "sort" ? "bg-neutral-950 text-indigo-400 border border-neutral-800" : "text-neutral-400 hover:text-white"
            }`}
          >
            Merge vs Quick
          </button>
          <button
            onClick={() => setComparisonPair("mst")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              comparisonPair === "mst" ? "bg-neutral-950 text-indigo-400 border border-neutral-800" : "text-neutral-400 hover:text-white"
            }`}
          >
            Prim vs Kruskal
          </button>
          <button
            onClick={() => setComparisonPair("knapsack")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              comparisonPair === "knapsack" ? "bg-neutral-950 text-indigo-400 border border-neutral-800" : "text-neutral-400 hover:text-white"
            }`}
          >
            Greedy vs DP
          </button>
          <button
            onClick={() => setComparisonPair("shortest")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              comparisonPair === "shortest" ? "bg-neutral-950 text-indigo-400 border border-neutral-800" : "text-neutral-400 hover:text-white"
            }`}
          >
            Dijkstra vs Floyd
          </button>
        </div>

        {/* Active Comparison Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Comparison Matrix Table (Col-8) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="p-5 rounded-3xl bg-neutral-900/20 border border-neutral-900 overflow-hidden shadow-xl">
              <div className="pb-4 border-b border-neutral-900 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-bold text-neutral-300 font-sans">{activeComp.title}</h3>
                  <p className="text-[11px] text-neutral-500 font-sans mt-0.5">{activeComp.subtitle}</p>
                </div>
                <ArrowRightLeft className="w-4 h-4 text-neutral-600" />
              </div>

              {/* Data Table rows */}
              <div className="divide-y divide-neutral-900/60 font-sans text-xs">
                {activeComp.details.map((row, index) => (
                  <div key={index} className="grid grid-cols-3 py-4 items-center">
                    <span className="text-neutral-500 font-medium">{row.feature}</span>
                    <span className={`px-2 py-1 rounded text-neutral-300 ${
                      row.highlight === "A" ? "text-indigo-400 font-bold bg-indigo-950/10 border border-indigo-950" : ""
                    }`}>
                      {row.valA}
                    </span>
                    <span className={`px-2 py-1 rounded text-neutral-300 ${
                      row.highlight === "B" ? "text-purple-400 font-bold bg-purple-950/10 border border-purple-950" : ""
                    }`}>
                      {row.valB}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Educational Insights Sidebar (Col-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-3xl bg-neutral-900/30 border border-neutral-900 space-y-4">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-indigo-400 uppercase">
                <Info className="w-4 h-4 text-indigo-400" />
                Architectural Insight
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed font-normal">
                {activeComp.concept}
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-neutral-900/10 border border-neutral-900 space-y-3">
              <span className="text-[10px] font-mono text-neutral-500 uppercase">Exam Advice</span>
              <p className="text-xs text-neutral-500 leading-normal">
                Examiners frequently ask questions about the relative auxiliary space complexities. Make sure you highlight why one requires additional workspace storage buffer copies while the other runs strictly in-place.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
