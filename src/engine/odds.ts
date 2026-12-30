import {
  ChampionCost,
  GOLD_PER_ROLL,
  PlayerLevel,
  SHOP_ODDS_BY_LEVEL,
  SLOTS_PER_SHOP,
  TIER_POOL_SPECS,
} from '../data/tftRules';

export interface RollOddsInput {
  level: PlayerLevel;
  cost: ChampionCost;
  copiesOwned: number;
  targetCopies: number; // e.g., 3 for 2-star, 9 for 3-star, or copiesOwned + 1
  copiesTakenByOpponents: number;
  otherSameCostTaken: number;
  goldBudget: number;
}

export interface OddsCurvePoint {
  gold: number;
  rolls: number;
  probability: number; // 0..1
}

export interface RollOddsResult {
  copiesNeeded: number;
  remainingTargetCopies: number;
  remainingTierPool: number;
  tierShopChance: number; // 0..1
  singleSlotHitChance: number; // 0..1 for the next copy
  rollsAvailable: number;
  hitProbability: number; // 0..1
  goldFor50Pct: number | null;
  goldFor80Pct: number | null;
  curve: OddsCurvePoint[];
}

/**
 * Exact Markov Dynamic Programming probability of hitting at least `copiesNeeded`
 * copies of a target champion over sequential shop slot draws.
 */
export function calculateRollOdds(input: RollOddsInput): RollOddsResult {
  const spec = TIER_POOL_SPECS[input.cost];
  const tierShopChance = SHOP_ODDS_BY_LEVEL[input.level][input.cost] / 100;

  const copiesOwned = Math.max(0, Math.floor(input.copiesOwned));
  const targetCopies = Math.max(1, Math.floor(input.targetCopies));
  const copiesNeeded = Math.max(0, targetCopies - copiesOwned);

  const copiesTakenByOpponents = Math.max(0, Math.floor(input.copiesTakenByOpponents));
  const totalTargetOut = copiesOwned + copiesTakenByOpponents;
  const remainingTargetCopies = Math.max(0, spec.copiesPerChampion - totalTargetOut);

  const maxOtherUnits = (spec.uniqueChampions - 1) * spec.copiesPerChampion;
  const otherSameCostTaken = Math.min(maxOtherUnits, Math.max(0, Math.floor(input.otherSameCostTaken)));
  const remainingOtherSameCost = maxOtherUnits - otherSameCostTaken;
  const remainingTierPool = remainingTargetCopies + remainingOtherSameCost;

  const goldBudget = Math.max(0, Math.floor(input.goldBudget));
  const rollsAvailable = Math.floor(goldBudget / GOLD_PER_ROLL);

  const singleSlotHitChance =
    remainingTierPool > 0 && remainingTargetCopies > 0
      ? tierShopChance * (remainingTargetCopies / remainingTierPool)
      : 0;

  if (copiesNeeded === 0) {
    return {
      copiesNeeded: 0,
      remainingTargetCopies,
      remainingTierPool,
      tierShopChance,
      singleSlotHitChance,
      rollsAvailable,
      hitProbability: 1,
      goldFor50Pct: 0,
      goldFor80Pct: 0,
      curve: [{ gold: 0, rolls: 0, probability: 1 }],
    };
  }

  if (remainingTargetCopies < copiesNeeded || tierShopChance <= 0 || remainingTierPool <= 0) {
    const maxCurveGold = Math.max(goldBudget, 60);
    const maxCurveRolls = Math.floor(maxCurveGold / GOLD_PER_ROLL);
    const curve: OddsCurvePoint[] = [];
    const step = Math.max(1, Math.floor(maxCurveRolls / 12));
    for (let r = 0; r <= maxCurveRolls; r += step) {
      curve.push({ gold: r * GOLD_PER_ROLL, rolls: r, probability: 0 });
    }
    if (curve[curve.length - 1]?.rolls !== maxCurveRolls) {
      curve.push({ gold: maxCurveRolls * GOLD_PER_ROLL, rolls: maxCurveRolls, probability: 0 });
    }
    return {
      copiesNeeded,
      remainingTargetCopies,
      remainingTierPool,
      tierShopChance,
      singleSlotHitChance,
      rollsAvailable,
      hitProbability: 0,
      goldFor50Pct: null,
      goldFor80Pct: null,
      curve,
    };
  }

  // Evaluate up to max(rollsAvailable, 100 rolls = 200g) so we can find 50%/80% thresholds
  const maxEvalRolls = Math.max(rollsAvailable, 100);
  const dp = new Float64Array(copiesNeeded + 1);
  dp[0] = 1.0;

  let hitProbabilityAtBudget = 0;
  let goldFor50Pct: number | null = null;
  let goldFor80Pct: number | null = null;

  const curveRollsLimit = Math.max(rollsAvailable, 40); // at least 80g on chart
  const rollProbabilities: number[] = [0];

  for (let roll = 1; roll <= maxEvalRolls; roll++) {
    for (let slot = 0; slot < SLOTS_PER_SHOP; slot++) {
      // Traverse backwards so we update in-place cleanly
      for (let k = copiesNeeded - 1; k >= 0; k--) {
        const currentProb = dp[k];
        if (currentProb === 0) continue;

        const remTarget = remainingTargetCopies - k;
        const remPool = remainingTierPool - k;
        const pHit =
          remTarget > 0 && remPool > 0 ? tierShopChance * (remTarget / remPool) : 0;

        if (pHit > 0) {
          dp[k + 1] += currentProb * pHit;
          dp[k] = currentProb * (1 - pHit);
        }
      }
    }

    const pSuccess = Math.min(1, Math.max(0, dp[copiesNeeded]));
    if (roll <= curveRollsLimit) {
      rollProbabilities.push(pSuccess);
    }
    if (roll === rollsAvailable) {
      hitProbabilityAtBudget = pSuccess;
    }
    if (goldFor50Pct === null && pSuccess >= 0.5) {
      goldFor50Pct = roll * GOLD_PER_ROLL;
    }
    if (goldFor80Pct === null && pSuccess >= 0.8) {
      goldFor80Pct = roll * GOLD_PER_ROLL;
    }
  }

  if (rollsAvailable === 0) {
    hitProbabilityAtBudget = 0;
  }

  // Sample clean points for the chart (up to ~25 points)
  const curve: OddsCurvePoint[] = [];
  const step = Math.max(1, Math.ceil(curveRollsLimit / 20));
  for (let r = 0; r <= curveRollsLimit; r += step) {
    curve.push({
      gold: r * GOLD_PER_ROLL,
      rolls: r,
      probability: rollProbabilities[r] ?? 0,
    });
  }
  if (curve[curve.length - 1]?.rolls !== curveRollsLimit) {
    curve.push({
      gold: curveRollsLimit * GOLD_PER_ROLL,
      rolls: curveRollsLimit,
      probability: rollProbabilities[curveRollsLimit] ?? 0,
    });
  }

  return {
    copiesNeeded,
    remainingTargetCopies,
    remainingTierPool,
    tierShopChance,
    singleSlotHitChance,
    rollsAvailable,
    hitProbability: hitProbabilityAtBudget,
    goldFor50Pct,
    goldFor80Pct,
    curve,
  };
}
