import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Lock, Star, X } from 'lucide-react';
import { CAT_SKINS } from '../data/gameData';
import { PlayerCount, PlayerId } from '../types/game';
import { SillyCatAvatar } from './SillyCatAvatar';

interface WardrobeModalProps {
  unlockedSkinIds: string[];
  equippedSkins: Record<PlayerId, string>;
  totalStars: number;
  totalWins: number;
  playerCount: PlayerCount;
  onEquipSkin: (player: PlayerId, skinId: string) => void;
  onClose: () => void;
}

const ALL_PLAYER_IDS: PlayerId[] = ['p1', 'p2', 'p3', 'p4', 'p5'];

export const WardrobeModal: React.FC<WardrobeModalProps> = ({
  unlockedSkinIds,
  equippedSkins,
  totalStars,
  totalWins,
  playerCount,
  onEquipSkin,
  onClose,
}) => {
  const selectablePlayers: PlayerId[] =
    playerCount === 1 ? ['p1'] : ALL_PLAYER_IDS.slice(0, playerCount);
  const [targetPlayer, setTargetPlayer] = useState<PlayerId>('p1');
  const safeTarget = selectablePlayers.includes(targetPlayer) ? targetPlayer : 'p1';
  const activeSkinId = equippedSkins[safeTarget] ?? 'lab_classic';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/45 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-3xl border-4 border-purple-300 shadow-[0_24px_60px_rgba(91,33,182,0.28)] overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wardrobe-title"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-100 via-pink-100 to-cyan-100 px-5 py-4 border-b-2 border-purple-200 flex items-center justify-between gap-4">
          <div>
            <h2 id="wardrobe-title" className="font-display text-2xl font-bold text-[#241645]">
              SillyCat Costume Lab
            </h2>
            <div className="text-xs font-bold text-purple-800 flex items-center gap-3 mt-0.5">
              <span className="inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                <span className="tabular-nums">{totalStars} Total Stars</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{totalWins} Lab Wins</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {unlockedSkinIds.length}/{CAT_SKINS.length} Unlocked
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close costume wardrobe"
            className="w-10 h-10 rounded-2xl bg-white border-2 border-purple-200 flex items-center justify-center text-purple-900 hover:bg-purple-50 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-Player Skin Switcher (P1 - P5) */}
        {selectablePlayers.length > 1 && (
          <div className="px-5 pt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-slate-600">Equipping for:</span>
            <div className="inline-flex flex-wrap p-1 rounded-xl bg-purple-100 gap-1">
              {selectablePlayers.map((pid, idx) => (
                <button
                  key={pid}
                  type="button"
                  onClick={() => setTargetPlayer(pid)}
                  className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    safeTarget === pid
                      ? 'bg-white text-purple-900 shadow-xs'
                      : 'text-purple-700 hover:text-purple-900'
                  }`}
                >
                  Player {idx + 1}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Skin Grid */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {CAT_SKINS.map((skin) => {
            const isUnlocked = unlockedSkinIds.includes(skin.id);
            const isEquipped = activeSkinId === skin.id;
            const rarityLabel =
              skin.rarity === 'SECRET'
                ? 'Secret · Super Rare'
                : skin.rarity === 'RARE'
                ? 'Rare'
                : 'Common';
            const rarityColor =
              skin.rarity === 'SECRET'
                ? 'text-amber-700'
                : skin.rarity === 'RARE'
                ? 'text-cyan-700'
                : 'text-purple-700';

            return (
              <div
                key={skin.id}
                className={`rounded-2xl border-2 p-3.5 flex items-center gap-3.5 transition-all ${
                  isEquipped
                    ? 'bg-gradient-to-br from-purple-50 to-cyan-50 border-purple-500 shadow-sm'
                    : isUnlocked
                    ? skin.rarity === 'SECRET'
                      ? 'bg-gradient-to-br from-amber-50/60 to-pink-50/50 border-amber-300 hover:border-amber-400'
                      : skin.rarity === 'RARE'
                      ? 'bg-cyan-50/30 border-cyan-200 hover:border-cyan-300'
                      : 'bg-white border-purple-200 hover:border-purple-300'
                    : 'bg-slate-50 border-slate-200 opacity-85'
                }`}
              >
                <div className="relative rounded-2xl bg-purple-50/80 border border-purple-200 p-1.5 shrink-0">
                  <SillyCatAvatar
                    skinId={skin.id}
                    mood={isEquipped ? 'happy' : 'idle'}
                    size="md"
                    className={!isUnlocked ? 'grayscale-[45%] opacity-80' : ''}
                  />
                  {!isUnlocked && (
                    <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-slate-700 text-white flex items-center justify-center shadow-xs">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-display font-bold text-base text-[#241645] truncate">
                    {skin.name}
                  </div>
                  <div className={`text-xs font-extrabold ${rarityColor}`}>
                    {skin.title} · {rarityLabel}
                  </div>
                  <p className="text-xs font-semibold text-slate-600 mt-1 line-clamp-2">
                    {skin.description}
                  </p>

                  <div className="mt-2.5">
                    {isEquipped ? (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                        <Check className="w-3.5 h-3.5" />
                        Equipped
                      </span>
                    ) : isUnlocked ? (
                      <button
                        type="button"
                        onClick={() => onEquipSkin(safeTarget, skin.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-extrabold hover:bg-purple-700 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400"
                      >
                        Equip Skin
                      </button>
                    ) : (
                      <span className="text-xs font-extrabold text-amber-700">
                        Unlock: {skin.unlockHint}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
