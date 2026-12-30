import React, { useMemo, useState } from 'react';
import { useLang } from '../context/LangContext';
import { usePlus } from '../context/PlusContext';
import { ComponentId, ITEM_BY_ID } from '../data/items';
import {
  DeckCategory,
  DeckDifficulty,
  DeckPlaystyle,
  DeckTier,
  META_DECKS,
  MetaDeck,
} from '../data/metaDecks';
import {
  DDRAGON_AUGMENT_BASE,
  DDRAGON_CHAMP_BASE,
  DDRAGON_ITEM_BASE,
  DDRAGON_TRAIT_BASE,
} from '../data/riotChampions';
import { RIOT_AUGMENTS, RiotAugment } from '../data/riotAugments';
import { computeActiveTraits } from '../engine/traits';
import { CombinedItemArt, ComponentArt, StarPip } from './ComponentArt';

interface MetaDecksViewProps {
  onOpenInBoard: (deck: MetaDeck) => void;
  onOpenInForge: (components: ComponentId[]) => void;
  onJumpToBoard: () => void;
  onJumpToForge: () => void;
}

type DeckPhase = 'early' | 'mid' | 'late';

const PINNED_DECK_KEY = 'hexboard_pinned_deck_v1';

const DIFFICULTY_META: Record<
  DeckDifficulty,
  { label: 'Easy' | 'Medium' | 'Hard'; cls: string; hintId: string; hintEn: string }
> = {
  Mudah: {
    label: 'Easy',
    cls: 'diff-easy',
    hintId: 'Easy: Cocok pemula, board lurus dan stabil',
    hintEn: 'Easy: Beginner friendly, straightforward board',
  },
  Sedang: {
    label: 'Medium',
    cls: 'diff-medium',
    hintId: 'Medium: Butuh timing roll & pivot yang tepat',
    hintEn: 'Medium: Requires clean roll timing and pivot',
  },
  Sulit: {
    label: 'Hard',
    cls: 'diff-hard',
    hintId: 'Hard: Butuh ekonomi ketat & transisi cepat',
    hintEn: 'Hard: Requires tight economy and fast transition',
  },
};

const PLAYSTYLES: Array<'ALL' | DeckPlaystyle> = [
  'ALL',
  'Fast 8',
  'Fast 9',
  'Slow Roll',
  'Tempo Flex',
];

