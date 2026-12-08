import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Bot,
  GraduationCap,
  Home,
  Lock,
  MessageCircle,
  Shirt,
  Star,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BOARD_TILES,
  CAT_BANTER,
  CAT_SKINS,
  JAIL_SPACE_ID,
  MYSTERY_OUTCOMES,
  PLAYER_COLOR_THEMES,
  rollVictorySkinReward,
  SCIENCE_CLASSES,
  SCIENCE_QUIZZES,
} from './data/gameData';
import {
  CatMood,
  CatSkin,
  GamePhase,
  MysteryOutcome,
  PersistentProgress,
  PlayerColorKey,
  PlayerCount,
  PlayerId,
  PlayerState,
  QuizQuestion,
  ScienceClassId,
} from './types/game';
import { soundEngine } from './utils/soundEngine';
import { loadProgress, saveProgress } from './utils/storage';
import { LabDecorations } from './components/LabDecorations';
import { GameBoard } from './components/GameBoard';
import { DiceRoller } from './components/DiceRoller';
import { SillyCatCompanion } from './components/SillyCatCompanion';
import { SillyCatAvatar } from './components/SillyCatAvatar';
import { TitleScreen } from './components/TitleScreen';
import { QuizModal } from './components/QuizModal';
import { EventModal } from './components/EventModal';
import { SkinUnlockModal } from './components/SkinUnlockModal';
import { VictoryModal } from './components/VictoryModal';
import { WardrobeModal } from './components/WardrobeModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { LessonSettingsModal } from './components/LessonSettingsModal';
import { JailModal } from './components/JailModal';

const PLAYER_IDS: PlayerId[] = ['p1', 'p2', 'p3', 'p4', 'p5'];
const PLAYER_COLORS: PlayerColorKey[] = ['purple', 'cyan', 'pink', 'amber', 'sky'];

