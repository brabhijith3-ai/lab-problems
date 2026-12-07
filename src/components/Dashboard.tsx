import React, { useMemo } from "react";
import { 
  Play, 
  BookOpen, 
  TrendingUp, 
  Cpu, 
  Award, 
  Clock, 
  ArrowUpRight,
  Terminal,
  Zap,
  BookmarkCheck,
  CheckCircle2,
  Lock
} from "lucide-react";
import { Program } from "../types";

interface DashboardProps {
  programs: Program[];
  onSelectProgram: (programId: string) => void;
  completedProgramIds: string[];
  totalStudyTime: number; // in mins
  quizScores: Record<string, number>;
}

export default function Dashboard({ 
  programs, 
  onSelectProgram, 
  completedProgramIds, 
  totalStudyTime,
  quizScores 
}: DashboardProps) {

  // Calculate statistics
  const progressPercentage = useMemo(() => {
    if (!programs.length) return 0;
    return Math.round((completedProgramIds.length / programs.length) * 100);
  }, [programs, completedProgramIds]);

  const averageQuizScore = useMemo(() => {
    const scores = Object.values(quizScores);
    if (!scores.length) return 0;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  }, [quizScores]);

  // Quick start is the first uncompleted program or the first program
  const quickStartProgram = useMemo(() => {
    const uncompleted = programs.find(p => !completedProgramIds.includes(p.id));
    return uncompleted || programs[0];
  }, [programs, completedProgramIds]);

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-950 text-zinc-100 font-sans relative">
      {/* Background Subtle Gradient Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-zinc-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-zinc-400/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-10" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 relative space-y-12">
        {/* Welcome Hero Panel */}
        <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/5 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none overflow-hidden hidden md:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.2),transparent_70%)]"></div>
            <pre className="text-[8px] leading-tight font-mono text-white p-4">{"void merge(int a[], int low, int mid, int high) {\n    int i=low, j=mid+1, k=low, c[100];\n    while(i<=mid && j<=high) {\n        if(a[i]<a[j]) c[k++]=a[i++];\n        else c[k++]=a[j++];\n    }\n    while(i<=mid) c[k++]=a[i++];\n    while(j<=high) c[k++]=a[j++];\n    for(i=low;i<=high;i++) a[i]=c[i];\n}"}</pre>
          </div>
          <div className="max-w-xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800 border border-white/5 text-xs font-mono text-zinc-300 font-semibold tracking-wider uppercase">
              <Zap className="w-3.5 h-3.5 text-zinc-400" />
              Academic Workspace Enabled
            </div>
            <h2 className="text-4xl font-light tracking-tight text-zinc-100">
              Welcome back, <span className="font-semibold">Architect.</span>
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Continue where you left off. Every line of code tells a story. Dive deep into the analysis of algorithms and understand execution live. Watch variables mutate and stack frames push in real-time.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => onSelectProgram(quickStartProgram.id)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-zinc-100 text-zinc-900 text-sm font-bold hover:bg-zinc-200 transition-colors cursor-pointer shadow-lg shadow-neutral-100/10 group"
              >
                <Play className="w-4 h-4 fill-zinc-900 text-zinc-900" />
                Continue Learning
                <span className="text-zinc-500 text-xs font-mono font-medium border-l border-zinc-300 pl-2 group-hover:text-zinc-900 transition-colors">
                  {quickStartProgram.name.split("'s")[0]}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
            <div className="p-3 rounded-xl bg-zinc-800 border border-white/5 text-zinc-300 shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500 uppercase font-mono tracking-wider">Overall Progress</div>
              <div className="text-2xl font-bold font-sans tracking-tight text-zinc-100 mt-1">{progressPercentage}%</div>
              <div className="w-24 bg-zinc-800 h-1 rounded-full mt-2 overflow-hidden">
                <div className="bg-zinc-200 h-full rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }} />
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
            <div className="p-3 rounded-xl bg-zinc-800 border border-white/5 text-zinc-300 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500 uppercase font-mono tracking-wider">Completed Labs</div>
              <div className="text-2xl font-bold font-sans mt-1 text-zinc-100">{completedProgramIds.length} <span className="text-sm font-normal text-zinc-500">/ {programs.length}</span></div>
              <div className="text-[10px] text-zinc-400 mt-1 font-mono">Algorithms Mastered</div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
            <div className="p-3 rounded-xl bg-zinc-800 border border-white/5 text-zinc-300 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500 uppercase font-mono tracking-wider">Total Practice</div>
              <div className="text-2xl font-bold font-sans mt-1 text-zinc-100">{totalStudyTime} <span className="text-sm font-normal text-zinc-500">mins</span></div>
              <div className="text-[10px] text-zinc-400 mt-1 font-mono">Simulated Run Duration</div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
            <div className="p-3 rounded-xl bg-zinc-800 border border-white/5 text-zinc-300 shrink-0">
              <BookmarkCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500 uppercase font-mono tracking-wider">Avg Quiz Score</div>
              <div className="text-2xl font-bold font-sans mt-1 text-zinc-100">{averageQuizScore}%</div>
              <div className="text-[10px] text-zinc-400 mt-1 font-mono">From active assessments</div>
            </div>
          </div>
        </div>

        {/* 12 Programs Curriculum Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold font-sans tracking-tight text-zinc-100">Algorithms Curriculum</h2>
              <p className="text-xs text-zinc-500 mt-1 font-sans">Click on any module to run its interactive visual debugger workspace.</p>
            </div>
            <div className="text-xs font-mono text-zinc-400 bg-zinc-900/50 px-3 py-1.5 rounded-lg border border-white/5">
              Total Modules: {programs.length}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {programs.map((program) => {
              const isCompleted = completedProgramIds.includes(program.id);
              return (
                <div 
                  key={program.id}
                  onClick={() => onSelectProgram(program.id)}
                  className="group relative rounded-2xl bg-zinc-900/50 hover:bg-zinc-900/80 border border-white/5 hover:border-white/20 p-5 transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-0.5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 bg-zinc-800/80 px-2.5 py-1 rounded-full border border-white/5">
                        {program.tag}
                      </span>
                      {isCompleted ? (
                        <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/15">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          Mastered
                        </span>
                      ) : (
                        <span className="text-[10px] text-zinc-500 font-mono">
                          Ready to Study
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-sans font-bold text-zinc-200 group-hover:text-white transition-colors text-base flex items-center justify-between gap-1">
                        {program.name}
                        <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors shrink-0" />
                      </h3>
                      <p className="text-xs text-zinc-500 font-sans mt-2 line-clamp-2 leading-relaxed">
                        {program.problemStatement}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                    <span className="flex items-center gap-1 text-zinc-500">
                      <Terminal className="w-3.5 h-3.5" />
                      C-Program
                    </span>
                    <span className="text-zinc-300 font-semibold group-hover:text-white transition-colors">
                      {program.timeComplexity.worst}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activities and Study Guidelines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Diagnostic tips */}
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 space-y-4">
            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-zinc-400">Study Guide & Syllabus</h3>
            <div className="space-y-3.5 text-xs text-zinc-400 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-md bg-zinc-800 flex items-center justify-center font-mono text-[10px] font-bold text-zinc-300 border border-white/5 shrink-0">1</span>
                <span>Select an algorithm from the Visual Lab list or directly from this Curriculum Grid above.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-md bg-zinc-800 flex items-center justify-center font-mono text-[10px] font-bold text-zinc-300 border border-white/5 shrink-0">2</span>
                <span>Walk through execution line-by-line using <strong>Step Mode</strong> to watch the memory stack, arrays, and recursion state change dynamically.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-md bg-zinc-800 flex items-center justify-center font-mono text-[10px] font-bold text-zinc-300 border border-white/5 shrink-0">3</span>
                <span>Test your predicting abilities in <strong>Exam Mode</strong>, complete the module quiz and review flashcards for exams.</span>
              </div>
            </div>
          </div>

          {/* Quick Sandbox Link */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-zinc-300 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-zinc-400" />
                Dry Run Sandbox Mode
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Want to dry run with your own custom input parameters? Launch our sandbox playground, set your matrices or arrays, and inspect customized memory.
              </p>
            </div>
            <button
              onClick={() => onSelectProgram(programs[0].id)}
              className="w-full py-2.5 text-center rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-bold border border-white/5 transition-colors cursor-pointer"
            >
              Launch sandbox environment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
