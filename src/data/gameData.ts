import {
  BoardTile,
  CatSkin,
  LabCard,
  LabCardId,
  MysteryOutcome,
  PastelPalette,
  PlayerColorKey,
  QuizQuestion,
  ScienceIconId,
  ScienceLessonClass,
  TileType,
} from '../types/game';

const PALETTES: PastelPalette[] = ['purple', 'cyan', 'yellow', 'pink', 'blue'];

export const PLAYER_COLOR_THEMES: Record<
  PlayerColorKey,
  {
    ring: string;
    bg: string;
    badgeBg: string;
    cardBg: string;
    cardBorder: string;
    barGrad: string;
    iconBg: string;
  }
> = {
  purple: {
    ring: 'border-purple-600',
    bg: 'bg-purple-100',
    badgeBg: 'bg-purple-700 text-white',
    cardBg: 'bg-purple-50',
    cardBorder: 'border-purple-400',
    barGrad: 'from-purple-500 to-pink-500',
    iconBg: 'bg-purple-600',
  },
  cyan: {
    ring: 'border-cyan-600',
    bg: 'bg-cyan-100',
    badgeBg: 'bg-cyan-700 text-white',
    cardBg: 'bg-cyan-50',
    cardBorder: 'border-cyan-400',
    barGrad: 'from-cyan-500 to-sky-500',
    iconBg: 'bg-cyan-600',
  },
  pink: {
    ring: 'border-pink-600',
    bg: 'bg-pink-100',
    badgeBg: 'bg-pink-600 text-white',
    cardBg: 'bg-pink-50',
    cardBorder: 'border-pink-400',
    barGrad: 'from-pink-500 to-rose-400',
    iconBg: 'bg-pink-600',
  },
  amber: {
    ring: 'border-amber-600',
    bg: 'bg-yellow-100',
    badgeBg: 'bg-amber-600 text-white',
    cardBg: 'bg-yellow-50',
    cardBorder: 'border-amber-400',
    barGrad: 'from-amber-500 to-yellow-400',
    iconBg: 'bg-amber-600',
  },
  sky: {
    ring: 'border-sky-600',
    bg: 'bg-sky-100',
    badgeBg: 'bg-sky-700 text-white',
    cardBg: 'bg-sky-50',
    cardBorder: 'border-sky-400',
    barGrad: 'from-sky-500 to-indigo-500',
    iconBg: 'bg-sky-600',
  },
};

export const SCIENCE_CLASSES: ScienceLessonClass[] = [
  {
    id: 1,
    name: 'Class 1 Lesson of Science',
    shortName: 'Class 1',
    subtitle: 'First Explorers (Senses, Plants & Weather)',
    topics: ['5 Senses', 'Living & Non-Living', 'Plant Parts', 'Day & Night', 'Weather'],
  },
  {
    id: 2,
    name: 'Class 2 Lesson of Science',
    shortName: 'Class 2',
    subtitle: 'Curious Builders (Matter, Magnets & Habitats)',
    topics: ['Solid/Liquid/Gas', 'Magnets', 'Animal Habitats', 'Seasons', 'Light & Shadow'],
  },
  {
    id: 3,
    name: 'Class 3 Lesson of Science',
    shortName: 'Class 3',
    subtitle: 'Lab Investigators (Solar System, Forces & Water Cycle)',
    topics: ['Solar System', 'Water Cycle', 'Forces & Motion', 'Food Chains', 'Rocks & Soil'],
  },
  {
    id: 4,
    name: 'Class 4 Lesson of Science',
    shortName: 'Class 4',
    subtitle: 'Spark Inventors (Energy, Circuits & Ecosystems)',
    topics: ['Electric Circuits', 'Sound Waves', 'Ecosystems', 'Weathering', 'Human Body'],
  },
  {
    id: 5,
    name: 'Class 5 Lesson of Science',
    shortName: 'Class 5',
    subtitle: 'Junior Scientists (Atoms, Gravity & Photosynthesis)',
    topics: ['Atoms & Mixtures', 'Gravity & Orbits', 'Photosynthesis', 'Light Prism', 'Earth Layers'],
  },
  {
    id: 6,
    name: 'Class 6 Lesson of Science',
    shortName: 'Class 6',
    subtitle: 'Master Researchers (Cells, DNA, Newton & Elements)',
    topics: ['Cells & DNA', "Newton's Laws", 'Periodic Elements', 'Plate Tectonics', 'Heat Transfer'],
  },
];

export const JAIL_SPACE_ID = 15;

