export type ChampionCost = 1 | 2 | 3 | 4 | 5;
export type PlayerLevel = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export const SHOP_ODDS_BY_LEVEL: Record<PlayerLevel, Record<ChampionCost, number>> = {
  2: { 1: 100, 2: 0, 3: 0, 4: 0, 5: 0 },
  3: { 1: 75, 2: 25, 3: 0, 4: 0, 5: 0 },
  4: { 1: 55, 2: 30, 3: 15, 4: 0, 5: 0 },
  5: { 1: 45, 2: 33, 3: 20, 4: 2, 5: 0 },
  6: { 1: 30, 2: 40, 3: 25, 4: 5, 5: 0 },
  7: { 1: 19, 2: 30, 3: 40, 4: 10, 5: 1 },
  8: { 1: 18, 2: 25, 3: 32, 4: 22, 5: 3 },
  9: { 1: 10, 2: 20, 3: 25, 4: 35, 5: 10 },
  10: { 1: 5, 2: 10, 3: 20, 4: 40, 5: 25 },
};

export interface TierPoolSpec {
  cost: ChampionCost;
  copiesPerChampion: number;
  uniqueChampions: number;
  label: string;
}

export const TIER_POOL_SPECS: Record<ChampionCost, TierPoolSpec> = {
  1: { cost: 1, copiesPerChampion: 30, uniqueChampions: 14, label: '1-Cost' },
  2: { cost: 2, copiesPerChampion: 25, uniqueChampions: 13, label: '2-Cost' },
  3: { cost: 3, copiesPerChampion: 18, uniqueChampions: 13, label: '3-Cost' },
  4: { cost: 4, copiesPerChampion: 10, uniqueChampions: 12, label: '4-Cost' },
  5: { cost: 5, copiesPerChampion: 9, uniqueChampions: 8, label: '5-Cost' },
};

export const XP_TO_NEXT_LEVEL: Record<Exclude<PlayerLevel, 10>, number> = {
  2: 2,
  3: 6,
  4: 10,
  5: 20,
  6: 36,
  7: 48,
  8: 76,
  9: 84,
};

export const PASSIVE_INCOME_PER_ROUND = 5;
export const MAX_INTEREST = 5;
export const GOLD_PER_ROLL = 2;
export const SLOTS_PER_SHOP = 5;
export const XP_PER_PURCHASE = 4;
export const GOLD_PER_XP_PURCHASE = 4;

export interface TempoCheckpoint {
  id: string;
  strategy: string;
  targetStage: string;
  targetLevel: PlayerLevel;
  minGoldToRoll: number;
  focus: string;
}

export const TEMPO_CHECKPOINTS: TempoCheckpoint[] = [
  {
    id: 'reroll-1cost',
    strategy: 'Slow Roll 1-Cost',
    targetStage: 'Stage 3-1 sampai 3-5',
    targetLevel: 5,
    minGoldToRoll: 50,
    focus: 'Jangan beli XP di Stage 2. Tahan 50 gold di Lv 5, roll kelebihan gold tiap ronde sampai unit utama 3-star.',
  },
  {
    id: 'reroll-2cost',
    strategy: 'Slow Roll 2-Cost',
    targetStage: 'Stage 3-2',
    targetLevel: 6,
    minGoldToRoll: 50,
    focus: 'Naik ke Lv 6 di 3-2, stabilkan board seperlunya, lalu slow roll di atas 50 gold untuk 2-cost 3-star.',
  },
  {
    id: 'reroll-3cost',
    strategy: 'Slow Roll 3-Cost',
    targetStage: 'Stage 3-5 / 4-1',
    targetLevel: 7,
    minGoldToRoll: 50,
    focus: 'Capai Lv 7 secepatnya sambil menjaga ekonomi 50g. Mulai roll saat peluang 3-cost naik ke 40%.',
  },
  {
    id: 'fast-8',
    strategy: 'Fast 8 (4-Cost Carry)',
    targetStage: 'Stage 4-2',
    targetLevel: 8,
    minGoldToRoll: 30,
    focus: 'Naik Lv 8 di 4-2 dengan sisa minimal 30-40 gold untuk rolldown mencari 4-cost 2-star dan frontline.',
  },
  {
    id: 'fast-9',
    strategy: 'Fast 9 (5-Cost Cap)',
    targetStage: 'Stage 5-1 / 5-2',
    targetLevel: 9,
    minGoldToRoll: 30,
    focus: 'Hanya lakukan saat winstreak atau punya augment ekonomi. Naik Lv 9 lalu ganti board ke 5-cost.',
  },
];
