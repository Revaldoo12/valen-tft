import React from 'react';
import { COMPONENT_MAP, CombinedItem, ComponentId } from '../data/items';
import { DDRAGON_ITEM_BASE } from '../data/riotChampions';

interface CompArtProps {
  id: ComponentId;
  size?: number;
}

export const ComponentArt: React.FC<CompArtProps> = ({ id, size = 36 }) => {
  const comp = COMPONENT_MAP[id];
  return (
    <img
      src={`${DDRAGON_ITEM_BASE}${comp.img}`}
      alt={comp.name}
      width={size}
      height={size}
      className="riot-item-img"
      style={{ width: size, height: size, borderColor: comp.color }}
    />
  );
};

interface CombinedArtProps {
  item: CombinedItem;
  size?: number;
}

export const CombinedItemArt: React.FC<CombinedArtProps> = ({ item, size = 40 }) => (
  <img
    src={`${DDRAGON_ITEM_BASE}${item.img}`}
    alt={item.name}
    width={size}
    height={size}
    className="riot-item-img riot-combined-img"
    style={{ width: size, height: size }}
  />
);

export const StarPip: React.FC<{ count: 1 | 2 | 3 }> = ({ count }) => (
  <span
    style={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}
    aria-label={`${count} bintang`}
  >
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="11" height="11" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 1.2L10.1 5.5L14.8 6.2L11.4 9.5L12.2 14.2L8 12L3.8 14.2L4.6 9.5L1.2 6.2L5.9 5.5L8 1.2Z" />
      </svg>
    ))}
  </span>
);