const TILE_TITLES: Record<number, { title: string; icon: ScienceIconId; type?: TileType; delta?: number; subtitle?: string }> = {
  1: { title: 'Lab Entrance', icon: 'flask', type: 'START', subtitle: 'Start' },
  2: { title: 'Bubbling Beaker', icon: 'beaker' },
  3: { title: 'Magnet Corner', icon: 'magnet' },
  4: { title: 'Atom Quiz!', icon: 'atom', type: 'QUIZ', subtitle: 'Quiz +2★' },
  5: { title: 'Tiny Lens', icon: 'microscope' },
  6: { title: 'Rocket Boost', icon: 'rocket', type: 'BOOST', delta: 2, subtitle: '+2 Spaces' },
  7: { title: 'Card Deck!', icon: 'card', type: 'CARD', subtitle: 'Draw Card' },
  8: { title: 'Mystery Flask', icon: 'flask', type: 'MYSTERY', subtitle: 'Surprise!' },
  9: { title: 'Planet Quiz!', icon: 'planet', type: 'QUIZ', subtitle: 'Quiz +2★' },
  10: { title: 'Gear Turn', icon: 'gear' },
  11: { title: 'Slime Spill!', icon: 'beaker', type: 'SPILL', delta: -2, subtitle: '-2 Spaces' },
  12: { title: 'Prism Rainbow', icon: 'prism' },
  13: { title: 'Petri Garden', icon: 'petri' },
  14: { title: 'Dino Quiz!', icon: 'fossil', type: 'QUIZ', subtitle: 'Quiz +2★' },
  15: { title: 'Bubble Jail', icon: 'jail', type: 'JAIL', subtitle: 'Jail Cell' },
  16: { title: 'Turbo Rocket', icon: 'rocket', type: 'BOOST', delta: 3, subtitle: '+3 Spaces' },
  17: { title: 'Mystery Bubble', icon: 'atom', type: 'MYSTERY', subtitle: 'Surprise!' },
  18: { title: 'Card Lab!', icon: 'card', type: 'CARD', subtitle: 'Draw Card' },
  19: { title: 'Spark Quiz!', icon: 'lightning', type: 'QUIZ', subtitle: 'Quiz +2★' },
  20: { title: 'Slime Jail Trap!', icon: 'siren', type: 'GO_TO_JAIL', subtitle: 'Go to Jail!' },
  21: { title: 'DNA Spiral', icon: 'dna' },
  22: { title: 'Fizzy Spill!', icon: 'flask', type: 'SPILL', delta: -2, subtitle: '-2 Spaces' },
  23: { title: 'Orbit Ring', icon: 'planet' },
  24: { title: 'Bio Quiz!', icon: 'microscope', type: 'QUIZ', subtitle: 'Quiz +2★' },
  25: { title: 'Mystery Prism', icon: 'prism', type: 'MYSTERY', subtitle: 'Surprise!' },
  26: { title: 'Fossil Stone', icon: 'fossil' },
  27: { title: 'Magnet Pull', icon: 'magnet', type: 'BOOST', delta: 2, subtitle: '+2 Spaces' },
  28: { title: 'Laser Jail Trap!', icon: 'siren', type: 'GO_TO_JAIL', subtitle: 'Go to Jail!' },
  29: { title: 'Chem Quiz!', icon: 'flask', type: 'QUIZ', subtitle: 'Quiz +2★' },
  30: { title: 'Clockwork Bend', icon: 'gear' },
  31: { title: 'Static Shock', icon: 'lightning' },
  32: { title: 'Gel Spill!', icon: 'petri', type: 'SPILL', delta: -3, subtitle: '-3 Spaces' },
  33: { title: 'Card Vault!', icon: 'card', type: 'CARD', subtitle: 'Draw Card' },
  34: { title: 'Earth Quiz!', icon: 'volcano', type: 'QUIZ', subtitle: 'Quiz +2★' },
  35: { title: 'Quartz Shine', icon: 'crystal' },
  36: { title: 'Hyper Thruster', icon: 'rocket', type: 'BOOST', delta: 3, subtitle: '+3 Spaces' },
  37: { title: 'Mystery Battery', icon: 'battery', type: 'MYSTERY', subtitle: 'Surprise!' },
  38: { title: 'Helix Bridge', icon: 'dna' },
  39: { title: 'Light Quiz!', icon: 'prism', type: 'QUIZ', subtitle: 'Quiz +2★' },
  40: { title: 'Proton Curve', icon: 'atom' },
  41: { title: 'Foam Spill!', icon: 'beaker', type: 'SPILL', delta: -2, subtitle: '-2 Spaces' },
  42: { title: 'Nebula Chart', icon: 'planet' },
  43: { title: 'Ion Surge', icon: 'lightning', type: 'BOOST', delta: 2, subtitle: '+2 Spaces' },
  44: { title: 'Space Quiz!', icon: 'telescope', type: 'QUIZ', subtitle: 'Quiz +2★' },
  45: { title: 'Card Surprise!', icon: 'card', type: 'CARD', subtitle: 'Draw Card' },
  46: { title: 'Mystery Elixir', icon: 'flask', type: 'MYSTERY', subtitle: 'Surprise!' },
  47: { title: 'Gene Vault', icon: 'dna' },
  48: { title: 'Final Quiz!', icon: 'microscope', type: 'QUIZ', subtitle: 'Quiz +2★' },
  49: { title: 'Golden Gear', icon: 'gear' },
  50: { title: 'Eureka Lab!', icon: 'trophy', type: 'FINISH', subtitle: 'Finish!' },
};

