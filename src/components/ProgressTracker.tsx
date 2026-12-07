import React, { useMemo } from "react";
import { Award, CheckCircle2, Trophy, Clock, Star, HelpCircle } from "lucide-react";
import { Program } from "../types";

interface ProgressTrackerProps {
  programs: Program[];
  completedProgramIds: string[];
  quizScores: Record<string, number>;
  totalStudyTime: number; // in mins
}

export default function ProgressTracker({ 
  programs, 
  completedProgramIds, 
  quizScores,
  totalStudyTime 
}: ProgressTrackerProps) {

  // Dynamic achievement unlocks
  const achievements = useMemo(() => {
    const list = [
      { id: "first_step", title: "First Cycle", desc: "Launches visual lab simulator for the first time.", unlocked: totalStudyTime > 0 },
      { id: "trio_master", title: "MST Specialist", desc: "Mastered both Prim's and Kruskal's MST algorithms.", unlocked: completedProgramIds.includes("kruskal") && completedProgramIds.includes("prim") },
      { id: "dp_solver", title: "DP Architect", desc: "Successfully computed optimal state matrices for 0/1 Knapsack.", unlocked: completedProgramIds.includes("knapsack01") },
      { id: "academic_champ", title: "A+ Student", desc: "Achieved an accuracy of 90%+ in any active module quiz.", unlocked: Object.values(quizScores).some(score => score >= 90) },
      { id: "full_cycle", title: "Grandmaster", desc: "Completed the core curriculums of all 12 algorithms.", unlocked: completedProgramIds.length >= programs.length }
    ];
    return list;
  }, [completedProgramIds, quizScores, totalStudyTime, programs.length]);

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-950 text-zinc-100 font-sans">
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-10">
        
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-white tracking-tight">Academic Progress Metrics</h1>
          <p className="text-xs text-zinc-500">Track algorithm completions, high scores in assessments, and unlocked academic trophies.</p>
        </div>

        {/* Progress Grid Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-5 rounded-3xl bg-zinc-900/50 border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase">Labs Completed</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-bold font-sans tracking-tight text-white">
              {completedProgramIds.length} <span className="text-sm font-normal text-zinc-500">/ {programs.length}</span>
            </div>
            <p className="text-[11px] text-zinc-500 font-sans">You have mastered {completedProgramIds.length} out of {programs.length} syllabus modules.</p>
          </div>

          <div className="p-5 rounded-3xl bg-zinc-900/50 border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase">Total Study Time</span>
              <Clock className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-3xl font-bold font-sans tracking-tight text-white">
              {totalStudyTime} <span className="text-sm font-normal text-zinc-500">mins</span>
            </div>
            <p className="text-[11px] text-zinc-500 font-sans">Recorded simulator run duration at active clocks.</p>
          </div>

          <div className="p-5 rounded-3xl bg-zinc-900/50 border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase">Quiz High Scores</span>
              <Trophy className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-bold font-sans tracking-tight text-white">
              {Object.keys(quizScores).length} <span className="text-sm font-normal text-zinc-500">completed</span>
            </div>
            <p className="text-[11px] text-zinc-500 font-sans">Assessments finalized with highest recorded scores.</p>
          </div>

        </div>

        {/* Unlocked Trophies Panel */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-mono font-bold tracking-wider text-zinc-500 uppercase">Unlocked Trophies ({achievements.filter(a => a.unlocked).length})</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((ach) => (
              <div 
                key={ach.id}
                className={`p-4 rounded-2xl border flex items-start gap-4 transition-all ${
                  ach.unlocked 
                    ? "bg-zinc-900 border-white/5 text-white" 
                    : "bg-zinc-950 border-white/5 opacity-40 text-zinc-500"
                }`}
              >
                <div className={`p-2.5 rounded-xl border shrink-0 ${
                  ach.unlocked ? "bg-amber-500/10 text-amber-400 border-amber-500/10" : "bg-zinc-900 text-zinc-600 border-white/5"
                }`}>
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs">{ach.title}</h4>
                  <p className="text-[11px] text-zinc-500 font-sans mt-1 leading-normal">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
