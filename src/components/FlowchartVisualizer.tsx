import React from "react";
import { GitCommit } from "lucide-react";
import { Program } from "../types";

interface FlowchartVisualizerProps {
  program: Program;
  currentLineNum: number;
  onSnapToLine: (lineNum: number) => void;
}

export default function FlowchartVisualizer({ program, currentLineNum, onSnapToLine }: FlowchartVisualizerProps) {
  const { flowchartNodes, flowchartEdges } = program;

  if (!flowchartNodes || !flowchartNodes.length) return null;

  return (
    <div className="p-6 rounded-3xl bg-neutral-900/20 border border-neutral-900 shadow-xl space-y-6">
      <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
        <GitCommit className="w-4 h-4 text-indigo-400" />
        Interactive SVG Flowchart
      </h3>

      <div className="flex flex-col items-center p-4 rounded-2xl bg-neutral-900/30 border border-neutral-900 overflow-y-auto max-h-[400px] scrollbar-thin">
        <div className="flex flex-col items-center gap-6 relative py-4">
          {flowchartNodes.map((node, idx) => {
            const isNodeActive = node.lines.includes(currentLineNum);

            // Shape and background styling based on flowchart node type
            let shapeClass = "rounded-xl";
            let colorClass = "bg-neutral-950 border-neutral-800 text-neutral-400";

            if (node.type === "start" || node.type === "end") {
              shapeClass = "rounded-full px-5 py-2";
              colorClass = "bg-neutral-900 border-neutral-800 text-neutral-300 font-bold";
            } else if (node.type === "decision") {
              shapeClass = "rounded-lg border-2 rotate-45 w-24 h-24 flex items-center justify-center text-center";
              colorClass = "bg-neutral-950 border-neutral-800 text-neutral-400";
            } else {
              shapeClass = "rounded-xl px-4 py-2.5";
            }

            if (isNodeActive) {
              if (node.type === "decision") {
                colorClass = "bg-indigo-950/40 border-indigo-500 text-indigo-300 font-bold rotate-45 shadow-lg shadow-indigo-950/20";
              } else {
                colorClass = "bg-indigo-950/40 border-indigo-500 text-indigo-300 font-bold scale-105 border-2 shadow-lg shadow-indigo-950/20";
              }
            }

            return (
              <div key={node.id} className="flex flex-col items-center relative">
                {/* Flow connection line indicator */}
                {idx > 0 && (
                  <div className="absolute -top-6 w-0.5 h-6 bg-neutral-800 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 self-end -mb-0.5" />
                  </div>
                )}

                {node.type === "decision" ? (
                  <div 
                    onClick={() => node.lines.length && onSnapToLine(node.lines[0])}
                    className={`cursor-pointer transition-all duration-300 select-none ${shapeClass} ${colorClass}`}
                    title="Click to jump execution"
                  >
                    <span className="-rotate-45 text-[10px] font-mono leading-tight px-1 truncate">
                      {node.label}
                    </span>
                  </div>
                ) : (
                  <div
                    onClick={() => node.lines.length && onSnapToLine(node.lines[0])}
                    className={`cursor-pointer transition-all duration-300 select-none border border-neutral-800 py-2.5 px-4 text-xs font-sans text-center max-w-[200px] shadow-sm ${shapeClass} ${colorClass}`}
                    title="Click to jump execution"
                  >
                    <span className="font-mono text-[11px]">{node.label}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
