import React, { useState } from "react";
import { CheckCircle2, AlertCircle, HelpCircle, Trophy, RefreshCcw } from "lucide-react";
import { Program } from "../types";

interface QuizViewProps {
  program: Program;
  onQuizComplete: (score: number) => void;
}

export default function QuizView({ program, onQuizComplete }: QuizViewProps) {
  const { quizzes } = program;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  if (!quizzes || !quizzes.length) {
    return (
      <div className="p-8 text-center bg-neutral-900/10 border border-neutral-900 rounded-3xl space-y-4">
        <HelpCircle className="w-12 h-12 text-neutral-600 mx-auto" />
        <h4 className="text-sm font-bold text-neutral-400 font-mono uppercase">Assessments Pending</h4>
        <p className="text-xs text-neutral-500">Quiz questions are currently being prepared for this module.</p>
      </div>
    );
  }

  const activeQuestion = quizzes[currentIdx];

  const handleOptionSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedAnswer(option);
  };

  const handleSubmit = () => {
    if (!selectedAnswer || isSubmitted) return;
    setIsSubmitted(true);
    if (selectedAnswer === activeQuestion.answer) {
      setScore(prev => prev + 10);
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsSubmitted(false);
    if (currentIdx < quizzes.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setQuizFinished(true);
      onQuizComplete(score);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    const passed = score >= (quizzes.length * 10) / 2;
    return (
      <div className="p-8 text-center bg-neutral-900/30 border border-neutral-900 rounded-3xl space-y-6 max-w-md mx-auto">
        <div className="mx-auto w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/15 flex items-center justify-center text-amber-400">
          <Trophy className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-white">Quiz Finished!</h3>
          <p className="text-xs text-neutral-500 leading-relaxed">
            {passed ? "Excellent! You have shown superb logical masterfulness on this subject." : "Keep studying and stepping through variables registers to solidify your concept."}
          </p>
        </div>

        <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-850 font-mono text-xs text-left grid grid-cols-2 gap-4">
          <div>
            <span className="text-[10px] text-neutral-500">TOTAL SCORE</span>
            <div className="text-lg font-bold text-indigo-400 mt-1">{score} pts</div>
          </div>
          <div>
            <span className="text-[10px] text-neutral-500">ACCURACY</span>
            <div className="text-lg font-bold text-neutral-300 mt-1">
              {Math.round((score / (quizzes.length * 10)) * 100)}%
            </div>
          </div>
        </div>

        <button
          onClick={handleRetry}
          className="w-full py-3 rounded-xl bg-neutral-900 hover:bg-neutral-850 text-neutral-200 text-xs font-bold border border-neutral-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCcw className="w-4 h-4 text-neutral-400" />
          Retake Assessment
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 rounded-3xl bg-neutral-900/20 border border-neutral-900 shadow-xl space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
          QUESTION {currentIdx + 1} OF {quizzes.length}
        </span>
        <span className="text-[10px] font-mono text-indigo-400 font-bold bg-indigo-950/20 px-2 py-0.5 rounded border border-indigo-950">
          Score: {score} pts
        </span>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-sans font-bold text-neutral-200 leading-relaxed">
          {activeQuestion.question}
        </h3>

        {/* Quiz Option Listing */}
        <div className="grid grid-cols-1 gap-2.5">
          {activeQuestion.options.map((option, idx) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === activeQuestion.answer;
            const isWrong = isSelected && !isCorrect;

            let borderClass = "border-neutral-800 hover:border-neutral-700 bg-neutral-950";
            let textClass = "text-neutral-300";

            if (isSubmitted) {
              if (isCorrect) {
                borderClass = "border-emerald-500/80 bg-emerald-950/20 shadow-md shadow-emerald-955/10";
                textClass = "text-emerald-400 font-bold";
              } else if (isWrong) {
                borderClass = "border-red-500/80 bg-red-950/20";
                textClass = "text-red-400 font-bold";
              } else {
                borderClass = "border-neutral-900 bg-neutral-950/50 opacity-40";
              }
            } else if (isSelected) {
              borderClass = "border-indigo-500 bg-indigo-950/15";
              textClass = "text-indigo-400 font-semibold";
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                disabled={isSubmitted}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border text-left text-xs font-sans transition-all duration-150 cursor-pointer ${borderClass}`}
              >
                <span className={textClass}>{option}</span>
                {isSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                {isSubmitted && isWrong && <AlertCircle className="w-4 h-4 text-red-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex gap-3 justify-end pt-4 border-t border-neutral-900/60">
        {!isSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedAnswer}
            className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 text-white font-semibold rounded-xl text-xs cursor-pointer shadow-md"
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-950 font-semibold rounded-xl text-xs cursor-pointer"
          >
            {currentIdx < quizzes.length - 1 ? "Next Question" : "View Results"}
          </button>
        )}
      </div>

      {isSubmitted && (
        <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-2 animate-fadeIn">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-400">
            <HelpCircle className="w-3.5 h-3.5" />
            EDUCATIONAL INSIGHT
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            {activeQuestion.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
