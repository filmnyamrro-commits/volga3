import React from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Shirt, Sparkles, Trophy } from 'lucide-react';
import { CatSkin, PlayerState } from '../types/game';
import { ScienceIcon } from './ScienceIcons';
import { SillyCatAvatar } from './SillyCatAvatar';

interface VictoryModalProps {
  winner: PlayerState;
  turnCount: number;
  rewardDrop?: {
    skin: CatSkin;
    isDuplicate: boolean;
    bonusStars: number;
  } | null;
  canPlayAgain?: boolean;
  onPlayAgain: () => void;
  onOpenWardrobe: () => void;
}

const CONFETTI_PIECES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${4 + ((i * 37) % 92)}%`,
  delay: (i % 6) * 0.14,
  duration: 2.2 + (i % 4) * 0.45,
  color: ['#A855F7', '#22D3EE', '#FACC15', '#F472B6', '#38BDF8'][i % 5],
  rotate: (i * 45) % 360,
}));

export const VictoryModal: React.FC<VictoryModalProps> = ({
  winner,
  turnCount,
  rewardDrop = null,
  canPlayAgain = true,
  onPlayAgain,
  onOpenWardrobe,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/55 backdrop-blur-sm overflow-hidden">
      {/* Pastel Confetti Celebration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {CONFETTI_PIECES.map((c) => (
          <motion.div
            key={c.id}
            initial={{ y: -40, opacity: 1, rotate: c.rotate }}
            animate={{ y: '105vh', opacity: [1, 1, 0], rotate: c.rotate + 360 }}
            transition={{
              duration: c.duration,
              delay: c.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: c.left, backgroundColor: c.color }}
            className="absolute top-0 w-3.5 h-3.5 rounded-sm"
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.65, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="relative z-10 w-full max-w-md bg-white rounded-3xl border-4 border-yellow-300 shadow-[0_28px_80px_rgba(124,58,237,0.35)] p-6 text-center space-y-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="victory-modal-title"
      >
        <div className="flex items-center justify-center gap-3">
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          >
            <ScienceIcon id="trophy" className="w-16 h-16" />
          </motion.div>
          <SillyCatAvatar
            skinId={winner.skinId}
            isBot={winner.isBot}
            mood="happy"
            size="lg"
          />
        </div>

        <div>
          <div className="text-xs font-extrabold text-amber-700 flex items-center justify-center gap-1.5 mb-1">
            <Trophy className="w-4 h-4" />
            <span>Space 50 Reached!</span>
          </div>
          <h2 id="victory-modal-title" className="font-display text-3xl font-bold text-[#241645]">
            {winner.name} Wins!
          </h2>
          <p className="text-sm font-bold text-slate-700 mt-1">
            Eureka! What a purr-fect science adventure (+5 Victory Stars!)
          </p>
        </div>

        {rewardDrop && (
          <div
            className={`rounded-2xl border-2 px-3.5 py-2.5 text-xs font-extrabold flex items-center justify-center gap-2 ${
              rewardDrop.skin.rarity === 'SECRET'
                ? 'bg-gradient-to-r from-amber-50 via-pink-50 to-cyan-50 border-amber-300 text-amber-900'
                : rewardDrop.skin.rarity === 'RARE'
                ? 'bg-cyan-50 border-cyan-300 text-cyan-900'
                : 'bg-pink-50 border-pink-200 text-pink-900'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              Victory Drop: {rewardDrop.skin.name} (
              {rewardDrop.skin.rarity === 'SECRET'
                ? 'Secret · Super Rare!'
                : rewardDrop.skin.rarity === 'RARE'
                ? 'Rare'
                : 'Common'}
              ){rewardDrop.isDuplicate ? ` · +${rewardDrop.bonusStars} Bonus Stars` : ''}
            </span>
          </div>
        )}

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-2.5 bg-gradient-to-r from-purple-50 via-cyan-50 to-pink-50 rounded-2xl p-3 border-2 border-purple-200">
          <div>
            <div className="text-xs font-bold text-slate-600">Turns</div>
            <div className="font-display tabular-nums text-xl font-bold text-purple-800">
              {turnCount}
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-600">Quizzes</div>
            <div className="font-display tabular-nums text-xl font-bold text-cyan-800">
              {winner.quizzesCorrect}
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-600">Stars</div>
            <div className="font-display tabular-nums text-xl font-bold text-pink-700">
              +{winner.starsThisGame}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            disabled={!canPlayAgain}
            onClick={onPlayAgain}
            className={`flex-1 min-h-[48px] rounded-2xl font-display font-bold text-base border-b-4 flex items-center justify-center gap-2 transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400 ${
              canPlayAgain
                ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white border-purple-900 hover:brightness-105 active:translate-y-0.5 cursor-pointer'
                : 'bg-slate-200 text-slate-500 border-slate-300 cursor-not-allowed'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>{canPlayAgain ? 'Play Again' : 'Waiting for Host...'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenWardrobe}
            className="flex-1 min-h-[48px] rounded-2xl bg-cyan-100 text-cyan-950 font-display font-bold text-base border-2 border-cyan-300 flex items-center justify-center gap-2 hover:bg-cyan-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400"
          >
            <Shirt className="w-4 h-4" />
            <span>Cat Skins</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