function createInitialPlayers(
  playerCount: PlayerCount,
  equippedSkins: Record<PlayerId, string>
): PlayerState[] {
  if (playerCount === 1) {
    return [
      {
        id: 'p1',
        name: 'You',
        isBot: false,
        colorKey: 'purple',
        position: 1,
        skinId: equippedSkins.p1 ?? 'lab_classic',
        starsThisGame: 0,
        quizzesCorrect: 0,
        inJail: false,
        jailTurnsLeft: 0,
      },
      {
        id: 'p2',
        name: 'Robo-Mittens',
        isBot: true,
        colorKey: 'cyan',
        position: 1,
        skinId: 'cosmic_astro',
        starsThisGame: 0,
        quizzesCorrect: 0,
        inJail: false,
        jailTurnsLeft: 0,
      },
    ];
  }

  return Array.from({ length: playerCount }, (_, idx) => {
    const pid = PLAYER_IDS[idx];
    return {
      id: pid,
      name: `Player ${idx + 1}`,
      isBot: false,
      colorKey: PLAYER_COLORS[idx],
      position: 1,
      skinId: equippedSkins[pid] ?? 'lab_classic',
      starsThisGame: 0,
      quizzesCorrect: 0,
      inJail: false,
      jailTurnsLeft: 0,
    };
  });
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function App() {
  const [progress, setProgress] = useState<PersistentProgress>(() => loadProgress());

  const [playerCount, setPlayerCount] = useState<PlayerCount>(
    () => progress.activeGame?.playerCount ?? progress.selectedPlayerCount
  );
  const [scienceClass, setScienceClass] = useState<ScienceClassId>(
    () => progress.activeGame?.scienceClass ?? progress.selectedClass
  );
  const [phase, setPhase] = useState<GamePhase>('TITLE');
  const [players, setPlayers] = useState<PlayerState[]>(() =>
    progress.activeGame?.players ??
    createInitialPlayers(progress.selectedPlayerCount, progress.equippedSkins)
  );
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState<number>(
    () => progress.activeGame?.currentPlayerIndex ?? 0
  );
  const [turnCount, setTurnCount] = useState<number>(
    () => progress.activeGame?.turnCount ?? 1
  );
  const [diceValue, setDiceValue] = useState<number>(
    () => progress.activeGame?.lastDiceValue ?? 1
  );
  const [isRolling, setIsRolling] = useState(false);
  const [movingPlayerId, setMovingPlayerId] = useState<PlayerId | null>(null);
  const [hopTick, setHopTick] = useState(0);

  // SillyCat companion speech & mood
  const [catMood, setCatMood] = useState<CatMood>('idle');
  const [isCatTalking, setIsCatTalking] = useState(false);
  const [catSpeech, setCatSpeech] = useState<string>(CAT_BANTER.welcome[0]);

  // Modals & Pending Flow States
  const [activeQuiz, setActiveQuiz] = useState<QuizQuestion | null>(null);
  const [isJailQuiz, setIsJailQuiz] = useState(false);
  const [jailTrapTitle, setJailTrapTitle] = useState('Lab Jail Trap!');
  const [activeMystery, setActiveMystery] = useState<MysteryOutcome | null>(null);
  const [unlockedSkinModal, setUnlockedSkinModal] = useState<CatSkin | null>(null);
  const [victoryDropMeta, setVictoryDropMeta] = useState<{
    skin: CatSkin;
    isDuplicate: boolean;
    bonusStars: number;
  } | null>(null);
  const [isVictoryUnlockFlow, setIsVictoryUnlockFlow] = useState(false);
  const [pendingAfterUnlock, setPendingAfterUnlock] = useState<
    | { type: 'NEXT_TURN'; fromPlayerIdx: number; keepTurn?: boolean }
    | { type: 'VICTORY'; winnerIdx: number }
    | null
  >(null);
  const [winnerPlayer, setWinnerPlayer] = useState<PlayerState | null>(null);
  const [showWardrobe, setShowWardrobe] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showLessonSettings, setShowLessonSettings] = useState(false);

  // Quiz history to avoid repeats in a session
  const askedQuizIdsRef = useRef<Set<string>>(new Set());

  // Async run token & timer cleanup
  const runTokenRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const scheduleTimeout = useCallback((fn: () => void, ms: number): number => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const sleep = useCallback(
    (ms: number) =>
      new Promise<void>((resolve) => {
        scheduleTimeout(resolve, ms);
      }),
    [scheduleTimeout]
  );

  // Keep soundEngine flags synced with persistent preferences
  useEffect(() => {
    soundEngine.soundEnabled = progress.soundEnabled;
    soundEngine.catVoiceEnabled = progress.catVoiceEnabled;
    soundEngine.speechVoiceEnabled = progress.speechVoiceEnabled;
  }, [progress.soundEnabled, progress.catVoiceEnabled, progress.speechVoiceEnabled]);

  // Save persistent progress whenever progress or active game changes
  useEffect(() => {
    const shouldSaveActiveGame = phase !== 'TITLE' && phase !== 'VICTORY';
    const nextProgress: PersistentProgress = {
      ...progress,
      selectedPlayerCount: playerCount,
      selectedClass: scienceClass,
      activeGame: shouldSaveActiveGame
        ? {
            playerCount,
            scienceClass,
            players,
            currentPlayerIndex,
            turnCount,
            lastDiceValue: diceValue,
          }
        : phase === 'VICTORY'
        ? null
        : progress.activeGame,
    };
    saveProgress(nextProgress);
  }, [progress, playerCount, scienceClass, players, currentPlayerIndex, turnCount, diceValue, phase]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const catTalkTimerRef = useRef<number | null>(null);
  const speakCat = useCallback(
    (line: string, mood: CatMood = 'talking', meowMood: 'happy' | 'oops' | 'curious' = 'curious') => {
      setCatSpeech(line);
      setCatMood(mood);
      setIsCatTalking(true);
      soundEngine.playCatMeow(meowMood, line);

      if (catTalkTimerRef.current) {
        window.clearTimeout(catTalkTimerRef.current);
      }
      catTalkTimerRef.current = window.setTimeout(() => {
        setIsCatTalking(false);
        setCatMood(mood === 'talking' ? 'idle' : mood);
      }, 1500);
    },
    []
  );

  // Refs to latest state for async sequences
  const playersRef = useRef(players);
  playersRef.current = players;
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const scienceClassRef = useRef(scienceClass);
  scienceClassRef.current = scienceClass;

  const grantStarsAndDetectUnlock = useCallback(
    (starsDelta: number, quizIncrement: number, isWin: boolean): CatSkin | null => {
      const prev = progressRef.current;
      const nextStars = Math.max(0, prev.totalStars + starsDelta);
      const nextWins = prev.totalWins + (isWin ? 1 : 0);
      const nextQuizzes = prev.totalQuizzesCorrect + quizIncrement;

      const newlyUnlocked = CAT_SKINS.filter(
        (skin) =>
          !prev.unlockedSkinIds.includes(skin.id) &&
          !skin.unlockByWin &&
          nextStars >= skin.unlockCostStars
      );

      const nextUnlockedIds = [
        ...prev.unlockedSkinIds,
        ...newlyUnlocked.map((s) => s.id),
      ];

      const updated: PersistentProgress = {
        ...prev,
        totalStars: nextStars,
        totalWins: nextWins,
        totalQuizzesCorrect: nextQuizzes,
        unlockedSkinIds: nextUnlockedIds,
      };

      progressRef.current = updated;
      setProgress(updated);

      return newlyUnlocked[0] ?? null;
    },
    []
  );

  const advanceTurn = useCallback(
    (fromIdx: number, keepTurn = false) => {
      const totalPlayers = playersRef.current.length;
      const nextIdx = keepTurn ? fromIdx : (fromIdx + 1) % totalPlayers;
      if (!keepTurn && nextIdx === 0) {
        setTurnCount((c) => c + 1);
      }
      setCurrentPlayerIndex(nextIdx);

      let nextPlayer = playersRef.current[nextIdx];

      if (nextPlayer.inJail) {
        if (nextPlayer.jailTurnsLeft <= 0) {
          soundEngine.playJailBreak();
          setPlayers((prev) => {
            const updated = [...prev];
            updated[nextIdx] = {
              ...updated[nextIdx],
              inJail: false,
              jailTurnsLeft: 0,
            };
            playersRef.current = updated;
            return updated;
          });
          nextPlayer = playersRef.current[nextIdx];
          speakCat(
            `${nextPlayer.name} finished jail time and popped free! Roll the dice!`,
            'happy',
            'happy'
          );
          setPhase(nextPlayer.isBot ? 'BOT_THINKING' : 'IDLE');
          return;
        }

        if (nextPlayer.isBot) {
          setPhase('BOT_THINKING');
          speakCat('Robo-Mittens is trying to break out of Bubble Jail!', 'thinking', 'curious');
        } else {
          setPhase('JAIL_TURN');
          speakCat(
            `${nextPlayer.name} is in Bubble Jail! Choose a breakout move!`,
            'oops',
            'curious'
          );
        }
        return;
      }

      if (nextPlayer.isBot) {
        setPhase('BOT_THINKING');
        speakCat(pickRandom(CAT_BANTER.botTurn), 'talking', 'curious');
      } else {
        setPhase('IDLE');
        speakCat(
          keepTurn
            ? `${nextPlayer.name} gets a bonus roll!`
            : pickRandom(CAT_BANTER.playerTurn(nextPlayer.name)),
          'talking',
          'curious'
        );
      }
    },
    [speakCat]
  );

  const triggerVictory = useCallback(
    (winnerIdx: number, unlockedSkinOnTurn: CatSkin | null) => {
      const winner = playersRef.current[winnerIdx];
      let totalBonusThisTurn = winner.isBot ? 0 : 5;

      if (!winner.isBot) {
        grantStarsAndDetectUnlock(5, 0, true);
        const drop = rollVictorySkinReward(progressRef.current.unlockedSkinIds);

        if (!drop.isDuplicate) {
          const prev = progressRef.current;
          if (!prev.unlockedSkinIds.includes(drop.skin.id)) {
            const updated: PersistentProgress = {
              ...prev,
              unlockedSkinIds: [...prev.unlockedSkinIds, drop.skin.id],
            };
            progressRef.current = updated;
            setProgress(updated);
          }
        } else if (drop.bonusStars > 0) {
          totalBonusThisTurn += drop.bonusStars;
          const prev = progressRef.current;
          const updated: PersistentProgress = {
            ...prev,
            totalStars: prev.totalStars + drop.bonusStars,
          };
          progressRef.current = updated;
          setProgress(updated);
        }

        const updatedWinner: PlayerState = {
          ...winner,
          starsThisGame: winner.starsThisGame + totalBonusThisTurn,
        };

        setPlayers((prev) => {
          const updated = [...prev];
          updated[winnerIdx] = updatedWinner;
          playersRef.current = updated;
          return updated;
        });

        setVictoryDropMeta(drop);
        setIsVictoryUnlockFlow(true);
        if (drop.skin.rarity === 'SECRET') {
          soundEngine.playSecretUnlock();
        } else {
          soundEngine.playSkinUnlock();
        }
        setUnlockedSkinModal(drop.skin);
        setPendingAfterUnlock({ type: 'VICTORY', winnerIdx });
        setWinnerPlayer(updatedWinner);
        setPhase('SKIN_UNLOCK');
        return;
      }

      if (unlockedSkinOnTurn) {
        setVictoryDropMeta(null);
        setIsVictoryUnlockFlow(false);
        soundEngine.playSkinUnlock();
        setUnlockedSkinModal(unlockedSkinOnTurn);
        setPendingAfterUnlock({ type: 'VICTORY', winnerIdx });
        setWinnerPlayer(winner);
        setPhase('SKIN_UNLOCK');
        return;
      }

      setVictoryDropMeta(null);
      setIsVictoryUnlockFlow(false);
      soundEngine.playVictory();
      speakCat(pickRandom(CAT_BANTER.victory(winner.name)), 'happy', 'happy');
      setWinnerPlayer(winner);
      setPhase('VICTORY');
    },
    [grantStarsAndDetectUnlock, speakCat]
  );

  const animateStepMove = useCallback(
    async (playerIdx: number, targetPosRaw: number, token: number): Promise<number> => {
      const clampedTarget = Math.max(1, Math.min(50, targetPosRaw));
      let currentPos = playersRef.current[playerIdx].position;
      const direction = clampedTarget >= currentPos ? 1 : -1;
      const playerId = playersRef.current[playerIdx].id;

      setPhase('MOVING');
      setMovingPlayerId(playerId);

      let stepNum = 0;
      while (currentPos !== clampedTarget) {
        if (runTokenRef.current !== token) return currentPos;
        currentPos += direction;
        soundEngine.playStepHop(stepNum);
        stepNum += 1;

        setPlayers((prev) => {
          const next = [...prev];
          next[playerIdx] = { ...next[playerIdx], position: currentPos };
          playersRef.current = next;
          return next;
        });
        setHopTick((t) => t + 1);
        await sleep(250);
      }

      if (runTokenRef.current !== token) return currentPos;
      setMovingPlayerId(null);
      return currentPos;
    },
    [sleep]
  );

  const pickNextQuiz = useCallback((): QuizQuestion => {
    const classPool = SCIENCE_QUIZZES.filter(
      (q) => q.classLevel === scienceClassRef.current
    );
    const activePool = classPool.length > 0 ? classPool : SCIENCE_QUIZZES;
    const remaining = activePool.filter(
      (q) => !askedQuizIdsRef.current.has(q.id)
    );
    const pool = remaining.length > 0 ? remaining : activePool;
    if (remaining.length === 0) {
      activePool.forEach((q) => askedQuizIdsRef.current.delete(q.id));
    }
    const chosen = pickRandom(pool);
    askedQuizIdsRef.current.add(chosen.id);
    return chosen;
  }, []);

  const resolveTileEffect = useCallback(
    async (playerIdx: number, landedPos: number, token: number) => {
      if (runTokenRef.current !== token) return;
      const tile = BOARD_TILES[landedPos - 1];
      const activePlayer = playersRef.current[playerIdx];

      if (landedPos >= 50 || tile.type === 'FINISH') {
        triggerVictory(playerIdx, null);
        return;
      }

      if (tile.type === 'BOOST' && tile.delta) {
        soundEngine.playBoost();
        speakCat(pickRandom(CAT_BANTER.boost), 'happy', 'happy');
        await sleep(500);
        if (runTokenRef.current !== token) return;
        const afterBoost = await animateStepMove(playerIdx, landedPos + tile.delta, token);
        if (runTokenRef.current !== token) return;
        if (afterBoost >= 50) {
          triggerVictory(playerIdx, null);
        } else {
          advanceTurn(playerIdx);
        }
        return;
      }

      if (tile.type === 'SPILL' && tile.delta) {
        soundEngine.playSpill();
        speakCat(pickRandom(CAT_BANTER.spill), 'oops', 'oops');
        await sleep(500);
        if (runTokenRef.current !== token) return;
        await animateStepMove(playerIdx, landedPos + tile.delta, token);
        if (runTokenRef.current !== token) return;
        advanceTurn(playerIdx);
        return;
      }

      if (tile.type === 'QUIZ') {
        const quiz = pickNextQuiz();
        if (activePlayer.isBot) {
          speakCat(
            `Robo-Mittens landed on ${tile.title}! Solving Class ${quiz.classLevel} quiz...`,
            'thinking',
            'curious'
          );
          await sleep(950);
          if (runTokenRef.current !== token) return;
          const botCorrect = Math.random() < 0.65;
          if (botCorrect) {
            soundEngine.playCorrect();
            setPlayers((prev) => {
              const next = [...prev];
              next[playerIdx] = {
                ...next[playerIdx],
                quizzesCorrect: next[playerIdx].quizzesCorrect + 1,
                starsThisGame: next[playerIdx].starsThisGame + 2,
              };
              playersRef.current = next;
              return next;
            });
            speakCat(`Robo-Mittens solved "${quiz.category}"! +1 bonus hop!`, 'happy', 'happy');
            await sleep(600);
            if (runTokenRef.current !== token) return;
            const afterBotHop = await animateStepMove(playerIdx, landedPos + 1, token);
            if (runTokenRef.current !== token) return;
            if (afterBotHop >= 50) {
              triggerVictory(playerIdx, null);
            } else {
              advanceTurn(playerIdx);
            }
          } else {
            soundEngine.playWrong();
            speakCat(`Robo-Mittens missed the ${quiz.category} quiz!`, 'talking', 'oops');
            await sleep(750);
            if (runTokenRef.current !== token) return;
            advanceTurn(playerIdx);
          }
          return;
        }

        speakCat(`Class ${quiz.classLevel} quiz time, ${activePlayer.name}!`, 'talking', 'curious');
        setActiveQuiz(quiz);
        setPhase('QUIZ');
        return;
      }

      if (tile.type === 'MYSTERY') {
        const outcome = pickRandom(MYSTERY_OUTCOMES);
        soundEngine.playMystery();
        if (activePlayer.isBot) {
          speakCat(`Robo-Mittens opened a Mystery Flask: ${outcome.title}!`, 'talking', 'curious');
          await sleep(750);
          if (runTokenRef.current !== token) return;
          let pos = landedPos;
          if (outcome.stepDelta !== 0) {
            pos = await animateStepMove(playerIdx, landedPos + outcome.stepDelta, token);
            if (runTokenRef.current !== token) return;
          }
          if (pos >= 50) {
            triggerVictory(playerIdx, null);
          } else {
            advanceTurn(playerIdx, Boolean(outcome.extraTurn));
          }
          return;
        }

        speakCat(outcome.catLine, 'happy', 'happy');
        setActiveMystery(outcome);
        setPhase('EVENT');
        return;
      }

      if (tile.type === 'JAIL') {
        speakCat(pickRandom(CAT_BANTER.jailVisiting), 'happy', 'curious');
        await sleep(500);
        if (runTokenRef.current !== token) return;
        advanceTurn(playerIdx);
        return;
      }

      if (tile.type === 'GO_TO_JAIL') {
        soundEngine.playJailAlarm();
        speakCat(pickRandom(CAT_BANTER.jailCaught(activePlayer.name)), 'oops', 'oops');
        if (activePlayer.isBot) {
          await sleep(850);
          if (runTokenRef.current !== token) return;
          await animateStepMove(playerIdx, JAIL_SPACE_ID, token);
          if (runTokenRef.current !== token) return;
          setPlayers((prev) => {
            const next = [...prev];
            next[playerIdx] = {
              ...next[playerIdx],
              position: JAIL_SPACE_ID,
              inJail: true,
              jailTurnsLeft: 2,
            };
            playersRef.current = next;
            return next;
          });
          advanceTurn(playerIdx);
          return;
        }

        setJailTrapTitle(tile.title);
        setPhase('JAIL_CAUGHT');
        return;
      }

      advanceTurn(playerIdx);
    },
    [advanceTurn, animateStepMove, pickNextQuiz, sleep, speakCat, triggerVictory]
  );

  const executeDiceRoll = useCallback(
    async (playerIdx: number) => {
      const token = runTokenRef.current;
      const activePlayer = playersRef.current[playerIdx];

      setPhase('ROLLING');
      setIsRolling(true);

      for (let i = 0; i < 8; i++) {
        if (runTokenRef.current !== token) return;
        setDiceValue(((i + Math.floor(Math.random() * 5)) % 6) + 1);
        soundEngine.playDiceTick(i);
        await sleep(75);
      }

      if (runTokenRef.current !== token) return;
      const finalRoll = Math.floor(Math.random() * 6) + 1;
      setDiceValue(finalRoll);
      setIsRolling(false);
      soundEngine.playDiceLand();
      speakCat(
        pickRandom(CAT_BANTER.rolled(activePlayer.name, finalRoll)),
        'happy',
        finalRoll === 6 ? 'happy' : 'curious'
      );

      await sleep(320);
      if (runTokenRef.current !== token) return;

      const startPos = playersRef.current[playerIdx].position;
      const landedPos = await animateStepMove(playerIdx, startPos + finalRoll, token);
      if (runTokenRef.current !== token) return;

      await sleep(200);
      if (runTokenRef.current !== token) return;

      await resolveTileEffect(playerIdx, landedPos, token);
    },
    [animateStepMove, resolveTileEffect, sleep, speakCat]
  );

  // Trigger Bot turn automatically (including Bot Jail Breakout!)
  useEffect(() => {
    if (phase !== 'BOT_THINKING') return;
    const current = players[currentPlayerIndex];
    if (!current?.isBot) return;

    const token = runTokenRef.current;
    const id = scheduleTimeout(async () => {
      if (runTokenRef.current !== token) return;

      if (current.inJail) {
        const roll = Math.floor(Math.random() * 6) + 1;
        setDiceValue(roll);
        if (roll >= 4) {
          soundEngine.playJailBreak();
          speakCat(pickRandom(CAT_BANTER.jailEscape(current.name)), 'happy', 'happy');
          setPlayers((prev) => {
            const next = [...prev];
            next[currentPlayerIndex] = {
              ...next[currentPlayerIndex],
              inJail: false,
              jailTurnsLeft: 0,
            };
            playersRef.current = next;
            return next;
          });
          await sleep(500);
          if (runTokenRef.current !== token) return;
          const landedPos = await animateStepMove(
            currentPlayerIndex,
            current.position + roll,
            token
          );
          if (runTokenRef.current !== token) return;
          await resolveTileEffect(currentPlayerIndex, landedPos, token);
        } else {
          soundEngine.playWrong();
          const remaining = Math.max(0, current.jailTurnsLeft - 1);
          setPlayers((prev) => {
            const next = [...prev];
            next[currentPlayerIndex] = {
              ...next[currentPlayerIndex],
              jailTurnsLeft: remaining,
              inJail: remaining > 0,
            };
            playersRef.current = next;
            return next;
          });
          speakCat(
            remaining > 0
              ? `Robo-Mittens rolled ${roll} and is still in Bubble Jail!`
              : 'Robo-Mittens rolled 1-3, but its jail timer finishes next turn!',
            'oops',
            'oops'
          );
          await sleep(700);
          if (runTokenRef.current !== token) return;
          advanceTurn(currentPlayerIndex);
        }
        return;
      }

      executeDiceRoll(currentPlayerIndex);
    }, 850);

    return () => window.clearTimeout(id);
  }, [
    phase,
    currentPlayerIndex,
    players,
    scheduleTimeout,
    executeDiceRoll,
    animateStepMove,
    resolveTileEffect,
    advanceTurn,
    sleep,
    speakCat,
  ]);

  const handleHumanRoll = () => {
    if (phase !== 'IDLE') return;
    if (players[currentPlayerIndex]?.isBot) return;
    soundEngine.playClick();
    executeDiceRoll(currentPlayerIndex);
  };

  const handleAcknowledgeJailCaught = async () => {
    const token = runTokenRef.current;
    const playerIdx = currentPlayerIndex;
    soundEngine.playClick();

    const pos = await animateStepMove(playerIdx, JAIL_SPACE_ID, token);
    if (runTokenRef.current !== token) return;

    setPlayers((prev) => {
      const next = [...prev];
      next[playerIdx] = {
        ...next[playerIdx],
        position: pos,
        inJail: true,
        jailTurnsLeft: 2,
      };
      playersRef.current = next;
      return next;
    });

    advanceTurn(playerIdx);
  };

  const handleJailRollEscapeResult = async (roll: number, escaped: boolean) => {
    const token = runTokenRef.current;
    const playerIdx = currentPlayerIndex;
    const player = playersRef.current[playerIdx];
    soundEngine.playClick();
    setDiceValue(roll);

    if (escaped) {
      setPlayers((prev) => {
        const next = [...prev];
        next[playerIdx] = {
          ...next[playerIdx],
          inJail: false,
          jailTurnsLeft: 0,
        };
        playersRef.current = next;
        return next;
      });
      speakCat(pickRandom(CAT_BANTER.jailEscape(player.name)), 'happy', 'happy');
      const landedPos = await animateStepMove(playerIdx, player.position + roll, token);
      if (runTokenRef.current !== token) return;
      await resolveTileEffect(playerIdx, landedPos, token);
      return;
    }

    const remaining = Math.max(0, player.jailTurnsLeft - 1);
    setPlayers((prev) => {
      const next = [...prev];
      next[playerIdx] = {
        ...next[playerIdx],
        jailTurnsLeft: remaining,
        inJail: remaining > 0,
      };
      playersRef.current = next;
      return next;
    });
    speakCat(
      remaining > 0
        ? pickRandom(CAT_BANTER.jailFail(player.name))
        : `${player.name}'s jail sentence ends—free to roll next turn!`,
      'oops',
      'oops'
    );
    advanceTurn(playerIdx);
  };

  const handleTryJailQuiz = () => {
    soundEngine.playClick();
    const quiz = pickNextQuiz();
    setIsJailQuiz(true);
    setActiveQuiz(quiz);
    setPhase('QUIZ');
  };

  const handlePayJailBail = () => {
    const playerIdx = currentPlayerIndex;
    const player = playersRef.current[playerIdx];
    if (player.starsThisGame < 2) return;
    soundEngine.playJailBreak();
    setPlayers((prev) => {
      const next = [...prev];
      next[playerIdx] = {
        ...next[playerIdx],
        starsThisGame: next[playerIdx].starsThisGame - 2,
        inJail: false,
        jailTurnsLeft: 0,
      };
      playersRef.current = next;
      return next;
    });
    speakCat(
      `${player.name} paid 2 Match Stars bail and popped free! Roll the dice!`,
      'happy',
      'happy'
    );
    setPhase('IDLE');
  };

  const handleQuizComplete = async (isCorrect: boolean) => {
    const token = runTokenRef.current;
    const playerIdx = currentPlayerIndex;
    const wasJailQuiz = isJailQuiz;
    setIsJailQuiz(false);
    setActiveQuiz(null);

    if (wasJailQuiz) {
      const player = playersRef.current[playerIdx];
      if (isCorrect) {
        soundEngine.playJailBreak();
        speakCat(pickRandom(CAT_BANTER.jailEscape(player.name)), 'happy', 'happy');
        setPlayers((prev) => {
          const next = [...prev];
          next[playerIdx] = {
            ...next[playerIdx],
            inJail: false,
            jailTurnsLeft: 0,
            starsThisGame: next[playerIdx].starsThisGame + 1,
            quizzesCorrect: next[playerIdx].quizzesCorrect + 1,
          };
          playersRef.current = next;
          return next;
        });

        const unlockedSkin = grantStarsAndDetectUnlock(1, 1, false);
        const landedPos = await animateStepMove(playerIdx, player.position + 2, token);
        if (runTokenRef.current !== token) return;

        if (landedPos >= 50) {
          triggerVictory(playerIdx, unlockedSkin);
          return;
        }

        if (unlockedSkin) {
          soundEngine.playSkinUnlock();
          setUnlockedSkinModal(unlockedSkin);
          setPendingAfterUnlock({ type: 'NEXT_TURN', fromPlayerIdx: playerIdx });
          setPhase('SKIN_UNLOCK');
          return;
        }

        advanceTurn(playerIdx);
      } else {
        soundEngine.playWrong();
        const remaining = Math.max(0, player.jailTurnsLeft - 1);
        setPlayers((prev) => {
          const next = [...prev];
          next[playerIdx] = {
            ...next[playerIdx],
            jailTurnsLeft: remaining,
            inJail: remaining > 0,
          };
          playersRef.current = next;
          return next;
        });
        speakCat(
          remaining > 0
            ? pickRandom(CAT_BANTER.jailFail(player.name))
            : `${player.name}'s jail sentence ends—free to roll next turn!`,
          'oops',
          'oops'
        );
        advanceTurn(playerIdx);
      }
      return;
    }

    const starsEarned = isCorrect ? 2 : 1;
    if (isCorrect) {
      soundEngine.playCorrect();
      speakCat(pickRandom(CAT_BANTER.quizCorrect), 'happy', 'happy');
    } else {
      soundEngine.playWrong();
      speakCat(pickRandom(CAT_BANTER.quizWrong), 'talking', 'oops');
    }

    setPlayers((prev) => {
      const next = [...prev];
      next[playerIdx] = {
        ...next[playerIdx],
        starsThisGame: next[playerIdx].starsThisGame + starsEarned,
        quizzesCorrect: next[playerIdx].quizzesCorrect + (isCorrect ? 1 : 0),
      };
      playersRef.current = next;
      return next;
    });

    const unlockedSkin = grantStarsAndDetectUnlock(
      starsEarned,
      isCorrect ? 1 : 0,
      false
    );

    let landedPos = playersRef.current[playerIdx].position;
    if (isCorrect) {
      landedPos = await animateStepMove(playerIdx, landedPos + 1, token);
      if (runTokenRef.current !== token) return;
    }

    if (landedPos >= 50) {
      triggerVictory(playerIdx, unlockedSkin);
      return;
    }

    if (unlockedSkin) {
      soundEngine.playSkinUnlock();
      setUnlockedSkinModal(unlockedSkin);
      setPendingAfterUnlock({ type: 'NEXT_TURN', fromPlayerIdx: playerIdx });
      setPhase('SKIN_UNLOCK');
      return;
    }

    advanceTurn(playerIdx);
  };

  const handleMysteryContinue = async () => {
    if (!activeMystery) return;
    const outcome = activeMystery;
    const token = runTokenRef.current;
    const playerIdx = currentPlayerIndex;
    setActiveMystery(null);
    soundEngine.playClick();

    setPlayers((prev) => {
      const next = [...prev];
      next[playerIdx] = {
        ...next[playerIdx],
        starsThisGame: Math.max(0, next[playerIdx].starsThisGame + outcome.starsDelta),
      };
      playersRef.current = next;
      return next;
    });

    const unlockedSkin = grantStarsAndDetectUnlock(outcome.starsDelta, 0, false);

    let pos = playersRef.current[playerIdx].position;
    if (outcome.stepDelta !== 0) {
      pos = await animateStepMove(playerIdx, pos + outcome.stepDelta, token);
      if (runTokenRef.current !== token) return;
    }

    if (pos >= 50) {
      triggerVictory(playerIdx, unlockedSkin);
      return;
    }

    if (unlockedSkin) {
      soundEngine.playSkinUnlock();
      setUnlockedSkinModal(unlockedSkin);
      setPendingAfterUnlock({
        type: 'NEXT_TURN',
        fromPlayerIdx: playerIdx,
        keepTurn: Boolean(outcome.extraTurn),
      });
      setPhase('SKIN_UNLOCK');
      return;
    }

    advanceTurn(playerIdx, Boolean(outcome.extraTurn));
  };

  const handleFinishSkinUnlock = (equipNow: boolean) => {
    if (!unlockedSkinModal) return;
    soundEngine.playClick();

    const targetIdx =
      pendingAfterUnlock?.type === 'VICTORY'
        ? pendingAfterUnlock.winnerIdx
        : pendingAfterUnlock?.type === 'NEXT_TURN'
        ? pendingAfterUnlock.fromPlayerIdx
        : 0;
    const targetPlayer = playersRef.current[targetIdx];
    const targetPlayerId: PlayerId =
      targetPlayer && !targetPlayer.isBot ? targetPlayer.id : 'p1';

    let updatedWinnerSkinId: string | null = null;
    if (equipNow) {
      const targetSkinId = unlockedSkinModal.id;
      updatedWinnerSkinId = targetSkinId;
      setProgress((prev) => {
        const updated: PersistentProgress = {
          ...prev,
          equippedSkins: {
            ...prev.equippedSkins,
            [targetPlayerId]: targetSkinId,
          },
        };
        progressRef.current = updated;
        return updated;
      });
      setPlayers((prev) => {
        const next = prev.map((p) =>
          p.id === targetPlayerId ? { ...p, skinId: targetSkinId } : p
        );
        playersRef.current = next;
        return next;
      });
      if (winnerPlayer && winnerPlayer.id === targetPlayerId) {
        setWinnerPlayer({ ...winnerPlayer, skinId: targetSkinId });
      }
    }

    const pending = pendingAfterUnlock;
    setUnlockedSkinModal(null);
    setIsVictoryUnlockFlow(false);
    setPendingAfterUnlock(null);

    if (pending?.type === 'VICTORY') {
      soundEngine.playVictory();
      const baseWinner = winnerPlayer ?? playersRef.current[pending.winnerIdx];
      const finalWinnerName = baseWinner?.name ?? 'Player';
      if (updatedWinnerSkinId && baseWinner) {
        setWinnerPlayer({ ...baseWinner, skinId: updatedWinnerSkinId });
      }
      speakCat(pickRandom(CAT_BANTER.victory(finalWinnerName)), 'happy', 'happy');
      setPhase('VICTORY');
    } else if (pending?.type === 'NEXT_TURN') {
      advanceTurn(pending.fromPlayerIdx, pending.keepTurn);
    } else {
      setPhase('IDLE');
    }
  };

  const startNewGame = useCallback(
    (chosenCount: PlayerCount, chosenClass: ScienceClassId) => {
      soundEngine.playClick();
      clearAllTimers();
      runTokenRef.current += 1;
      askedQuizIdsRef.current.clear();

      const freshPlayers = createInitialPlayers(
        chosenCount,
        progressRef.current.equippedSkins
      );
      playersRef.current = freshPlayers;
      scienceClassRef.current = chosenClass;

      setPlayerCount(chosenCount);
      setScienceClass(chosenClass);
      setPlayers(freshPlayers);
      setCurrentPlayerIndex(0);
      setTurnCount(1);
      setDiceValue(1);
      setIsRolling(false);
      setMovingPlayerId(null);
      setActiveQuiz(null);
      setIsJailQuiz(false);
      setActiveMystery(null);
      setUnlockedSkinModal(null);
      setVictoryDropMeta(null);
      setIsVictoryUnlockFlow(false);
      setPendingAfterUnlock(null);
      setWinnerPlayer(null);
      setPhase('IDLE');

      const lesson = SCIENCE_CLASSES.find((c) => c.id === chosenClass);
      speakCat(
        chosenCount === 1
          ? `Class ${chosenClass} lab race started! Beat Robo-Mittens to Space 50!`
          : `${chosenCount}-Player ${lesson?.shortName ?? 'Science'} race started! Player 1, roll!`,
        'happy',
        'happy'
      );
    },
    [clearAllTimers, speakCat]
  );

  const handleResumeSavedGame = () => {
    if (!progress.activeGame) return;
    soundEngine.playClick();
    clearAllTimers();
    runTokenRef.current += 1;

    const snap = progress.activeGame;
    playersRef.current = snap.players;
    scienceClassRef.current = snap.scienceClass;
    setPlayerCount(snap.playerCount);
    setScienceClass(snap.scienceClass);
    setPlayers(snap.players);
    setCurrentPlayerIndex(
      snap.currentPlayerIndex < snap.players.length ? snap.currentPlayerIndex : 0
    );
    setTurnCount(snap.turnCount);
    setDiceValue(snap.lastDiceValue ?? 1);
    setIsRolling(false);
    setMovingPlayerId(null);
    setIsJailQuiz(false);

    const safeIdx =
      snap.currentPlayerIndex < snap.players.length ? snap.currentPlayerIndex : 0;
    const active = snap.players[safeIdx];
    if (active?.isBot) {
      setPhase('BOT_THINKING');
    } else if (active?.inJail) {
      setPhase('JAIL_TURN');
    } else {
      setPhase('IDLE');
    }
    speakCat(`Welcome back to Class ${snap.scienceClass}! Turn ${snap.turnCount}!`, 'happy', 'happy');
  };

  const handleReturnToTitle = () => {
    soundEngine.playClick();
    clearAllTimers();
    runTokenRef.current += 1;
    setIsRolling(false);
    setMovingPlayerId(null);
    setActiveQuiz(null);
    setIsJailQuiz(false);
    setActiveMystery(null);
    setUnlockedSkinModal(null);
    setVictoryDropMeta(null);
    setIsVictoryUnlockFlow(false);
    setWinnerPlayer(null);
    setPhase('TITLE');
  };

  const handleEquipSkin = (target: PlayerId, skinId: string) => {
    soundEngine.playClick();
    setProgress((prev) => {
      const updated: PersistentProgress = {
        ...prev,
        equippedSkins: {
          ...prev.equippedSkins,
          [target]: skinId,
        },
      };
      progressRef.current = updated;
      return updated;
    });

    setPlayers((prev) => {
      const next = prev.map((p) =>
        p.id === target && !p.isBot ? { ...p, skinId } : p
      );
      playersRef.current = next;
      return next;
    });
  };

  const handleSelectLessonClass = (classId: ScienceClassId) => {
    soundEngine.playClick();
    scienceClassRef.current = classId;
    setScienceClass(classId);
    setProgress((prev) => ({ ...prev, selectedClass: classId }));
    if (phase !== 'TITLE') {
      speakCat(`Switched to Class ${classId} Lesson of Science!`, 'happy', 'happy');
    }
  };

  const toggleSound = () => {
    setProgress((prev) => {
      const nextSound = !prev.soundEnabled;
      soundEngine.soundEnabled = nextSound;
      if (nextSound) soundEngine.playClick();
      return { ...prev, soundEnabled: nextSound };
    });
  };

  const toggleCatVoice = () => {
    soundEngine.playClick();
    setProgress((prev) => {
      const nextVoice = !prev.catVoiceEnabled;
      soundEngine.catVoiceEnabled = nextVoice;
      return { ...prev, catVoiceEnabled: nextVoice };
    });
  };

  const handlePokeCat = () => {
    const quips = [
      'Meow! Did you know Saturn could float in a giant bathtub?',
      `Purr-fect day for Class ${scienceClass} science experiments!`,
      `Keep collecting Science Stars & winning games to unlock all ${CAT_SKINS.length} cat costumes!`,
      'Hypothesis: You are going to reach Space 50!',
    ];
    speakCat(pickRandom(quips), 'talking', 'happy');
  };

  const activePlayer = players[currentPlayerIndex] ?? players[0];

  return (
    <div className="min-h-screen flex flex-col relative">
      <LabDecorations />

      {/* Top Navigation & Controls Bar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b-2 border-purple-200/80 px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Brand Title */}
          <button
            type="button"
            onClick={handleReturnToTitle}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400 rounded-2xl pr-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-100 to-cyan-100 border-2 border-purple-300 flex items-center justify-center group-hover:scale-105 transition-transform">
              <SillyCatAvatar skinId={progress.equippedSkins.p1} size="xs" />
            </div>
            <span className="font-display text-lg sm:text-2xl font-bold text-[#241645] whitespace-nowrap">
              Silly Science Cat Volga
            </span>
          </button>

          {/* Persistent Stars + Utility Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-yellow-50 border-2 border-amber-200 text-xs font-extrabold text-amber-900">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
              <span className="tabular-nums">{progress.totalStars} Stars</span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowLessonSettings(true);
              }}
              className="min-h-[40px] px-3 rounded-2xl bg-cyan-50 border-2 border-cyan-300 text-cyan-950 text-xs font-extrabold flex items-center gap-1.5 hover:bg-cyan-100 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400"
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Class {scienceClass}</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
              title={progress.soundEnabled ? 'Sound On' : 'Sound Muted'}
              className={`min-h-[40px] px-3 rounded-2xl border-2 text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400 ${
                progress.soundEnabled
                  ? 'bg-sky-50 border-sky-300 text-sky-950 hover:bg-sky-100'
                  : 'bg-slate-100 border-slate-300 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {progress.soundEnabled ? (
                <Volume2 className="w-4 h-4 shrink-0" />
              ) : (
                <VolumeX className="w-4 h-4 shrink-0" />
              )}
              <span className="hidden sm:inline">
                {progress.soundEnabled ? 'SFX On' : 'Muted'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleCatVoice}
              aria-label={progress.catVoiceEnabled ? 'Disable SillyCat meow voice' : 'Enable SillyCat meow voice'}
              title="Toggle SillyCat Meow Voice"
              className={`min-h-[40px] px-3 rounded-2xl border-2 text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400 ${
                progress.catVoiceEnabled
                  ? 'bg-pink-50 border-pink-300 text-pink-950 hover:bg-pink-100'
                  : 'bg-slate-100 border-slate-300 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">
                {progress.catVoiceEnabled ? 'Meow On' : 'Meow Off'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowWardrobe(true);
              }}
              className="min-h-[40px] px-3.5 rounded-2xl bg-purple-100 border-2 border-purple-300 text-purple-950 text-xs font-extrabold flex items-center gap-1.5 hover:bg-purple-200 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400"
            >
              <Shirt className="w-4 h-4 shrink-0" />
              <span>Skins</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowHowToPlay(true);
              }}
              className="min-h-[40px] px-3.5 rounded-2xl bg-yellow-100 border-2 border-amber-300 text-amber-950 text-xs font-extrabold flex items-center gap-1.5 hover:bg-yellow-200 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Rules</span>
            </button>

            {phase !== 'TITLE' && (
              <button
                type="button"
                onClick={handleReturnToTitle}
                className="min-h-[40px] px-3.5 rounded-2xl bg-white border-2 border-purple-200 text-[#241645] text-xs font-extrabold flex items-center gap-1.5 hover:bg-purple-50 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400"
              >
                <Home className="w-4 h-4 shrink-0" />
                <span>Menu</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-4">
        {phase === 'TITLE' ? (
          <TitleScreen
            equippedSkinId={progress.equippedSkins.p1}
            totalStars={progress.totalStars}
            totalWins={progress.totalWins}
            initialPlayerCount={playerCount}
            initialClass={scienceClass}
            savedGame={progress.activeGame}
            onStartNewGame={startNewGame}
            onResumeGame={handleResumeSavedGame}
            onOpenWardrobe={() => {
              soundEngine.playClick();
              setShowWardrobe(true);
            }}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Winding 50-Space Board */}
            <section className="lg:col-span-8" aria-label="Science Adventure Game Board">
              <GameBoard
                players={players}
                currentPlayerIndex={currentPlayerIndex}
                movingPlayerId={movingPlayerId}
                hopTick={hopTick}
              />
            </section>

            {/* Right Control & SillyCat Sidebar */}
            <aside className="lg:col-span-4 space-y-4">
              <DiceRoller
                diceValue={diceValue}
                isRolling={isRolling}
                phase={phase}
                currentPlayer={activePlayer}
                onRoll={handleHumanRoll}
              />

              <SillyCatCompanion
                skinId={progress.equippedSkins.p1}
                mood={catMood}
                isTalking={isCatTalking}
                speechText={catSpeech}
                onPokeCat={handlePokeCat}
              />

              {/* Player Positions & Progress Panel (Up to 5 Racers) */}
              <div className="bg-white/90 backdrop-blur-md rounded-3xl border-4 border-purple-200 shadow-[0_12px_30px_rgba(109,40,217,0.1)] p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-extrabold text-purple-800">
                  <span>Lab Racers · Class {scienceClass}</span>
                  <span className="tabular-nums">Turn {turnCount}</span>
                </div>

                {players.map((p, idx) => {
                  const isActive = currentPlayerIndex === idx;
                  const pct = Math.round((p.position / 50) * 100);
                  const theme = PLAYER_COLOR_THEMES[p.colorKey];

                  return (
                    <div
                      key={p.id}
                      className={`rounded-2xl p-2.5 border-2 transition-all ${
                        isActive
                          ? `${theme.cardBg} ${theme.cardBorder} shadow-xs`
                          : 'bg-slate-50/70 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0 ${theme.iconBg}`}
                          >
                            {p.isBot ? (
                              <Bot className="w-3.5 h-3.5" />
                            ) : (
                              <User className="w-3.5 h-3.5" />
                            )}
                          </span>
                          <span className="font-display font-bold text-sm text-[#241645] truncate">
                            {p.name}
                          </span>
                          {p.inJail && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-indigo-700 shrink-0">
                              <Lock className="w-3 h-3" />
                              <span>Jail ({p.jailTurnsLeft})</span>
                            </span>
                          )}
                        </div>

                        <div className="text-xs font-extrabold text-purple-900 tabular-nums shrink-0">
                          Space {p.position}/50
                        </div>
                      </div>

                      <div className="w-full h-2 rounded-full bg-white border border-purple-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 bg-gradient-to-r ${theme.barGrad}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="mt-1 flex items-center justify-between text-[11px] font-bold text-slate-600">
                        <span className="tabular-nums">+{p.starsThisGame} Stars</span>
                        <span className="tabular-nums">{p.quizzesCorrect} Quizzes</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
        )}
      </main>

      {/* Modals */}
      <AnimatePresence>
        {phase === 'QUIZ' && activeQuiz && (
          <QuizModal
            quiz={activeQuiz}
            playerName={activePlayer.name}
            playerSkinId={activePlayer.skinId}
            isJailBreakout={isJailQuiz}
            onComplete={handleQuizComplete}
          />
        )}

        {phase === 'EVENT' && activeMystery && (
          <EventModal
            outcome={activeMystery}
            playerName={activePlayer.name}
            onContinue={handleMysteryContinue}
          />
        )}

        {(phase === 'JAIL_CAUGHT' || phase === 'JAIL_TURN') && (
          <JailModal
            mode={phase === 'JAIL_CAUGHT' ? 'CAUGHT' : 'TURN'}
            player={activePlayer}
            trapTitle={jailTrapTitle}
            onAcknowledgeCaught={handleAcknowledgeJailCaught}
            onRollEscapeResult={handleJailRollEscapeResult}
            onTryQuizEscape={handleTryJailQuiz}
            onPayStarBail={handlePayJailBail}
          />
        )}

        {phase === 'SKIN_UNLOCK' && unlockedSkinModal && (
          <SkinUnlockModal
            skin={unlockedSkinModal}
            isVictoryDrop={isVictoryUnlockFlow}
            isDuplicate={isVictoryUnlockFlow ? Boolean(victoryDropMeta?.isDuplicate) : false}
            bonusStars={isVictoryUnlockFlow ? victoryDropMeta?.bonusStars ?? 0 : 0}
            onEquip={() => handleFinishSkinUnlock(true)}
            onKeepCurrent={() => handleFinishSkinUnlock(false)}
          />
        )}

        {phase === 'VICTORY' && winnerPlayer && (
          <VictoryModal
            winner={winnerPlayer}
            turnCount={turnCount}
            rewardDrop={victoryDropMeta}
            onPlayAgain={() => startNewGame(playerCount, scienceClass)}
            onOpenWardrobe={() => {
              soundEngine.playClick();
              setShowWardrobe(true);
            }}
          />
        )}

        {showWardrobe && (
          <WardrobeModal
            unlockedSkinIds={progress.unlockedSkinIds}
            equippedSkins={progress.equippedSkins}
            totalStars={progress.totalStars}
            totalWins={progress.totalWins}
            playerCount={playerCount}
            onEquipSkin={handleEquipSkin}
            onClose={() => {
              soundEngine.playClick();
              setShowWardrobe(false);
            }}
          />
        )}

        {showLessonSettings && (
          <LessonSettingsModal
            selectedClass={scienceClass}
            onSelectClass={handleSelectLessonClass}
            onClose={() => {
              soundEngine.playClick();
              setShowLessonSettings(false);
            }}
          />
        )}

        {showHowToPlay && (
          <HowToPlayModal
            onClose={() => {
              soundEngine.playClick();
              setShowHowToPlay(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
