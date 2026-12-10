export type PlayerCount = 1 | 2 | 3 | 4 | 5;

export type PlayerId = 'p1' | 'p2' | 'p3' | 'p4' | 'p5';

export type PlayerColorKey = 'purple' | 'cyan' | 'pink' | 'amber' | 'sky';

export type ScienceClassId = 1 | 2 | 3 | 4 | 5 | 6;

export interface ScienceLessonClass {
  id: ScienceClassId;
  name: string;
  shortName: string;
  subtitle: string;
  topics: string[];
}

export type GamePhase =
  | 'TITLE'
  | 'IDLE'
  | 'ROLLING'
  | 'MOVING'
  | 'BOT_THINKING'
  | 'QUIZ'
  | 'EVENT'
  | 'CARD_DRAW'
  | 'CARD_TARGET'
  | 'JAIL_CAUGHT'
  | 'JAIL_TURN'
  | 'SKIN_UNLOCK'
  | 'VICTORY';

export type TileType =
  | 'START'
  | 'NORMAL'
  | 'QUIZ'
  | 'BOOST'
  | 'SPILL'
  | 'MYSTERY'
  | 'CARD'
  | 'JAIL'
  | 'GO_TO_JAIL'
  | 'FINISH';

export type PastelPalette = 'purple' | 'cyan' | 'yellow' | 'pink' | 'blue';

export type ScienceIconId =
  | 'beaker'
  | 'atom'
  | 'microscope'
  | 'rocket'
  | 'magnet'
  | 'dna'
  | 'planet'
  | 'prism'
  | 'volcano'
  | 'battery'
  | 'telescope'
  | 'fossil'
  | 'lightning'
  | 'crystal'
  | 'petri'
  | 'gear'
  | 'flask'
  | 'card'
  | 'jail'
  | 'siren'
  | 'trophy';

export interface BoardTile {
  id: number;
  type: TileType;
  title: string;
  subtitle?: string;
  delta?: number;
  palette: PastelPalette;
  icon: ScienceIconId;
  row: number;
  col: number;
  xPct: number;
  yPct: number;
}

export type LabCardId =
  | 'slime_push'
  | 'reverse_magnet'
  | 'star_snatcher'
  | 'quantum_swap'
  | 'jail_zap'
  | 'turbo_jetpack';

export type LabCardEffectType =
  | 'PUSH_BACK'
  | 'STEAL_AND_BACK'
  | 'SWAP_POSITION'
  | 'SEND_TO_JAIL'
  | 'BOOST_SELF';

export interface LabCard {
  id: LabCardId;
  name: string;
  category: 'Sabotage' | 'Trick' | 'Boost';
  shortEffect: string;
  description: string;
  effectType: LabCardEffectType;
  steps?: number;
  starsDelta?: number;
  targetMode: 'OTHER' | 'SELF';
  palette: PastelPalette;
  icon: ScienceIconId;
}

export type CatHatType =
  | 'goggles'
  | 'pinkGlasses'
  | 'beret'
  | 'astro'
  | 'lightning'
  | 'beakerHat'
  | 'wizard'
  | 'crown'
  | 'halo'
  | 'tiara'
  | 'kpopHeadset';

export type SkinRarity = 'COMMON' | 'RARE' | 'SECRET';

export interface CatSkin {
  id: string;
  name: string;
  title: string;
  description: string;
  rarity: SkinRarity;
  unlockCostStars: number;
  unlockByWin?: boolean;
  unlockHint: string;
  furColor: string;
  furShade: string;
  earInner: string;
  coatColor: string;
  coatTrim: string;
  accentColor: string;
  hatType: CatHatType;
}

export interface QuizQuestion {
  id: string;
  classLevel: ScienceClassId;
  category: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  funFact: string;
}

export interface MysteryOutcome {
  id: string;
  title: string;
  description: string;
  catLine: string;
  starsDelta: number;
  stepDelta: number;
  extraTurn?: boolean;
}

export interface PlayerState {
  id: PlayerId;
  name: string;
  isBot: boolean;
  colorKey: PlayerColorKey;
  position: number;
  skinId: string;
  starsThisGame: number;
  quizzesCorrect: number;
  inJail: boolean;
  jailTurnsLeft: number;
  cards: LabCardId[];
  lastRoll?: number;
}

export interface SavedGameSnapshot {
  playerCount: PlayerCount;
  scienceClass: ScienceClassId;
  players: PlayerState[];
  currentPlayerIndex: number;
  turnCount: number;
  lastDiceValue: number | null;
}

export interface PersistentProgress {
  totalStars: number;
  totalWins: number;
  totalQuizzesCorrect: number;
  unlockedSkinIds: string[];
  equippedSkins: Record<PlayerId, string>;
  selectedPlayerCount: PlayerCount;
  selectedClass: ScienceClassId;
  soundEnabled: boolean;
  catVoiceEnabled: boolean;
  speechVoiceEnabled: boolean;
  activeGame: SavedGameSnapshot | null;
}

export type CatMood = 'idle' | 'talking' | 'happy' | 'oops' | 'thinking';

export type MultiplayerMode = 'LOCAL' | 'ONLINE';

export type RoomRole = 'HOST' | 'CLIENT';

export interface LobbyPeerInfo {
  peerId: string;
  playerId: PlayerId;
  name: string;
  skinId: string;
  isHost?: boolean;
}

export type PeerAction =
  | { type: 'ROLL'; fromPlayerId: PlayerId }
  | { type: 'BUY_CARD'; fromPlayerId: PlayerId }
  | { type: 'PLAY_CARD'; fromPlayerId: PlayerId; cardIndex: number }
  | { type: 'CONFIRM_CARD_TARGET'; fromPlayerId: PlayerId; targetIdx: number }
  | { type: 'CANCEL_CARD_TARGET'; fromPlayerId: PlayerId }
  | { type: 'KEEP_DRAWN_CARD'; fromPlayerId: PlayerId; replaceIndex?: number }
  | { type: 'DISCARD_DRAWN_CARD'; fromPlayerId: PlayerId }
  | { type: 'QUIZ_COMPLETE'; fromPlayerId: PlayerId; isCorrect: boolean }
  | { type: 'MYSTERY_CONTINUE'; fromPlayerId: PlayerId }
  | { type: 'JAIL_ACK'; fromPlayerId: PlayerId }
  | { type: 'JAIL_ROLL_RESULT'; fromPlayerId: PlayerId; roll: number; escaped: boolean }
  | { type: 'JAIL_TRY_QUIZ'; fromPlayerId: PlayerId }
  | { type: 'JAIL_PAY_BAIL'; fromPlayerId: PlayerId };

export interface SyncedGameState {
  playerCount: PlayerCount;
  scienceClass: ScienceClassId;
  phase: GamePhase;
  players: PlayerState[];
  currentPlayerIndex: number;
  turnCount: number;
  diceValue: number;
  isRolling: boolean;
  movingPlayerId: PlayerId | null;
  hopTick: number;
  catMood: CatMood;
  isCatTalking: boolean;
  catSpeech: string;
  activeQuiz: QuizQuestion | null;
  isJailQuiz: boolean;
  jailTrapTitle: string;
  activeMystery: MysteryOutcome | null;
  drawnCard: LabCard | null;
  pendingCardPlay: {
    cardIndex: number;
    card: LabCard;
  } | null;
  winnerPlayer: PlayerState | null;
}

export interface ChatMessage {
  id: string;
  senderId: PlayerId;
  senderName: string;
  senderColorKey: PlayerColorKey;
  text: string;
  timestamp: number;
  isSystem?: boolean;
}


