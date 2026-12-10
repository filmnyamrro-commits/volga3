import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { BOARD_TILES, PLAYER_COLOR_THEMES } from '../data/gameData';
import { BoardTile, PastelPalette, PlayerId, PlayerState } from '../types/game';
import { ScienceIcon } from './ScienceIcons';
import { SillyCatAvatar } from './SillyCatAvatar';

interface GameBoardProps {
  players: PlayerState[];
  currentPlayerIndex: number;
  movingPlayerId: PlayerId | null;
  hopTick: number;
}

const PALETTE_STYLES: Record<
  PastelPalette,
  { bg: string; border: string; numBg: string; numText: string }
> = {
  purple: {
    bg: 'bg-purple-100/95',
    border: 'border-purple-300',
    numBg: 'bg-purple-600',
    numText: 'text-white',
  },
  cyan: {
    bg: 'bg-cyan-100/95',
    border: 'border-cyan-300',
    numBg: 'bg-cyan-700',
    numText: 'text-white',
  },
  yellow: {
    bg: 'bg-yellow-100/95',
    border: 'border-yellow-300',
    numBg: 'bg-amber-600',
    numText: 'text-white',
  },
  pink: {
    bg: 'bg-pink-100/95',
    border: 'border-pink-300',
    numBg: 'bg-pink-600',
    numText: 'text-white',
  },
  blue: {
    bg: 'bg-sky-100/95',
    border: 'border-sky-300',
    numBg: 'bg-sky-700',
    numText: 'text-white',
  },
};

function buildSmoothPath(tiles: BoardTile[]): string {
  if (tiles.length === 0) return '';
  let d = `M ${tiles[0].xPct} ${tiles[0].yPct}`;
  for (let i = 1; i < tiles.length; i++) {
    const prev = tiles[i - 1];
    const curr = tiles[i];
    const midX = (prev.xPct + curr.xPct) / 2;
    const midY = (prev.yPct + curr.yPct) / 2;
    d += ` Q ${prev.xPct} ${prev.yPct}, ${midX} ${midY}`;
  }
  const last = tiles[tiles.length - 1];
  d += ` L ${last.xPct} ${last.yPct}`;
  return d;
}

function getStackOffset(indexInTile: number, totalOnTile: number): [number, number] {
  if (totalOnTile <= 1) return [0, 0];
  if (totalOnTile === 2) {
    return indexInTile === 0 ? [-13, -3] : [13, 3];
  }
  if (totalOnTile === 3) {
    const pts: Array<[number, number]> = [
      [-13, -8],
      [13, -8],
      [0, 8],
    ];
    return pts[indexInTile] ?? [0, 0];
  }
  if (totalOnTile === 4) {
    const pts: Array<[number, number]> = [
      [-13, -9],
      [13, -9],
      [-13, 8],
      [13, 8],
    ];
    return pts[indexInTile] ?? [0, 0];
  }
  const pts5: Array<[number, number]> = [
    [-14, -10],
    [14, -10],
    [0, 0],
    [-14, 10],
    [14, 10],
  ];
  return pts5[indexInTile] ?? [0, 0];
}

