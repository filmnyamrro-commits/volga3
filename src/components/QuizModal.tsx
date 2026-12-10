import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { QuizQuestion } from '../types/game';
import { SillyCatAvatar } from './SillyCatAvatar';

interface QuizModalProps {
  quiz: QuizQuestion;
  playerName: string;
  playerSkinId: string;
  isJailBreakout?: boolean;
  canInteract?: boolean;
  onComplete: (isCorrect: boolean) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  quiz,
  playerName,
  playerSkinId,
  isJailBreakout = false,
  canInteract = true,
  onComplete,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const isAnswered = selectedIndex !== null;
  const isCorrect = selectedIndex === quiz.correctIndex;

  const handleSelect = (idx: number) => {
    if (!canInteract || isAnswered) return;
    setSelectedIndex(idx);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/45 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.78, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        className="w-full max-w-lg bg-white rounded-3xl border-4 border-violet-300 shadow-[0_24px_60px_rgba(91,33,182,0.28)] overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quiz-modal-title"
      >
        {/* Top Pastel Header */}
        <div className="bg-gradient-to-r from-purple-100 via-cyan-100 to-pink-100 px-5 py-4 border-b-2 border-purple-200 flex items-center gap-3.5">
          <div className="bg-white rounded-2xl p-1 border-2 border-purple-200 shrink-0">
            <SillyCatAvatar
              skinId={playerSkinId}
              mood={!isAnswered ? 'thinking' : isCorrect ? 'happy' : 'oops'}
              isTalking={!isAnswered}
              size="sm"
            />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-purple-700">
              Class {quiz.classLevel} Science · {quiz.category} · {playerName}
            </div>
            <h2 id="quiz-modal-title" className="font-display text-xl font-bold text-[#241645]">
              {isJailBreakout ? 'Jailbreak Science Challenge!' : 'Science Lab Challenge!'}
            </h2>
          </div>
        </div>

        {/* Question & Options */}
        <div className="p-5 space-y-4">
          <p className="text-lg font-extrabold text-[#241645] leading-snug">
            {quiz.question}
          </p>

          <div className="grid grid-cols-1 gap-2.5">
            {quiz.options.map((opt, idx) => {
              const isThisSelected = selectedIndex === idx;
              const isThisCorrect = idx === quiz.correctIndex;

              let btnStyle = canInteract
                ? 'bg-purple-50/70 hover:bg-cyan-50 border-purple-200 hover:border-cyan-400 text-[#241645]'
                : 'bg-purple-50/50 border-purple-200 text-[#241645] opacity-85';
              if (isAnswered) {
                if (isThisCorrect) {
                  btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950';
                } else if (isThisSelected && !isThisCorrect) {
                  btnStyle = 'bg-pink-100 border-pink-500 text-pink-950';
                } else {
                  btnStyle = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                }
              }

              return (
                <motion.button
                  key={idx}
                  type="button"
                  disabled={!canInteract || isAnswered}
                  onClick={() => handleSelect(idx)}
                  whileTap={canInteract && !isAnswered ? { scale: 0.98 } : undefined}
                  animate={
                    isAnswered && isThisSelected && !isThisCorrect
                      ? { x: [0, -8, 8, -6, 6, 0] }
                      : isAnswered && isThisCorrect
                      ? { scale: [1, 1.03, 1] }
                      : undefined
                  }
                  transition={{ duration: 0.32 }}
                  className={`w-full min-h-[48px] text-left px-4 py-3 rounded-2xl border-2 font-bold text-base flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400 ${btnStyle}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-white border border-purple-200 flex items-center justify-center font-display text-sm font-bold text-purple-800 shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </span>

                  {isAnswered && isThisCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {isAnswered && isThisSelected && !isThisCorrect && (
                    <XCircle className="w-5 h-5 text-pink-600 shrink-0" />
                  )}
                </motion.button>
              );
            })}
          </div>

          {!canInteract && !isAnswered && (
            <div className="rounded-2xl bg-purple-50 border-2 border-purple-200 px-4 py-3 text-center text-sm font-extrabold text-purple-800">
              Waiting for {playerName} to answer...
            </div>
          )}

          {/* Feedback & Continue */}
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl p-4 border-2 ${
                isCorrect
                  ? 'bg-cyan-50 border-cyan-300 text-cyan-950'
                  : 'bg-yellow-50 border-amber-300 text-amber-950'
              }`}
            >
              <div className="font-display font-bold text-base flex items-center gap-1.5 mb-1">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  {isJailBreakout
                    ? isCorrect
                      ? 'JAILBREAK! +1 Star & Escape +2 Hops!'
                      : 'Still locked in Bubble Jail—keep trying!'
                    : isCorrect
                    ? 'Purr-fect! +2 Science Stars & +1 Bonus Hop!'
                    : 'Nice experiment! +1 Curiosity Star!'}
                </span>
              </div>
              <p className="text-sm font-semibold leading-snug mb-3">{quiz.funFact}</p>
              <button
                type="button"
                onClick={() => onComplete(isCorrect)}
                className="w-full min-h-[46px] rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-display font-bold text-base border-b-4 border-violet-900 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400"
              >
                {isJailBreakout
                  ? isCorrect
                    ? 'Break Out Now!'
                    : 'Back to Cell'
                  : 'Continue Experiment'}
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
