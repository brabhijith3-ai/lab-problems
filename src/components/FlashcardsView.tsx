import React, { useState } from "react";
import { BookOpen, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react";
import { Program } from "../types";

interface FlashcardsViewProps {
  program: Program;
}

export default function FlashcardsView({ program }: FlashcardsViewProps) {
  const { flashcards } = program;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!flashcards || !flashcards.length) {
    return (
      <div className="p-8 text-center bg-neutral-900/10 border border-neutral-900 rounded-3xl space-y-4">
        <BookOpen className="w-12 h-12 text-neutral-600 mx-auto" />
        <h4 className="text-sm font-bold text-neutral-400 font-mono uppercase">Flashcards Prepared</h4>
        <p className="text-xs text-neutral-500">Flashcards are currently being loaded into this module.</p>
      </div>
    );
  }

  const activeCard = flashcards[currentIdx];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIdx((prev) => (prev < flashcards.length - 1 ? prev + 1 : 0));
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIdx((prev) => (prev > 0 ? prev - 1 : flashcards.length - 1));
    }, 150);
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      {/* Category selector header */}
      <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
        <span>Flashcard {currentIdx + 1} of {flashcards.length}</span>
        <span className="bg-indigo-950/20 text-indigo-400 px-2.5 py-1 rounded-full border border-indigo-950 font-bold">
          {activeCard.category}
        </span>
      </div>

      {/* Card Fliping Canvas */}
      <div 
        onClick={() => setIsFlipped(!isFlipped)}
        className="relative h-64 rounded-3xl border border-neutral-900 bg-neutral-900/10 hover:border-neutral-800/80 transition-all cursor-pointer shadow-xl p-8 flex flex-col justify-between items-center text-center overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,#312e81_0%,transparent_100%)]" />

        <div className="flex-1 flex items-center justify-center">
          {isFlipped ? (
            <p className="text-sm text-indigo-200 leading-relaxed font-sans font-medium px-4">
              {activeCard.back}
            </p>
          ) : (
            <h3 className="text-lg font-bold text-white font-sans tracking-tight">
              {activeCard.front}
            </h3>
          )}
        </div>

        <div className="text-[10px] font-mono text-neutral-600 flex items-center gap-1">
          <RefreshCw className="w-3.5 h-3.5 text-neutral-500" />
          Click to Flip Card
        </div>
      </div>

      {/* Slider pagination */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={handlePrev}
          className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-850 text-neutral-400 hover:text-white border border-neutral-800 cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={handleNext}
          className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-850 text-neutral-400 hover:text-white border border-neutral-800 cursor-pointer transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