export const BOARD_TILES: BoardTile[] = Array.from({ length: 50 }, (_, idx) => {
  const id = idx + 1;
  const row = Math.floor(idx / 10);
  const posInRow = idx % 10;
  const col = row % 2 === 0 ? posInRow : 9 - posInRow;

  const xPct = 6.2 + col * (87.6 / 9);
  const waveOffset = Math.sin(col * 0.8 + row * 1.35) * 1.45;
  const yPct = 11.2 + row * 19.4 + waveOffset;

  const meta = TILE_TITLES[id];
  const palette = PALETTES[(idx + row * 2) % PALETTES.length];

  return {
    id,
    type: meta.type ?? 'NORMAL',
    title: meta.title,
    subtitle: meta.subtitle,
    delta: meta.delta,
    palette,
    icon: meta.icon,
    row,
    col,
    xPct,
    yPct,
  };
});

export const CAT_SKINS: CatSkin[] = [
  {
    id: 'lab_classic',
    name: 'SillyCat Classic',
    title: 'Classic Lab Coat',
    description: 'Sleek black scientist cat with a cute pink bow, yellow eyes, and crisp lab coat.',
    rarity: 'COMMON',
    unlockCostStars: 0,
    unlockHint: 'Starter Skin',
    furColor: '#252136',
    furShade: '#352F4D',
    earInner: '#F9A8D4',
    coatColor: '#FFFFFF',
    coatTrim: '#C4B5FD',
    accentColor: '#EC4899',
    hatType: 'goggles',
  },
  {
    id: 'kpop_idol',
    name: 'SillyCat K-Pop Idol',
    title: 'K-Pop Stage Star',
    description: 'Shines on stage with a pastel lilac idol jacket, neon cyan headset mic, and cute pink bow!',
    rarity: 'RARE',
    unlockCostStars: 0,
    unlockHint: 'Bonus K-Pop Starter Skin!',
    furColor: '#211B33',
    furShade: '#352D52',
    earInner: '#F9A8D4',
    coatColor: '#F3E8FF',
    coatTrim: '#5EEAD4',
    accentColor: '#EC4899',
    hatType: 'kpopHeadset',
  },
  {
    id: 'bubblegum_chemist',
    name: 'Bubbles McPurr',
    title: 'Pastel Chemist',
    description: 'Mixes cotton-candy clouds in a rosy strawberry-pink lab coat.',
    rarity: 'COMMON',
    unlockCostStars: 3,
    unlockHint: 'Win a game or earn 3 Stars',
    furColor: '#231E33',
    furShade: '#383052',
    earInner: '#F472B6',
    coatColor: '#FCE7F3',
    coatTrim: '#F472B6',
    accentColor: '#EC4899',
    hatType: 'pinkGlasses',
  },
  {
    id: 'berry_beret',
    name: 'Mochi Scientist',
    title: 'Lab Artist',
    description: 'Wears a pastel lavender beret while sketching bubbly chemical formulas.',
    rarity: 'COMMON',
    unlockCostStars: 5,
    unlockHint: 'Win a game or earn 5 Stars',
    furColor: '#221E36',
    furShade: '#363054',
    earInner: '#F9A8D4',
    coatColor: '#CCFBF1',
    coatTrim: '#A78BFA',
    accentColor: '#0D9488',
    hatType: 'beret',
  },
  {
    id: 'cosmic_astro',
    name: 'Astro Paw',
    title: 'Space Explorer',
    description: 'Purrs in zero gravity while charting colorful nebulae.',
    rarity: 'RARE',
    unlockCostStars: 9,
    unlockHint: 'Rare Win Drop or 9 Stars',
    furColor: '#1E1B2E',
    furShade: '#312C4A',
    earInner: '#F9A8D4',
    coatColor: '#E0F2FE',
    coatTrim: '#22D3EE',
    accentColor: '#0284C7',
    hatType: 'astro',
  },
  {
    id: 'spark_volt',
    name: 'Zap Kitty',
    title: 'Static Genius',
    description: 'Charged up with cheerful golden lightning science energy!',
    rarity: 'RARE',
    unlockCostStars: 13,
    unlockHint: 'Rare Win Drop or 13 Stars',
    furColor: '#242038',
    furShade: '#3B3459',
    earInner: '#F9A8D4',
    coatColor: '#FEF9C3',
    coatTrim: '#38BDF8',
    accentColor: '#D97706',
    hatType: 'lightning',
  },
  {
    id: 'beaker_head',
    name: 'Dr. Fizz',
    title: 'Potion Master',
    description: 'Balances a bubbling cyan potion beaker right on top of its ears!',
    rarity: 'RARE',
    unlockCostStars: 16,
    unlockHint: 'Rare Win Drop or 16 Stars',
    furColor: '#211C33',
    furShade: '#362E52',
    earInner: '#F472B6',
    coatColor: '#ECFEFF',
    coatTrim: '#06B6D4',
    accentColor: '#0891B2',
    hatType: 'beakerHat',
  },
  {
    id: 'quantum_wizard',
    name: 'Prof. Nebula',
    title: 'Quantum Wizard',
    description: 'Swears physics and magic are basically best friends.',
    rarity: 'RARE',
    unlockCostStars: 20,
    unlockHint: 'Rare Win Drop or 20 Stars',
    furColor: '#201B36',
    furShade: '#362F57',
    earInner: '#F472B6',
    coatColor: '#7C3AED',
    coatTrim: '#FDE047',
    accentColor: '#6D28D9',
    hatType: 'wizard',
  },
  {
    id: 'eureka_royal',
    name: 'Grand Eureka Cat',
    title: 'Royal Laureate',
    description: 'Crowned champion of the Silly Science Laboratory!',
    rarity: 'RARE',
    unlockCostStars: 25,
    unlockHint: 'Rare Win Drop or 25 Stars',
    furColor: '#221D34',
    furShade: '#393154',
    earInner: '#FB7185',
    coatColor: '#C084FC',
    coatTrim: '#FACC15',
    accentColor: '#9333EA',
    hatType: 'crown',
  },
  {
    id: 'prism_angel',
    name: 'Prism Starlight',
    title: 'Celestial Secret',
    description: 'Super rare rainbow-halo cat glowing with pure starlight chemistry!',
    rarity: 'SECRET',
    unlockCostStars: 999,
    unlockByWin: true,
    unlockHint: 'Secret Win Drop (Super Rare!)',
    furColor: '#19152B',
    furShade: '#2F274F',
    earInner: '#F9A8D4',
    coatColor: '#FDF4FF',
    coatTrim: '#FACC15',
    accentColor: '#DB2777',
    hatType: 'halo',
  },
  {
    id: 'galaxy_empress',
    name: 'Crystal Supernova',
    title: 'Cosmic Secret',
    description: 'Super rare crystalline tiara cat forged inside a pastel nebula!',
    rarity: 'SECRET',
    unlockCostStars: 999,
    unlockByWin: true,
    unlockHint: 'Secret Win Drop (Super Rare!)',
    furColor: '#151226',
    furShade: '#2B244D',
    earInner: '#67E8F9',
    coatColor: '#312E81',
    coatTrim: '#67E8F9',
    accentColor: '#0284C7',
    hatType: 'tiara',
  },
];

