import { COMBINED_ITEMS, CombinedItem, ComponentId } from '../data/items';

export interface OneAwayMatch {
  item: CombinedItem;
  haveComponent: ComponentId;
  missingComponent: ComponentId;
}

export function countComponents(bench: ComponentId[]): Record<ComponentId, number> {
  const counts: Record<ComponentId, number> = {
    sword: 0,
    bow: 0,
    rod: 0,
    tear: 0,
    vest: 0,
    cloak: 0,
    belt: 0,
    glove: 0,
    spatula: 0,
  };
  for (const id of bench) {
    counts[id] += 1;
  }
  return counts;
}

const TIER_WEIGHT: Record<'S' | 'A' | 'B', number> = { S: 0, A: 1, B: 2 };

export function getCraftableItems(bench: ComponentId[]): CombinedItem[] {
  const counts = countComponents(bench);
  return COMBINED_ITEMS.filter((item) => {
    const [a, b] = item.components;
    if (a === b) {
      return counts[a] >= 2;
    }
    return counts[a] >= 1 && counts[b] >= 1;
  }).sort((x, y) => TIER_WEIGHT[x.slamTier] - TIER_WEIGHT[y.slamTier]);
}

export function getOneAwayItems(bench: ComponentId[]): OneAwayMatch[] {
  const counts = countComponents(bench);
  const matches: OneAwayMatch[] = [];

  for (const item of COMBINED_ITEMS) {
    const [a, b] = item.components;
    if (a === b) {
      if (counts[a] === 1) {
        matches.push({ item, haveComponent: a, missingComponent: a });
      }
    } else {
      const hasA = counts[a] >= 1;
      const hasB = counts[b] >= 1;
      if (hasA && !hasB) {
        matches.push({ item, haveComponent: a, missingComponent: b });
      } else if (hasB && !hasA) {
        matches.push({ item, haveComponent: b, missingComponent: a });
      }
    }
  }

  return matches.sort((x, y) => TIER_WEIGHT[x.item.slamTier] - TIER_WEIGHT[y.item.slamTier]);
}

export function consumeComponents(
  bench: ComponentId[],
  compA: ComponentId,
  compB: ComponentId
): ComponentId[] {
  const next = [...bench];
  const idxA = next.indexOf(compA);
  if (idxA === -1) return bench;
  next.splice(idxA, 1);

  const idxB = next.indexOf(compB);
  if (idxB === -1) return bench;
  next.splice(idxB, 1);

  return next;
}
