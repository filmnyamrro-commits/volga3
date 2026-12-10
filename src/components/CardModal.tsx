import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Lock, Sparkles, X } from 'lucide-react';
import { getLabCardById, MAX_HAND_CARDS, PLAYER_COLOR_THEMES } from '../data/gameData';
import { LabCard, LabCardId, PlayerState } from '../types/game';
import { ScienceIcon } from './ScienceIcons';
import { SillyCatAvatar } from './SillyCatAvatar';

interface CardDrawModalProps {
  mode: 'DRAW';
  card: LabCard;
  playerName: string;
  currentHand: LabCardId[];
  canInteract?: boolean;
  onKeepNewCard: (replaceIndex?: number) => void;
  onDiscardDrawn: () => void;
}

interface CardTargetModalProps {
  mode: 'TARGET';
  card: LabCard;
  casterName: string;
  opponents: PlayerState[];
  canInteract?: boolean;
  onSelectTarget: (targetPlayerIndex: number) => void;
  onCancel: () => void;
  players: PlayerState[];
}

export type CardModalProps = CardDrawModalProps | CardTargetModalProps;

export const CardModal: React.FC<CardModalProps> = (props) => {
  if (props.mode === 'DRAW') {
    const {
      card,
      playerName,
      currentHand,
      canInteract = true,
      onKeepNewCard,
      onDiscardDrawn,
    } = props;
    const isFull = currentHand.length >= MAX_HAND_CARDS;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/55 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.72, opacity: 0, rotateY: 45 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="w-full max-w-md bg-white rounded-3xl border-4 border-fuchsia-300 shadow-[0_26px_70px_rgba(192,38,211,0.3)] p-6 text-center space-y-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="card-draw-title"
        >
          <div className="text-xs font-extrabold text-fuchsia-700 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>Lab Action Card Drawn · {playerName}</span>
          </div>

          <motion.div
            initial={{ rotate: -6, scale: 0.9 }}
            animate={{ rotate: [0, -3, 3, 0], scale: 1 }}
            transition={{ duration: 0.65 }}
            className="mx-auto w-52 rounded-3xl bg-gradient-to-br from-fuchsia-50 via-purple-50 to-cyan-50 border-3 border-fuchsia-300 p-4 shadow-md space-y-2"
          >
            <div className="mx-auto w-16 h-16 rounded-2xl bg-white border-2 border-purple-200 flex items-center justify-center">
              <ScienceIcon id={card.icon} className="w-11 h-11" />
            </div>
            <h2 id="card-draw-title" className="font-display text-xl font-bold text-[#241645]">
              {card.name}
            </h2>
            <div className="text-xs font-extrabold text-purple-800">
              {card.category} · {card.shortEffect}
            </div>
          </motion.div>

          <p className="text-sm font-bold text-slate-700 leading-relaxed">
            {card.description}
          </p>

          {!canInteract ? (
            <div className="rounded-2xl bg-fuchsia-50 border-2 border-fuchsia-200 px-4 py-3 text-sm font-extrabold text-fuchsia-900">
              Waiting for {playerName} to claim card...
            </div>
          ) : !isFull ? (
            <button
              type="button"
              onClick={() => onKeepNewCard()}
              className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-display text-base font-bold border-b-4 border-purple-900 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-fuchsia-400"
            >
              Add Card to Hand!
            </button>
          ) : (
            <div className="space-y-2.5 text-left">
              <div className="text-xs font-extrabold text-amber-800 text-center">
                Hand is full ({MAX_HAND_CARDS}/{MAX_HAND_CARDS}). Swap with a card or skip:
              </div>
              <div className="space-y-1.5">
                {currentHand.map((existingId, idx) => {
                  const existing = getLabCardById(existingId);
                  return (
                    <button
                      key={`${existing.id}-${idx}`}
                      type="button"
                      onClick={() => onKeepNewCard(idx)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-2xl bg-purple-50 border-2 border-purple-200 hover:border-fuchsia-400 hover:bg-fuchsia-50 flex items-center justify-between gap-2 text-xs font-bold text-[#241645] cursor-pointer transition-colors"
                    >
                      <span className="truncate">
                        Replace {existing.name} ({existing.shortEffect})
                      </span>
                      <ArrowRight className="w-4 h-4 text-fuchsia-700 shrink-0" />
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={onDiscardDrawn}
                className="w-full min-h-[44px] rounded-2xl bg-slate-100 text-slate-700 font-display font-bold text-sm border-2 border-slate-200 hover:bg-slate-200 cursor-pointer"
              >
                Keep Current Cards
              </button>
            </div>
          )}
        </motion.div>
      </div>
    );
  }

  // mode === 'TARGET'
  const {
    card,
    casterName,
    opponents,
    players,
    canInteract = true,
    onSelectTarget,
    onCancel,
  } = props;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/55 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        className="w-full max-w-md bg-white rounded-3xl border-4 border-pink-300 shadow-[0_26px_70px_rgba(236,72,153,0.28)] p-6 space-y-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-target-title"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-pink-50 border-2 border-pink-200 flex items-center justify-center shrink-0">
              <ScienceIcon id={card.icon} className="w-8 h-8" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-pink-700">
                {casterName} · {card.category}
              </div>
              <h2 id="card-target-title" className="font-display text-xl font-bold text-[#241645] truncate">
                {card.name}
              </h2>
              <div className="text-xs font-bold text-purple-800">{card.shortEffect}</div>
            </div>
          </div>

          {canInteract && (
            <button
              type="button"
              onClick={onCancel}
              aria-label="Cancel card use"
              className="w-10 h-10 rounded-2xl bg-purple-50 border-2 border-purple-200 flex items-center justify-center text-purple-900 hover:bg-purple-100 cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <p className="text-sm font-bold text-slate-700">{card.description}</p>

        {!canInteract ? (
          <div className="rounded-2xl bg-pink-50 border-2 border-pink-200 px-4 py-3 text-center text-sm font-extrabold text-pink-900">
            Waiting for {casterName} to pick a target...
          </div>
        ) : (
          <>
            <div className="space-y-2">
              <div className="text-xs font-extrabold text-purple-800">
                Pick a teammate / opponent to target:
              </div>
              {opponents.map((opp) => {
                const oppIndex = players.findIndex((p) => p.id === opp.id);
                const theme = PLAYER_COLOR_THEMES[opp.colorKey];

                return (
                  <button
                    key={opp.id}
                    type="button"
                    onClick={() => onSelectTarget(oppIndex)}
                    className={`w-full min-h-[54px] px-3.5 py-2 rounded-2xl border-2 ${theme.cardBg} ${theme.cardBorder} hover:brightness-97 active:scale-[0.99] transition-all flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <SillyCatAvatar
                        skinId={opp.skinId}
                        isBot={opp.isBot}
                        size="xs"
                      />
                      <div className="text-left min-w-0">
                        <div className="font-display font-bold text-sm text-[#241645] flex items-center gap-1.5">
                          <span className="truncate">{opp.name}</span>
                          {opp.inJail && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-indigo-700 shrink-0">
                              <Lock className="w-3 h-3" />
                              <span>Jail</span>
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-bold text-slate-600 tabular-nums">
                          Space {opp.position}/50 · {opp.starsThisGame} Match ★
                        </div>
                      </div>
                    </div>

                    <span className="font-display font-bold text-xs text-pink-700 whitespace-nowrap shrink-0">
                      Target →
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onCancel}
              className="w-full min-h-[44px] rounded-2xl bg-slate-100 text-slate-700 font-display font-bold text-sm border-2 border-slate-200 hover:bg-slate-200 cursor-pointer"
            >
              Keep Card for Later
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
};
