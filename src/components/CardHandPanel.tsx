import React from 'react';
import { motion } from 'motion/react';
import { Plus, Sparkles } from 'lucide-react';
import {
  CARD_BUY_COST_STARS,
  getLabCardById,
  MAX_HAND_CARDS,
} from '../data/gameData';
import { GamePhase, PastelPalette, PlayerState } from '../types/game';
import { ScienceIcon } from './ScienceIcons';

interface CardHandPanelProps {
  currentPlayer: PlayerState;
  phase: GamePhase;
  isMyTurn?: boolean;
  onPlayCard: (cardIndex: number) => void;
  onBuyCard: () => void;
}

const CARD_THEMES: Record<
  PastelPalette,
  { surface: string; border: string; accent: string; btn: string }
> = {
  pink: {
    surface: 'bg-pink-50/90',
    border: 'border-pink-300',
    accent: 'text-pink-700',
    btn: 'bg-pink-600 hover:bg-pink-700 border-pink-900',
  },
  purple: {
    surface: 'bg-purple-50/90',
    border: 'border-purple-300',
    accent: 'text-purple-700',
    btn: 'bg-purple-600 hover:bg-purple-700 border-purple-900',
  },
  cyan: {
    surface: 'bg-cyan-50/90',
    border: 'border-cyan-300',
    accent: 'text-cyan-800',
    btn: 'bg-cyan-600 hover:bg-cyan-700 border-cyan-900',
  },
  yellow: {
    surface: 'bg-yellow-50/90',
    border: 'border-amber-300',
    accent: 'text-amber-800',
    btn: 'bg-amber-600 hover:bg-amber-700 border-amber-900',
  },
  blue: {
    surface: 'bg-sky-50/90',
    border: 'border-sky-300',
    accent: 'text-sky-800',
    btn: 'bg-sky-600 hover:bg-sky-700 border-sky-900',
  },
};

export const CardHandPanel: React.FC<CardHandPanelProps> = ({
  currentPlayer,
  phase,
  isMyTurn = true,
  onPlayCard,
  onBuyCard,
}) => {
  const canInteract = phase === 'IDLE' && !currentPlayer.isBot && isMyTurn;
  const canBuy =
    canInteract &&
    currentPlayer.cards.length < MAX_HAND_CARDS &&
    currentPlayer.starsThisGame >= CARD_BUY_COST_STARS;

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl border-4 border-fuchsia-200 shadow-[0_12px_30px_rgba(192,38,211,0.1)] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-xs font-extrabold text-fuchsia-800 flex items-center gap-1.5">
            <ScienceIcon id="card" className="w-4 h-4 shrink-0" />
            <span className="truncate">
              {currentPlayer.name}&apos;s Lab Cards
            </span>
          </div>
          <div className="text-[11px] font-bold text-slate-600 tabular-nums">
            {currentPlayer.cards.length}/{MAX_HAND_CARDS} Cards Held · Use before rolling
          </div>
        </div>

        <button
          type="button"
          onClick={onBuyCard}
          disabled={!canBuy}
          title={
            currentPlayer.cards.length >= MAX_HAND_CARDS
              ? 'Hand is full (max 3 cards)'
              : currentPlayer.starsThisGame < CARD_BUY_COST_STARS
              ? `Need ${CARD_BUY_COST_STARS} Match Stars to draw a card`
              : `Spend ${CARD_BUY_COST_STARS} Match Stars to draw a Lab Card`
          }
          className={`min-h-[38px] px-3 rounded-xl font-display font-bold text-xs flex items-center gap-1 whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-fuchsia-400 ${
            canBuy
              ? 'bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white border-b-2 border-purple-900 hover:brightness-105 active:translate-y-0.5'
              : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
          }`}
        >
          <Plus className="w-3.5 h-3.5 shrink-0" />
          <span>Draw ({CARD_BUY_COST_STARS}★)</span>
        </button>
      </div>

      {currentPlayer.isBot ? (
        <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3 py-3 text-xs font-bold text-slate-600 text-center tabular-nums">
          Robo-Mittens is holding {currentPlayer.cards.length} Lab Card
          {currentPlayer.cards.length === 1 ? '' : 's'}.
        </div>
      ) : currentPlayer.cards.length === 0 ? (
        <div className="rounded-2xl bg-fuchsia-50/60 border border-fuchsia-200 px-3 py-3 text-xs font-bold text-fuchsia-900 text-center">
          No cards in hand yet! Land on Card spaces or spend {CARD_BUY_COST_STARS} Match Stars to draw one.
        </div>
      ) : (
        <div className="space-y-2">
          {currentPlayer.cards.map((cardId, idx) => {
            const card = getLabCardById(cardId);
            const theme = CARD_THEMES[card.palette];

            return (
              <motion.div
                key={`${card.id}-${idx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl border-2 ${theme.surface} ${theme.border} p-2.5 flex items-center gap-2.5`}
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-purple-200 flex items-center justify-center shrink-0">
                  <ScienceIcon id={card.icon} className="w-7 h-7" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-display font-bold text-sm text-[#241645] truncate">
                    {card.name}
                  </div>
                  <div className={`text-[11px] font-extrabold ${theme.accent}`}>
                    {card.category} · {card.shortEffect}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onPlayCard(idx)}
                  disabled={!canInteract}
                  className={`min-h-[38px] px-3 rounded-xl font-display font-bold text-xs text-white border-b-2 whitespace-nowrap shrink-0 flex items-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400 ${
                    canInteract
                      ? `${theme.btn} active:translate-y-0.5`
                      : 'bg-slate-300 border-slate-400 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>Use Card</span>
                </button>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
