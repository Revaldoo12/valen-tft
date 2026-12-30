import { describe, expect, it } from 'vitest';
import { BASE_COMPONENTS, COMBINED_ITEMS, ITEM_BY_ID } from '../../data/items';
import { META_DECKS } from '../../data/metaDecks';
import { RIOT_AUGMENTS } from '../../data/riotAugments';
import { RIOT_CHAMPIONS } from '../../data/riotChampions';
import { RIOT_TRAITS } from '../../data/riotTraits';
import { SHOP_ODDS_BY_LEVEL } from '../../data/tftRules';
import { decodeCompFromCode, encodeCompToCode, getRecommendedBisItems } from '../compShare';
import {
  calculateInterest,
  calculateLevelingCost,
  calculateStreakBonus,
  projectEconomy,
} from '../economy';
import { consumeComponents, getCraftableItems, getOneAwayItems } from '../itemMatcher';
import { exportLocalBackup, importLocalBackup } from '../localBackup';
import { calculateRollOdds } from '../odds';
import { computeActiveTraits } from '../traits';

describe('TFT Item Database & Matcher', () => {
  it('contains all 9 base components and all 45 unique unordered combinations', () => {
    expect(BASE_COMPONENTS).toHaveLength(9);
    expect(COMBINED_ITEMS).toHaveLength(45);

    const keys = new Set(
      COMBINED_ITEMS.map((item) => [...item.components].sort().join('+'))
    );
    expect(keys.size).toBe(45);
  });

  it('finds craftable items including duplicate components only when count >= 2', () => {
    const singleSword = getCraftableItems(['sword', 'tear']);
    expect(singleSword.map((i) => i.id)).toEqual(['spear-of-shojin']);

    const doubleSword = getCraftableItems(['sword', 'sword']);
    expect(doubleSword.map((i) => i.id)).toEqual(['deathblade']);
  });

  it('finds 1-component-away items accurately', () => {
    const oneAway = getOneAwayItems(['belt']);
    expect(oneAway.length).toBe(9);
    const warmogs = oneAway.find((m) => m.item.id === 'warmogs-armor');
    expect(warmogs?.missingComponent).toBe('belt');
  });

  it('consumes exact components without mutating original bench', () => {
    const bench = ['sword', 'tear', 'sword'] as const;
    const after = consumeComponents([...bench], 'sword', 'tear');
    expect(after).toEqual(['sword']);

    const afterDouble = consumeComponents(['sword', 'sword', 'bow'], 'sword', 'sword');
    expect(afterDouble).toEqual(['bow']);
  });
});

describe('TFT Shop Odds & Markov Roll Calculator', () => {
  it('all level shop odds sum to 100%', () => {
    for (const odds of Object.values(SHOP_ODDS_BY_LEVEL)) {
      const sum = odds[1] + odds[2] + odds[3] + odds[4] + odds[5];
      expect(sum).toBe(100);
    }
  });

  it('returns 100% if player already owns enough copies', () => {
    const res = calculateRollOdds({
      level: 8,
      cost: 4,
      copiesOwned: 3,
      targetCopies: 3,
      copiesTakenByOpponents: 0,
      otherSameCostTaken: 0,
      goldBudget: 0,
    });
    expect(res.hitProbability).toBe(1);
    expect(res.goldFor50Pct).toBe(0);
  });

  it('returns 0% if impossible due to level odds or depleted pool', () => {
    const zeroOdds = calculateRollOdds({
      level: 4,
      cost: 5,
      copiesOwned: 0,
      targetCopies: 1,
      copiesTakenByOpponents: 0,
      otherSameCostTaken: 0,
      goldBudget: 50,
    });
    expect(zeroOdds.hitProbability).toBe(0);
    expect(zeroOdds.goldFor50Pct).toBeNull();

    const depleted = calculateRollOdds({
      level: 8,
      cost: 4,
      copiesOwned: 1,
      targetCopies: 3,
      copiesTakenByOpponents: 8, // only 1 left in 10-copy pool, need 2
      otherSameCostTaken: 0,
      goldBudget: 60,
    });
    expect(depleted.hitProbability).toBe(0);
  });

  it('computes monotonically increasing probabilities with more gold', () => {
    const low = calculateRollOdds({
      level: 8,
      cost: 4,
      copiesOwned: 1,
      targetCopies: 3,
      copiesTakenByOpponents: 1,
      otherSameCostTaken: 10,
      goldBudget: 20,
    });
    const high = calculateRollOdds({
      level: 8,
      cost: 4,
      copiesOwned: 1,
      targetCopies: 3,
      copiesTakenByOpponents: 1,
      otherSameCostTaken: 10,
      goldBudget: 60,
    });
    expect(high.hitProbability).toBeGreaterThan(low.hitProbability);
    expect(high.hitProbability).toBeGreaterThan(0.5);
    expect(high.goldFor50Pct).not.toBeNull();
  });
});

