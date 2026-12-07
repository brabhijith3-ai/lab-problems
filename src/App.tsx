import React, { useState, useEffect, useMemo } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import CodeVisualizer from "./components/CodeVisualizer";
import MemoryVisualizer from "./components/MemoryVisualizer";
import FlowchartVisualizer from "./components/FlowchartVisualizer";
import QuizView from "./components/QuizView";
import FlashcardsView from "./components/FlashcardsView";
import VivaView from "./components/VivaView";
import ComparisonView from "./components/ComparisonView";
import NotesView from "./components/NotesView";
import ProgressTracker from "./components/ProgressTracker";
import SandboxView from "./components/SandboxView";

import { programs } from "./programsData";
import { generateSimulationFrames, SimulationFrame } from "./simulationEngine";
import { SavedNote } from "./types";
import { 
  Play, 
  Pause,
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Terminal, 
  Cpu, 
  GitCommit, 
  HelpCircle, 
  GraduationCap, 
  BookOpen, 
  ArrowLeft,
  Flame,
  X
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "sandbox" | "comparison" | "notes" | "progress" | "lab">("dashboard");
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  
  // Persistent metrics
  const [completedProgramIds, setCompletedProgramIds] = useState<string[]>([]);
  const [quizScores, setQuizScores] = useState<Record<string, number>>({});
  const [savedNotes, setSavedNotes] = useState<SavedNote[]>([]);
  const [totalStudyTime, setTotalStudyTime] = useState(0);

  // Simulation runner states
  const [simulationFrames, setSimulationFrames] = useState<SimulationFrame[]>([]);
  const [currentFrameIdx, setCurrentFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1200);
  const [activeLabSubTab, setActiveLabSubTab] = useState<"code" | "memory" | "flowchart" | "quiz" | "viva" | "flashcards">("code");
  const [examMode, setExamMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobileExplanationOpen, setIsMobileExplanationOpen] = useState(false);

  // 1. Initial LocalStorage loader
  useEffect(() => {
    const loadedCompletions = localStorage.getItem("ada_completions");
    if (loadedCompletions) setCompletedProgramIds(JSON.parse(loadedCompletions));

    const loadedScores = localStorage.getItem("ada_quiz_scores");
    if (loadedScores) setQuizScores(JSON.parse(loadedScores));

    const loadedNotes = localStorage.getItem("ada_notes");
    if (loadedNotes) setSavedNotes(JSON.parse(loadedNotes));

    const loadedTime = localStorage.getItem("ada_study_time");
    if (loadedTime) setTotalStudyTime(parseInt(loadedTime));
  }, []);

  // Study timer incrementer
  useEffect(() => {
    const interval = setInterval(() => {
      setTotalStudyTime((prev) => {
        const next = prev + 1;
        localStorage.setItem("ada_study_time", next.toString());
        return next;
      });
    }, 60000); // every minute

    return () => clearInterval(interval);
  }, []);

  const selectedProgram = useMemo(() => {
    return programs.find((p) => p.id === selectedProgramId) || null;
  }, [selectedProgramId]);

  // Auto-advance dry-run frames while playing
  useEffect(() => {
    const isDryRunTab = activeLabSubTab === "code" || activeLabSubTab === "memory" || activeLabSubTab === "flowchart";
    if (activeTab !== "lab" || !isDryRunTab || !isPlaying || examMode || simulationFrames.length <= 1) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentFrameIdx((prev) => {
        if (prev >= simulationFrames.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speed);

    return () => clearInterval(timer);
  }, [activeTab, activeLabSubTab, isPlaying, examMode, speed, simulationFrames.length]);

  // Load simulator frame array on selecting a program
  const handleLaunchLab = (programId: string) => {
    const targetProg = programs.find((p) => p.id === programId);
    if (!targetProg) return;

    setSelectedProgramId(programId);
    const frames = generateSimulationFrames(programId, targetProg.defaultInput);
    setSimulationFrames(frames);
    setCurrentFrameIdx(0);
    setActiveLabSubTab("code");
    setExamMode(false);
    setIsPlaying(true);
    setActiveTab("lab");
  };

  const handleQuizComplete = (score: number) => {
    if (!selectedProgramId) return;
    const nextScores = { ...quizScores, [selectedProgramId]: score };
    setQuizScores(nextScores);
    localStorage.setItem("ada_quiz_scores", JSON.stringify(nextScores));

    if (score >= 80 && !completedProgramIds.includes(selectedProgramId)) {
      const nextCompletions = [...completedProgramIds, selectedProgramId];
      setCompletedProgramIds(nextCompletions);
      localStorage.setItem("ada_completions", JSON.stringify(nextCompletions));
    }
  };

  const handleSaveNote = (note: SavedNote) => {
    const nextNotes = [note, ...savedNotes.filter((n) => n.id !== note.id)];
    setSavedNotes(nextNotes);
    localStorage.setItem("ada_notes", JSON.stringify(nextNotes));
  };

  const handleDeleteNote = (id: string) => {
    const nextNotes = savedNotes.filter((n) => n.id !== id);
    setSavedNotes(nextNotes);
    localStorage.setItem("ada_notes", JSON.stringify(nextNotes));
  };

  const activeFrame = simulationFrames[currentFrameIdx] || simulationFrames[0];

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentTab={activeTab === "lab" ? "programs" : activeTab === "sandbox" ? "practice" : activeTab} 
        setCurrentTab={(tab) => {
          if (tab === "programs") {
            setActiveTab("lab");
            if (!selectedProgramId) {
              setSelectedProgramId(programs[0].id);
              handleLaunchLab(programs[0].id);
            }
          } else if (tab === "practice") {
            setActiveTab("sandbox");
          } else {
            setActiveTab(tab as any);
          }
        }} 
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* Main Content Layout area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Dynamic Page Router */}
        {activeTab === "dashboard" && (
          <Dashboard 
            programs={programs} 
            completedProgramIds={completedProgramIds} 
            onSelectProgram={handleLaunchLab} 
            totalStudyTime={totalStudyTime}
            quizScores={quizScores}
          />
        )}

        {activeTab === "sandbox" && (
          <SandboxView programs={programs} />
        )}

        {activeTab === "comparison" && (
          <ComparisonView />
        )}

        {activeTab === "notes" && (
          <NotesView 
            notes={savedNotes} 
            onSaveNote={handleSaveNote} 
            onDeleteNote={handleDeleteNote} 
          />
        )}

        {activeTab === "progress" && (
          <ProgressTracker 
            programs={programs} 
            completedProgramIds={completedProgramIds} 
            quizScores={quizScores} 
            totalStudyTime={totalStudyTime} 
          />
        )}

        {activeTab === "lab" && selectedProgram && (
          <div className="flex-1 flex flex-col overflow-hidden bg-zinc-950">
            {/* Lab Simulation Workspace Header bar */}
            <div className="h-16 border-b border-white/5 px-6 flex items-center justify-between bg-zinc-950 shrink-0">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className="p-2 rounded-xl bg-zinc-900 border border-white/5 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h1 className="text-sm font-bold font-sans text-zinc-100 leading-none">
                    {selectedProgram.name}
                  </h1>
                  <p className="text-[10px] text-zinc-500 font-sans mt-1">
                    {selectedProgram.syllabusRef} • Visual Dry-Run Module
                  </p>
                </div>
              </div>

              {/* Learning section subtabs inside active lab */}
              <div className="flex bg-zinc-900 p-1 rounded-xl border border-white/5 font-mono text-xs">
                <button
                  onClick={() => setActiveLabSubTab("code")}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeLabSubTab === "code" 
                      ? "bg-zinc-800 text-white border border-white/5" 
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  Code Viewer
                </button>
                <button
                  onClick={() => setActiveLabSubTab("memory")}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeLabSubTab === "memory" 
                      ? "bg-zinc-800 text-white border border-white/5" 
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  Visual Registers
                </button>
                <button
                  onClick={() => setActiveLabSubTab("flowchart")}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeLabSubTab === "flowchart" 
                      ? "bg-zinc-800 text-white border border-white/5" 
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <GitCommit className="w-3.5 h-3.5" />
                  Flowchart
                </button>
                <button
                  onClick={() => setActiveLabSubTab("quiz")}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeLabSubTab === "quiz" 
                      ? "bg-zinc-800 text-white border border-white/5" 
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  Quiz
                </button>
                <button
                  onClick={() => setActiveLabSubTab("viva")}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeLabSubTab === "viva" 
                      ? "bg-zinc-800 text-white border border-white/5" 
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  viva
                </button>
                <button
                  onClick={() => setActiveLabSubTab("flashcards")}
                  className={`px-3.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeLabSubTab === "flashcards" 
                      ? "bg-zinc-800 text-white border border-white/5" 
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  cards
                </button>
              </div>
            </div>

            {/* Split layout: SubTab content side vs Dynamic Registers / State */}
            <div className={`flex-1 overflow-y-auto p-6 scrollbar-thin ${activeLabSubTab !== "code" ? "pb-24 xl:pb-6" : ""}`}>
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start max-w-7xl mx-auto">
                
                {/* Visualizer content selector (Col-7 / Col-12 depending on full tab views) */}
                <div className={`${activeLabSubTab === "code" ? "xl:col-span-12" : "xl:col-span-6"} space-y-6`}>
                  {activeLabSubTab === "code" && (
                    <CodeVisualizer 
                      program={selectedProgram}
                      frames={simulationFrames}
                      currentFrameIdx={currentFrameIdx}
                      setCurrentFrameIdx={setCurrentFrameIdx}
                      examMode={examMode}
                      setExamMode={setExamMode}
                      isPlaying={isPlaying}
                      setIsPlaying={setIsPlaying}
                      speed={speed}
                      setSpeed={setSpeed}
                    />
                  )}

                  {activeLabSubTab === "memory" && activeFrame && (
                    <MemoryVisualizer 
                      program={selectedProgram}
                      frame={activeFrame}
                    />
                  )}

                  {activeLabSubTab === "flowchart" && (
                    <FlowchartVisualizer 
                      program={selectedProgram}
                      currentLineNum={activeFrame?.lineNum || 1}
                      onSnapToLine={(lineNum) => {
                        const frameIdx = simulationFrames.findIndex(f => f.lineNum === lineNum);
                        if (frameIdx !== -1) {
                          setCurrentFrameIdx(frameIdx);
                        }
                      }}
                    />
                  )}

                  {activeLabSubTab === "quiz" && (
                    <QuizView 
                      program={selectedProgram}
                      onQuizComplete={handleQuizComplete}
                    />
                  )}

                  {activeLabSubTab === "viva" && (
                    <VivaView program={selectedProgram} />
                  )}

                  {activeLabSubTab === "flashcards" && (
                    <FlashcardsView program={selectedProgram} />
                  )}
                </div>

                {/* Constant Floating execution panel on non-code screens (Col-6) - hidden on mobile, shown on desktop (xl+) */}
                {activeLabSubTab !== "code" && (
                  <div className="hidden xl:block xl:col-span-6 space-y-6">
                    <div className="p-4 rounded-3xl bg-neutral-900/30 border border-neutral-900/80 font-mono text-xs space-y-3 shadow-sm">
                      <div className="flex justify-between items-center text-[10px] text-neutral-500 uppercase">
                        <span>Dry Run Controls</span>
                        <span>Current Frame: {currentFrameIdx + 1}/{simulationFrames.length}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          onClick={() => {
                            setCurrentFrameIdx(0);
                            setIsPlaying(true);
                          }}
                          className="px-3 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border border-neutral-850 text-[11px] cursor-pointer"
                        >
                          Restart
                        </button>
                        <button
                          onClick={() => {
                            setIsPlaying(false);
                            setCurrentFrameIdx(prev => Math.max(0, prev - 1));
                          }}
                          disabled={currentFrameIdx === 0}
                          className="px-3 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border border-neutral-850 text-[11px] disabled:opacity-30 cursor-pointer"
                        >
                          Step Back
                        </button>
                        <button
                          onClick={() => {
                            if (!isPlaying && currentFrameIdx >= simulationFrames.length - 1) {
                              setCurrentFrameIdx(0);
                              setIsPlaying(true);
                            } else {
                              setIsPlaying(prev => !prev);
                            }
                          }}
                          className={`px-3.5 py-2 rounded-xl font-bold text-[11px] flex items-center gap-1.5 cursor-pointer transition-all ${
                            isPlaying
                              ? "bg-amber-500/15 text-amber-400 border border-amber-500/30 hover:bg-amber-500/25"
                              : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
                          }`}
                        >
                          {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                          {isPlaying ? "Pause" : "Auto Play"}
                        </button>
                        <button
                          onClick={() => {
                            setIsPlaying(false);
                            setCurrentFrameIdx(prev => Math.min(simulationFrames.length - 1, prev + 1));
                          }}
                          disabled={currentFrameIdx === simulationFrames.length - 1}
                          className="flex-1 px-3 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-[11px] disabled:opacity-30 cursor-pointer text-center"
                        >
                          Step Forward (Line {simulationFrames[Math.min(simulationFrames.length - 1, currentFrameIdx + 1)]?.lineNum})
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-3 pt-1">
                        <div className="flex items-center gap-2 text-[11px] text-neutral-400">
                          <span>Speed:</span>
                          <input
                            type="range"
                            min="200"
                            max="3000"
                            step="100"
                            value={speed}
                            onChange={(e) => setSpeed(parseInt(e.target.value))}
                            className="w-28 accent-indigo-400 h-1 rounded bg-neutral-800 cursor-pointer"
                          />
                          <span className="text-neutral-200 font-semibold">{(speed / 1000).toFixed(1)}s</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {[
                            { label: "Fast", val: 400 },
                            { label: "1x", val: 1200 },
                            { label: "Slow", val: 2400 }
                          ].map((preset) => (
                            <button
                              key={preset.label}
                              onClick={() => setSpeed(preset.val)}
                              className={`px-2 py-1 rounded-lg text-[10px] cursor-pointer border transition-colors ${
                                speed === preset.val
                                  ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-300 font-bold"
                                  : "bg-neutral-950 border-neutral-850 text-neutral-500 hover:text-neutral-300"
                              }`}
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Floating Line explanation context to keep visual clarity */}
                    <div className="p-5 rounded-3xl bg-neutral-900/20 border border-neutral-900 space-y-2">
                      <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">Line {activeFrame?.lineNum} Execution</span>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        {activeFrame?.explanation || "Initializing parameters setup."}
                      </p>
                    </div>
                  </div>
                )}

                {/* Mobile Execution sticky controls for non-code subtabs */}
                {activeLabSubTab !== "code" && (
                  <>
                    {/* Mobile Floating Sticky bar at the bottom */}
                    <div className="xl:hidden fixed bottom-4 inset-x-4 z-40 bg-zinc-900/95 border border-white/10 rounded-2xl p-3 flex gap-2 items-center justify-between shadow-xl backdrop-blur-md">
                      <div className="flex gap-1.5 items-center">
                        <button
                          onClick={() => {
                            setCurrentFrameIdx(0);
                            setIsPlaying(true);
                          }}
                          className="px-2.5 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border border-neutral-850 text-xs font-semibold font-mono cursor-pointer"
                          title="Restart"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setIsPlaying(false);
                            setCurrentFrameIdx(prev => Math.max(0, prev - 1));
                          }}
                          disabled={currentFrameIdx === 0}
                          className="px-2.5 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border border-neutral-850 text-xs font-semibold font-mono disabled:opacity-30 cursor-pointer"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          if (!isPlaying && currentFrameIdx >= simulationFrames.length - 1) {
                            setCurrentFrameIdx(0);
                            setIsPlaying(true);
                          } else {
                            setIsPlaying(prev => !prev);
                          }
                        }}
                        className={`px-3 py-2 rounded-xl font-bold text-xs font-mono flex items-center gap-1 cursor-pointer ${
                          isPlaying
                            ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                            : "bg-zinc-100 text-zinc-900"
                        }`}
                      >
                        {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                        <span>{isPlaying ? "Pause" : "Play"}</span>
                      </button>

                      <button
                        onClick={() => setIsMobileExplanationOpen(true)}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-800 text-amber-400 hover:text-amber-300 font-bold text-xs font-mono border border-amber-500/20"
                      >
                        <Flame className="w-3.5 h-3.5 animate-pulse" />
                        <span>Insight</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsPlaying(false);
                          setCurrentFrameIdx(prev => Math.min(simulationFrames.length - 1, prev + 1));
                        }}
                        disabled={currentFrameIdx === simulationFrames.length - 1}
                        className="px-2.5 py-2 rounded-xl bg-zinc-100 text-zinc-900 font-bold text-xs font-mono text-center disabled:opacity-30 cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Mobile Explanation Sheet */}
                    {isMobileExplanationOpen && (
                      <>
                        <div 
                          onClick={() => setIsMobileExplanationOpen(false)}
                          className="xl:hidden fixed inset-0 bg-black/75 z-50 backdrop-blur-sm"
                        />
                        <div className="xl:hidden fixed inset-x-0 bottom-0 z-50 bg-zinc-950 border-t border-white/10 rounded-t-3xl shadow-2xl flex flex-col max-h-[50vh] overflow-hidden transition-all duration-300">
                          <div 
                            onClick={() => setIsMobileExplanationOpen(false)}
                            className="h-12 flex items-center justify-between px-6 border-b border-white/5 shrink-0 cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
                              <span className="text-xs font-mono font-bold uppercase text-zinc-300">Execution Info</span>
                            </div>
                            <button 
                              onClick={() => setIsMobileExplanationOpen(false)}
                              className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="p-6 overflow-y-auto scrollbar-thin flex-1 pb-10 space-y-4">
                            <div className="flex justify-between items-center text-[10px] text-zinc-500 uppercase font-mono">
                              <span>Dry Run Status</span>
                              <span>Frame: {currentFrameIdx + 1}/{simulationFrames.length}</span>
                            </div>
                            <div className="p-4 rounded-xl bg-zinc-900 border border-white/5 space-y-2">
                              <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">Line {activeFrame?.lineNum} Details</span>
                              <p className="text-xs text-zinc-200 leading-relaxed font-normal">
                                {activeFrame?.explanation || "Initializing parameters setup."}
                              </p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
