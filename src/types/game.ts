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
  | 'tiara';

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
