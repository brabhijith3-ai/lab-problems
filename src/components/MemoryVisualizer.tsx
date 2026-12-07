import React from "react";
import { Cpu, HelpCircle, GitCommit, Layers, TableProperties, CircleDot } from "lucide-react";
import { Program } from "../types";
import { SimulationFrame } from "../simulationEngine";

interface MemoryVisualizerProps {
  program: Program;
  frame: SimulationFrame;
}

export default function MemoryVisualizer({ program, frame }: MemoryVisualizerProps) {
  if (!frame) return null;

  const { variables, array, matrix, visited, parent, select, colsum, dpTable, dist, selectedEdges, queens, conflictCheck, subsetSumState, recursionStack } = frame;

  // 1. Array Visualizer (Selection, Quick, Merge Sorts)
  const renderArrayVisualizer = () => {
    if (!array) return null;
    return (
      <div className="space-y-6">
        <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-indigo-400" />
          Sorted Array Partition
        </h3>
        <div className="flex flex-wrap items-end gap-3 min-h-[160px] p-6 rounded-2xl bg-neutral-900/30 border border-neutral-900 justify-center">
          {array.map((val, idx) => {
            // Check active pointers
            const isI = variables.i === idx;
            const isJ = variables.j === idx;
            const isMin = variables.min_idx === idx;
            const isPivot = variables.p === val || (program.id === "quicksort" && idx === variables.l);

            // Determine block color
            let bgClass = "bg-neutral-800 border-neutral-700 text-neutral-300";
            if (isPivot) bgClass = "bg-purple-950/40 border-purple-500 text-purple-300 font-bold scale-105";
            else if (isMin) bgClass = "bg-emerald-950/40 border-emerald-500 text-emerald-300 font-bold scale-105";
            else if (isI) bgClass = "bg-indigo-950/40 border-indigo-500 text-indigo-300";
            else if (isJ) bgClass = "bg-amber-950/40 border-amber-500 text-amber-300";

            return (
              <div key={idx} className="flex flex-col items-center gap-2">
                {/* Pointer tags */}
                <div className="h-6 flex items-center gap-0.5 text-[9px] font-mono font-bold">
                  {isPivot && <span className="text-purple-400">P</span>}
                  {isMin && <span className="text-emerald-400">MIN</span>}
                  {isI && <span className="text-indigo-400">i</span>}
                  {isJ && <span className="text-amber-400">j</span>}
                </div>

                {/* Animated value block */}
                <div 
                  className={`w-12 rounded-xl border flex flex-col items-center justify-between p-2.5 transition-all duration-300 ${bgClass}`}
                  style={{ height: `${Math.max(50, Math.min(130, val / 150 + 50))}px` }}
                >
                  <span className="text-xs font-mono font-bold">{val}</span>
                  <span className="text-[9px] text-neutral-500 font-mono">[{idx}]</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Helper to layout graph nodes on a circle
  const getGraphNodePositions = (nodeCount: number) => {
    const center = 150;
    const radius = 100;
    const positions: { x: number; y: number }[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const angle = (2 * Math.PI * i) / nodeCount - Math.PI / 2;
      positions.push({
        x: center + radius * Math.cos(angle),
        y: center + radius * Math.sin(angle)
      });
    }
    return positions;
  };

  // 2. Interactive SVG Graph Visualizer (Prim, Kruskal, Dijkstra, Topological Sort)
  const renderGraphVisualizer = () => {
    if (!matrix) return null;
    const nodeCount = matrix.length;
    const positions = getGraphNodePositions(nodeCount);

    // Filter unique edges from cost matrix
    const edges: { from: number; to: number; weight: number }[] = [];
    for (let i = 0; i < nodeCount; i++) {
      // For undirected graph (Prim/Kruskal), scan upper triangle to avoid duplication
      const isUndirected = program.id === "prim" || program.id === "kruskal";
      const startCol = isUndirected ? i + 1 : 0;
      for (let j = startCol; j < nodeCount; j++) {
        const weight = matrix[i][j];
        if (weight > 0 && weight < 999 && i !== j) {
          edges.push({ from: i + 1, to: j + 1, weight });
        }
      }
    }

    return (
      <div className="space-y-6">
        <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
          <CircleDot className="w-4 h-4 text-indigo-400" />
          Interactive Graph Network
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* SVG Canvas (Col-7) */}
          <div className="md:col-span-7 flex justify-center p-4 rounded-2xl bg-neutral-900/20 border border-neutral-900 relative">
            <svg width="300" height="300" className="overflow-visible">
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 2 L 10 5 L 0 8 z" fill="#4b5563" />
                </marker>
              </defs>

              {/* Render structural edges */}
              {edges.map((edge, idx) => {
                const p1 = positions[edge.from - 1];
                const p2 = positions[edge.to - 1];
                if (!p1 || !p2) return null;

                // Check if this edge is active in the MST/Path set
                const isActive = selectedEdges?.some(
                  (se) => (se.from === edge.from && se.to === edge.to) || (se.from === edge.to && se.to === edge.from)
                );

                const isDirected = program.id === "toposort" || program.id === "dijkstra";

                return (
                  <g key={idx}>
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={isActive ? "#6366f1" : "#262626"}
                      strokeWidth={isActive ? 3.5 : 1.5}
                      className="transition-all duration-300"
                      markerEnd={isDirected ? "url(#arrow)" : undefined}
                    />
                    {/* Edge weights */}
                    <rect
                      x={(p1.x + p2.x) / 2 - 8}
                      y={(p1.y + p2.y) / 2 - 8}
                      width="16"
                      height="16"
                      rx="4"
                      fill="#0a0a0a"
                      stroke="#171717"
                    />
                    <text
                      x={(p1.x + p2.x) / 2}
                      y={(p1.y + p2.y) / 2 + 3}
                      fill={isActive ? "#818cf8" : "#525252"}
                      fontSize="9"
                      fontFamily="monospace"
                      textAnchor="middle"
                      fontWeight="bold"
                    >
                      {edge.weight}
                    </text>
                  </g>
                );
              })}

              {/* Render Nodes vertices */}
              {positions.map((pos, idx) => {
                const nodeVal = idx + 1;
                const nodeIndexForDijkstra = idx; // Dijkstra code uses 0-based indexing

                // Node coloring states
                const isVisited = visited && visited[nodeVal] === 1;
                const isSelectedForMST = selectedEdges?.some(se => se.from === nodeVal || se.to === nodeVal);
                const isDijkstraVisited = select && select[nodeIndexForDijkstra] === 1;
                const isDijkstraSource = variables.source === nodeIndexForDijkstra;

                // Combined active styling
                const isActiveNode = 
                  isVisited || 
                  isSelectedForMST || 
                  isDijkstraVisited || 
                  isDijkstraSource ||
                  (program.id === "toposort" && select && select[idx] === 1);

                return (
                  <g key={idx} className="transition-all duration-300">
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="16"
                      fill={isActiveNode ? "#312e81" : "#171717"}
                      stroke={isActiveNode ? "#818cf8" : "#404040"}
                      strokeWidth={isActiveNode ? 2.5 : 1.5}
                      className="transition-all duration-300"
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      fill={isActiveNode ? "#e0e7ff" : "#a3a3a3"}
                      fontSize="10"
                      fontFamily="sans-serif"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {program.id === "dijkstra" || program.id === "toposort" ? idx : nodeVal}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Graph variables stats panel (Col-5) */}
          <div className="md:col-span-5 space-y-4">
            <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-900/80 font-mono text-xs space-y-2">
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider">Memory Arrays Inspector</span>

              {/* Distances/Weights state for Dijkstra */}
              {dist && (
                <div className="space-y-1.5 pt-2">
                  <div className="text-neutral-400 font-semibold flex justify-between">
                    <span>Vertex dist[]</span>
                    <span>Values</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {dist.map((dVal, dIdx) => (
                      <div key={dIdx} className="p-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-center">
                        <div className="text-[9px] text-neutral-500">[{dIdx}]</div>
                        <div className="text-xs text-indigo-400 font-bold">{dVal === 999 ? "∞" : dVal}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Parents state for Union Find (Kruskal) */}
              {parent && (
                <div className="space-y-1.5 pt-2">
                  <div className="text-neutral-400 font-semibold flex justify-between">
                    <span>Union parent[]</span>
                    <span>Roots mapping</span>
                  </div>
                  <div className="grid grid-cols-6 gap-1">
                    {parent.slice(1).map((pVal, pIdx) => (
                      <div key={pIdx} className="p-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-center">
                        <div className="text-[8px] text-neutral-500">v{pIdx + 1}</div>
                        <div className="text-xs text-indigo-400 font-bold">{pVal}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* In-degrees (colsum) state for Topological Sort */}
              {colsum && (
                <div className="space-y-1.5 pt-2">
                  <div className="text-neutral-400 font-semibold flex justify-between">
                    <span>In-degree colsum[]</span>
                    <span>Dependencies</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {colsum.map((cVal, cIdx) => (
                      <div key={cIdx} className="p-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-center">
                        <div className="text-[9px] text-neutral-500">[{cIdx}]</div>
                        <div className="text-xs text-amber-400 font-bold">{cVal}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 3. DP Table Visualizer (0/1 Knapsack)
  const renderDPTableVisualizer = () => {
    if (!dpTable) return null;
    return (
      <div className="space-y-4 overflow-x-auto">
        <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
          <TableProperties className="w-4 h-4 text-indigo-400" />
          Knapsack DP Table [Items x Capacities]
        </h3>

        <table className="w-full font-mono text-xs border border-neutral-900 rounded-xl overflow-hidden bg-neutral-900/20">
          <thead>
            <tr className="bg-neutral-900 border-b border-neutral-800">
              <th className="p-2 text-neutral-500 font-semibold border-r border-neutral-800">Item \\ Cap</th>
              {dpTable[0].map((_, cap) => (
                <th key={cap} className="p-2 text-neutral-500 font-semibold border-r border-neutral-800">
                  {cap}kg
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dpTable.map((row, itemIdx) => (
              <tr key={itemIdx} className="border-b border-neutral-900/80">
                <td className="p-2 font-bold text-neutral-400 bg-neutral-900/50 border-r border-neutral-800">
                  {itemIdx === 0 ? "Base (0)" : `Item ${itemIdx}`}
                </td>
                {row.map((cellVal, capIdx) => {
                  const isActiveCell = variables.i === itemIdx && variables.j === capIdx;
                  const isDirectAboveLookback = variables.i - 1 === itemIdx && variables.j === capIdx;
                  
                  // items parameters to look back for subtraction
                  const weightSub = program.defaultInput.weights[variables.i] || 0;
                  const isWeightSubtractLookback = 
                    variables.i - 1 === itemIdx && 
                    variables.j - weightSub === capIdx && 
                    variables.j >= weightSub;

                  let cellBg = "";
                  if (isActiveCell) cellBg = "bg-amber-950/50 border border-amber-500/80 text-amber-200 font-bold scale-105";
                  else if (isDirectAboveLookback) cellBg = "bg-indigo-950/20 border border-indigo-500/30 text-indigo-300";
                  else if (isWeightSubtractLookback) cellBg = "bg-purple-950/20 border border-purple-500/30 text-purple-300";

                  return (
                    <td key={capIdx} className={`p-2 text-center border-r border-neutral-900/60 transition-all ${cellBg}`}>
                      {cellVal}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  // 4. Greedy Knapsack Visualizer
  const renderGreedyKnapsackVisualizer = () => {
    return (
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-indigo-400" />
          Greedy Backpack Packing Simulation
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3 p-5 rounded-2xl bg-neutral-900/30 border border-neutral-900">
            <h4 className="text-xs font-mono text-neutral-400">Available Loot Items (Sorted by Ratio)</h4>
            <div className="space-y-2">
              {program.defaultInput.weights.map((wt: number, idx: number) => {
                const price = program.defaultInput.prices[idx];
                const ratio = price / wt;
                const isSelected = selectedEdges?.some(() => variables.k === idx);
                
                return (
                  <div key={idx} className={`p-2.5 rounded-xl border flex justify-between items-center ${
                    variables.k === idx 
                      ? "bg-indigo-950/30 border-indigo-500" 
                      : "bg-neutral-950 border-neutral-800"
                  }`}>
                    <div className="font-sans text-xs">
                      <span className="font-mono font-bold text-neutral-300">Item {idx}</span>
                      <span className="text-neutral-500 pl-2">({wt}kg, {price} USD)</span>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-indigo-400">
                      Ratio: {ratio.toFixed(1)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-900/10 border border-neutral-900 flex flex-col items-center gap-4 text-center">
            <span className="text-[10px] font-mono text-neutral-500 uppercase">Backpack Capacity Space</span>
            
            <div className="relative w-28 h-40 rounded-2xl border-2 border-neutral-800 bg-neutral-950 overflow-hidden flex flex-col justify-end">
              <div 
                className="w-full bg-indigo-500/30 border-t border-indigo-400 transition-all duration-500"
                style={{ height: `${((program.defaultInput.capacity - variables.capacity) / program.defaultInput.capacity) * 100}%` }}
              />
            </div>
            
            <div className="font-mono text-xs">
              <div className="text-neutral-400 font-bold">Leftover Capacity: {variables.capacity}kg</div>
              <div className="text-indigo-400 font-bold text-sm mt-1">Accumulated Profit: {variables.profit} USD</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 5. Sum of Subsets Visualizer
  const renderSubsetSumVisualizer = () => {
    if (!subsetSumState) return null;
    return (
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-indigo-400" />
          Subset Combination & Decision Stack
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-900 space-y-3">
            <span className="text-[10px] font-mono text-neutral-500 uppercase">Cumulative Target progress</span>
            
            <div className="flex items-center gap-4 pt-2">
              <div className="relative w-16 h-16 rounded-full border-4 border-neutral-800 flex items-center justify-center font-mono font-bold text-indigo-300">
                {subsetSumState.currentSum}
              </div>
              <div className="space-y-0.5 text-xs font-mono">
                <div className="text-neutral-500">Target sum: {program.defaultInput.target}</div>
                <div className="text-neutral-300">Remaining values: {subsetSumState.rem}</div>
                <div className="text-indigo-400 font-bold">Difference: {program.defaultInput.target - subsetSumState.currentSum}</div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-900/80 space-y-2 font-mono text-xs">
            <span className="text-[10px] text-neutral-500 uppercase">Current Subset array [x]</span>
            <div className="flex flex-wrap gap-1.5 pt-1.5">
              {subsetSumState.x.map((xVal, idx) => {
                const elementValue = program.defaultInput.array[idx];
                return (
                  <div 
                    key={idx} 
                    className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold ${
                      xVal === 1 
                        ? "bg-emerald-950/20 border-emerald-500 text-emerald-400" 
                        : "bg-neutral-950 border-neutral-850 text-neutral-600"
                    }`}
                  >
                    {elementValue} <span className="text-[9px] text-neutral-500 pl-1">({xVal})</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 6. N Queens Chessboard Visualizer
  const renderNQueensChessboard = () => {
    if (!queens) return null;
    const size = Math.max(4, Math.min(8, queens.length || program.defaultInput.boardSize || 4));
    const gridColsClass: Record<number, string> = {
      4: "grid-cols-4",
      5: "grid-cols-5",
      6: "grid-cols-6",
      7: "grid-cols-7",
      8: "grid-cols-8",
    };

    return (
      <div className="space-y-5">
        <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
          <Cpu className="w-4 h-4 text-indigo-400" />
          Interactive Chessboard Matrix [{size}x{size}]
        </h3>

        <div className="flex flex-col items-center">
          <div className={`grid ${gridColsClass[size] || "grid-cols-4"} gap-1 p-2 rounded-2xl bg-neutral-900/60 border border-neutral-900 shadow-xl max-w-md`}>
            {Array(size).fill(0).map((_, rowIdx) => {
              const queenColIdx = queens[rowIdx]; // 0-based column index matching rowIdx
              
              return Array(size).fill(0).map((_, colIdx) => {
                const isLightSquare = (rowIdx + colIdx) % 2 === 0;
                const hasQueen = queenColIdx === (colIdx + 1); // queens coordinates stored 1-indexed

                // check if row is conflicting
                const isConflictingCell = conflictCheck?.some(cc => cc.r === (rowIdx + 1) && cc.c === (colIdx + 1) && cc.status === "conflict");

                let cellBg = isLightSquare ? "bg-neutral-800" : "bg-neutral-950";
                if (isConflictingCell) cellBg = "bg-red-950/40 border border-red-500/50";
                else if (hasQueen) cellBg = "bg-indigo-950/60 border border-indigo-500/80";

                return (
                  <div 
                    key={`${rowIdx}-${colIdx}`} 
                    className={`w-14 h-14 rounded-lg flex items-center justify-center relative transition-all duration-200 shadow-sm ${cellBg}`}
                  >
                    {hasQueen && (
                      <span className="text-xl select-none text-indigo-300 drop-shadow-md animate-bounce">
                        👑
                      </span>
                    )}
                    {/* helper grid coords labels */}
                    <span className="absolute bottom-1 right-1 text-[8px] text-neutral-600 font-mono">
                      {rowIdx + 1},{colIdx + 1}
                    </span>
                  </div>
                );
              });
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 rounded-3xl bg-neutral-900/20 border border-neutral-900 shadow-xl space-y-6">
      {/* Visual selectors based on current algorithm ID */}
      {program.id === "selectionsort" || program.id === "quicksort" || program.id === "mergesort" 
        ? renderArrayVisualizer() 
        : null}

      {program.id === "kruskal" || program.id === "prim" || program.id === "floyd" || program.id === "warshall" || program.id === "dijkstra" || program.id === "toposort"
        ? renderGraphVisualizer()
        : null}

      {program.id === "knapsack01" ? renderDPTableVisualizer() : null}
      {program.id === "knapsack_greedy" ? renderGreedyKnapsackVisualizer() : null}
      {program.id === "subset_sum" ? renderSubsetSumVisualizer() : null}
      {program.id === "nqueens" ? renderNQueensChessboard() : null}

      {/* Shared memory variables panel */}
      <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-900 flex flex-wrap gap-4 items-center font-mono text-xs">
        <span className="text-[10px] text-neutral-500 uppercase shrink-0">Variables Register</span>
        <div className="flex flex-wrap gap-2.5">
          {Object.entries(variables).map(([key, value]) => (
            <div key={key} className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-850 flex items-center gap-1.5 transition-colors">
              <span className="text-neutral-500">{key}:</span>
              <span className="text-indigo-400 font-bold font-mono">{typeof value === "object" ? JSON.stringify(value) : value.toString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