export const GameBoard: React.FC<GameBoardProps> = ({
  players,
  currentPlayerIndex,
  movingPlayerId,
  hopTick,
}) => {
  const [inspectedTile, setInspectedTile] = useState<BoardTile | null>(null);
  const pathD = useMemo(() => buildSmoothPath(BOARD_TILES), []);

  return (
    <div className="bg-white/85 backdrop-blur-md rounded-3xl border-4 border-purple-200/90 shadow-[0_14px_38px_rgba(109,40,217,0.12)] p-3 sm:p-4">
      {/* Board Header Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 px-1 border-b border-purple-100 mb-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold text-[#312059]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-violet-500 inline-block" />
            Quiz (+2★)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-cyan-500 inline-block" />
            Boost (+2/+3)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-pink-500 inline-block" />
            Spill (-2/-3)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-amber-400 inline-block" />
            Mystery Lab
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-fuchsia-500 inline-block" />
            Lab Card
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-indigo-600 inline-block" />
            Bubble Jail
          </span>
        </div>

        <div className="text-xs font-bold text-purple-800 min-h-[18px]">
          {inspectedTile ? (
            <span>
              Space {inspectedTile.id}: {inspectedTile.title}
              {inspectedTile.subtitle ? ` (${inspectedTile.subtitle})` : ''}
            </span>
          ) : (
            <span>Hover or tap any space to inspect</span>
          )}
        </div>
      </div>

      {/* Responsive Scrollable Canvas Wrapper on small screens */}
      <div className="overflow-x-auto pb-1">
        <div className="relative min-w-[660px] md:min-w-0 w-full aspect-[10/6.6] rounded-2xl bg-gradient-to-br from-purple-50/90 via-cyan-50/85 to-pink-50/90 border-2 border-cyan-200/80 overflow-hidden">
          {/* Winding SVG Path Track */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="labTrackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C084FC" />
                <stop offset="28%" stopColor="#22D3EE" />
                <stop offset="56%" stopColor="#FACC15" />
                <stop offset="80%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
            <path
              d={pathD}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.95"
            />
            <path
              d={pathD}
              fill="none"
              stroke="url(#labTrackGrad)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1.8 1.2"
            />
          </svg>

          {/* 50 Winding Board Tiles */}
          {BOARD_TILES.map((tile) => {
            const style = PALETTE_STYLES[tile.palette];
            const activePlayerHere = players[currentPlayerIndex]?.position === tile.id;

            const specialRing =
              tile.type === 'FINISH'
                ? 'ring-4 ring-yellow-400 bg-gradient-to-br from-yellow-100 to-amber-200 border-amber-400'
                : tile.type === 'START'
                ? 'ring-2 ring-cyan-400 bg-gradient-to-br from-cyan-100 to-sky-100 border-cyan-400'
                : tile.type === 'JAIL'
                ? 'ring-3 ring-indigo-500 bg-gradient-to-br from-indigo-100 via-purple-100 to-indigo-200 border-indigo-400'
                : tile.type === 'GO_TO_JAIL'
                ? 'ring-2 ring-rose-500 bg-gradient-to-br from-rose-100 to-indigo-100 border-rose-400'
                : tile.type === 'QUIZ'
                ? 'ring-2 ring-violet-400/90'
                : tile.type === 'BOOST'
                ? 'ring-2 ring-cyan-400/90'
                : tile.type === 'SPILL'
                ? 'ring-2 ring-pink-400/90'
                : tile.type === 'MYSTERY'
                ? 'ring-2 ring-amber-400/90'
                : tile.type === 'CARD'
                ? 'ring-2 ring-fuchsia-400/95 bg-gradient-to-br from-fuchsia-50 to-purple-100 border-fuchsia-300'
                : '';

            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => setInspectedTile(tile)}
                onMouseEnter={() => setInspectedTile(tile)}
                style={{
                  left: `${tile.xPct}%`,
                  top: `${tile.yPct}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                aria-label={`Space ${tile.id}: ${tile.title}${tile.subtitle ? `, ${tile.subtitle}` : ''}`}
                className={`group absolute w-[8.4%] h-[15.8%] rounded-2xl border-2 ${style.bg} ${style.border} ${specialRing} ${
                  activePlayerHere ? 'shadow-[0_0_0_3px_rgba(124,58,237,0.35)]' : 'shadow-sm'
                } flex flex-col items-center justify-between p-1 transition-transform duration-150 hover:scale-110 hover:z-20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500 cursor-pointer`}
              >
                <div className="w-full flex items-center justify-between leading-none">
                  <span
                    className={`font-display tabular-nums text-[10px] sm:text-[11px] font-bold px-1.5 py-0.5 rounded-md ${style.numBg} ${style.numText}`}
                  >
                    {tile.id}
                  </span>
                  {tile.type === 'QUIZ' && (
                    <span className="text-[10px] font-extrabold text-violet-700 bg-white/90 px-1 rounded">
                      ?
                    </span>
                  )}
                  {tile.type === 'BOOST' && (
                    <span className="text-[9px] font-extrabold text-cyan-800 bg-white/90 px-1 rounded">
                      +{tile.delta}
                    </span>
                  )}
                  {tile.type === 'SPILL' && (
                    <span className="text-[9px] font-extrabold text-pink-700 bg-white/90 px-1 rounded">
                      {tile.delta}
                    </span>
                  )}
                  {tile.type === 'MYSTERY' && (
                    <span className="text-[10px] font-extrabold text-amber-700 bg-white/90 px-1 rounded">
                      ★
                    </span>
                  )}
                  {tile.type === 'CARD' && (
                    <span className="text-[8px] font-extrabold text-fuchsia-700 bg-white/95 px-1 rounded">
                      CARD
                    </span>
                  )}
                  {tile.type === 'JAIL' && (
                    <span className="text-[8px] font-extrabold text-indigo-800 bg-white/95 px-1 rounded">
                      JAIL
                    </span>
                  )}
                  {tile.type === 'GO_TO_JAIL' && (
                    <span className="text-[9px] font-extrabold text-rose-700 bg-white/95 px-1 rounded">
                      TRAP
                    </span>
                  )}
                  {tile.type === 'START' && (
                    <span className="text-[8px] font-extrabold text-cyan-800 bg-white/90 px-1 rounded">
                      GO
                    </span>
                  )}
                </div>

                <div className="flex-1 flex items-center justify-center w-full">
                  <ScienceIcon id={tile.icon} className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
                </div>

                {(tile.id === 10 || tile.id === 20 || tile.id === 30 || tile.id === 40) && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 text-[10px] font-black text-purple-700 bg-white rounded-full w-4 h-4 flex items-center justify-center border border-purple-300 shadow-xs z-10"
                  >
                    ↓
                  </span>
                )}
              </button>
            );
          })}

          {/* Animated Character Tokens (Up to 5 Players!) */}
          {players.map((player, idx) => {
            const tile = BOARD_TILES[player.position - 1] ?? BOARD_TILES[0];
            const isCurrent = currentPlayerIndex === idx;
            const isHopping = movingPlayerId === player.id;
            const coOccupants = players.filter((p) => p.position === player.position);
            const idxInTile = coOccupants.findIndex((p) => p.id === player.id);
            const [offsetX, offsetY] = getStackOffset(idxInTile, coOccupants.length);
            const theme = PLAYER_COLOR_THEMES[player.colorKey];

            return (
              <motion.div
                key={player.id}
                className="absolute pointer-events-none flex flex-col items-center"
                style={{ zIndex: isCurrent ? 35 : 30 }}
                initial={false}
                animate={{
                  left: `${tile.xPct}%`,
                  top: `${tile.yPct}%`,
                  x: `calc(-50% + ${offsetX}px)`,
                  y: isHopping
                    ? [`calc(-62% + ${offsetY}px)`, `calc(-96% + ${offsetY}px)`, `calc(-62% + ${offsetY}px)`]
                    : `calc(-62% + ${offsetY}px)`,
                  scale: isHopping ? [1, 1.18, 1] : isCurrent ? 1.08 : 0.94,
                }}
                transition={{
                  left: { type: 'spring', stiffness: 320, damping: 24 },
                  top: { type: 'spring', stiffness: 320, damping: 24 },
                  y: isHopping ? { duration: 0.24, ease: 'easeOut' } : { duration: 0.2 },
                  scale: { duration: 0.22 },
                }}
                data-hop={hopTick}
              >
                <div
                  className={`relative rounded-full p-0.5 shadow-md border-2 overflow-hidden ${theme.bg} ${theme.ring} ${
                    isCurrent ? 'ring-4 ring-yellow-300/90' : ''
                  }`}
                >
                  <SillyCatAvatar
                    skinId={player.skinId}
                    isBot={player.isBot}
                    mood={player.inJail ? 'oops' : isHopping ? 'happy' : 'idle'}
                    size="xs"
                  />
                  {player.inJail && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none flex justify-evenly px-1.5"
                    >
                      <span className="w-0.5 h-full bg-indigo-700/85" />
                      <span className="w-0.5 h-full bg-indigo-700/85" />
                      <span className="w-0.5 h-full bg-indigo-700/85" />
                    </div>
                  )}
                </div>
                <span
                  className={`mt-0.5 px-1.5 py-0.2 rounded-full text-[9px] font-extrabold leading-tight shadow-xs whitespace-nowrap ${
                    player.inJail ? 'bg-indigo-700 text-white' : theme.badgeBg
                  }`}
                >
                  {player.inJail ? 'JAIL' : player.isBot ? 'BOT' : player.id.toUpperCase()}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
