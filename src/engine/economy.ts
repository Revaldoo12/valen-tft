import {
  GOLD_PER_XP_PURCHASE,
  MAX_INTEREST,
  PASSIVE_INCOME_PER_ROUND,
  PlayerLevel,
  XP_PER_PURCHASE,
  XP_TO_NEXT_LEVEL,
} from '../data/tftRules';

export function calculateInterest(gold: number): number {
  if (gold < 10) return 0;
  return Math.min(MAX_INTEREST, Math.floor(gold / 10));
}

export function calculateStreakBonus(streak: number): number {
  const s = Math.max(0, Math.floor(streak));
  if (s >= 5) return 3;
  if (s === 4) return 2;
  if (s >= 2) return 1;
  return 0;
}

export interface RoundProjection {
  roundOffset: number;
  startGold: number;
  passive: number;
  interest: number;
  streakBonus: number;
  endGold: number;
}

export interface EconomyProjection {
  rows: RoundProjection[];
  roundsTo50Gold: number | null;
}

export function projectEconomy(
  startGold: number,
  currentStreak: number,
  rounds = 6,
  keepStreak = true
): EconomyProjection {
  const rows: RoundProjection[] = [];
  let gold = Math.max(0, Math.floor(startGold));
  let streak = Math.max(0, Math.floor(currentStreak));
  let roundsTo50Gold: number | null = gold >= 50 ? 0 : null;

  for (let i = 1; i <= rounds; i++) {
    const interest = calculateInterest(gold);
    const streakBonus = calculateStreakBonus(streak);
    const endGold = gold + PASSIVE_INCOME_PER_ROUND + interest + streakBonus;

    rows.push({
      roundOffset: i,
      startGold: gold,
      passive: PASSIVE_INCOME_PER_ROUND,
      interest,
      streakBonus,
      endGold,
    });

    if (roundsTo50Gold === null && endGold >= 50) {
      roundsTo50Gold = i;
    }

    gold = endGold;
    if (keepStreak && streak > 0) {
      streak += 1;
    }
  }

  return { rows, roundsTo50Gold };
}

export interface LevelingCostResult {
  xpNeeded: number;
  xpPurchases: number;
  goldCost: number;
  overflowXp: number;
  remainingGold: number;
  canAffordNow: boolean;
}

export function calculateLevelingCost(
  currentLevel: PlayerLevel,
  currentXp: number,
  targetLevel: PlayerLevel,
  currentGold: number
): LevelingCostResult {
  if (targetLevel <= currentLevel) {
    return {
      xpNeeded: 0,
      xpPurchases: 0,
      goldCost: 0,
      overflowXp: 0,
      remainingGold: Math.max(0, Math.floor(currentGold)),
      canAffordNow: true,
    };
  }

  const maxXpCurrent = XP_TO_NEXT_LEVEL[currentLevel as Exclude<PlayerLevel, 10>];
  const clampedXp = Math.min(Math.max(0, Math.floor(currentXp)), maxXpCurrent - 1);

  let totalXp = maxXpCurrent - clampedXp;
  for (let lvl = currentLevel + 1; lvl < targetLevel; lvl++) {
    totalXp += XP_TO_NEXT_LEVEL[lvl as Exclude<PlayerLevel, 10>];
  }

  const xpPurchases = Math.ceil(totalXp / XP_PER_PURCHASE);
  const goldCost = xpPurchases * GOLD_PER_XP_PURCHASE;
  const overflowXp = xpPurchases * XP_PER_PURCHASE - totalXp;
  const remainingGold = Math.floor(currentGold) - goldCost;

  return {
    xpNeeded: totalXp,
    xpPurchases,
    goldCost,
    overflowXp,
    remainingGold,
    canAffordNow: remainingGold >= 0,
  };
}
