import { RIOT_CHAMPIONS } from '../data/riotChampions';
import { RIOT_TRAITS, RiotTrait } from '../data/riotTraits';
import { PlacedUnit } from '../data/starterComps';

export type TraitStyleTier = 'inactive' | 'bronze' | 'silver' | 'gold' | 'prismatic' | 'unique';

export interface ActiveTraitStatus {
  trait: RiotTrait;
  count: number;
  activeMinUnits: number;
  nextBreakpoint: number | null;
  styleTier: TraitStyleTier;
  isActive: boolean;
}

const CHAMP_BY_ID = new Map(RIOT_CHAMPIONS.map((c) => [c.id, c]));
const TRAIT_BY_NAME = new Map(RIOT_TRAITS.map((t) => [t.name.toLowerCase(), t]));

const EMBLEM_ITEM_TO_TRAIT: Record<string, string> = {
  'emblem-sword': 'Pentakill',
  'emblem-bow': 'Swiftstriker',
  'emblem-rod': 'Arcanist',
  'emblem-tear': 'K/DA',
  'emblem-vest': 'Bodyguard',
  'emblem-cloak': 'Jazz',
  'emblem-belt': 'Heartsteel',
  'emblem-glove': 'Slayer',
};

function mapStyleCode(code: number): TraitStyleTier {
  if (code === 6) return 'unique';
  if (code >= 5) return 'prismatic';
  if (code === 4) return 'gold';
  if (code === 3) return 'silver';
  if (code >= 1) return 'bronze';
  return 'inactive';
}

const TIER_RANK: Record<TraitStyleTier, number> = {
  prismatic: 5,
  unique: 4,
  gold: 3,
  silver: 2,
  bronze: 1,
  inactive: 0,
};

/**
 * Computes active and partial traits from placed board units.
 * Duplicate champion IDs count only once toward traits (standard TFT rule),
 * while equipped Emblem items add +1 to their matching trait.
 */
export function computeActiveTraits(units: PlacedUnit[]): ActiveTraitStatus[] {
  const seenChamps = new Set<string>();
  const traitCounts = new Map<string, number>();

  for (const u of units) {
    if (!seenChamps.has(u.championId)) {
      seenChamps.add(u.championId);
      const champ = CHAMP_BY_ID.get(u.championId);
      if (champ) {
        for (const tName of champ.traits) {
          const key = tName.toLowerCase();
          traitCounts.set(key, (traitCounts.get(key) ?? 0) + 1);
        }
      }
    }

    // Add +1 for any equipped Set 19 Emblem item
    for (const itemId of u.itemIds) {
      const emblemTrait = EMBLEM_ITEM_TO_TRAIT[itemId];
      if (emblemTrait) {
        const key = emblemTrait.toLowerCase();
        traitCounts.set(key, (traitCounts.get(key) ?? 0) + 1);
      }
    }
  }

  const statuses: ActiveTraitStatus[] = [];

  for (const [key, count] of traitCounts.entries()) {
    const trait = TRAIT_BY_NAME.get(key);
    if (!trait || trait.breakpoints.length === 0) continue;

    let activeMinUnits = 0;
    let activeStyleCode = 0;
    let nextBreakpoint: number | null = null;

    for (const bp of trait.breakpoints) {
      if (count >= bp.minUnits) {
        activeMinUnits = bp.minUnits;
        activeStyleCode = bp.style;
      } else if (nextBreakpoint === null) {
        nextBreakpoint = bp.minUnits;
      }
    }

    const isActive = activeMinUnits > 0;
    const styleTier: TraitStyleTier = isActive ? mapStyleCode(activeStyleCode) : 'inactive';

    statuses.push({
      trait,
      count,
      activeMinUnits,
      nextBreakpoint,
      styleTier,
      isActive,
    });
  }

  return statuses.sort((a, b) => {
    if (a.isActive !== b.isActive) return a.isActive ? -1 : 1;
    if (TIER_RANK[b.styleTier] !== TIER_RANK[a.styleTier]) {
      return TIER_RANK[b.styleTier] - TIER_RANK[a.styleTier];
    }
    if (b.count !== a.count) return b.count - a.count;
    return a.trait.name.localeCompare(b.trait.name);
  });
}
