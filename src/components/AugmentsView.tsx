import React, { useMemo, useState } from 'react';
import { useLang } from '../context/LangContext';
import {
  AugmentCategory,
  AugmentTier,
  RIOT_AUGMENTS,
  RiotAugment,
} from '../data/riotAugments';
import { DDRAGON_AUGMENT_BASE } from '../data/riotChampions';

const TIERS: Array<'ALL' | AugmentTier> = ['ALL', 'Silver', 'Gold', 'Prismatic'];
const CATEGORIES: Array<'ALL' | AugmentCategory> = [
  'ALL',
  'Combat',
  'Economy',
  'Item',
  'Trait',
];

const STAGE_SLOTS = ['Stage 2-1', 'Stage 3-2', 'Stage 4-2'] as const;

export const AugmentsView: React.FC = () => {
  const { t } = useLang();
  const [tier, setTier] = useState<'ALL' | AugmentTier>('ALL');
  const [category, setCategory] = useState<'ALL' | AugmentCategory>('ALL');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(30);
  const [pinned, setPinned] = useState<Array<RiotAugment | null>>([null, null, null]);
  const [activeSlot, setActiveSlot] = useState<number>(0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RIOT_AUGMENTS.filter((aug) => {
      if (tier !== 'ALL' && aug.tier !== tier) return false;
      if (category !== 'ALL' && aug.category !== category) return false;
      if (!q) return true;
      return (
        aug.name.toLowerCase().includes(q) ||
        aug.desc.toLowerCase().includes(q)
      );
    });
  }, [tier, category, search]);

  const pinAugment = (aug: RiotAugment) => {
    setPinned((prev) => {
      const next = [...prev];
      next[activeSlot] = aug;
      return next;
    });
    setActiveSlot((s) => (s + 1) % 3);
  };

  const clearSlot = (idx: number) => {
    setPinned((prev) => {
      const next = [...prev];
      next[idx] = null;
      return next;
    });
    setActiveSlot(idx);
  };

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1>{t('augTitle')}</h1>
          <p>{t('augSub')}</p>
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setPinned([null, null, null]);
            setActiveSlot(0);
          }}
          disabled={pinned.every((p) => p === null)}
        >
          {t('augReset')}
        </button>
      </div>

      {/* 3-Slot Active Match Augment Planner */}
      <section className="panel" aria-labelledby="aug-slots-heading">
        <h2 id="aug-slots-heading" className="panel-title">
          <span>{t('augSlotsTitle')}</span>
          <span className="tag">
            {t('augActiveSlot')}: {STAGE_SLOTS[activeSlot]}
          </span>
        </h2>
        <div className="aug-slot-grid">
          {STAGE_SLOTS.map((stageLabel, idx) => {
            const item = pinned[idx];
            const isSelected = activeSlot === idx;
            return (
              <div
                key={stageLabel}
                className={`aug-slot-card ${isSelected ? 'slot-active' : ''}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <button
                    type="button"
                    className="seg-btn"
                    style={{ minHeight: 26, padding: '2px 8px', fontSize: 11 }}
                    aria-pressed={isSelected}
                    onClick={() => setActiveSlot(idx)}
                  >
                    {stageLabel}
                  </button>
                  {item && (
                    <button
                      type="button"
                      className="btn"
                      style={{ minHeight: 24, padding: '2px 7px', fontSize: 11 }}
                      onClick={() => clearSlot(idx)}
                    >
                      Lepas
                    </button>
                  )}
                </div>
                {item ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <img
                      src={`${DDRAGON_AUGMENT_BASE}${item.img}`}
                      alt={item.name}
                      width={38}
                      height={38}
                      className={`aug-icon tier-${item.tier.toLowerCase()}`}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{item.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        {item.tier} / {item.category}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    Klik salah satu Augment di bawah untuk mengisi slot {stageLabel}.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="panel" aria-label="Filter augment">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ flex: '1 1 240px' }}>
            <label htmlFor="aug-search" className="sr-only">
              Cari nama atau efek augment
            </label>
            <input
              id="aug-search"
              type="search"
              className="input"
              placeholder={t('augSearchPlaceholder')}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(30);
              }}
            />
          </div>
          <div className="pill-group" role="group" aria-label="Filter tier augment">
            {TIERS.map((t) => (
              <button
                key={t}
                type="button"
                className="seg-btn"
                aria-pressed={tier === t}
                onClick={() => {
                  setTier(t);
                  setVisibleCount(30);
                }}
              >
                {t === 'ALL' ? 'Semua Tier' : t}
              </button>
            ))}
          </div>
          <div className="pill-group" role="group" aria-label="Filter kategori augment">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className="seg-btn"
                aria-pressed={category === c}
                onClick={() => {
                  setCategory(c);
                  setVisibleCount(30);
                }}
              >
                {c === 'ALL' ? 'Semua Tipe' : c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <strong>Augment tidak ditemukan</strong>
          Ubah kata kunci pencarian atau reset filter ke Semua.
        </div>
      ) : (
        <>
          <div className="aug-grid">
            {filtered.slice(0, visibleCount).map((aug) => (
              <button
                key={aug.id}
                type="button"
                className="aug-card"
                onClick={() => pinAugment(aug)}
                aria-label={`Pilih ${aug.name} (${aug.tier} ${aug.category}) ke ${STAGE_SLOTS[activeSlot]}`}
              >
                <img
                  src={`${DDRAGON_AUGMENT_BASE}${aug.img}`}
                  alt=""
                  width={42}
                  height={42}
                  loading="lazy"
                  className={`aug-icon tier-${aug.tier.toLowerCase()}`}
                />
                <div className="aug-card-body">
                  <div className="recipe-head">
                    <span className="recipe-name">{aug.name}</span>
                    <span className={`tag aug-tag-${aug.tier.toLowerCase()}`}>{aug.tier}</span>
                    <span className="tag">{aug.category}</span>
                  </div>
                  <p className="recipe-desc">{aug.desc}</p>
                </div>
              </button>
            ))}
          </div>

          {filtered.length > visibleCount && (
            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                className="btn"
                onClick={() => setVisibleCount((v) => v + 36)}
              >
                Tampilkan Lebih Banyak ({filtered.length - visibleCount} tersisa)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
