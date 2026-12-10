import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Bot,
  Check,
  Copy,
  GraduationCap,
  Laptop,
  LogOut,
  Play,
  Radio,
  RotateCcw,
  Shirt,
  Sparkles,
  Users,
  Wifi,
} from 'lucide-react';
import { SCIENCE_CLASSES } from '../data/gameData';
import {
  ChatMessage,
  LobbyPeerInfo,
  MultiplayerMode,
  PlayerCount,
  PlayerId,
  RoomRole,
  SavedGameSnapshot,
  ScienceClassId,
} from '../types/game';
import { SillyCatAvatar } from './SillyCatAvatar';
import { MultiplayerChatPanel } from './MultiplayerChatPanel';

interface TitleScreenProps {
  equippedSkinId: string;
  totalStars: number;
  totalWins: number;
  initialPlayerCount: PlayerCount;
  initialClass: ScienceClassId;
  savedGame: SavedGameSnapshot | null;
  multiplayerMode: MultiplayerMode;
  roomRole: RoomRole | null;
  roomCode: string;
  lobbyPeers: LobbyPeerInfo[];
  lobbyStatus: 'IDLE' | 'CREATING' | 'JOINING' | 'CONNECTED';
  lobbyError: string | null;
  chatMessages: ChatMessage[];
  localPlayerId: PlayerId | null;
  onToggleMultiplayerMode: (mode: MultiplayerMode) => void;
  onHostCreateRoom: (playerName: string, scienceClass: ScienceClassId) => void;
  onJoinRoom: (roomCode: string, playerName: string) => void;
  onHostClassChange: (scienceClass: ScienceClassId) => void;
  onLeaveOnlineRoom: () => void;
  onStartOnlineGame: (scienceClass: ScienceClassId) => void;
  onSendChat: (text: string) => void;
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
  multiplayerMode,
  roomRole,
  roomCode,
  lobbyPeers,
  lobbyStatus,
  lobbyError,
  chatMessages,
  localPlayerId,
  onToggleMultiplayerMode,
  onHostCreateRoom,
  onJoinRoom,
  onHostClassChange,
  onLeaveOnlineRoom,
  onStartOnlineGame,
  onSendChat,
  onStartNewGame,
  onResumeGame,
  onOpenWardrobe,
}) => {
  const [selectedCount, setSelectedCount] = useState<PlayerCount>(initialPlayerCount);
  const [selectedClass, setSelectedClass] = useState<ScienceClassId>(initialClass);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const [nickname, setNickname] = useState('Scientist Cat');
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  const activeLesson =
    SCIENCE_CLASSES.find((c) => c.id === selectedClass) ?? SCIENCE_CLASSES[0];
  const selectedPlayerInfo =
    PLAYER_OPTIONS.find((o) => o.count === selectedCount) ?? PLAYER_OPTIONS[0];

  const handleCopyCode = async () => {
    if (!roomCode) return;
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSelectClass = (classId: ScienceClassId) => {
    setSelectedClass(classId);
    if (multiplayerMode === 'ONLINE' && roomRole === 'HOST' && lobbyStatus === 'CONNECTED') {
      onHostClassChange(classId);
    }
  };

  const isOnlineConnected = multiplayerMode === 'ONLINE' && lobbyStatus === 'CONNECTED';
  const isOnlineBusy = lobbyStatus === 'CREATING' || lobbyStatus === 'JOINING';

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
        <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-center space-y-4">
          <div>
            <div className="text-xs font-extrabold text-pink-700 mb-1">
              50-Space Pastel Laboratory Adventure
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#241645] leading-tight">
              Silly Science Cat Volga
            </h1>
            <p className="text-sm font-bold text-slate-600 mt-1 leading-relaxed">
              Play on one computer or turn Multiplayer ON to connect nearby computers (up to 5 players)!
            </p>
          </div>

          {/* Multiplayer ON / OFF Toggle */}
          <div className="rounded-2xl bg-purple-50/90 border-2 border-purple-200 p-1.5 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onToggleMultiplayerMode('LOCAL')}
              className={`min-h-[44px] px-3 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                multiplayerMode === 'LOCAL'
                  ? 'bg-white text-purple-900 border-2 border-purple-300 shadow-xs'
                  : 'text-purple-700 hover:bg-white/60'
              }`}
            >
              <Laptop className="w-4 h-4 shrink-0" />
              <span>Multiplayer: OFF (1 PC)</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleMultiplayerMode('ONLINE')}
              className={`min-h-[44px] px-3 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                multiplayerMode === 'ONLINE'
                  ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white shadow-xs'
                  : 'text-purple-700 hover:bg-white/60'
              }`}
            >
              <Wifi className="w-4 h-4 shrink-0" />
              <span>Multiplayer: ON (Nearby PCs)</span>
            </button>
          </div>

          {multiplayerMode === 'LOCAL' ? (
            <>
              {/* 1. Local Player Count Selector (1 to 5 Players) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-purple-800 uppercase tracking-wide flex items-center gap-1.5">
                    {selectedCount === 1 ? (
                      <Bot className="w-3.5 h-3.5" />
                    ) : (
                      <Users className="w-3.5 h-3.5" />
                    )}
                    Players on One Computer (Max 5)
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
                        onClick={() => handleSelectClass(cls.id)}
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

              {/* Primary Local Actions */}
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
                    {savedGame ? (
                      <RotateCcw className="w-5 h-5" />
                    ) : (
                      <Sparkles className="w-5 h-5" />
                    )}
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
            </>
          ) : (
            /* ONLINE NEARBY-COMPUTER MULTIPLAYER LOBBY */
            <div className="space-y-3.5">
              {lobbyError && (
                <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 px-3.5 py-2.5 text-xs font-extrabold text-rose-900 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{lobbyError}</span>
                </div>
              )}

              {!isOnlineConnected ? (
                <>
                  {/* Player Name + Skin Preview */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="mp-nickname"
                      className="text-xs font-extrabold text-purple-800 uppercase tracking-wide block"
                    >
                      Your Cat Name
                    </label>
                    <div className="flex items-center gap-2.5">
                      <input
                        id="mp-nickname"
                        type="text"
                        maxLength={16}
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder="Enter your name"
                        disabled={isOnlineBusy}
                        className="flex-1 min-h-[44px] rounded-2xl bg-white border-2 border-purple-200 px-3.5 font-display font-bold text-sm text-[#241645] focus:outline-none focus:border-purple-500"
                      />
                      <button
                        type="button"
                        onClick={onOpenWardrobe}
                        className="min-h-[44px] px-4 rounded-2xl bg-yellow-100 text-amber-950 font-display text-sm font-bold border-2 border-amber-300 flex items-center gap-1.5 hover:bg-yellow-200 cursor-pointer whitespace-nowrap"
                      >
                        <Shirt className="w-4 h-4" />
                        <span>Skin</span>
                      </button>
                    </div>
                  </div>

                  {/* Host vs Join Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Host a Room */}
                    <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 p-4 flex flex-col justify-between gap-3">
                      <div>
                        <div className="font-display font-bold text-base text-[#241645] flex items-center gap-1.5">
                          <Radio className="w-4 h-4 text-purple-600" />
                          <span>Create Room (Host)</span>
                        </div>
                        <p className="text-xs font-bold text-slate-600 mt-1">
                          Open a room code on this computer so nearby friends can join (up to 5 players).
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isOnlineBusy}
                        onClick={() => onHostCreateRoom(nickname, selectedClass)}
                        className="w-full min-h-[46px] rounded-2xl bg-gradient-to-r from-violet-600 to-pink-500 text-white font-display font-bold text-sm border-b-4 border-purple-900 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-60"
                      >
                        {lobbyStatus === 'CREATING' ? 'Opening Room...' : 'Create Room Code'}
                      </button>
                    </div>

                    {/* Join a Room */}
                    <div className="rounded-2xl bg-gradient-to-br from-cyan-50 to-sky-50 border-2 border-cyan-200 p-4 flex flex-col justify-between gap-3">
                      <div>
                        <div className="font-display font-bold text-base text-[#241645] flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-cyan-700" />
                          <span>Join Friend&apos;s Room</span>
                        </div>
                        <input
                          type="text"
                          maxLength={4}
                          value={joinCodeInput}
                          onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                          placeholder="4-LETTER CODE"
                          disabled={isOnlineBusy}
                          className="mt-2 w-full min-h-[42px] rounded-xl bg-white border-2 border-cyan-300 px-3 text-center font-display font-bold text-base tracking-[0.25em] uppercase text-[#241645] focus:outline-none focus:border-cyan-600"
                        />
                      </div>

                      <button
                        type="button"
                        disabled={isOnlineBusy || joinCodeInput.trim().length < 4}
                        onClick={() => onJoinRoom(joinCodeInput, nickname)}
                        className="w-full min-h-[46px] rounded-2xl bg-gradient-to-r from-cyan-600 to-sky-600 text-white font-display font-bold text-sm border-b-4 border-sky-900 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {lobbyStatus === 'JOINING' ? 'Connecting...' : 'Join Room'}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* CONNECTED LOBBY VIEW */
                <div className="space-y-3.5">
                  {/* Room Code Banner */}
                  <div className="rounded-2xl bg-gradient-to-r from-purple-100 via-cyan-100 to-pink-100 border-2 border-purple-300 p-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-extrabold text-purple-800 uppercase tracking-wide">
                        {roomRole === 'HOST'
                          ? 'Share This Code With Nearby Computers'
                          : 'Connected To Nearby Room'}
                      </div>
                      <div className="font-display text-3xl font-bold tracking-[0.2em] text-[#241645]">
                        {roomCode}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="min-h-[42px] px-3.5 rounded-xl bg-white border-2 border-purple-300 text-purple-900 font-display font-bold text-xs flex items-center gap-1.5 hover:bg-purple-50 cursor-pointer whitespace-nowrap"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-600" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={onLeaveOnlineRoom}
                        className="min-h-[42px] px-3 rounded-xl bg-rose-50 border-2 border-rose-200 text-rose-800 font-display font-bold text-xs flex items-center gap-1 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Leave</span>
                      </button>
                    </div>
                  </div>

                  {/* Connected Computers List */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-extrabold text-purple-800">
                      <span>Connected Players ({lobbyPeers.length}/5)</span>
                      <span>
                        {lobbyPeers.length < 2
                          ? 'Waiting for friends to join...'
                          : 'Ready to launch!'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {lobbyPeers.map((peer) => (
                        <div
                          key={peer.playerId}
                          className="rounded-2xl bg-white border-2 border-purple-200 px-3 py-2 flex items-center gap-2.5"
                        >
                          <SillyCatAvatar skinId={peer.skinId} size="xs" />
                          <div className="min-w-0 flex-1">
                            <div className="font-display font-bold text-sm text-[#241645] truncate">
                              {peer.name}
                            </div>
                            <div className="text-[11px] font-bold text-purple-700">
                              {peer.isHost ? 'Host Computer' : 'Joined Computer'}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Science Lesson Class Selector (Host edits, Clients see synced value) */}
                  {roomRole === 'HOST' ? (
                    <div className="space-y-1.5">
                      <div className="text-xs font-extrabold text-cyan-800 flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5" />
                        <span>Science Lesson: {activeLesson.name}</span>
                      </div>
                      <div className="grid grid-cols-6 gap-1.5">
                        {SCIENCE_CLASSES.map((cls) => {
                          const active = selectedClass === cls.id;
                          return (
                            <button
                              key={cls.id}
                              type="button"
                              onClick={() => handleSelectClass(cls.id)}
                              className={`min-h-[38px] rounded-xl border-2 font-display font-bold text-xs cursor-pointer transition-all ${
                                active
                                  ? 'bg-cyan-600 border-cyan-800 text-white'
                                  : 'bg-cyan-50 border-cyan-200 text-[#241645] hover:bg-cyan-100'
                              }`}
                            >
                              {cls.shortName}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-cyan-50 border border-cyan-200 px-3.5 py-2.5 text-xs font-extrabold text-cyan-900">
                      Lesson Selected by Host: {SCIENCE_CLASSES.find((c) => c.id === initialClass)?.name ?? activeLesson.name}
                    </div>
                  )}

                  {/* Connected Room Chat */}
                  <MultiplayerChatPanel
                    variant="lobby"
                    messages={chatMessages}
                    localPlayerId={localPlayerId}
                    roomCode={roomCode}
                    onSendMessage={onSendChat}
                  />

                  {/* Launch / Waiting Footer */}
                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    {roomRole === 'HOST' ? (
                      <button
                        type="button"
                        disabled={lobbyPeers.length < 2}
                        onClick={() => onStartOnlineGame(selectedClass)}
                        className="flex-1 min-h-[50px] rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 text-white font-display text-base sm:text-lg font-bold border-b-4 border-purple-900 flex items-center justify-center gap-2 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Sparkles className="w-5 h-5" />
                        <span>
                          {lobbyPeers.length < 2
                            ? 'Need 2+ Computers to Start'
                            : `Start Game (${lobbyPeers.length} Players)!`}
                        </span>
                      </button>
                    ) : (
                      <div className="flex-1 min-h-[50px] rounded-2xl bg-purple-100 border-2 border-purple-300 text-purple-900 font-display font-bold text-sm flex items-center justify-center gap-2 px-4">
                        <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
                        <span>Waiting for Host to start the game...</span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={onOpenWardrobe}
                      className="min-h-[50px] px-5 rounded-2xl bg-yellow-100 text-amber-950 font-display text-base font-bold border-2 border-amber-300 flex items-center justify-center gap-2 hover:bg-yellow-200 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Shirt className="w-5 h-5" />
                      <span>Cat Skins</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
