import React from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { ScienceIcon } from './ScienceIcons';

interface HowToPlayModalProps {
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/45 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-lg bg-white rounded-3xl border-4 border-cyan-300 shadow-[0_24px_60px_rgba(8,145,178,0.25)] overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rules-title"
      >
        <div className="bg-gradient-to-r from-cyan-100 via-purple-100 to-yellow-100 px-5 py-4 border-b-2 border-cyan-200 flex items-center justify-between">
          <h2 id="rules-title" className="font-display text-2xl font-bold text-[#241645]">
            How to Play Silly Science Cat Volga
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close instructions"
            className="w-10 h-10 rounded-2xl bg-white border-2 border-cyan-200 flex items-center justify-center text-[#241645] hover:bg-cyan-50 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-3.5 text-sm font-bold text-slate-700">
          <div className="flex items-start gap-3 bg-purple-50 rounded-2xl p-3 border border-purple-200">
            <ScienceIcon id="rocket" className="w-8 h-8 shrink-0" />
            <div>
              <div className="font-display text-base text-[#241645]">1. Race to Space 50 (1 PC or Nearby PCs)</div>
              <p className="font-semibold text-xs text-slate-600 mt-0.5">
                Turn Multiplayer OFF to play 1P vs. Robo-Mittens or 2–5 players on one computer, or turn Multiplayer ON to connect nearby computers with a 4-letter Room Code!
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-cyan-50 rounded-2xl p-3 border border-cyan-200">
            <ScienceIcon id="atom" className="w-8 h-8 shrink-0" />
            <div>
              <div className="font-display text-base text-[#241645]">2. Class 1 to Class 6 Science Lessons</div>
              <p className="font-semibold text-xs text-slate-600 mt-0.5">
                Pick your grade level from Class 1 to Class 6 in Lesson Settings! Land on Quiz (?) spaces for +2 Science Stars and +1 bonus hop!
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-pink-50 rounded-2xl p-3 border border-pink-200">
            <ScienceIcon id="flask" className="w-8 h-8 shrink-0" />
            <div>
              <div className="font-display text-base text-[#241645]">3. Watch for Boosts, Spills & Mysteries</div>
              <p className="font-semibold text-xs text-slate-600 mt-0.5">
                Rockets zoom you ahead (+2 or +3), Slime Spills slide you back (-2 or -3), and Mystery Flasks trigger wacky surprises!
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-indigo-50 rounded-2xl p-3 border border-indigo-200">
            <ScienceIcon id="jail" className="w-8 h-8 shrink-0" />
            <div>
              <div className="font-display text-base text-[#241645]">4. Watch Out for Bubble Jail!</div>
              <p className="font-semibold text-xs text-slate-600 mt-0.5">
                Land on a Trap space (20 or 28) and you zip into Bubble Jail at Space 15! Break out by rolling 4+, solving a Science Quiz, or paying 2 Match Stars!
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-fuchsia-50 rounded-2xl p-3 border border-fuchsia-200">
            <ScienceIcon id="card" className="w-8 h-8 shrink-0" />
            <div>
              <div className="font-display text-base text-[#241645]">5. Play Lab Action Cards!</div>
              <p className="font-semibold text-xs text-slate-600 mt-0.5">
                Start with 1 card and draw more on Card spaces or for 3 Match Stars! Use cards before rolling to push teammates backwards (-3/-5), steal stars, swap spaces, or zap them to Bubble Jail!
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-yellow-50 rounded-2xl p-3 border border-yellow-200">
            <ScienceIcon id="trophy" className="w-8 h-8 shrink-0" />
            <div>
              <div className="font-display text-base text-[#241645]">6. Win Random Skin Drops (Common, Rare &amp; Secret!)</div>
              <p className="font-semibold text-xs text-slate-600 mt-0.5">
                Reach Space 50 first to open a Mystery Skin Capsule for a random Common, Rare, or Super Rare Secret skin! Your Science Stars and unlocked costumes save automatically!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[46px] rounded-2xl bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-display text-base font-bold border-b-4 border-purple-900 hover:brightness-105 transition-all cursor-pointer"
          >
            Got It! Back to the Lab
          </button>
        </div>
      </motion.div>
    </div>
  );
};
