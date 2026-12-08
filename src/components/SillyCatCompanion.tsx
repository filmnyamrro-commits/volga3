import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CatMood } from '../types/game';
import { SillyCatAvatar } from './SillyCatAvatar';

interface SillyCatCompanionProps {
  skinId: string;
  mood: CatMood;
  isTalking: boolean;
  speechText: string;
  onPokeCat: () => void;
}

export const SillyCatCompanion: React.FC<SillyCatCompanionProps> = ({
  skinId,
  mood,
  isTalking,
  speechText,
  onPokeCat,
}) => {
  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl border-4 border-pink-200 shadow-[0_12px_30px_rgba(219,39,119,0.1)] p-4 flex items-center gap-3.5">
      {/* Clickable Animated SillyCat */}
      <button
        type="button"
        onClick={onPokeCat}
        title="Say hi to SillyCat!"
        aria-label="Talk to SillyCat"
        className="shrink-0 rounded-2xl bg-gradient-to-br from-purple-100 via-pink-50 to-cyan-100 p-1.5 border-2 border-purple-200 hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400"
      >
        <SillyCatAvatar skinId={skinId} mood={mood} isTalking={isTalking} size="md" />
      </button>

      {/* Cartoon Speech Bubble */}
      <div className="relative flex-1 bg-gradient-to-br from-yellow-50 to-pink-50 rounded-2xl border-2 border-yellow-300 px-3.5 py-2.5 min-h-[70px] flex flex-col justify-center">
        <div className="text-[11px] font-extrabold text-pink-700 mb-0.5 flex items-center justify-between">
          <span>SillyCat Host</span>
          {isTalking && (
            <span className="text-[10px] text-purple-700 font-bold animate-pulse">
              Meow!
            </span>
          )}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={speechText}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="text-sm font-bold text-[#241645] leading-snug"
          >
            {speechText}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};
