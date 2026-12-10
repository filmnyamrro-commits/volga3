import React from 'react';
import { motion } from 'motion/react';
import { MysteryOutcome } from '../types/game';
import { ScienceIcon } from './ScienceIcons';

interface EventModalProps {
  outcome: MysteryOutcome;
  playerName: string;
  canInteract?: boolean;
  onContinue: () => void;
}

export const EventModal: React.FC<EventModalProps> = ({
  outcome,
  playerName,
  canInteract = true,
  onContinue,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/45 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.72, opacity: 0, rotate: -4 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
        className="w-full max-w-md bg-white rounded-3xl border-4 border-amber-300 shadow-[0_24px_60px_rgba(217,119,6,0.22)] p-6 text-center space-y-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mystery-modal-title"
      >
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 6, -6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-br from-yellow-100 via-pink-100 to-cyan-100 border-3 border-amber-300 flex items-center justify-center shadow-inner"
        >
          <ScienceIcon id="flask" className="w-12 h-12" />
        </motion.div>

        <div>
          <div className="text-xs font-extrabold text-amber-700 mb-1">
            Mystery Lab Event · {playerName}
          </div>
          <h2 id="mystery-modal-title" className="font-display text-2xl font-bold text-[#241645]">
            {outcome.title}
          </h2>
          <p className="text-sm font-bold text-slate-700 mt-1.5 leading-relaxed">
            {outcome.description}
          </p>
        </div>

        <div className="bg-purple-50 rounded-2xl border-2 border-purple-200 px-4 py-3 text-sm font-extrabold text-purple-900">
          {outcome.catLine}
        </div>

        <button
          type="button"
          disabled={!canInteract}
          onClick={onContinue}
          className={`w-full min-h-[48px] rounded-2xl font-display text-lg font-bold border-b-4 transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
            canInteract
              ? 'bg-gradient-to-r from-amber-500 to-pink-500 text-white border-pink-800 hover:brightness-105 active:translate-y-0.5 cursor-pointer'
              : 'bg-slate-200 text-slate-500 border-slate-300 cursor-not-allowed'
          }`}
        >
          {canInteract ? 'Awesome! Continue' : `Waiting for ${playerName}...`}
        </button>
      </motion.div>
    </div>
  );
};
