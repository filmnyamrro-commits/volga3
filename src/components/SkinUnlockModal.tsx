import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Crown, Gift, Sparkles, Star } from 'lucide-react';
import { CatSkin, SkinRarity } from '../types/game';
import { SillyCatAvatar } from './SillyCatAvatar';

interface SkinUnlockModalProps {
  skin: CatSkin;
  isVictoryDrop?: boolean;
  isDuplicate?: boolean;
  bonusStars?: number;
  onEquip: () => void;
  onKeepCurrent: () => void;
}

const RARITY_STYLES: Record<
  SkinRarity,
  {
    label: string;
    border: string;
    shadow: string;
    headlineColor: string;
    rayPrimary: string;
    raySecondary: string;
    avatarRing: string;
    capsuleBg: string;
  }
> = {
  COMMON: {
    label: 'Common Lab Skin',
    border: 'border-pink-300',
    shadow: 'shadow-[0_26px_70px_rgba(236,72,153,0.3)]',
    headlineColor: 'text-pink-700',
    rayPrimary: '#FDE047',
    raySecondary: '#FBCFE8',
    avatarRing: 'border-purple-300',
    capsuleBg: 'from-pink-100 to-purple-100 border-pink-300',
  },
  RARE: {
    label: 'Rare Lab Skin!',
    border: 'border-cyan-400',
    shadow: 'shadow-[0_26px_70px_rgba(6,182,212,0.35)]',
    headlineColor: 'text-cyan-700',
    rayPrimary: '#67E8F9',
    raySecondary: '#C4B5FD',
    avatarRing: 'border-cyan-400',
    capsuleBg: 'from-cyan-100 to-sky-100 border-cyan-400',
  },
  SECRET: {
    label: 'SECRET SKIN · SUPER RARE!',
    border: 'border-amber-400',
    shadow: 'shadow-[0_28px_80px_rgba(245,158,11,0.45)]',
    headlineColor: 'text-amber-700',
    rayPrimary: '#FDE047',
    raySecondary: '#F472B6',
    avatarRing: 'border-amber-400',
    capsuleBg: 'from-amber-100 via-pink-100 to-cyan-100 border-amber-400',
  },
};

export const SkinUnlockModal: React.FC<SkinUnlockModalProps> = ({
  skin,
  isVictoryDrop = false,
  isDuplicate = false,
  bonusStars = 0,
  onEquip,
  onKeepCurrent,
}) => {
  const [opened, setOpened] = useState(!isVictoryDrop);
  const style = RARITY_STYLES[skin.rarity];

  useEffect(() => {
    if (!isVictoryDrop) {
      setOpened(true);
      return;
    }
    setOpened(false);
    const timer = window.setTimeout(() => setOpened(true), 780);
    return () => window.clearTimeout(timer);
  }, [skin.id, isVictoryDrop]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/60 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.65, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className={`relative w-full max-w-md bg-white rounded-3xl border-4 ${style.border} ${style.shadow} p-6 text-center overflow-hidden`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="skin-unlock-title"
      >
        {!opened ? (
          <div className="py-6 space-y-4">
            <div className="text-xs font-extrabold text-purple-700 flex items-center justify-center gap-1.5">
              <Gift className="w-4 h-4 text-pink-600" />
              <span>Victory Mystery Skin Capsule!</span>
            </div>
            <h2 id="skin-unlock-title" className="font-display text-2xl font-bold text-[#241645]">
              Opening Prize Capsule...
            </h2>
            <div className="flex justify-center py-4">
              <motion.button
                type="button"
                onClick={() => setOpened(true)}
                animate={{
                  rotate: [-8, 8, -10, 10, -6, 6, 0],
                  scale: [1, 1.08, 0.96, 1.1, 1],
                }}
                transition={{ duration: 0.72, repeat: Infinity }}
                className={`w-32 h-32 rounded-3xl bg-gradient-to-br ${style.capsuleBg} border-4 flex flex-col items-center justify-center shadow-lg cursor-pointer`}
              >
                <Gift className="w-14 h-14 text-purple-700" />
                <span className="text-xs font-extrabold text-purple-900 mt-1">Tap to Open</span>
              </motion.button>
            </div>
          </div>
        ) : (
          <>
            <div className={`text-xs font-extrabold ${style.headlineColor} mb-1 flex items-center justify-center gap-1.5`}>
              {skin.rarity === 'SECRET' ? (
                <Crown className="w-4 h-4 text-amber-500" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>
                {isVictoryDrop ? `Victory Reward · ${style.label}` : style.label}
              </span>
            </div>

            <h2 id="skin-unlock-title" className="font-display text-2xl font-bold text-[#241645]">
              {skin.name}
            </h2>
            <div className="text-sm font-bold text-purple-700 mb-3">{skin.title}</div>

            {/* Spinning Starburst Rays + Bouncing Skin */}
            <div className="relative mx-auto w-44 h-44 flex items-center justify-center my-1">
              <svg
                viewBox="0 0 200 200"
                className="animate-ray-spin absolute inset-0 w-full h-full opacity-85"
                aria-hidden="true"
              >
                {Array.from({ length: 12 }).map((_, i) => (
                  <polygon
                    key={i}
                    points="100,100 90,8 110,8"
                    fill={i % 2 === 0 ? style.rayPrimary : style.raySecondary}
                    transform={`rotate(${i * 30} 100 100)`}
                  />
                ))}
              </svg>
              <motion.div
                initial={{ scale: 0.35, rotate: -14 }}
                animate={{ scale: 1.08, rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className={`relative z-10 bg-white/95 rounded-full p-3 border-4 ${style.avatarRing} shadow-lg`}
              >
                <SillyCatAvatar skinId={skin.id} mood="happy" size="lg" />
              </motion.div>
            </div>

            <p className="text-sm font-bold text-slate-700 mt-3 mb-4">
              {skin.description}
            </p>

            {isDuplicate && (
              <div className="mb-4 rounded-2xl bg-amber-50 border-2 border-amber-300 px-3 py-2 text-xs font-extrabold text-amber-900 flex items-center justify-center gap-1.5">
                <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
                <span>
                  Already in Wardrobe! Converted to +{bonusStars} Bonus Science Stars!
                </span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={onEquip}
                className="flex-1 min-h-[48px] rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-display font-bold text-base border-b-4 border-purple-900 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400"
              >
                Equip Now!
              </button>
              <button
                type="button"
                onClick={onKeepCurrent}
                className="flex-1 min-h-[48px] rounded-2xl bg-purple-100 text-purple-900 font-display font-bold text-base border-2 border-purple-200 hover:bg-purple-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400"
              >
                {isDuplicate ? 'Collect & Continue' : 'Keep Current'}
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};
