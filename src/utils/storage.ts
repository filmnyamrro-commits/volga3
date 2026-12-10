import { CAT_SKINS, LAB_CARDS } from '../data/gameData';
import { LabCardId, PersistentProgress, PlayerCount, PlayerId, ScienceClassId } from '../types/game';

const STORAGE_KEY = 'silly_science_cat_volga_save_v2';

const DEFAULT_EQUIPPED_SKINS: Record<PlayerId, string> = {
  p1: 'lab_classic',
  p2: 'lab_classic',
  p3: 'lab_classic',
  p4: 'lab_classic',
  p5: 'lab_classic',
};

const STARTER_SKIN_IDS = CAT_SKINS.filter((s) => s.unlockCostStars === 0).map((s) => s.id);

export const DEFAULT_PROGRESS: PersistentProgress = {
  totalStars: 0,
  totalWins: 0,
  totalQuizzesCorrect: 0,
  unlockedSkinIds: STARTER_SKIN_IDS,
  equippedSkins: { ...DEFAULT_EQUIPPED_SKINS },
  selectedPlayerCount: 1,
  selectedClass: 1,
  soundEnabled: true,
  catVoiceEnabled: true,
  speechVoiceEnabled: false,
  activeGame: null,
};

export function loadProgress(): PersistentProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem('silly_science_cat_save_v1');
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PersistentProgress> & {
      equippedP1SkinId?: string;
    };

    const validSkinIds = new Set(CAT_SKINS.map((s) => s.id));
    const unlocked = Array.isArray(parsed.unlockedSkinIds)
      ? Array.from(
          new Set([
            ...STARTER_SKIN_IDS,
            ...parsed.unlockedSkinIds.filter((id) => validSkinIds.has(id)),
          ])
        )
      : [...STARTER_SKIN_IDS];

    const equippedSkins: Record<PlayerId, string> = { ...DEFAULT_EQUIPPED_SKINS };
    (['p1', 'p2', 'p3', 'p4', 'p5'] as PlayerId[]).forEach((pid) => {
      const candidate = parsed.equippedSkins?.[pid];
      if (candidate && unlocked.includes(candidate)) {
        equippedSkins[pid] = candidate;
      }
    });
    if (!parsed.equippedSkins && parsed.equippedP1SkinId && unlocked.includes(parsed.equippedP1SkinId)) {
      equippedSkins.p1 = parsed.equippedP1SkinId;
    }

    const playerCount = ([1, 2, 3, 4, 5] as PlayerCount[]).includes(
      parsed.selectedPlayerCount as PlayerCount
    )
      ? (parsed.selectedPlayerCount as PlayerCount)
      : 1;

    const scienceClass = ([1, 2, 3, 4, 5, 6] as ScienceClassId[]).includes(
      parsed.selectedClass as ScienceClassId
    )
      ? (parsed.selectedClass as ScienceClassId)
      : 1;

    const validCardIds = new Set(LAB_CARDS.map((c) => c.id));
    const activeGame =
      parsed.activeGame &&
      Array.isArray(parsed.activeGame.players) &&
      parsed.activeGame.players.length >= 2 &&
      parsed.activeGame.players.length <= 5
        ? {
            ...parsed.activeGame,
            players: parsed.activeGame.players.map((p) => ({
              ...p,
              inJail: Boolean(p.inJail),
              jailTurnsLeft:
                typeof p.jailTurnsLeft === 'number' && p.jailTurnsLeft >= 0
                  ? p.jailTurnsLeft
                  : 0,
              cards: Array.isArray(p.cards)
                ? p.cards.filter((cid): cid is LabCardId => validCardIds.has(cid as LabCardId)).slice(0, 3)
                : (['slime_push'] as LabCardId[]),
            })),
          }
        : null;

    return {
      totalStars:
        typeof parsed.totalStars === 'number' && parsed.totalStars >= 0
          ? parsed.totalStars
          : 0,
      totalWins:
        typeof parsed.totalWins === 'number' && parsed.totalWins >= 0
          ? parsed.totalWins
          : 0,
      totalQuizzesCorrect:
        typeof parsed.totalQuizzesCorrect === 'number' &&
        parsed.totalQuizzesCorrect >= 0
          ? parsed.totalQuizzesCorrect
          : 0,
      unlockedSkinIds: unlocked,
      equippedSkins,
      selectedPlayerCount: playerCount,
      selectedClass: scienceClass,
      soundEnabled:
        typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      catVoiceEnabled:
        typeof parsed.catVoiceEnabled === 'boolean'
          ? parsed.catVoiceEnabled
          : true,
      speechVoiceEnabled:
        typeof parsed.speechVoiceEnabled === 'boolean'
          ? parsed.speechVoiceEnabled
          : false,
      activeGame,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: PersistentProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}
