import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Cpu, Flame } from "lucide-react";
import { Program } from "../types";
import { generateSimulationFrames, SimulationFrame } from "../simulationEngine";
import MemoryVisualizer from "./MemoryVisualizer";

interface SandboxViewProps {
  programs: Program[];
}

export default function SandboxView({ programs }: SandboxViewProps) {
  const [selectedProgramId, setSelectedProgramId] = useState("selectionsort");
  const [customArrayInput, setCustomArrayInput] = useState("400, 150, 700, 250, 50, 600");
  const [targetSumInput, setTargetSumInput] = useState("300");
  const [capacityInput, setCapacityInput] = useState("10");
  const [boardSizeInput, setBoardSizeInput] = useState("4");

  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [simFrames, setSimFrames] = useState<SimulationFrame[]>([]);
  const [activeInput, setActiveInput] = useState<any>({});
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1100);

  const selectedProgram = useMemo(
    () => programs.find((p) => p.id === selectedProgramId) || programs[0],
    [programs, selectedProgramId]
  );

  const buildInputForProgram = useCallback(
    (progId: string, prog: Program) => {
      if (progId === "selectionsort" || progId === "quicksort" || progId === "mergesort" || progId === "subset_sum") {
        const parsed = customArrayInput
          .split(",")
          .map((val) => parseInt(val.trim(), 10))
          .filter((val) => !isNaN(val));
        const safeArr = parsed.length > 0 ? parsed : (prog.defaultInput?.array || [250, 150, 400, 50, 600]);
        const finalInput: any = { array: safeArr };
        if (progId === "subset_sum") {
          const parsedTarget = parseInt(targetSumInput, 10);
          finalInput.target = !isNaN(parsedTarget) && parsedTarget > 0 ? parsedTarget : 300;
        }
        return finalInput;
      }

      if (progId === "knapsack01" || progId === "knapsack_greedy") {
        const parsedCap = parseInt(capacityInput, 10);
        const safeCap = !isNaN(parsedCap) ? Math.max(1, Math.min(20, parsedCap)) : 10;
        return {
          weights: prog.defaultInput?.weights || [2, 3, 4, 5],
          prices: prog.defaultInput?.prices || [3, 4, 5, 6],
          capacity: safeCap,
        };
      }

      if (progId === "nqueens") {
        const parsedSize = parseInt(boardSizeInput, 10);
        const safeSize = !isNaN(parsedSize) ? Math.max(4, Math.min(8, parsedSize)) : 4;
        return { boardSize: safeSize };
      }

      return prog.defaultInput;
    },
    [customArrayInput, targetSumInput, capacityInput, boardSizeInput]
  );

  const runSimulation = useCallback(
    (autoPlay = true) => {
      const finalInput = buildInputForProgram(selectedProgramId, selectedProgram);
      const frames = generateSimulationFrames(selectedProgramId, finalInput);
      setActiveInput(finalInput);
      setSimFrames(frames);
      setActiveFrameIdx(0);
      setIsPlaying(autoPlay && frames.length > 1);
    },
    [buildInputForProgram, selectedProgramId, selectedProgram]
  );

  // Automatically generate and start running whenever program or inputs change
  useEffect(() => {
    const debounce = setTimeout(() => {
      runSimulation(true);
    }, 200);

    return () => clearTimeout(debounce);
  }, [runSimulation]);

  // Auto-advance frames based on speed
  useEffect(() => {
    if (!isPlaying || simFrames.length <= 1) return;

    const timer = setInterval(() => {
      setActiveFrameIdx((prev) => {
        if (prev >= simFrames.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speed);

    return () => clearInterval(timer);
  }, [isPlaying, speed, simFrames.length]);

  const handleTogglePlay = () => {
    if (!isPlaying && activeFrameIdx >= simFrames.length - 1) {
      setActiveFrameIdx(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleRestart = () => {
    setActiveFrameIdx(0);
    setIsPlaying(simFrames.length > 1);
  };

  const programForVisualizer = useMemo(
    () => ({
      ...selectedProgram,
      defaultInput: activeInput || selectedProgram.defaultInput,
    }),
    [selectedProgram, activeInput]
  );

  const activeFrame = simFrames[activeFrameIdx];

  return (
    <div className="flex-1 overflow-y-auto bg-neutral-950 text-neutral-100 font-sans">
      <div className="max-w-5xl mx-auto px-6 py-6 space-y-5">
        {/* Top Bar: Header + Program + Custom Input + Re-Run */}
        <div className="p-4 rounded-2xl bg-neutral-900/30 border border-neutral-900 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-lg font-bold text-white tracking-tight">Interactive Sandbox Laboratory</h1>
            <p className="text-xs text-neutral-500">
              Runs automatically on change — adjust playback &amp; speed below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            {/* Program Select */}
            <div className="md:col-span-4 space-y-1">
              <label className="text-[10px] font-mono text-neutral-400 uppercase">Program</label>
              <select
                value={selectedProgramId}
                onChange={(e) => setSelectedProgramId(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3.5 py-2.5 text-xs text-neutral-200 outline-none focus:border-indigo-500 font-sans cursor-pointer"
              >
                {programs.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Custom Integer Array / Parameter Input between Program and RE-RUN */}
            <div className="md:col-span-6 space-y-1">
              {selectedProgramId === "selectionsort" ||
              selectedProgramId === "quicksort" ||
              selectedProgramId === "mergesort" ? (
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase">Integer Array</label>
                  <input
                    type="text"
                    placeholder="e.g. 400, 150, 700, 250, 50"
                    value={customArrayInput}
                    onChange={(e) => setCustomArrayInput(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3.5 py-2.5 text-xs text-neutral-200 outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              ) : selectedProgramId === "subset_sum" ? (
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-mono text-neutral-400 uppercase">Integer Array</label>
                    <input
                      type="text"
                      placeholder="e.g. 400, 150, 250, 50"
                      value={customArrayInput}
                      onChange={(e) => setCustomArrayInput(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2.5 text-xs text-neutral-200 outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                  <div className="col-span-1 space-y-1">
                    <label className="text-[10px] font-mono text-neutral-400 uppercase">Target</label>
                    <input
                      type="number"
                      placeholder="300"
                      value={targetSumInput}
                      onChange={(e) => setTargetSumInput(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2.5 text-xs text-neutral-200 outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                </div>
              ) : selectedProgramId === "knapsack01" || selectedProgramId === "knapsack_greedy" ? (
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase">Max Knapsack Weight Capacity (1-20)</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    placeholder="e.g. 10"
                    value={capacityInput}
                    onChange={(e) => setCapacityInput(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3.5 py-2.5 text-xs text-neutral-200 outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              ) : selectedProgramId === "nqueens" ? (
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase">Chessboard Size (4-8)</label>
                  <input
                    type="number"
                    min={4}
                    max={8}
                    placeholder="e.g. 4"
                    value={boardSizeInput}
                    onChange={(e) => setBoardSizeInput(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3.5 py-2.5 text-xs text-neutral-200 outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              ) : (
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase">Solver Configuration</label>
                  <div className="w-full bg-neutral-950/60 border border-neutral-900 rounded-xl px-3.5 py-2.5 text-xs text-neutral-500 font-mono">
                    Standard dynamic vertices grid config.
                  </div>
                </div>
              )}
            </div>

            {/* Re-run Button */}
            <div className="md:col-span-2">
              <button
                onClick={() => runSimulation(true)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold transition-all cursor-pointer shadow-lg shadow-indigo-950/20"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                RE-RUN
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Memory Display Render canvas right below the top bar */}
        {simFrames.length > 0 && activeFrame ? (
          <MemoryVisualizer program={programForVisualizer} frame={activeFrame} />
        ) : (
          <div className="h-64 rounded-3xl border border-neutral-900 bg-neutral-900/10 border-dashed flex flex-col items-center justify-center text-center gap-3 p-8 text-neutral-500">
            <Cpu className="w-10 h-10 text-neutral-700" />
            <span className="text-xs">Preparing sandbox simulation...</span>
          </div>
        )}

        {/* Controls & Explanation below for easy access */}
        {simFrames.length > 0 && activeFrame && (
          <div className="space-y-4">
            {/* Live Step Explanation */}
            <div className="p-4 rounded-2xl bg-neutral-900/30 border border-neutral-900 flex items-start gap-3">
              <Flame className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-400">
                  Line {activeFrame.lineNum} Execution
                </span>
                <p className="text-xs text-neutral-300 leading-relaxed">{activeFrame.explanation}</p>
              </div>
            </div>

            {/* Auto-Play & Speed Playback Controls */}
            <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-900 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                {/* Transport Controls */}
                <div className="flex items-center gap-1.5 bg-neutral-950 p-1.5 rounded-xl border border-neutral-850">
                  <button
                    onClick={handleRestart}
                    title="Restart Dry Run"
                    className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveFrameIdx((prev) => Math.max(0, prev - 1));
                    }}
                    disabled={activeFrameIdx === 0}
                    title="Previous Step"
                    className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleTogglePlay}
                    className={`px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 text-xs tracking-wide transition-all cursor-pointer ${
                      isPlaying
                        ? "bg-amber-500/15 text-amber-400 border border-amber-500/30 hover:bg-amber-500/25"
                        : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
                    }`}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    {isPlaying ? "PAUSE" : "AUTO PLAY"}
                  </button>
                  <button
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveFrameIdx((prev) => Math.min(simFrames.length - 1, prev + 1));
                    }}
                    disabled={activeFrameIdx === simFrames.length - 1}
                    title="Next Step"
                    className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Speed Controls */}
                <div className="flex flex-wrap items-center gap-3 bg-neutral-950 px-3.5 py-2 rounded-xl border border-neutral-850 text-xs font-mono">
                  <span className="text-neutral-500">Speed:</span>
                  <input
                    type="range"
                    min="200"
                    max="3000"
                    step="100"
                    value={speed}
                    onChange={(e) => setSpeed(parseInt(e.target.value, 10))}
                    className="w-24 accent-indigo-400 h-1 rounded bg-neutral-800 cursor-pointer"
                  />
                  <span className="text-neutral-200 font-semibold w-10 text-right">{(speed / 1000).toFixed(1)}s</span>
                  <div className="flex items-center gap-1 border-l border-neutral-800 pl-2">
                    {[
                      { label: "Fast", val: 300 },
                      { label: "1x", val: 1100 },
                      { label: "Slow", val: 2200 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => setSpeed(preset.val)}
                        className={`px-2 py-1 rounded-lg text-[10px] cursor-pointer border transition-colors ${
                          speed === preset.val
                            ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-300 font-bold"
                            : "bg-neutral-900 border-neutral-800 text-neutral-500 hover:text-neutral-300"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Scrubber */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500">
                  <span>Auto Dry-Run Timeline</span>
                  <span className="text-neutral-300 font-bold">
                    Step {activeFrameIdx + 1} of {simFrames.length}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={simFrames.length - 1}
                  value={activeFrameIdx}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setActiveFrameIdx(parseInt(e.target.value, 10));
                  }}
                  className="w-full accent-indigo-400 h-1.5 rounded-lg bg-neutral-950 border border-neutral-850 cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
