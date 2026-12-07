import React, { useState, useMemo } from "react";
import { GraduationCap, Search, CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";
import { Program } from "../types";

interface VivaViewProps {
  program: Program;
}

export default function VivaView({ program }: VivaViewProps) {
  const { viva } = program;
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredViva = useMemo(() => {
    if (!viva) return [];
    return viva.filter(
      (q) =>
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [viva, searchTerm]);

  // Curated fallback viva list if empty
  const defaultVivaSet = [
    {
      id: 100,
      question: "What does 'Analysis' and 'Design' of algorithms stand for?",
      answer: "Design refers to the creative process of planning and structuring steps to solve a computational task (Divide & Conquer, Greedy, DP). Analysis is the theoretical process of measuring resource requirements: time (operations count) and space (memory consumption).",
      difficulty: "Easy"
    },
    {
      id: 101,
      question: "What is the difference between Space Complexity and Auxiliary Space?",
      answer: "Space Complexity accounts for the absolute total memory used by the algorithm including the input parameters. Auxiliary Space measures only the temporary or extra storage workspace allocated during execution (e.g., temporary copy buffer arrays inside Merge Sort).",
      difficulty: "Medium"
    },
    {
      id: 102,
      question: "Why does the C compiler's recursion stack consume extra memory?",
      answer: "Each recursive function call triggers the generation of an independent 'activation record' stack frame storing parameter values, return registers, and local pointers. If recursion depth is V, recursion stack memory increases by O(V).",
      difficulty: "Hard"
    }
  ];

  const displayViva = filteredViva.length ? filteredViva : defaultVivaSet;

  return (
    <div className="p-6 rounded-3xl bg-neutral-900/20 border border-neutral-900 shadow-xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-indigo-400" />
            Oral Examination (Viva) Preparation Coach
          </h3>
          <p className="text-xs text-neutral-500 mt-1">Review the top questions expected by university examiners for this algorithm.</p>
        </div>

        {/* Search filter bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-neutral-950 border border-neutral-850 rounded-xl pl-9 pr-4 py-2 text-xs text-neutral-300 placeholder-neutral-600 focus:outline-none focus:border-indigo-500 w-56 font-sans"
          />
          <Search className="w-3.5 h-3.5 text-neutral-600 absolute left-3.5 top-3.5" />
        </div>
      </div>

      <div className="space-y-3.5 max-h-[500px] overflow-y-auto scrollbar-thin pr-1">
        {displayViva.map((item) => {
          const isExpanded = expandedId === item.id;
          
          let diffColor = "bg-neutral-900 text-neutral-400 border-neutral-800";
          if (item.difficulty === "Easy") diffColor = "bg-emerald-950/20 text-emerald-400 border-emerald-950";
          else if (item.difficulty === "Medium") diffColor = "bg-amber-950/20 text-amber-400 border-amber-950";
          else if (item.difficulty === "Hard") diffColor = "bg-red-950/20 text-red-400 border-red-950";

          return (
            <div 
              key={item.id}
              className={`rounded-2xl border bg-neutral-950 hover:bg-neutral-900/20 transition-all ${
                isExpanded ? "border-neutral-800" : "border-neutral-900"
              }`}
            >
              {/* Question Clickable header */}
              <div 
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className="p-4 flex items-start gap-3.5 cursor-pointer select-none"
              >
                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 border rounded-full shrink-0 ${diffColor}`}>
                  {item.difficulty}
                </span>
                <span className="text-xs font-bold text-neutral-200 leading-relaxed font-sans flex-1">
                  {item.question}
                </span>
              </div>

              {/* Collapsed answer block */}
              {isExpanded && (
                <div className="p-4 pt-0 border-t border-neutral-900/80 space-y-4 animate-fadeIn">
                  <div className="space-y-1.5 pt-4">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                      Answer Guidelines
                    </span>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>

                  {/* Examiner Tips */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
                    <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/10 space-y-1">
                      <span className="text-[9px] font-mono text-indigo-400 font-bold uppercase flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5" />
                        EXAMINER TIP
                      </span>
                      <p className="text-[11px] text-neutral-500 leading-normal">
                        {item.tips || "Highlight the theoretical bounding limits and trace variables manually on the board."}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/10 space-y-1">
                      <span className="text-[9px] font-mono text-amber-400 font-bold uppercase flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        COMMON ERROR
                      </span>
                      <p className="text-[11px] text-neutral-500 leading-normal">
                        Students frequently forget the base bounding checks; ensure you state them explicitly during evaluation.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
