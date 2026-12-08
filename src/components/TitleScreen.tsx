import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, GraduationCap, Play, RotateCcw, Shirt, Sparkles, Users } from 'lucide-react';
import { SCIENCE_CLASSES } from '../data/gameData';
import { PlayerCount, SavedGameSnapshot, ScienceClassId } from '../types/game';
import { SillyCatAvatar } from './SillyCatAvatar';

interface TitleScreenProps {
  equippedSkinId: string;
  totalStars: number;
  totalWins: number;
  initialPlayerCount: PlayerCount;
  initialClass: ScienceClassId;
  savedGame: SavedGameSnapshot | null;
  onStartNewGame: (playerCount: PlayerCount, scienceClass: ScienceClassId) => void;
  onResumeGame: () => void;
  onOpenWardrobe: () => void;
}

const PLAYER_OPTIONS: Array<{ count: PlayerCount; label: string; sub: string }> = [
  { count: 1, label: '1P vs Bot', sub: 'You vs. Robo-Mittens' },
  { count: 2, label: '2 Players', sub: '2 Cats Pass & Play' },
  { count: 3, label: '3 Players', sub: '3 Cats Pass & Play' },
  { count: 4, label: '4 Players', sub: '4 Cats Pass & Play' },
  { count: 5, label: '5 Players', sub: '5 Cats Pass & Play (Max)' },
];

export const TitleScreen: React.FC<TitleScreenProps> = ({
  equippedSkinId,
  totalStars,
  totalWins,
  initialPlayerCount,
  initialClass,
  savedGame,
  onStartNewGame,
  onResumeGame,
  onOpenWardrobe,
}) => {
  const [selectedCount, setSelectedCount] = useState<PlayerCount>(initialPlayerCount);
  const [selectedClass, setSelectedClass] = useState<ScienceClassId>(initialClass);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const activeLesson =
    SCIENCE_CLASSES.find((c) => c.id === selectedClass) ?? SCIENCE_CLASSES[0];
  const selectedPlayerInfo =
    PLAYER_OPTIONS.find((o) => o.count === selectedCount) ?? PLAYER_OPTIONS[0];

  return (
    <div className="min-h-[calc(100vh-88px)] flex items-center justify-center px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-full max-w-5xl bg-white/90 backdrop-blur-md rounded-3xl border-4 border-purple-200 shadow-[0_20px_60px_rgba(109,40,217,0.16)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Visual Mascot Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-cyan-100 via-purple-100 to-pink-100 p-6 flex flex-col items-center justify-center border-b-4 lg:border-b-0 lg:border-r-4 border-purple-200">
          {!heroImgFailed ? (
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-white">
              <img
                src="/src/assets/images/silly_cat_no_mouth_1795761068786.jpg"
                alt="Silly Science Cat Volga — black cat with a pink bow, yellow eyes, and no mouth"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-56 h-56 rounded-3xl bg-white/90 border-4 border-purple-200 flex items-center justify-center">
              <SillyCatAvatar skinId={equippedSkinId} mood="happy" size="lg" />
            </div>
          )}

          <div className="mt-4 flex items-center gap-3 text-xs font-extrabold text-purple-900">
            <span className="tabular-nums">{totalStars} Science Stars</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{totalWins} Lab Wins</span>
          </div>
        </div>

        {/* Right Setup Panel */}
        <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-center space-y-5">
          <div>
            <div className="text-xs font-extrabold text-pink-700 mb-1">
              50-Space Pastel Laboratory Adventure
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#241645] leading-tight">
              Silly Science Cat Volga
            </h1>
            <p className="text-sm font-bold text-slate-600 mt-1.5 leading-relaxed">
              Pick up to 5 players, choose your Science Lesson from Class 1 to Class 6, and race to Space 50!
            </p>
          </div>

          {/* 1. Player Count Selector (1 to 5 Players) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-purple-800 uppercase tracking-wide flex items-center gap-1.5">
                {selectedCount === 1 ? <Bot className="w-3.5 h-3.5" /> : <Users className="w-3.5 h-3.5" />}
                Players (Max 5)
              </span>
              <span className="text-xs font-bold text-purple-700">
                {selectedPlayerInfo.sub}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {PLAYER_OPTIONS.map((opt) => {
                const active = selectedCount === opt.count;
                return (
                  <button
                    key={opt.count}
                    type="button"
                    onClick={() => setSelectedCount(opt.count)}
                    className={`min-h-[44px] rounded-2xl px-2 py-2 border-2 font-display font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400 ${
                      active
                        ? 'bg-purple-600 border-purple-800 text-white shadow-sm'
                        : 'bg-purple-50/70 border-purple-200 text-[#241645] hover:bg-purple-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Science Lesson Class Selector (Class 1 to Class 6) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-cyan-800 uppercase tracking-wide flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                Science Lesson (Class 1 – Class 6)
              </span>
              <span className="text-xs font-bold text-cyan-800">
                {activeLesson.shortName} Selected
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {SCIENCE_CLASSES.map((cls) => {
                const active = selectedClass === cls.id;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => setSelectedClass(cls.id)}
                    className={`min-h-[42px] rounded-2xl px-2 py-1.5 border-2 font-display font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400 ${
                      active
                        ? 'bg-cyan-600 border-cyan-800 text-white shadow-sm'
                        : 'bg-cyan-50/70 border-cyan-200 text-[#241645] hover:bg-cyan-100'
                    }`}
                  >
                    {cls.shortName}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-cyan-50 to-purple-50 border border-cyan-200 px-3.5 py-2.5">
              <div className="font-display font-bold text-sm text-[#241645]">
                {activeLesson.name}
              </div>
              <div className="text-xs font-bold text-slate-600 mt-0.5">
                Topics: {activeLesson.topics.join(' · ')}
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="space-y-2.5 pt-1">
            {savedGame && (
              <button
                type="button"
                onClick={onResumeGame}
                className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-cyan-600 to-sky-600 text-white font-display text-base sm:text-lg font-bold border-b-4 border-sky-900 flex items-center justify-center gap-2 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>
                  Resume Saved Game ({savedGame.players.length} Racers · Class {savedGame.scienceClass})
                </span>
              </button>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => onStartNewGame(selectedCount, selectedClass)}
                className="flex-1 min-h-[50px] rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 text-white font-display text-lg font-bold border-b-4 border-purple-900 flex items-center justify-center gap-2 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400"
              >
                {savedGame ? <RotateCcw className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                <span>{savedGame ? 'Start New Game' : 'Start Adventure!'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenWardrobe}
                className="min-h-[50px] px-5 rounded-2xl bg-yellow-100 text-amber-950 font-display text-base font-bold border-2 border-amber-300 flex items-center justify-center gap-2 hover:bg-yellow-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 whitespace-nowrap"
              >
                <Shirt className="w-5 h-5" />
                <span>Cat Skins</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
