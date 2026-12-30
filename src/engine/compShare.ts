import { META_DECKS } from '../data/metaDecks';
import { RIOT_CHAMPIONS } from '../data/riotChampions';
import { CompNote, PlacedUnit, UnitRole } from '../data/starterComps';

const CHAMP_BY_ID = new Map(RIOT_CHAMPIONS.map((c) => [c.id, c]));

interface CompactSharePayload {
  t: string; // title
  p: string; // playstyle
  r: string; // rollTiming
  u: Array<[number, number, string, number, UnitRole, string[]]>; // [row, col, champId, stars, role, itemIds]
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeCompToCode(comp: CompNote): string {
  const payload: CompactSharePayload = {
    t: comp.title.slice(0, 60),
    p: comp.playstyle.slice(0, 30),
    r: comp.rollTiming.slice(0, 50),
    u: comp.units.map((u) => [u.row, u.col, u.championId, u.stars, u.role, u.itemIds.slice(0, 3)]),
  };
  return toBase64Url(JSON.stringify(payload));
}

export function decodeCompFromCode(code: string): CompNote | null {
  try {
    const clean = code.trim().replace(/^.*#comp=/, '');
    if (!clean) return null;
    const raw = fromBase64Url(clean);
    const parsed = JSON.parse(raw) as CompactSharePayload;
    if (!parsed || typeof parsed.t !== 'string' || !Array.isArray(parsed.u)) {
      return null;
    }

    const units: PlacedUnit[] = [];
    for (const tuple of parsed.u) {
      if (!Array.isArray(tuple) || tuple.length < 6) continue;
      const [row, col, champId, stars, role, itemIds] = tuple;
      const champ = CHAMP_BY_ID.get(champId);
      if (!champ) continue;
      if (row < 0 || row > 3 || col < 0 || col > 6) continue;
      const safeStars: 1 | 2 | 3 = stars === 3 ? 3 : stars === 1 ? 1 : 2;
      units.push({
        row,
        col,
        championId: champ.id,
        name: champ.name,
        cost: champ.cost,
        img: champ.img,
        stars: safeStars,
        role: role || 'frontline',
        itemIds: Array.isArray(itemIds) ? itemIds.slice(0, 3) : [],
      });
    }

    return {
      id: `shared-${Date.now()}`,
      title: parsed.t || 'Comp Bagikan',
      playstyle: parsed.p || 'Flex',
      rollTiming: parsed.r || 'Stage 4-2',
      notes: 'Di-import dari kode bagikan Valen TFT.',
      units,
      updatedAt: new Date().toLocaleTimeString('id-ID'),
    };
  } catch {
    return null;
  }
}

export function getRecommendedBisItems(championId: string, role: UnitRole, range: number): string[] {
  const fallback =
    role === 'frontline'
      ? ['warmogs-armor', 'gargoyle-stoneplate', 'sunfire-cape']
      : role === 'assassin'
        ? ['bloodthirster', 'titans-resolve', 'edge-of-night']
        : role === 'support'
          ? ['morellonomicon', 'void-staff', 'spear-of-shojin']
          : range >= 3
            ? ['spear-of-shojin', 'jeweled-gauntlet', 'guinsoos-rageblade']
            : ['infinity-edge', 'bloodthirster', 'steraks-gage'];

  // Prefer curated Meta / Pro Deck BIS items if available, padded to 3 items
  for (const deck of META_DECKS) {
    const match = deck.units.find((u) => u.championId === championId && u.itemIds.length >= 2);
    if (match) {
      const merged = [...match.itemIds];
      for (const fb of fallback) {
        if (merged.length >= 3) break;
        if (!merged.includes(fb)) merged.push(fb);
      }
      return merged.slice(0, 3);
    }
  }

  return fallback;
}