export function rollVictorySkinReward(unlockedSkinIds: string[]): {
  skin: CatSkin;
  isDuplicate: boolean;
  bonusStars: number;
} {
  const locked = CAT_SKINS.filter((s) => !unlockedSkinIds.includes(s.id));

  if (locked.length === 0) {
    // Player already unlocked all skins! Roll a celebratory bonus star drop
    const r = Math.random();
    const rarity: 'SECRET' | 'RARE' | 'COMMON' =
      r < 0.15 ? 'SECRET' : r < 0.5 ? 'RARE' : 'COMMON';
    const pool = CAT_SKINS.filter((s) => s.rarity === rarity);
    const chosen = pool[Math.floor(Math.random() * pool.length)] ?? CAT_SKINS[0];
    const bonusStars = rarity === 'SECRET' ? 8 : rarity === 'RARE' ? 4 : 2;
    return { skin: chosen, isDuplicate: true, bonusStars };
  }

  const secretPool = locked.filter((s) => s.rarity === 'SECRET');
  const rarePool = locked.filter((s) => s.rarity === 'RARE');
  const commonPool = locked.filter((s) => s.rarity === 'COMMON');

  // Weighted roll: 14% Secret (Super Rare), 42% Rare, 44% Common/Other
  const roll = Math.random();
  let chosenPool: CatSkin[] = [];

  if (roll < 0.14 && secretPool.length > 0) {
    chosenPool = secretPool;
  } else if (roll < 0.56 && rarePool.length > 0) {
    chosenPool = rarePool;
  } else if (commonPool.length > 0) {
    chosenPool = commonPool;
  } else if (rarePool.length > 0) {
    chosenPool = rarePool;
  } else {
    chosenPool = secretPool;
  }

  const chosen =
    chosenPool[Math.floor(Math.random() * chosenPool.length)] ?? locked[0];

  return { skin: chosen, isDuplicate: false, bonusStars: 0 };
}