describe('TFT Economy & Leveling Calculator', () => {
  it('computes interest and streak bonuses accurately', () => {
    expect(calculateInterest(0)).toBe(0);
    expect(calculateInterest(9)).toBe(0);
    expect(calculateInterest(29)).toBe(2);
    expect(calculateInterest(75)).toBe(5);

    expect(calculateStreakBonus(0)).toBe(0);
    expect(calculateStreakBonus(2)).toBe(1);
    expect(calculateStreakBonus(4)).toBe(2);
    expect(calculateStreakBonus(6)).toBe(3);
  });

  it('projects rounds to 50 gold properly', () => {
    const proj = projectEconomy(30, 0, 5, false);
    // Round 1: 30 + 5 + 3 = 38
    // Round 2: 38 + 5 + 3 = 46
    // Round 3: 46 + 5 + 4 = 55
    expect(proj.rows[0].endGold).toBe(38);
    expect(proj.rows[1].endGold).toBe(46);
    expect(proj.rows[2].endGold).toBe(55);
    expect(proj.roundsTo50Gold).toBe(3);
  });

  it('calculates exact leveling gold cost and remaining rolldown gold', () => {
    // Lv 7 (12/48 XP) -> Lv 8 needs 36 XP = 9 clicks = 36g
    const res = calculateLevelingCost(7, 12, 8, 60);
    expect(res.xpNeeded).toBe(36);
    expect(res.xpPurchases).toBe(9);
    expect(res.goldCost).toBe(36);
    expect(res.overflowXp).toBe(0);
    expect(res.remainingGold).toBe(24);
    expect(res.canAffordNow).toBe(true);
  });
});

describe('Meta & Pro Player Decks Data Integrity', () => {
  it('references only valid Riot Set 19 champions, augments, and combined items across all phases', () => {
    const champById = new Map(RIOT_CHAMPIONS.map((c) => [c.id, c]));
    const augIds = new Set(RIOT_AUGMENTS.map((a) => a.id));
    expect(META_DECKS.length).toBeGreaterThanOrEqual(8);

    for (const deck of META_DECKS) {
      expect(deck.earlyUnits.length).toBeGreaterThanOrEqual(4);
      expect(deck.midUnits.length).toBeGreaterThanOrEqual(5);
      expect(deck.units.length).toBeGreaterThanOrEqual(6);
      expect(deck.midGame.length).toBeGreaterThan(10);
      expect(deck.recommendedAugmentIds).toHaveLength(3);

      for (const augId of deck.recommendedAugmentIds) {
        expect(augIds.has(augId)).toBe(true);
      }

      for (const [champId, fbItems] of Object.entries(deck.itemFallbacks)) {
        expect(champById.has(champId)).toBe(true);
        expect(fbItems.length).toBeGreaterThanOrEqual(2);
        for (const itemId of fbItems) {
          expect(ITEM_BY_ID[itemId]).toBeDefined();
        }
      }

      for (const phaseList of [deck.earlyUnits, deck.midUnits, deck.units]) {
        for (const u of phaseList) {
          const champ = champById.get(u.championId);
          expect(champ).toBeDefined();
          expect(u.cost).toBe(champ!.cost);
          expect(u.img).toBe(champ!.img);
          expect(u.row).toBeGreaterThanOrEqual(0);
          expect(u.row).toBeLessThanOrEqual(3);
          expect(u.col).toBeGreaterThanOrEqual(0);
          expect(u.col).toBeLessThanOrEqual(6);
          for (const itemId of u.itemIds) {
            expect(ITEM_BY_ID[itemId]).toBeDefined();
          }
        }
      }
    }
  });
});

