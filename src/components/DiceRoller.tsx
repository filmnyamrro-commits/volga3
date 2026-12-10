import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { GamePhase, PlayerState } from '../types/game';
import { SillyCatAvatar } from './SillyCatAvatar';

interface DiceRollerProps {
  diceValue: number;
  isRolling: boolean;
  phase: GamePhase;
  currentPlayer: PlayerState;
  isMyTurn?: boolean;
  onRoll: () => void;
}

const PIP_POSITIONS: Record<number, Array<[number, number]>> = {
  1: [[50, 50]],
  2: [
    [30, 30],
    [70, 70],
  ],
  3: [
    [30, 30],
    [50, 50],
    [70, 70],
  ],
  4: [
    [30, 30],
    [70, 30],
    [30, 70],
    [70, 70],
  ],
  5: [
    [30, 30],
    [70, 30],
    [50, 50],
    [30, 70],
    [70, 70],
  ],
  6: [
    [30, 26],
    [70, 26],
    [30, 50],
    [70, 50],
    [30, 74],
    [70, 74],
  ],
};

export const DiceRoller: React.FC<DiceRollerProps> = ({
  diceValue,
  isRolling,
  phase,
  currentPlayer,
  isMyTurn = true,
  onRoll,
}) => {
  const canRoll = phase === 'IDLE' && !currentPlayer.isBot && isMyTurn;
  const pips = PIP_POSITIONS[diceValue] ?? PIP_POSITIONS[1];

  const statusLabel =
    phase === 'ROLLING'
      ? 'Rolling dice...'
      : phase === 'MOVING'
      ? `${currentPlayer.name} is hopping!`
      : phase === 'BOT_THINKING'
      ? currentPlayer.inJail
        ? 'Robo-Mittens is breaking out...'
        : 'Robo-Mittens is rolling...'
      : phase === 'QUIZ'
      ? 'Answer the Science Quiz!'
      : phase === 'EVENT'
      ? 'Lab Surprise!'
      : phase === 'CARD_DRAW'
      ? 'Lab Card Drawn!'
      : phase === 'CARD_TARGET'
      ? 'Pick Card Target!'
      : phase === 'JAIL_CAUGHT'
      ? 'Caught in Lab Jail!'
      : phase === 'JAIL_TURN'
      ? 'Bubble Jail Breakout!'
      : phase === 'SKIN_UNLOCK'
      ? 'New Costume Unlocked!'
      : phase === 'VICTORY'
      ? 'Experiment Complete!'
      : `${currentPlayer.name}'s Turn`;

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl border-4 border-cyan-200 shadow-[0_12px_30px_rgba(8,145,178,0.12)] p-4 flex flex-col items-center gap-3">
      {/* Turn Indicator */}
      <div className="w-full flex items-center justify-between gap-3 bg-gradient-to-r from-purple-50 to-cyan-50 rounded-2xl px-3 py-2 border border-purple-200/80">
        <div className="flex items-center gap-2.5 min-w-0">
          <SillyCatAvatar
            skinId={currentPlayer.skinId}
            isBot={currentPlayer.isBot}
            mood={phase === 'MOVING' ? 'happy' : 'idle'}
            size="sm"
          />
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-purple-700 uppercase tracking-wide">
              Turn Status
            </div>
            <div className="font-display text-base font-bold text-[#241645] truncate">
              {statusLabel}
            </div>
          </div>
        </div>
        <span className="font-display tabular-nums text-sm font-bold px-2.5 py-1 rounded-xl bg-white border border-purple-200 text-purple-800 shrink-0">
          Space {currentPlayer.position}/50
        </span>
      </div>

      {/* Animated Dice Visual */}
      <div className="relative py-2 flex items-center justify-center">
        <motion.div
          animate={
            isRolling
              ? {
                  rotate: [0, -18, 22, -24, 16, 0],
                  scale: [1, 1.14, 0.94, 1.16, 1.05, 1],
                  y: [0, -14, 2, -10, 0],
                }
              : { rotate: 0, scale: 1, y: 0 }
          }
          transition={{
            duration: isRolling ? 0.55 : 0.25,
            repeat: isRolling ? Infinity : 0,
            ease: 'easeInOut',
          }}
          className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-white via-yellow-50 to-pink-100 border-4 border-purple-400 shadow-[0_8px_0_#A78BFA,0_14px_24px_rgba(124,58,237,0.2)] flex items-center justify-center"
        >
          <svg viewBox="0 0 100 100" className="w-20 h-20" aria-label={`Dice showing ${diceValue}`}>
            {pips.map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="9.5"
                fill={diceValue === 6 ? '#DB2777' : diceValue === 1 ? '#0891B2' : '#5B21B6'}
              />
            ))}
          </svg>
        </motion.div>
      </div>

      {/* Primary Roll Button */}
      <motion.button
        type="button"
        onClick={onRoll}
        disabled={!canRoll}
        whileTap={canRoll ? { scale: 0.96, y: 2 } : undefined}
        className={`w-full min-h-[50px] rounded-2xl font-display text-lg font-bold tracking-wide px-5 py-3 flex items-center justify-center gap-2 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400 ${
          canRoll
            ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 text-white border-b-4 border-purple-900 shadow-lg hover:brightness-105'
            : 'bg-slate-200 text-slate-500 border-b-4 border-slate-300 cursor-not-allowed'
        }`}
      >
        <Sparkles className="w-5 h-5 shrink-0" />
        <span>
          {isRolling
            ? 'Rolling...'
            : phase === 'MOVING'
            ? 'Hopping...'
            : currentPlayer.isBot
            ? 'Bot Turn...'
            : !isMyTurn
            ? `Waiting for ${currentPlayer.name}...`
            : phase !== 'IDLE'
            ? 'Wait...'
            : 'Roll Lab Dice!'}
        </span>
      </motion.button>
    </div>
  );
};