export const SCIENCE_QUIZZES: QuizQuestion[] = [
  // CLASS 1 SCIENCE LESSON
  {
    id: 'c1_1',
    classLevel: 1,
    category: '5 Senses',
    question: 'Which body part do you use to smell yummy cookies baking?',
    options: ['Ears', 'Nose', 'Knees', 'Elbows'],
    correctIndex: 1,
    funFact: 'Your nose can recognize thousands of different scents!',
  },
  {
    id: 'c1_2',
    classLevel: 1,
    category: 'Plants',
    question: 'Which part of a plant grows underground and drinks up water?',
    options: ['Roots', 'Petals', 'Leaves', 'Seeds'],
    correctIndex: 0,
    funFact: 'Roots hold the plant steady and sip water and nutrients from the soil!',
  },
  {
    id: 'c1_3',
    classLevel: 1,
    category: 'Sky & Space',
    question: 'What bright star warms the Earth during the daytime?',
    options: ['The Moon', 'The Sun', 'A Comet', 'A Rainbow'],
    correctIndex: 1,
    funFact: 'The Sun gives Earth light and warmth so plants and animals can thrive!',
  },
  {
    id: 'c1_4',
    classLevel: 1,
    category: 'Living Things',
    question: 'Which one of these is a living thing that grows and needs water?',
    options: ['A wooden chair', 'A puppy', 'A plastic cup', 'A pebble'],
    correctIndex: 1,
    funFact: 'Living things like puppies and plants grow, need food or water, and breathe!',
  },
  {
    id: 'c1_5',
    classLevel: 1,
    category: 'Weather',
    question: 'What falls from clouds as frozen white flakes on a very cold day?',
    options: ['Snow', 'Sand', 'Leaves', 'Steam'],
    correctIndex: 0,
    funFact: 'Every snowflake is made of tiny ice crystals that form high in cold clouds!',
  },
  {
    id: 'c1_6',
    classLevel: 1,
    category: 'Animals',
    question: 'How many legs does a kitty cat have?',
    options: ['Two', 'Four', 'Six', 'Eight'],
    correctIndex: 1,
    funFact: 'Cats walk softly on four padded paws!',
  },

  // CLASS 2 SCIENCE LESSON
  {
    id: 'c2_1',
    classLevel: 2,
    category: 'Matter',
    question: 'When ice melts in a warm room, what state of matter does it become?',
    options: ['Solid rock', 'Liquid water', 'Iron', 'Sand'],
    correctIndex: 1,
    funFact: 'Heat melts solid ice into liquid water that flows freely!',
  },
  {
    id: 'c2_2',
    classLevel: 2,
    category: 'Magnets',
    question: 'Which object will stick to a magnet?',
    options: ['A rubber eraser', 'A steel paperclip', 'A wooden pencil', 'A cotton sock'],
    correctIndex: 1,
    funFact: 'Magnets attract metals like iron and steel, but not wood or rubber!',
  },
  {
    id: 'c2_3',
    classLevel: 2,
    category: 'Life Cycles',
    question: 'What does a caterpillar change into inside its chrysalis?',
    options: ['A ladybug', 'A butterfly', 'A frog', 'A bee'],
    correctIndex: 1,
    funFact: 'This amazing transformation is called metamorphosis!',
  },
  {
    id: 'c2_4',
    classLevel: 2,
    category: 'Habitats',
    question: 'Which habitat is hot, dry, and home to spiky cactus plants?',
    options: ['Ocean', 'Desert', 'Rainforest', 'Arctic ice'],
    correctIndex: 1,
    funFact: 'Cacti store water inside their thick stems to survive in dry deserts!',
  },
  {
    id: 'c2_5',
    classLevel: 2,
    category: 'Light & Shadow',
    question: 'What happens when your body blocks sunlight on the sidewalk?',
    options: ['A shadow forms', 'Water boils', 'A magnet spins', 'Ice freezes'],
    correctIndex: 0,
    funFact: 'Shadows appear wherever an opaque object blocks light!',
  },
  {
    id: 'c2_6',
    classLevel: 2,
    category: 'Animals',
    question: 'How many legs does every true insect have?',
    options: ['Four', 'Six', 'Eight', 'Ten'],
    correctIndex: 1,
    funFact: 'Insects always have 6 legs, while spiders have 8 legs!',
  },

  // CLASS 3 SCIENCE LESSON
  {
    id: 'c3_1',
    classLevel: 3,
    category: 'Solar System',
    question: 'Which planet is famous for its bright rings made of ice and rock?',
    options: ['Mars', 'Saturn', 'Venus', 'Mercury'],
    correctIndex: 1,
    funFact: 'Saturn has dazzling rings stretching hundreds of thousands of kilometers wide!',
  },
  {
    id: 'c3_2',
    classLevel: 3,
    category: 'Water Cycle',
    question: 'What do we call liquid water turning into water vapor gas from warmth?',
    options: ['Evaporation', 'Freezing', 'Erosion', 'Reflection'],
    correctIndex: 0,
    funFact: 'Sunlight warms puddles and oceans so water evaporates up to form clouds!',
  },
  {
    id: 'c3_3',
    classLevel: 3,
    category: 'Forces',
    question: 'What force slows down a rolling toy car on a fuzzy carpet?',
    options: ['Friction', 'Magnetism', 'Evaporation', 'Echo'],
    correctIndex: 0,
    funFact: 'Rough surfaces create more friction, which slows moving objects faster!',
  },
  {
    id: 'c3_4',
    classLevel: 3,
    category: 'Earth Science',
    question: 'What do scientists call preserved ancient dinosaur bones or footprints in rock?',
    options: ['Crystals', 'Fossils', 'Meteors', 'Magnets'],
    correctIndex: 1,
    funFact: 'Fossils act like stone time capsules from millions of years ago!',
  },
  {
    id: 'c3_5',
    classLevel: 3,
    category: 'Food Chains',
    question: 'What are animals called that eat ONLY plants?',
    options: ['Carnivores', 'Herbivores', 'Decomposers', 'Predators'],
    correctIndex: 1,
    funFact: 'Rabbits, giraffes, and caterpillars are herbivores that eat leaves and plants!',
  },
  {
    id: 'c3_6',
    classLevel: 3,
    category: 'Space',
    question: 'Which planet is nicknamed the Red Planet because of rusty iron dust?',
    options: ['Jupiter', 'Neptune', 'Mars', 'Uranus'],
    correctIndex: 2,
    funFact: 'Robotic rovers drive across Mars studying its red rocks and ancient lakes!',
  },

  // CLASS 4 SCIENCE LESSON
  {
    id: 'c4_1',
    classLevel: 4,
    category: 'Electricity',
    question: 'What must be true for electricity to light up a bulb in a simple circuit?',
    options: ['The loop must be closed', 'The wire must be wooden', 'The battery must be empty', 'The switch must be open'],
    correctIndex: 0,
    funFact: 'Electric current only flows continuously around a complete, closed loop!',
  },
  {
    id: 'c4_2',
    classLevel: 4,
    category: 'Sound & Light',
    question: 'Which travels faster through the air: light or sound?',
    options: ['Sound', 'Light', 'They travel at the same speed', 'Neither travels in air'],
    correctIndex: 1,
    funFact: 'That is why you see a lightning flash before hearing thunder!',
  },
  {
    id: 'c4_3',
    classLevel: 4,
    category: 'Earth Science',
    question: 'What is melted rock called BEFORE it erupts out of a volcano?',
    options: ['Magma', 'Quartz', 'Glacier', 'Basalt'],
    correctIndex: 0,
    funFact: 'Underground it is called magma, and once it flows out onto Earth’s surface it is lava!',
  },
  {
    id: 'c4_4',
    classLevel: 4,
    category: 'Human Body',
    question: 'Which muscular organ pumps oxygen-rich blood throughout your body?',
    options: ['Lungs', 'Stomach', 'Heart', 'Liver'],
    correctIndex: 2,
    funFact: 'Your heart beats about 100,000 times every single day!',
  },
  {
    id: 'c4_5',
    classLevel: 4,
    category: 'Optics',
    question: 'What happens when white sunlight passes through a triangular glass prism?',
    options: ['It freezes', 'It splits into rainbow colors', 'It turns magnetic', 'It becomes sound'],
    correctIndex: 1,
    funFact: 'Different wavelengths of light bend at slightly different angles, revealing a rainbow!',
  },
  {
    id: 'c4_6',
    classLevel: 4,
    category: 'Magnets',
    question: 'What happens when you bring two North poles of magnets close together?',
    options: ['They attract tightly', 'They repel and push apart', 'They melt', 'They lose weight'],
    correctIndex: 1,
    funFact: 'Like magnetic poles repel each other, while opposite poles attract!',
  },

  // CLASS 5 SCIENCE LESSON
  {
    id: 'c5_1',
    classLevel: 5,
    category: 'Chemistry',
    question: 'What two chemical elements combine to form a molecule of pure water (H₂O)?',
    options: ['Hydrogen & Oxygen', 'Helium & Carbon', 'Sodium & Gold', 'Nitrogen & Iron'],
    correctIndex: 0,
    funFact: 'Two hydrogen atoms bond with one oxygen atom to create every drop of H₂O!',
  },
  {
    id: 'c5_2',
    classLevel: 5,
    category: 'Biology',
    question: 'By what process do green plants convert sunlight, water, and CO₂ into sugar?',
    options: ['Respiration', 'Photosynthesis', 'Condensation', 'Fermentation'],
    correctIndex: 1,
    funFact: 'Chlorophyll inside plant leaves captures sunlight energy to power photosynthesis!',
  },
  {
    id: 'c5_3',
    classLevel: 5,
    category: 'Physics',
    question: 'What invisible force keeps Earth and the other planets orbiting around the Sun?',
    options: ['Friction', 'Gravity', 'Static charge', 'Buoyancy'],
    correctIndex: 1,
    funFact: 'The Sun’s enormous mass creates strong gravity that curves planetary orbits!',
  },
  {
    id: 'c5_4',
    classLevel: 5,
    category: 'Chemistry',
    question: 'Mixing baking soda and vinegar releases fizzy bubbles of which gas?',
    options: ['Carbon dioxide', 'Helium', 'Argon', 'Neon'],
    correctIndex: 0,
    funFact: 'An acid-base chemical reaction forms carbon dioxide gas bubbles!',
  },
  {
    id: 'c5_5',
    classLevel: 5,
    category: 'Earth Layers',
    question: 'Which thin outermost rocky layer of the Earth do we live on?',
    options: ['Inner Core', 'Outer Core', 'Mantle', 'Crust'],
    correctIndex: 3,
    funFact: 'Earth’s crust floats atop the hotter, slowly moving mantle beneath it!',
  },
  {
    id: 'c5_6',
    classLevel: 5,
    category: 'Physics',
    question: 'Rubbing a balloon on wool transfers tiny particles called what, causing static?',
    options: ['Protons', 'Electrons', 'Photons', 'Neutrons'],
    correctIndex: 1,
    funFact: 'Extra electrons give the balloon a negative static charge!',
  },

  // CLASS 6 SCIENCE LESSON
  {
    id: 'c6_1',
    classLevel: 6,
    category: 'Cell Biology',
    question: 'Which molecule inside a cell’s nucleus carries genetic instructions?',
    options: ['DNA', 'ATP', 'CO₂', 'NaCl'],
    correctIndex: 0,
    funFact: 'DNA forms a double-helix spiral storing the blueprint for every living organism!',
  },
  {
    id: 'c6_2',
    classLevel: 6,
    category: 'Physics',
    question: "Which of Newton's laws states that an object in motion stays in motion unless acted on by a force?",
    options: ['First Law (Inertia)', 'Third Law (Action-Reaction)', 'Law of Refraction', 'Boyle’s Law'],
    correctIndex: 0,
    funFact: 'Inertia explains why seatbelts keep passengers safe when a car stops suddenly!',
  },
  {
    id: 'c6_3',
    classLevel: 6,
    category: 'Chemistry',
    question: 'On the Periodic Table, what element has the chemical symbol "O" and atomic number 8?',
    options: ['Osmium', 'Oxygen', 'Gold', 'Oganesson'],
    correctIndex: 1,
    funFact: 'Oxygen makes up about 21% of Earth’s atmosphere and is vital for cellular respiration!',
  },
  {
    id: 'c6_4',
    classLevel: 6,
    category: 'Heat Transfer',
    question: 'How does thermal energy travel from the Sun across empty space to reach Earth?',
    options: ['Conduction', 'Convection', 'Radiation', 'Sublimation'],
    correctIndex: 2,
    funFact: 'Electromagnetic radiation can travel through the vacuum of space without needing air!',
  },
  {
    id: 'c6_5',
    classLevel: 6,
    category: 'Geology',
    question: 'What huge moving slabs of Earth’s lithosphere cause earthquakes when they collide?',
    options: ['Tectonic plates', 'Ozone layers', 'Aquifers', 'Jet streams'],
    correctIndex: 0,
    funFact: 'Tectonic plates drift a few centimeters each year, reshaping continents over millennia!',
  },
  {
    id: 'c6_6',
    classLevel: 6,
    category: 'Cell Biology',
    question: 'Which organelle is nicknamed the "powerhouse" because it releases energy for the cell?',
    options: ['Ribosome', 'Mitochondrion', 'Vacuole', 'Golgi body'],
    correctIndex: 1,
    funFact: 'Mitochondria turn sugars into usable ATP energy inside plant and animal cells!',
  },
];

