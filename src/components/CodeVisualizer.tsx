import React, { useState } from "react";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Flame, 
  Award,
  Download,
  Copy,
  Terminal,
  HelpCircle,
  Eye,
  EyeOff,
  X,
  ChevronUp
} from "lucide-react";
import { Program } from "../types";
import { SimulationFrame } from "../simulationEngine";

const highlightCCode = (line: string) => {
  if (!line) return <span>&nbsp;</span>;

  const tokenRegex = /(\/\/.*)|(".*?")|(\b\d+\b)|(\b\w+\b)|([^\s\w"]+)|(\s+)/g;
  const tokens: React.ReactNode[] = [];
  let match;
  let keyCounter = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    const [full, comment, str, num, word, op, space] = match;
    keyCounter++;

    if (comment) {
      tokens.push(
        <span key={keyCounter} className="text-emerald-400 font-normal italic">
          {comment}
        </span>
      );
    } else if (str) {
      tokens.push(
        <span key={keyCounter} className="text-teal-400 font-mono">
          {str}
        </span>
      );
    } else if (num) {
      tokens.push(
        <span key={keyCounter} className="text-amber-300 font-mono">
          {num}
        </span>
      );
    } else if (word) {
      const keywordsTypes = ["int", "void", "char", "float", "double", "struct"];
      const keywordsControl = ["return", "break", "continue"];
      const keywordsLoop = ["while", "if", "for", "else", "printf", "scanf", "const"];

      if (keywordsTypes.includes(word)) {
        tokens.push(
          <span key={keyCounter} className="text-indigo-400 font-semibold">
            {word}
          </span>
        );
      } else if (keywordsControl.includes(word)) {
        tokens.push(
          <span key={keyCounter} className="text-rose-400 font-bold">
            {word}
          </span>
        );
      } else if (keywordsLoop.includes(word)) {
        tokens.push(
          <span key={keyCounter} className="text-amber-400 font-medium">
            {word}
          </span>
        );
      } else {
        const remaining = line.substring(tokenRegex.lastIndex).trim();
        if (remaining.startsWith("(")) {
          tokens.push(
            <span key={keyCounter} className="text-sky-300 font-medium">
              {word}
            </span>
          );
        } else {
          tokens.push(<span key={keyCounter}>{word}</span>);
        }
      }
    } else if (op) {
      tokens.push(
        <span key={keyCounter} className="text-zinc-400">
          {op}
        </span>
      );
    } else if (space) {
      tokens.push(<span key={keyCounter}>{space}</span>);
    }
  }

  if (tokens.length === 0) {
    return <span>{line}</span>;
  }

  return <>{tokens}</>;
};

interface CodeVisualizerProps {
  program: Program;
  frames: SimulationFrame[];
  currentFrameIdx: number;
  setCurrentFrameIdx: (idx: number | ((prev: number) => number)) => void;
  examMode: boolean;
  setExamMode: (val: boolean) => void;
  isPlaying: boolean;
  setIsPlaying: (val: boolean | ((prev: boolean) => boolean)) => void;
  speed: number;
  setSpeed: (val: number) => void;
}

export default function CodeVisualizer({
  program,
  frames,
  currentFrameIdx,
  setCurrentFrameIdx,
  examMode,
  setExamMode,
  isPlaying,
  setIsPlaying,
  speed,
  setSpeed
}: CodeVisualizerProps) {
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [prediction, setPrediction] = useState("");
  const [predictionFeedback, setPredictionFeedback] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const activeFrame = frames[currentFrameIdx] || frames[0];

  const handleNext = () => {
    if (currentFrameIdx < frames.length - 1) {
      setCurrentFrameIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentFrameIdx > 0) {
      setCurrentFrameIdx(prev => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentFrameIdx(0);
    setIsPlaying(true);
    setPredictionFeedback(null);
  };

  const handleTogglePlay = () => {
    if (!isPlaying && currentFrameIdx >= frames.length - 1) {
      setCurrentFrameIdx(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(prev => !prev);
    }
  };

  const currentLineDetail = program.lines.find(
    (l) => l.lineNum === activeFrame?.lineNum
  ) || program.lines[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(program.originalCCode);
    alert("C Source Code copied to clipboard!");
  };

  const handleDownloadCode = () => {
    const blob = new Blob([program.originalCCode], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${program.id}.c`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePredictLine = () => {
    if (currentFrameIdx >= frames.length - 1) return;
    const nextFrame = frames[currentFrameIdx + 1];
    const userPredictionNum = parseInt(prediction.trim());

    if (userPredictionNum === nextFrame.lineNum) {
      setPredictionFeedback("Correct! You predicted the exact next logical execution line.");
      setScore(prev => prev + 10);
    } else {
      setPredictionFeedback(`Incorrect. The program actually branched to line ${nextFrame.lineNum}.`);
    }
    setAnsweredCount(prev => prev + 1);
    setPrediction("");
  };

  const renderInspectorContent = () => {
    if (examMode) {
      return (
        <div className="space-y-6 flex flex-col justify-center h-full max-w-sm mx-auto text-center font-sans">
          <div className="mx-auto w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/10 flex items-center justify-center text-purple-400">
            <Award className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-md font-bold text-zinc-200">Exam Mode Evaluation</h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-normal">
              Explanations are disabled. Use the code and current variables state to predict what line executes next!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 bg-zinc-900 p-4 rounded-2xl border border-white/5 text-left font-mono text-xs">
            <div>
              <span className="text-[10px] text-zinc-500 font-mono">SCORE</span>
              <div className="text-lg font-bold text-purple-300 font-sans">{score} pts</div>
            </div>
            <div>
              <span className="text-[10px] text-zinc-500 font-mono">ANSWERED</span>
              <div className="text-lg font-bold text-zinc-300 font-sans">{answeredCount} trials</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-950 border border-white/5 space-y-3 text-left">
            <label className="text-[10px] font-mono text-zinc-400">PREDICT NEXT EXECUTING LINE NUMBER:</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="e.g. 5"
                value={prediction}
                onChange={(e) => setPrediction(e.target.value)}
                className="flex-1 bg-zinc-900 border border-white/5 rounded-xl px-3 py-2 text-sm text-zinc-200 outline-none focus:border-purple-500 font-mono"
              />
              <button
                onClick={handlePredictLine}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl text-xs cursor-pointer"
              >
                Submit
              </button>
            </div>
            {predictionFeedback && (
              <p className="text-[11px] font-mono font-medium text-purple-400 pt-1">
                {predictionFeedback}
              </p>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="p-4 rounded-2xl bg-zinc-900 border border-white/5 space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-300 font-mono font-bold tracking-wide uppercase">
            <Flame className="w-3.5 h-3.5 animate-pulse text-zinc-400" />
            Live Line Insight • Line {activeFrame?.lineNum}
          </div>
          <h4 className="text-xs font-mono font-bold text-zinc-100 bg-zinc-950 p-2.5 rounded-lg border border-white/5 truncate">
            {currentLineDetail?.code || "Executing line logic..."}
          </h4>
          <p className="text-xs text-zinc-300 leading-relaxed font-normal">
            {activeFrame?.explanation || currentLineDetail?.english}
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono font-bold tracking-wider text-zinc-500 uppercase">1. Plain English</span>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {currentLineDetail?.english || "Prepares iteration state."}
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] font-mono font-bold tracking-wider text-zinc-500 uppercase">2. Deep Technical Details</span>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
              {currentLineDetail?.technical || "Performs dynamic allocation check."}
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] font-mono font-bold tracking-wider text-zinc-500 uppercase">3. Functional Purpose</span>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
              {currentLineDetail?.purpose || "Establishes algorithm invariants."}
            </p>
          </div>

          <div className="space-y-1.5 bg-red-950/20 border border-red-900/30 p-3.5 rounded-2xl">
            <span className="text-[10px] font-mono font-bold tracking-wider text-red-400 uppercase">4. Deletion Impact Warning</span>
            <p className="text-xs text-red-300/80 leading-relaxed font-normal mt-1">
              {currentLineDetail?.removedEffect || "Critical compilation or logical infinite loop error."}
            </p>
          </div>

          <div className="space-y-1.5 bg-amber-950/20 border border-amber-900/30 p-3.5 rounded-2xl">
            <span className="text-[10px] font-mono font-bold tracking-wider text-amber-400 uppercase">5. Common Beginner Pitfall</span>
            <p className="text-xs text-amber-300/80 leading-relaxed font-normal mt-1">
              {currentLineDetail?.mistake || "Be careful of off-by-one indexing traps!"}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-white/5 grid grid-cols-2 gap-4 text-[10px] font-mono text-zinc-500">
          <div>
            <span>RECURSION STATE</span>
            <div className="text-xs text-zinc-300 font-semibold mt-1 truncate font-mono">
              {activeFrame?.recursionStack?.at(-1) || "main()"}
            </div>
          </div>
          <div>
            <span>TIME COMPLEXITY</span>
            <div className="text-xs text-zinc-300 font-semibold mt-1 font-mono">
              {program.timeComplexity.worst}
            </div>
          </div>
        </div>

        {/* Variables Register for Completeness */}
        {activeFrame?.variables && (
          <div className="pt-4 border-t border-white/5 space-y-2">
            <span className="text-[10px] text-zinc-500 font-mono uppercase font-bold tracking-wider">VARIABLES STATE</span>
            <div className="flex flex-wrap gap-2">
              {Object.entries(activeFrame.variables).map(([key, value]) => (
                <div key={key} className="px-2.5 py-1 rounded-lg bg-zinc-950 border border-white/5 flex items-center gap-1.5 text-xs font-mono">
                  <span className="text-zinc-500">{key}:</span>
                  <span className="text-indigo-400 font-bold">{typeof value === "object" ? JSON.stringify(value) : value.toString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 border border-white/5 rounded-3xl overflow-hidden shadow-xl">
      {/* Code Viewer Control Header */}
      <div className="h-14 bg-zinc-900 border-b border-white/5 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Terminal className="w-4 h-4 text-zinc-300" />
          <span className="font-mono text-xs font-bold text-neutral-300">
            C Execution Console • {program.name}
          </span>
        </div>

        {/* Option toggles */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const nextExamMode = !examMode;
              setExamMode(nextExamMode);
              if (nextExamMode) setIsPlaying(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
              examMode 
                ? "bg-purple-900/40 text-purple-300 border border-purple-800" 
                : "bg-zinc-950 hover:bg-zinc-900 text-zinc-400 border border-white/5"
            }`}
          >
            {examMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {examMode ? "Exit Exam Mode" : "Exam Mode"}
          </button>

          <button
            onClick={handleCopyCode}
            title="Copy Code"
            className="p-2 rounded-lg bg-zinc-950 text-zinc-400 hover:text-zinc-200 border border-white/5 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleDownloadCode}
            title="Download .c File"
            className="p-2 rounded-lg bg-zinc-950 text-zinc-400 hover:text-zinc-200 border border-white/5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Code split layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden relative">
        {/* Code Lines listing (Col-7) */}
        <div className="lg:col-span-7 flex flex-col justify-between border-r border-white/5 overflow-y-auto p-4 pb-20 lg:pb-4 scrollbar-thin">
          <div className="space-y-1 font-mono text-xs select-none relative">
            {program.originalCCode.split("\n").map((codeLine, idx) => {
              const lineIndex = idx + 1;
              const isCurrent = activeFrame?.lineNum === lineIndex;
              
              return (
                <div 
                  key={idx}
                  onClick={() => {
                    const frameIdx = frames.findIndex(f => f.lineNum === lineIndex);
                    if (frameIdx !== -1) {
                      setCurrentFrameIdx(frameIdx);
                      setIsPlaying(false);
                    }
                  }}
                  className={`flex items-start rounded py-1.5 px-2.5 transition-all duration-150 cursor-pointer ${
                    isCurrent 
                      ? "bg-zinc-800/80 border-l-2 border-zinc-100 font-semibold" 
                      : "hover:bg-zinc-900/40 text-zinc-500 hover:text-zinc-200"
                  }`}
                  title="Click to jump to this line's execution"
                >
                  <span className="w-8 shrink-0 text-zinc-600 text-right pr-3 font-mono">
                    {lineIndex}
                  </span>
                  <pre className={`whitespace-pre-wrap overflow-hidden leading-relaxed font-mono ${
                    isCurrent ? "text-white" : "text-zinc-300/90"
                  }`}>
                    {highlightCCode(codeLine)}
                  </pre>
                  {isCurrent && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-zinc-300 animate-ping shrink-0 self-center" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Core Navigation controls for debugging */}
          <div className="mt-6 p-4 rounded-2xl bg-zinc-900/50 border border-white/5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 bg-zinc-950 p-1.5 rounded-xl border border-white/5">
                <button
                  onClick={handleRestart}
                  title="Restart Execution"
                  className="p-2.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={handlePrev}
                  disabled={currentFrameIdx === 0}
                  className="p-2.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleTogglePlay}
                  className={`p-2.5 px-4 rounded-xl font-bold flex items-center gap-1 text-xs tracking-wide transition-all cursor-pointer ${
                    isPlaying 
                      ? "bg-amber-500/10 text-amber-400 hover:bg-amber-500/20" 
                      : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 shadow-md shadow-zinc-950/20"
                  }`}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  {isPlaying ? "PAUSE" : "AUTO PLAY"}
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentFrameIdx === frames.length - 1}
                  className="p-2.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Speed Slider control */}
              <div className="flex items-center gap-3 text-xs bg-zinc-950 px-3.5 py-2.5 rounded-xl border border-white/5 shrink-0">
                <span className="text-neutral-500 font-mono">Speed:</span>
                <input
                  type="range"
                  min="200"
                  max="3000"
                  step="100"
                  value={speed}
                  onChange={(e) => setSpeed(parseInt(e.target.value))}
                  className="w-24 accent-zinc-100 h-1 rounded bg-zinc-800 cursor-pointer"
                />
                <span className="text-zinc-300 font-mono font-semibold">{(speed / 1000).toFixed(1)}s</span>
              </div>
            </div>

            {/* Timelines Scrubber slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                <span>Start Frame</span>
                <span>Frame {currentFrameIdx + 1} of {frames.length}</span>
                <span>End Solver</span>
              </div>
              <input
                type="range"
                min="0"
                max={frames.length - 1}
                value={currentFrameIdx}
                onChange={(e) => {
                  setCurrentFrameIdx(parseInt(e.target.value));
                  setIsPlaying(false);
                }}
                className="w-full accent-zinc-100 h-1.5 rounded-lg bg-zinc-950 border border-white/5"
              />
            </div>
          </div>
        </div>

        {/* Learning Inspector Panel (Col-5) - Hidden on mobile, shown on desktop */}
        <div className="hidden lg:flex lg:col-span-5 bg-zinc-900/40 flex-col justify-between overflow-y-auto p-5 scrollbar-thin border-l border-white/5">
          {renderInspectorContent()}
        </div>
      </div>

      {/* Mobile Sticky Live Insight Drawer Toggle Button */}
      <div className="lg:hidden fixed bottom-4 right-4 z-40">
        <button
          onClick={() => setIsDrawerOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-zinc-100 text-zinc-900 hover:bg-zinc-200 transition-all shadow-xl font-bold text-xs cursor-pointer border border-white/10 animate-bounce"
        >
          <Flame className="w-4 h-4 text-amber-500 animate-pulse fill-amber-500" />
          <span>Live Insight & Vars</span>
        </button>
      </div>

      {/* Mobile Drawer Slide-up Sheet */}
      {isDrawerOpen && (
        <>
          <div 
            onClick={() => setIsDrawerOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/75 z-50 backdrop-blur-sm"
          />
          <div className="lg:hidden fixed inset-x-0 bottom-0 z-50 bg-zinc-950 border-t border-white/10 rounded-t-3xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden transition-all duration-300">
            <div 
              onClick={() => setIsDrawerOpen(false)}
              className="h-12 flex items-center justify-between px-6 border-b border-white/5 shrink-0 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
                <span className="text-xs font-mono font-bold uppercase text-zinc-300">Live Workspace Inspector</span>
              </div>
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto scrollbar-thin flex-1 pb-10">
              {renderInspectorContent()}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