describe('Set 19 Trait Counter & Augments Dataset', () => {
  it('deduplicates duplicate champions and adds Emblem bonuses accurately', () => {
    const kdaDeck = META_DECKS.find((d) => d.id === 'meta-kda-star-stack');
    expect(kdaDeck).toBeDefined();

    // Duplicate Ahri should NOT double-count her traits
    const dupUnits = [
      kdaDeck!.units[kdaDeck!.units.length - 1],
      { ...kdaDeck!.units[kdaDeck!.units.length - 1], col: 5 },
    ];
    const dupTraits = computeActiveTraits(dupUnits);
    for (const t of dupTraits) {
      expect(t.count).toBe(1);
    }

    // Full K/DA deck activates multiple real Set 19 traits
    const fullTraits = computeActiveTraits(kdaDeck!.units);
    expect(fullTraits.some((t) => t.isActive)).toBe(true);

    // Equipped K/DA Emblem adds +1 to K/DA trait
    const withEmblem = computeActiveTraits([
      {
        row: 0,
        col: 0,
        championId: 'DA_Braum19',
        name: 'Braum',
        cost: 3,
        img: 'DA_Braum19_Splash.png',
        role: 'frontline',
        stars: 2,
        itemIds: ['emblem-tear'],
      },
    ]);
    const kdaEntry = withEmblem.find((t) => t.trait.name.toLowerCase() === 'k/da');
    expect(kdaEntry?.count).toBe(1);
  });

  it('has loaded official Set 19 traits and augments', () => {
    expect(RIOT_TRAITS.length).toBeGreaterThanOrEqual(40);
    expect(RIOT_AUGMENTS.length).toBeGreaterThanOrEqual(200);
  });
});

describe('Comp Share Encoder & BIS Recommender', () => {
  it('round-trips a comp cleanly through URL-safe share code', () => {
    const sample = META_DECKS[0];
    const encoded = encodeCompToCode({
      id: 'test-1',
      title: sample.name,
      playstyle: sample.playstyle,
      rollTiming: sample.rollTiming,
      notes: '',
      units: sample.units,
      updatedAt: 'now',
    });
    expect(encoded.length).toBeGreaterThan(20);
    const decoded = decodeCompFromCode(`http://127.0.0.1:5173/#comp=${encoded}`);
    expect(decoded).not.toBeNull();
    expect(decoded?.title).toBe(sample.name);
    expect(decoded?.units.length).toBe(sample.units.length);
  });

  it('returns 3 valid BIS items for any champion', () => {
    const bis = getRecommendedBisItems('DA_19_Ahri', 'carry', 4);
    expect(bis).toHaveLength(3);
    for (const id of bis) {
      expect(ITEM_BY_ID[id]).toBeDefined();
    }
  });
});

describe('Local Backup Export & Import', () => {
  function createMockStorage(initial: Record<string, string> = {}): Storage {
    const store = new Map<string, string>(Object.entries(initial));
    return {
      get length() {
        return store.size;
      },
      clear: () => store.clear(),
      getItem: (k: string) => store.get(k) ?? null,
      key: (i: number) => Array.from(store.keys())[i] ?? null,
      removeItem: (k: string) => {
        store.delete(k);
      },
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
    };
  }

  it('round-trips allowlisted keys and ignores non-allowlisted keys', () => {
    const src = createMockStorage({
      hexboard_pinned_deck_v1: 'meta-kda-star-stack',
      hexboard_lang_v1: 'id',
    });
    const raw = exportLocalBackup(src);

    const parsed = JSON.parse(raw);
    parsed.data.untrusted_arbitrary_key = 'should-not-restore';

    const dest = createMockStorage();
    const res = importLocalBackup(JSON.stringify(parsed), dest);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.restoredKeys).toBe(2);
    }
    expect(dest.getItem('hexboard_pinned_deck_v1')).toBe('meta-kda-star-stack');
    expect(dest.getItem('hexboard_lang_v1')).toBe('id');
    expect(dest.getItem('untrusted_arbitrary_key')).toBeNull();
  });

  it('rejects malformed or unsupported backup JSON', () => {
    const dest = createMockStorage();
    expect(importLocalBackup('not-json', dest).ok).toBe(false);
    expect(importLocalBackup(JSON.stringify({ version: 2, data: {} }), dest).ok).toBe(false);
  });
});