export const MYSTERY_OUTCOMES: MysteryOutcome[] = [
  {
    id: 'm1',
    title: 'Sparkling Discovery!',
    description: 'You found a jar of rainbow starlight tucked behind the microscope.',
    catLine: 'Ooh, shiny! +2 Science Stars and leap 1 space ahead!',
    starsDelta: 2,
    stepDelta: 1,
  },
  {
    id: 'm2',
    title: 'Bouncy Bubble Formula!',
    description: 'SillyCat blew a giant purple soap bubble that carried you forward.',
    catLine: 'Wheee! Float 2 spaces ahead and collect +1 Star!',
    starsDelta: 1,
    stepDelta: 2,
  },
  {
    id: 'm3',
    title: 'Extra Lab Turn!',
    description: 'Your quick timer chimed early! You get to roll the dice again!',
    catLine: 'Meow-velous speed! Take an extra roll right away!',
    starsDelta: 1,
    stepDelta: 0,
    extraTurn: true,
  },
  {
    id: 'm4',
    title: 'Curious Catnip Cloud',
    description: 'A gentle pink cloud drifted past the beaker shelf, giving +3 Stars!',
    catLine: 'Purr-fection! Pocket +3 Science Stars for your wardrobe!',
    starsDelta: 3,
    stepDelta: 0,
  },
  {
    id: 'm5',
    title: 'Oops! Reverse Magnet!',
    description: 'A playful magnet nudged your boots back 1 tiny step, plus 1 consolation Star.',
    catLine: 'Whoopsie-daisy! One step back, but +1 Star for trying!',
    starsDelta: 1,
    stepDelta: -1,
  },
];