export const MetaDecksView: React.FC<MetaDecksViewProps> = ({
  onOpenInBoard,
  onOpenInForge,
}) => {
  const { isPlus, openUpgradeModal } = usePlus();
  const { lang, t } = useLang();
  const [category, setCategory] = useState<'ALL' | DeckCategory>('ALL');
  const [tierFilter, setTierFilter] = useState<'ALL' | DeckTier>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | DeckDifficulty>('ALL');
  const [playstyle, setPlaystyle] = useState<'ALL' | DeckPlaystyle>('ALL');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(META_DECKS[0]?.id ?? null);
  const [phaseByDeck, setPhaseByDeck] = useState<Record<string, DeckPhase>>({});
  const [patchExpanded, setPatchExpanded] = useState(false);
  const [pinnedDeckId, setPinnedDeckId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(PINNED_DECK_KEY);
    } catch {
      return null;
    }
  });

  const augmentById = useMemo(() => {
    const map = new Map<string, RiotAugment>();
    for (const aug of RIOT_AUGMENTS) {
      map.set(aug.id, aug);
    }
    return map;
  }, []);

  const togglePinDeck = (deckId: string) => {
    setPinnedDeckId((prev) => {
      const next = prev === deckId ? null : deckId;
      try {
        if (next) {
          localStorage.setItem(PINNED_DECK_KEY, next);
        } else {
          localStorage.removeItem(PINNED_DECK_KEY);
        }
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const pinnedDeck = useMemo(
    () => (pinnedDeckId ? META_DECKS.find((d) => d.id === pinnedDeckId) ?? null : null),
    [pinnedDeckId]
  );

  const filteredDecks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return META_DECKS.filter((deck) => {
      if (category !== 'ALL' && deck.category !== category) return false;
      if (tierFilter !== 'ALL' && deck.tier !== tierFilter) return false;
      if (difficultyFilter !== 'ALL' && deck.difficulty !== difficultyFilter) return false;
      if (playstyle !== 'ALL' && deck.playstyle !== playstyle) return false;
      if (!q) return true;
      const unitNames = deck.units.map((u) => u.name.toLowerCase()).join(' ');
      const traits = deck.traits.join(' ').toLowerCase();
      return (
        deck.name.toLowerCase().includes(q) ||
        (deck.proPlayer && deck.proPlayer.toLowerCase().includes(q)) ||
        unitNames.includes(q) ||
        traits.includes(q)
      );
    });
  }, [category, tierFilter, difficultyFilter, playstyle, search]);

  const metaCount = META_DECKS.filter((d) => d.category === 'meta').length;
  const proCount = META_DECKS.filter((d) => d.category === 'pro').length;

  return (
    <div className="stack" style={{ gap: 16 }}>
      {/* Clean Editorial Utility Header */}
      <header className="tierlist-header">
        <div>
          <div className="tierlist-title-row">
            <h1>{lang === 'en' ? 'Set 19 Comp Tier List' : 'Tier List Comp Set 19'}</h1>
            <span className="tierlist-patch-meta tabular">Patch 19.2b · DDragon 16.24.1</span>
          </div>
          <p className="tierlist-sub">
            {lang === 'en'
              ? 'Prismatic Tour meta & pro player blueprints with exact traits, BIS recipes, and 4x7 positioning.'
              : 'Blueprint comp meta & pro player Prismatic Tour lengkap dengan sinergi trait, resep item BIS, dan posisi 4x7.'}
          </p>
        </div>
        <div className="pill-group">
          <button
            type="button"
            className="btn"
            aria-expanded={patchExpanded}
            onClick={() => setPatchExpanded((p) => !p)}
          >
            {patchExpanded ? t('patchDetailClose') : t('patchBadge')}
          </button>
        </div>
      </header>

      {/* Collapsible Patch Notes Drawer */}
      {patchExpanded && (
        <section className="panel patch-notice-card" aria-labelledby="patch-notice-heading">
          <div className="patch-notice-head">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <strong id="patch-notice-heading" style={{ fontSize: 14 }}>
                {t('patchTitle')}
              </strong>
              <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                {t('patchSummary')}
              </span>
            </div>
            <button type="button" className="btn" onClick={() => setPatchExpanded(false)}>
              {t('closeBtn')}
            </button>
          </div>
          <ul className="patch-list">
            <li>
              <strong>K/DA Star-Level Scaling:</strong> Breakpoint K/DA dihitung dari total bintang unit di board (3/5/7/10/13/15/21).
            </li>
            <li>
              <strong>True Damage A/B-Side:</strong> Pilih A-Side saat winstreak Bling atau B-Side untuk loss-streak cash-out aman.
            </li>
            <li>
              <strong>Unlockable Chase Units:</strong> Malzahar membantu unlock Baron Nashor; Level 9/10 membuka cap Sona &amp; Smeech.
            </li>
            <li>
              <strong>Item Patch Terbaru:</strong> Void Staff, Kraken&apos;s Fury, Spirit Visage, dan Striker&apos;s Flail sudah aktif di Item Forge.
            </li>
          </ul>
        </section>
      )}

      {/* Pinned Comp Dock for Ctrl+Z In-Game Overlay */}
      {pinnedDeck && (() => {
        const pinnedPhase: DeckPhase = phaseByDeck[pinnedDeck.id] ?? 'late';
        const pinnedUnits =
          pinnedPhase === 'early'
            ? pinnedDeck.earlyUnits
            : pinnedPhase === 'mid'
              ? pinnedDeck.midUnits
              : pinnedDeck.units;
        const pinnedDiff = DIFFICULTY_META[pinnedDeck.difficulty];
        return (
          <section className="panel pinned-comp-dock" aria-label="Pinned active comp">
            <div className="pinned-dock-head">
              <div className="deck-title-group">
                <span className={`deck-tier-badge tier-${pinnedDeck.tier}`}>{pinnedDeck.tier}</span>
                <div style={{ minWidth: 0 }}>
                  <div className="deck-title-line">
                    <span className="tag tag-tier-S">{t('pinnedActiveLabel')}</span>
                    <strong className="deck-name">{pinnedDeck.name}</strong>
                    <span className={`diff-badge ${pinnedDiff.cls}`}>
                      <span className="diff-dot" aria-hidden="true" />
                      <span>{pinnedDiff.label}</span>
                    </span>
                  </div>
                  <div className="deck-traits-line">
                    <span>{pinnedDeck.playstyle}</span>
                    <span className="deck-sep" aria-hidden="true">·</span>
                    <span>{pinnedDeck.rollTiming}</span>
                  </div>
                </div>
              </div>
              <div className="pill-group">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenInBoard({ ...pinnedDeck, units: pinnedUnits })}
                >
                  {t('openInBoard')}
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => togglePinDeck(pinnedDeck.id)}
                >
                  {t('unpinDeck')}
                </button>
              </div>
            </div>

            <div className="pinned-dock-body">
              <div className="phase-switcher" role="group" aria-label="Pinned comp game phase">
                {(['early', 'mid', 'late'] as DeckPhase[]).map((phase) => (
                  <button
                    key={phase}
                    type="button"
                    className={`phase-tab-btn ${pinnedPhase === phase ? 'is-active' : ''}`}
                    aria-pressed={pinnedPhase === phase}
                    onClick={() =>
                      setPhaseByDeck((prev) => ({ ...prev, [pinnedDeck.id]: phase }))
                    }
                  >
                    {phase === 'early'
                      ? t('phaseEarly')
                      : phase === 'mid'
                        ? t('phaseMid')
                        : t('phaseLate')}
                  </button>
                ))}
              </div>

              <div className="pinned-dock-strip-row">
                <div className="phase-mini-strip" style={{ marginTop: 0, flex: 1 }}>
                  {pinnedUnits.map((u) => (
                    <span key={`pin-${pinnedPhase}-${u.championId}`} className={`phase-unit-chip cost-${u.cost}`}>
                      <img src={`${DDRAGON_CHAMP_BASE}${u.img}`} alt={u.name} width={24} height={24} />
                      <span>{u.name}</span>
                    </span>
                  ))}
                </div>
                <div className="recipe-pair" style={{ gap: 5 }} title={t('carouselPriority')}>
                  {pinnedDeck.coreComponents.map((cId, idx) => (
                    <ComponentArt key={`pin-c-${cId}-${idx}`} id={cId} size={24} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Clean Frameless Filter Bar */}
      <div className="filter-toolbar" role="region" aria-label="Deck filters">
        <div className="seg-group" role="group" aria-label="Deck category">
          <button
            type="button"
            className="seg-btn"
            aria-pressed={category === 'ALL'}
            onClick={() => setCategory('ALL')}
          >
            {t('allLabel')} ({META_DECKS.length})
          </button>
          <button
            type="button"
            className="seg-btn"
            aria-pressed={category === 'meta'}
            onClick={() => setCategory('meta')}
          >
            {t('metaSet19')} ({metaCount})
          </button>
          <button
            type="button"
            className="seg-btn"
            aria-pressed={category === 'pro'}
            onClick={() => setCategory('pro')}
          >
            {t('proPlayer')} ({proCount})
          </button>
        </div>

        <div style={{ flex: '1 1 220px', maxWidth: 340 }}>
          <label htmlFor="deck-search" className="sr-only">
            Search decks
          </label>
          <input
            id="deck-search"
            type="search"
            className="input"
            placeholder={t('searchDeckPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="seg-group" role="group" aria-label="Tier filter">
          {(['ALL', 'S', 'A'] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              className="seg-btn"
              aria-pressed={tierFilter === tier}
              onClick={() => setTierFilter(tier)}
            >
              {tier === 'ALL' ? t('allTier') : `Tier ${tier}`}
            </button>
          ))}
        </div>

        <div className="seg-group" role="group" aria-label="Difficulty filter">
          {(['ALL', 'Mudah', 'Sedang', 'Sulit'] as const).map((diff) => (
            <button
              key={diff}
              type="button"
              className="seg-btn"
              aria-pressed={difficultyFilter === diff}
              onClick={() => setDifficultyFilter(diff)}
            >
              {diff === 'ALL' ? (lang === 'en' ? 'All' : 'Semua') : DIFFICULTY_META[diff].label}
            </button>
          ))}
        </div>

        <div className="seg-group" role="group" aria-label="Playstyle filter">
          {PLAYSTYLES.map((ps) => (
            <button
              key={ps}
              type="button"
              className="seg-btn"
              aria-pressed={playstyle === ps}
              onClick={() => setPlaystyle(ps)}
            >
              {ps === 'ALL' ? t('allStyle') : ps}
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Structured Comp Rows */}
      {filteredDecks.length === 0 ? (
        <div className="empty-state">
          <strong>{t('noDeckFound')}</strong>
          {t('noDeckHint')}
        </div>
      ) : (
        <div className="stack" style={{ gap: 12 }}>
          {filteredDecks.map((deck) => {
            const isExpanded = expandedId === deck.id;
            const diffMeta = DIFFICULTY_META[deck.difficulty];
            const activePhase: DeckPhase = phaseByDeck[deck.id] ?? 'late';
            const phaseUnits =
              activePhase === 'early'
                ? deck.earlyUnits
                : activePhase === 'mid'
                  ? deck.midUnits
                  : deck.units;
            const isLockedPro =
              !isPlus && deck.category === 'pro' && deck.id !== 'pro-dishsoap-fast9-baron';
            const computedTraits = computeActiveTraits(deck.units).filter((tr) => tr.isActive);
            const itemHolders = deck.units
              .filter((u) => u.itemIds.length >= 2)
              .sort((a, b) => b.itemIds.length - a.itemIds.length)
              .slice(0, 2);
            const primaryCarryId =
              deck.units.find((u) => u.role === 'carry' && u.itemIds.length >= 2)?.championId ??
              itemHolders[0]?.championId;

            return (
              <article
                key={deck.id}
                className={`panel deck-row-card ${isLockedPro ? 'deck-locked' : ''}`}
              >
                {/* Header Row: Tier + Name + Clean Inline Metadata + Real Trait Icons + Actions */}
                <div className="deck-card-head">
                  <div className="deck-title-group">
                    <span className={`deck-tier-badge tier-${deck.tier}`} aria-label={`Tier ${deck.tier}`}>
                      {deck.tier}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="deck-title-line">
                        <h2 className="deck-name">{deck.name}</h2>
                        {deck.proPlayer && (
                          <span className="tag tag-pro">{deck.proPlayer}</span>
                        )}
                        <span
                          className={`diff-badge ${diffMeta.cls}`}
                          title={lang === 'en' ? diffMeta.hintEn : diffMeta.hintId}
                        >
                          <span className="diff-dot" aria-hidden="true" />
                          <span>{diffMeta.label}</span>
                        </span>
                        {isLockedPro && <span className="tag tag-tier-S">Plus</span>}
                      </div>
                      <div className="deck-traits-line">
                        <span>{deck.playstyle}</span>
                        <span className="deck-sep" aria-hidden="true">·</span>
                        <span>{deck.rollTiming}</span>
                      </div>
                    </div>
                  </div>

                  <div className="deck-active-traits" aria-label="Active traits">
                    {computedTraits.slice(0, 4).map((tr) => (
                      <span
                        key={tr.trait.id}
                        className={`mini-trait-chip trait-${tr.styleTier}`}
                        title={`${tr.trait.name} (${tr.count})`}
                      >
                        {tr.trait.img && (
                          <img
                            src={`${DDRAGON_TRAIT_BASE}${tr.trait.img}`}
                            alt=""
                            width={14}
                            height={14}
                            className="trait-icon-img"
                          />
                        )}
                        <span className="tabular">{tr.count}</span>
                        <span>{tr.trait.name}</span>
                      </span>
                    ))}
                  </div>

                  <div className="pill-group">
                    {isLockedPro ? (
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => openUpgradeModal(`Deck Pro ${deck.proPlayer}: ${deck.name}`)}
                      >
                        {t('unlockPlus')}
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          className={`btn ${pinnedDeckId === deck.id ? 'btn-plus-active' : ''}`}
                          aria-pressed={pinnedDeckId === deck.id}
                          onClick={() => togglePinDeck(deck.id)}
                        >
                          {pinnedDeckId === deck.id ? t('pinnedDeck') : t('pinDeck')}
                        </button>
                        <button
                          type="button"
                          className="btn"
                          aria-expanded={isExpanded}
                          onClick={() => setExpandedId(isExpanded ? null : deck.id)}
                        >
                          {isExpanded ? t('guideClose') : t('guideOpen')}
                        </button>
                        <button
                          type="button"
                          className="btn"
                          onClick={() => onOpenInForge(deck.coreComponents)}
                        >
                          {t('checkItem')}
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => onOpenInBoard({ ...deck, units: phaseUnits })}
                        >
                          {t('openInBoard')}
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Roster Strip + Carousel Priority */}
                <div className="deck-body-row">
                  <div className="deck-units-strip">
                    {deck.units.map((u) => {
                      const isCarry = u.championId === primaryCarryId;
                      return (
                        <div key={`${deck.id}-${u.championId}-${u.row}-${u.col}`} className="deck-unit-tile">
                          <div
                            className={`deck-unit-frame ${isCarry ? 'is-carry' : ''}`}
                            style={{ borderColor: `var(--cost-${u.cost})` }}
                          >
                            <img
                              src={`${DDRAGON_CHAMP_BASE}${u.img}`}
                              alt={u.name}
                              width={56}
                              height={56}
                              loading="lazy"
                              className="deck-unit-img"
                            />
                            {u.stars === 3 && (
                              <span className="deck-unit-stars">
                                <StarPip count={3} />
                              </span>
                            )}
                            <span
                              className="champ-cost-badge tabular"
                              style={{ color: `var(--cost-${u.cost})` }}
                            >
                              {u.cost}
                            </span>
                          </div>
                          <span className={isCarry ? 'deck-unit-name is-carry' : 'deck-unit-name'}>
                            {isCarry ? `★ ${u.name}` : u.name}
                          </span>
                          <div className="deck-unit-items">
                            {u.itemIds.map((itId, idx) => {
                              const itemObj = ITEM_BY_ID[itId];
                              if (!itemObj) return null;
                              return (
                                <img
                                  key={`${itId}-${idx}`}
                                  src={`${DDRAGON_ITEM_BASE}${itemObj.img}`}
                                  alt={itemObj.name}
                                  title={itemObj.name}
                                  width={18}
                                  height={18}
                                  className="hex-mini-item"
                                />
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="deck-carousel-box">
                    <span className="field-label" style={{ marginBottom: 6 }}>
                      {t('carouselPriority')}
                    </span>
                    <div className="recipe-pair" style={{ gap: 6 }}>
                      {deck.coreComponents.map((cId, idx) => (
                        <ComponentArt key={`${cId}-${idx}`} id={cId} size={28} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Detailed Blueprint Drawer: Mini 4x7 Hex Map + Core Item Recipes + Gameplan */}
                {isExpanded && (
                  <div className="deck-detail-blueprint">
                    <div className="phase-switcher" role="group" aria-label="Game phase board progression">
                      {(['early', 'mid', 'late'] as DeckPhase[]).map((phase) => (
                        <button
                          key={phase}
                          type="button"
                          className={`phase-tab-btn ${activePhase === phase ? 'is-active' : ''}`}
                          aria-pressed={activePhase === phase}
                          onClick={() =>
                            setPhaseByDeck((prev) => ({ ...prev, [deck.id]: phase }))
                          }
                        >
                          {phase === 'early'
                            ? t('phaseEarly')
                            : phase === 'mid'
                              ? t('phaseMid')
                              : t('phaseLate')}
                        </button>
                      ))}
                    </div>

                    <div className="blueprint-grid">
                      {/* 1. Mini 4x7 Positioning Preview */}
                      <div className="blueprint-block">
                        <div className="field-label">
                          {lang === 'en' ? 'Positioning (4x7 Hex)' : 'Posisi Board (4x7 Hex)'}
                        </div>
                        <div className="mini-hex-grid" aria-label="Mini 4x7 positioning map">
                          {[0, 1, 2, 3].map((row) => (
                            <div key={row} className={`mini-hex-row ${row % 2 === 1 ? 'offset' : ''}`}>
                              {[0, 1, 2, 3, 4, 5, 6].map((col) => {
                                const unit = phaseUnits.find((u) => u.row === row && u.col === col);
                                return (
                                  <div
                                    key={`${row}-${col}`}
                                    className={`mini-hex-dot ${unit ? 'occupied' : ''}`}
                                    style={
                                      unit
                                        ? { borderColor: `var(--cost-${unit.cost})` }
                                        : undefined
                                    }
                                    title={unit ? `${unit.name} (R${row + 1}C${col + 1})` : `R${row + 1}C${col + 1}`}
                                  >
                                    {unit && (
                                      <img
                                        src={`${DDRAGON_CHAMP_BASE}${unit.img}`}
                                        alt={unit.name}
                                        width={26}
                                        height={26}
                                      />
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                        <div className="phase-mini-strip" aria-label="Units in selected phase">
                          {phaseUnits.map((u) => (
                            <span key={`${activePhase}-${u.championId}`} className={`phase-unit-chip cost-${u.cost}`}>
                              <img src={`${DDRAGON_CHAMP_BASE}${u.img}`} alt={u.name} width={24} height={24} />
                              <span>{u.name}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* 2. Key Carry & Tank BIS Item Recipes + Fallbacks + Recommended Augments */}
                      <div className="blueprint-block">
                        <div className="field-label">
                          {lang === 'en' ? 'Core Item Builds' : 'Prioritas Item Inti'}
                        </div>
                        <div className="stack" style={{ gap: 8 }}>
                          {itemHolders.map((holder) => {
                            const fallbacks = deck.itemFallbacks[holder.championId] ?? [];
                            return (
                              <div key={holder.championId} className="bis-holder-row">
                                <img
                                  src={`${DDRAGON_CHAMP_BASE}${holder.img}`}
                                  alt={holder.name}
                                  width={34}
                                  height={34}
                                  className="bis-holder-img"
                                  style={{ borderColor: `var(--cost-${holder.cost})` }}
                                />
                                <div style={{ minWidth: 0, flex: 1 }}>
                                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                                    {holder.name}
                                  </div>
                                  <div className="pill-group" style={{ gap: 6 }}>
                                    {holder.itemIds.map((itId) => {
                                      const it = ITEM_BY_ID[itId];
                                      if (!it) return null;
                                      return (
                                        <span key={itId} className="bis-recipe-chip" title={it.name}>
                                          <CombinedItemArt item={it} size={22} />
                                          <span className="recipe-pair">
                                            <ComponentArt id={it.components[0]} size={15} />
                                            <ComponentArt id={it.components[1]} size={15} />
                                          </span>
                                        </span>
                                      );
                                    })}
                                  </div>
                                  {fallbacks.length > 0 && (
                                    <div className="bis-fallback-row">
                                      <span className="bis-fallback-label">{t('fallbackItemsLabel')}</span>
                                      {fallbacks.map((fbId) => {
                                        const fbItem = ITEM_BY_ID[fbId];
                                        if (!fbItem) return null;
                                        return (
                                          <span key={fbId} title={fbItem.name}>
                                            <CombinedItemArt item={fbItem} size={20} />
                                          </span>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div style={{ marginTop: 12 }}>
                          <div className="field-label">{t('recAugmentsLabel')}</div>
                          <div className="rec-aug-list">
                            {deck.recommendedAugmentIds.map((augId) => {
                              const aug = augmentById.get(augId);
                              if (!aug) return null;
                              return (
                                <span
                                  key={aug.id}
                                  className="rec-aug-chip"
                                  title={aug.desc}
                                >
                                  <img
                                    src={`${DDRAGON_AUGMENT_BASE}${aug.img}`}
                                    alt={aug.name}
                                    width={20}
                                    height={20}
                                  />
                                  <span>{aug.name}</span>
                                  <span className={`aug-tier-pill tier-${aug.tier.toLowerCase()}`}>
                                    {aug.tier}
                                  </span>
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* 3. Early / Mid / Gameplan / Win Condition */}
                      <div className="blueprint-block stack" style={{ gap: 8 }}>
                        <div>
                          <div className="field-label">{t('earlyGame')}</div>
                          <p className="recipe-desc">{deck.earlyGame}</p>
                        </div>
                        <div>
                          <div className="field-label">{t('midGame')}</div>
                          <p className="recipe-desc">{deck.midGame}</p>
                        </div>
                        <div>
                          <div className="field-label">{t('gameplan')}</div>
                          <p className="recipe-desc">{deck.gameplan}</p>
                        </div>
                        <div>
                          <div className="field-label">{t('winCondition')}</div>
                          <p className="recipe-desc">{deck.winCondition}</p>
                        </div>
                        {deck.proSource && (
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                            {t('sourceRef')}: {deck.proSource}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Quiet Bottom Valen Plus Bar */}
      <section className="panel plus-inline-banner" aria-labelledby="plus-banner-heading">
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <span className="tag tag-tier-S">Valen Plus</span>
            <h2 id="plus-banner-heading" style={{ margin: 0, fontSize: 14.5, fontWeight: 700 }}>
              {t('plusBannerTitle')}
            </h2>
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            {isPlus ? t('plusBannerActive') : t('plusBannerSub')}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => openUpgradeModal()}
        >
          {isPlus ? t('plusBannerManage') : t('plusBannerCta')}
        </button>
      </section>
    </div>
  );
};
