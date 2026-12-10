import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Brain, Dices, Lock, Star } from 'lucide-react';
import { PlayerState } from '../types/game';
import { soundEngine } from '../utils/soundEngine';
import { ScienceIcon } from './ScienceIcons';
import { SillyCatAvatar } from './SillyCatAvatar';

interface JailModalProps {
  mode: 'CAUGHT' | 'TURN';
  player: PlayerState;
  trapTitle?: string;
  canInteract?: boolean;
  onRollFairDie?: () => number;
  onAcknowledgeCaught: () => void;
  onRollEscapeResult: (roll: number, escaped: boolean) => void;
  onTryQuizEscape: () => void;
  onPayStarBail: () => void;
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

export const JailModal: React.FC<JailModalProps> = ({
  mode,
  player,
  trapTitle = 'Lab Jail Trap!',
  canInteract = true,
  onRollFairDie,
  onAcknowledgeCaught,
  onRollEscapeResult,
  onTryQuizEscape,
  onPayStarBail,
}) => {
  const [rolling, setRolling] = useState(false);
  const [escapeDie, setEscapeDie] = useState<number>(1);
  const [rollOutcome, setRollOutcome] = useState<{
    roll: number;
    escaped: boolean;
  } | null>(null);

  const canAffordBail = player.starsThisGame >= 2;

  const handleRollToEscape = async () => {
    if (!canInteract || rolling || rollOutcome) return;
    soundEngine.playClick();
    setRolling(true);

    for (let i = 0; i < 8; i++) {
      setEscapeDie(((i + Math.floor(Math.random() * 5)) % 6) + 1);
      soundEngine.playDiceTick(i);
      await new Promise((r) => window.setTimeout(r, 75));
    }

    const finalRoll = onRollFairDie ? onRollFairDie() : Math.floor(Math.random() * 6) + 1;
    const escaped = finalRoll >= 4;
    setEscapeDie(finalRoll);
    setRolling(false);
    setRollOutcome({ roll: finalRoll, escaped });

    if (escaped) {
      soundEngine.playJailBreak();
    } else {
      soundEngine.playWrong();
    }
  };

  if (mode === 'CAUGHT') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/50 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.72, opacity: 0, rotate: -4 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 340, damping: 22 }}
          className="w-full max-w-md bg-white rounded-3xl border-4 border-indigo-400 shadow-[0_24px_60px_rgba(79,70,229,0.28)] p-6 text-center space-y-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="jail-caught-title"
        >
          <div className="relative mx-auto w-28 h-28 rounded-3xl bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 border-4 border-indigo-300 flex items-center justify-center overflow-hidden">
            <SillyCatAvatar skinId={player.skinId} mood="oops" size="lg" />
            {/* Pastel Jail Bars Overlay */}
            <div className="absolute inset-0 pointer-events-none flex justify-evenly px-3">
              <div className="w-1.5 h-full bg-indigo-500/80 rounded-full" />
              <div className="w-1.5 h-full bg-indigo-500/80 rounded-full" />
              <div className="w-1.5 h-full bg-indigo-500/80 rounded-full" />
            </div>
            <div className="absolute top-1.5 right-1.5 w-8 h-8 rounded-xl bg-white/90 border border-indigo-200 flex items-center justify-center">
              <ScienceIcon id="siren" className="w-6 h-6" />
            </div>
          </div>

          <div>
            <div className="text-xs font-extrabold text-rose-600 mb-1">
              Wee-ooo! · {trapTitle}
            </div>
            <h2 id="jail-caught-title" className="font-display text-2xl font-bold text-[#241645]">
              {player.name} Got Caught!
            </h2>
            <p className="text-sm font-bold text-slate-700 mt-1.5 leading-relaxed">
              Off to <strong>Bubble Jail (Space 15)</strong>! On your next turn, roll a 4+, solve a Science Quiz, or pay 2 Stars to break out!
            </p>
          </div>

          <button
            type="button"
            disabled={!canInteract}
            onClick={onAcknowledgeCaught}
            className={`w-full min-h-[48px] rounded-2xl font-display text-lg font-bold border-b-4 transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400 ${
              canInteract
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-950 hover:brightness-105 active:translate-y-0.5 cursor-pointer'
                : 'bg-slate-200 text-slate-500 border-slate-300 cursor-not-allowed'
            }`}
          >
            {canInteract ? 'Oh No! Head to Bubble Jail' : `Waiting for ${player.name}...`}
          </button>
        </motion.div>
      </div>
    );
  }

  const pips = PIP_POSITIONS[escapeDie] ?? PIP_POSITIONS[1];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.78, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 340, damping: 24 }}
        className="w-full max-w-md bg-white rounded-3xl border-4 border-indigo-400 shadow-[0_24px_60px_rgba(79,70,229,0.3)] overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="jail-turn-title"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 px-5 py-4 border-b-2 border-indigo-200 flex items-center gap-3.5">
          <div className="relative w-14 h-14 rounded-2xl bg-white border-2 border-indigo-300 flex items-center justify-center overflow-hidden shrink-0">
            <SillyCatAvatar
              skinId={player.skinId}
              mood={rollOutcome?.escaped ? 'happy' : 'thinking'}
              size="sm"
            />
            {!rollOutcome?.escaped && (
              <div className="absolute inset-0 pointer-events-none flex justify-evenly px-1.5">
                <div className="w-1 h-full bg-indigo-500/75" />
                <div className="w-1 h-full bg-indigo-500/75" />
                <div className="w-1 h-full bg-indigo-500/75" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-indigo-700 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>
                Bubble Jail · {player.jailTurnsLeft}{' '}
                {player.jailTurnsLeft === 1 ? 'turn' : 'turns'} left
              </span>
            </div>
            <h2 id="jail-turn-title" className="font-display text-xl font-bold text-[#241645]">
              {player.name}&apos;s Breakout Plan!
            </h2>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* Escape Die Visual */}
          <div className="flex items-center justify-center gap-4 bg-indigo-50/70 rounded-2xl p-3 border-2 border-indigo-200">
            <motion.div
              animate={
                rolling
                  ? {
                      rotate: [0, -16, 18, -16, 0],
                      scale: [1, 1.12, 0.96, 1.12, 1],
                    }
                  : { rotate: 0, scale: 1 }
              }
              transition={{ duration: 0.45, repeat: rolling ? Infinity : 0 }}
              className="w-16 h-16 rounded-2xl bg-white border-3 border-indigo-400 shadow-sm flex items-center justify-center shrink-0"
            >
              <svg viewBox="0 0 100 100" className="w-14 h-14">
                {pips.map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="9.5"
                    fill={escapeDie >= 4 ? '#059669' : '#E11D48'}
                  />
                ))}
              </svg>
            </motion.div>

            <div className="text-left">
              <div className="font-display font-bold text-base text-[#241645]">
                {rollOutcome
                  ? rollOutcome.escaped
                    ? `Rolled ${rollOutcome.roll}! JAILBREAK!`
                    : `Rolled ${rollOutcome.roll}... Still Locked!`
                  : 'Pick how to escape Bubble Jail:'}
              </div>
              <p className="text-xs font-bold text-slate-600 mt-0.5">
                {rollOutcome
                  ? rollOutcome.escaped
                    ? `You burst the bubble and hop ${rollOutcome.roll} spaces ahead!`
                    : 'Need 4, 5, or 6 to escape by dice. Better luck next turn!'
                  : 'Roll 4+ for free, solve a Science Quiz (+2 spaces), or pay 2 Stars.'}
              </p>
            </div>
          </div>

          {!canInteract ? (
            <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-200 px-4 py-3 text-center text-sm font-extrabold text-indigo-900">
              Waiting for {player.name} to make a Bubble Jail breakout move...
            </div>
          ) : rollOutcome ? (
            <button
              type="button"
              onClick={() => onRollEscapeResult(rollOutcome.roll, rollOutcome.escaped)}
              className={`w-full min-h-[48px] rounded-2xl font-display font-bold text-base text-white border-b-4 transition-all cursor-pointer ${
                rollOutcome.escaped
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-600 border-emerald-800 hover:brightness-105'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-900 hover:brightness-105'
              }`}
            >
              {rollOutcome.escaped
                ? `Break Free & Hop +${rollOutcome.roll}!`
                : 'Wait Until Next Turn'}
            </button>
          ) : (
            <div className="space-y-2.5">
              {/* Option 1: Roll 4+ */}
              <button
                type="button"
                disabled={rolling}
                onClick={handleRollToEscape}
                className="w-full min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-display font-bold text-base border-b-4 border-indigo-900 flex items-center justify-center gap-2 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-60"
              >
                <Dices className="w-5 h-5 shrink-0" />
                <span>{rolling ? 'Rolling Escape Die...' : 'Roll Escape Die (Need 4, 5, or 6)'}</span>
              </button>

              {/* Option 2: Science Quiz Breakout */}
              <button
                type="button"
                disabled={rolling}
                onClick={onTryQuizEscape}
                className="w-full min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-cyan-600 to-sky-600 text-white font-display font-bold text-base border-b-4 border-sky-900 flex items-center justify-center gap-2 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-60"
              >
                <Brain className="w-5 h-5 shrink-0" />
                <span>Science Quiz Breakout (+2 Hops!)</span>
              </button>

              {/* Option 3: Pay 2 Match Stars Bail */}
              <button
                type="button"
                disabled={rolling || !canAffordBail}
                onClick={onPayStarBail}
                className={`w-full min-h-[46px] px-4 rounded-2xl font-display font-bold text-sm border-2 flex items-center justify-center gap-2 transition-all ${
                  canAffordBail
                    ? 'bg-yellow-100 border-amber-400 text-amber-950 hover:bg-yellow-200 cursor-pointer'
                    : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Star className="w-4 h-4 fill-current shrink-0" />
                <span>
                  {canAffordBail
                    ? `Pay 2 Match Stars Bail (You have ${player.starsThisGame}★)`
                    : `Need 2 Match Stars for Bail (You have ${player.starsThisGame}★)`}
                </span>
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