export const CAT_BANTER = {
  welcome: [
    'Welcome to Silly Science Cat Volga! Ready to roll the dice and make a silly discovery?',
    'Pink bow ready, yellow eyes sharp! Let us hop to Space 50!',
  ],
  playerTurn: (name: string) => [
    `${name}, your turn! Give that sparkly lab dice a big roll!`,
    `Hypothesis time, ${name}! Let us see how far you hop next!`,
    `Beakers bubbling! Click Roll Dice whenever you are ready, ${name}!`,
  ],
  botTurn: [
    'Robo-Mittens is calibrating its spring-loaded paws...',
    'Beep-boop-meow! Robo-Mittens is shaking the dice!',
  ],
  rolled: (name: string, val: number) => [
    val === 6
      ? `WHOA! ${name} rolled a mighty 6! Super scientific!`
      : val === 1
      ? `A tiny boop of 1 for ${name}! Every step counts in science!`
      : `${name} rolled a ${val}! Hop, hop, hop!`,
  ],
  boost: [
    'Zoom-zoom! Rocket fuel reaction! Blast forward!',
    'Meow-tastic catalysis! Extra spaces unlocked!',
  ],
  spill: [
    'Squishy slime alert! Careful on the slippery lab floor!',
    'Fizz-oops! Better grab a mop, sliding back a little!',
  ],
  quizCorrect: [
    'Purr-fect hypothesis! +2 Science Stars and +1 bonus hop!',
    'Meow-velous brainpower! That answer glowed bright cyan!',
  ],
  quizWrong: [
    'Good experiment! Every wrong guess teaches a new fact—+1 Star for curiosity!',
    'Almost had it! Remember that fun fact for next time!',
  ],
  jailVisiting: [
    'Just visiting Bubble Jail! Wave hello to the slime bubbles!',
    'Phew! Safe visitor pass at Bubble Jail!',
  ],
  jailCaught: (name: string) => [
    `Wee-ooo! ${name} triggered the Lab Jail Trap! Off to Bubble Jail at Space 15!`,
    `Clank! ${name} got zapped into Bubble Jail! Solve a quiz or roll 4+ to escape!`,
  ],
  jailEscape: (name: string) => [
    `JAILBREAK!! ${name} popped free from Bubble Jail!`,
    `Meow-velous escape! ${name} broke out of Bubble Jail!`,
  ],
  jailFail: (name: string) => [
    `Still locked in Bubble Jail, ${name}! Hang tight until next turn!`,
  ],
  victory: (name: string) => [
    `EUREKA!! ${name} reached Space 50 and won the Golden Beaker Trophy!`,
  ],
  cardDraw: (name: string, cardName: string) => [
    `Ooh, ${name} drew the "${cardName}" Lab Card! Save it for a sneaky science move!`,
    `Meow-velous draw! ${name} picked up "${cardName}"!`,
  ],
  cardPushBack: (caster: string, target: string, steps: number) => [
    `SPLASH! ${caster} hit ${target} with a card and sent them ${steps} spaces backwards!`,
    `Whoa! ${caster} pulled ${target} ${steps} spaces back! Sneaky science!`,
  ],
  cardSwap: (caster: string, target: string) => [
    `ZAP-POOF! ${caster} used Quantum Swap to switch places with ${target}!`,
  ],
  cardJailZap: (caster: string, target: string) => [
    `WEE-OOO! ${caster} played Bubble Jail Zap and locked ${target} in Space 15!`,
  ],
  cardBoost: (caster: string, steps: number) => [
    `WHOOSH! ${caster} fired a Turbo Jetpack card to zoom +${steps} spaces forward!`,
  ],
};

export const MAX_HAND_CARDS = 3;
export const CARD_BUY_COST_STARS = 3;

export const LAB_CARDS: LabCard[] = [
  {
    id: 'slime_push',
    name: 'Slime Push Back',
    category: 'Sabotage',
    shortEffect: 'Target -3 Spaces',
    description: 'Splash slippery goo under a teammate so they slide 3 spaces backwards!',
    effectType: 'PUSH_BACK',
    steps: -3,
    targetMode: 'OTHER',
    palette: 'pink',
    icon: 'beaker',
  },
  {
    id: 'reverse_magnet',
    name: 'Reverse Magnet',
    category: 'Sabotage',
    shortEffect: 'Target -5 Spaces',
    description: 'Blast a strong magnetic pull that drags a teammate 5 spaces backwards!',
    effectType: 'PUSH_BACK',
    steps: -5,
    targetMode: 'OTHER',
    palette: 'purple',
    icon: 'magnet',
  },
  {
    id: 'star_snatcher',
    name: 'Star Snatcher',
    category: 'Trick',
    shortEffect: 'Steal 2★ & -2 Spaces',
    description: 'Borrow up to 2 Match Stars from a teammate and nudge them 2 spaces backwards!',
    effectType: 'STEAL_AND_BACK',
    steps: -2,
    starsDelta: 2,
    targetMode: 'OTHER',
    palette: 'yellow',
    icon: 'battery',
  },
  {
    id: 'quantum_swap',
    name: 'Quantum Swap',
    category: 'Trick',
    shortEffect: 'Swap Board Spaces',
    description: 'Teleport through a pastel portal and trade board positions with any teammate!',
    effectType: 'SWAP_POSITION',
    targetMode: 'OTHER',
    palette: 'cyan',
    icon: 'atom',
  },
  {
    id: 'jail_zap',
    name: 'Bubble Jail Zap',
    category: 'Sabotage',
    shortEffect: 'Send Target to Jail',
    description: 'Beam any teammate straight into Bubble Jail at Space 15!',
    effectType: 'SEND_TO_JAIL',
    targetMode: 'OTHER',
    palette: 'blue',
    icon: 'siren',
  },
  {
    id: 'turbo_jetpack',
    name: 'Turbo Jetpack',
    category: 'Boost',
    shortEffect: 'You +3 Spaces',
    description: 'Ignite your fizzing rocket pack to hop yourself 3 spaces forward!',
    effectType: 'BOOST_SELF',
    steps: 3,
    targetMode: 'SELF',
    palette: 'cyan',
    icon: 'rocket',
  },
];

export function getLabCardById(id: LabCardId): LabCard {
  return LAB_CARDS.find((c) => c.id === id) ?? LAB_CARDS[0];
}

export function drawRandomLabCard(preferSabotage = false): LabCard {
  if (preferSabotage) {
    const sabotagePool = LAB_CARDS.filter((c) => c.targetMode === 'OTHER');
    return sabotagePool[Math.floor(Math.random() * sabotagePool.length)] ?? LAB_CARDS[0];
  }
  return LAB_CARDS[Math.floor(Math.random() * LAB_CARDS.length)] ?? LAB_CARDS[0];
}

