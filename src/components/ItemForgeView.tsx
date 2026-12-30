import React, { useMemo, useState } from 'react';
import { useLang } from '../context/LangContext';
import {
  BASE_COMPONENTS,
  COMBINED_ITEMS,
  COMPONENT_MAP,
  CombinedItem,
  ComponentId,
  ItemRole,
} from '../data/items';
import {
  consumeComponents,
  countComponents,
  getCraftableItems,
  getOneAwayItems,
} from '../engine/itemMatcher';
import { CombinedItemArt, ComponentArt } from './ComponentArt';

const ROLE_FILTERS: Array<{ id: 'ALL' | ItemRole; label: string }> = [
  { id: 'ALL', label: 'Semua' },
  { id: 'AD', label: 'AD' },
  { id: 'AP', label: 'AP' },
  { id: 'Tank', label: 'Tank' },
  { id: 'Utility', label: 'Utility' },
  { id: 'Emblem', label: 'Emblem' },
];

function findRecipe(a: ComponentId, b: ComponentId): CombinedItem | undefined {
  return COMBINED_ITEMS.find(
    (it) =>
      (it.components[0] === a && it.components[1] === b) ||
      (it.components[0] === b && it.components[1] === a)
  );
}

interface ItemForgeViewProps {
  initialBench?: ComponentId[] | null;
  onBenchConsumed?: () => void;
}

export const ItemForgeView: React.FC<ItemForgeViewProps> = ({
  initialBench,
  onBenchConsumed,
}) => {
  const { t } = useLang();
  const [bench, setBench] = useState<ComponentId[]>(() =>
    initialBench && initialBench.length > 0 ? [...initialBench] : ['sword', 'tear', 'belt']
  );

  React.useEffect(() => {
    if (initialBench && initialBench.length > 0) {
      setBench([...initialBench]);
      onBenchConsumed?.();
    }
  }, [initialBench, onBenchConsumed]);
  const [slammed, setSlammed] = useState<CombinedItem[]>([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'ALL' | ItemRole>('ALL');
  const [catalogMode, setCatalogMode] = useState<'matrix' | 'table'>('matrix');
  const [hoveredCell, setHoveredCell] = useState<{ row: ComponentId; col: ComponentId } | null>(null);
  const [selectedMatrixItem, setSelectedMatrixItem] = useState<CombinedItem | null>(
    () => findRecipe('sword', 'tear') ?? null
  );

  const counts = useMemo(() => countComponents(bench), [bench]);
  const craftable = useMemo(() => getCraftableItems(bench), [bench]);
  const craftableIds = useMemo(() => new Set(craftable.map((i) => i.id)), [craftable]);
  const oneAway = useMemo(() => getOneAwayItems(bench), [bench]);

  const activeMatrixPreview = useMemo(() => {
    if (hoveredCell) {
      return findRecipe(hoveredCell.row, hoveredCell.col) ?? selectedMatrixItem;
    }
    return selectedMatrixItem;
  }, [hoveredCell, selectedMatrixItem]);

  const filteredCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    return COMBINED_ITEMS.filter((item) => {
      const roleMatch = roleFilter === 'ALL' || item.roles.includes(roleFilter);
      if (!roleMatch) return false;
      if (!q) return true;
      const compNames = item.components
        .map((c) => COMPONENT_MAP[c].name.toLowerCase())
        .join(' ');
      return (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        compNames.includes(q)
      );
    });
  }, [search, roleFilter]);

  const addComponent = (id: ComponentId) => {
    if (bench.length >= 12) return;
    setBench((prev) => [...prev, id]);
  };

  const removeOneComponent = (id: ComponentId) => {
    setBench((prev) => {
      const idx = prev.lastIndexOf(id);
      if (idx === -1) return prev;
      return prev.filter((_, i) => i !== idx);
    });
  };

  const removeBenchIndex = (idx: number) => {
    setBench((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSlam = (item: CombinedItem) => {
    const [a, b] = item.components;
    setBench((prev) => consumeComponents(prev, a, b));
    setSlammed((prev) => [item, ...prev]);
  };

  const undoSlam = (idx: number) => {
    const target = slammed[idx];
    if (!target) return;
    setSlammed((prev) => prev.filter((_, i) => i !== idx));
    setBench((prev) => [...prev, target.components[0], target.components[1]]);
  };

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1>{t('forgeTitle')}</h1>
          <p>{t('forgeSub')}</p>
        </div>
        <div className="pill-group">
          <button
            type="button"
            className="btn"
            onClick={() => setBench(['sword', 'bow', 'glove', 'cloak'])}
          >
            Preset AD
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setBench(['rod', 'tear', 'bow', 'belt'])}
          >
            Preset AP
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setBench(['vest', 'cloak', 'belt', 'belt'])}
          >
            Preset Tank
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setBench([])}
            disabled={bench.length === 0}
          >
            {t('clearBtn')}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setSlammed([])}
            disabled={slammed.length === 0}
          >
            {t('resetSlam')} ({slammed.length})
          </button>
        </div>
      </div>

      {/* Sleek 9-Column Component Bar + Bench Strip */}
      <section className="panel" aria-label="Pilih komponen bench">
        <div className="comp-tray" style={{ marginBottom: 10 }}>
          {BASE_COMPONENTS.map((comp) => {
            const count = counts[comp.id];
            return (
              <button
                key={comp.id}
                type="button"
                className={`comp-tile ${count > 0 ? 'has-count' : ''}`}
                onClick={() => addComponent(comp.id)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  removeOneComponent(comp.id);
                }}
                disabled={bench.length >= 12}
                aria-label={`Tambah ${comp.name} (${comp.stat}) ke bench`}
              >
                <ComponentArt id={comp.id} size={38} />
                <span className="comp-tile-name">{comp.shortName}</span>
                <span className="comp-tile-stat">{comp.stat}</span>
                {count > 0 && <span className="comp-count tabular">{count}</span>}
              </button>
            );
          })}
        </div>

        <div className="bench-strip" aria-live="polite">
          {bench.length === 0 ? (
            <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>
              Bench kosong. Klik ikon komponen di atas untuk mulai mencocokkan resep.
            </span>
          ) : (
            bench.map((compId, idx) => {
              const comp = COMPONENT_MAP[compId];
              return (
                <button
                  key={`${compId}-${idx}`}
                  type="button"
                  className="bench-chip"
                  onClick={() => removeBenchIndex(idx)}
                  aria-label={`Hapus ${comp.name} dari bench`}
                >
                  <ComponentArt id={compId} size={22} />
                  <span>{comp.shortName}</span>
                  <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
                    x
                  </span>
                </button>
              );
            })
          )}
        </div>
      </section>

      {/* Main Split: Craftable Slam Grid + 9x9 Matrix on Left, Carousel Priority on Right */}
      <div className="grid-asymmetric">
        <div className="stack">
          <section className="panel" aria-labelledby="craftable-heading">
            <h2 id="craftable-heading" className="panel-title">
              <span>{t('slamNow')}</span>
              <span className="tag tag-good tabular">{craftable.length} item</span>
            </h2>
            {craftable.length === 0 ? (
              <div className="empty-state">
                <strong>Belum ada kombinasi siap dibuat</strong>
                Tambahkan minimal 2 komponen ke bench untuk melihat opsi slam.
              </div>
            ) : (
              <div className="slam-grid">
                {craftable.map((item) => (
                  <div key={item.id} className="recipe-row">
                    <CombinedItemArt item={item} size={42} />
                    <div className="recipe-meta">
                      <div className="recipe-head">
                        <span className="recipe-name">{item.name}</span>
                        <span className={`tag tag-tier-${item.slamTier}`}>{item.slamTier}</span>
                      </div>
                      <p className="recipe-desc">{item.summary}</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleSlam(item)}
                      aria-label={`Slam ${item.name}`}
                    >
                      Slam
                    </button>
                  </div>
                ))}
              </div>
            )}

            {slammed.length > 0 && (
              <div style={{ marginTop: 12 }}>
                <div className="field-label">Item sudah di-slam (klik untuk Undo):</div>
                <div className="pill-group">
                  {slammed.map((item, idx) => (
                    <button
                      key={`${item.id}-${idx}`}
                      type="button"
                      className="bench-chip"
                      onClick={() => undoSlam(idx)}
                      aria-label={`Batalkan slam ${item.name}`}
                    >
                      <CombinedItemArt item={item} size={22} />
                      <span>{item.name}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: 10.5 }}>Undo</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* 9x9 Official Sprite Matrix with Live Hover Preview */}
          <section className="panel" aria-labelledby="catalog-heading">
            <div className="panel-title">
              <h2 id="catalog-heading" style={{ margin: 0, fontSize: 13.5 }}>
                {t('matrixTitle')}
              </h2>
              <div className="pill-group" role="group" aria-label="Recipe view mode">
                <button
                  type="button"
                  className="seg-btn"
                  aria-pressed={catalogMode === 'matrix'}
                  onClick={() => setCatalogMode('matrix')}
                >
                  {t('matrixTab')}
                </button>
                <button
                  type="button"
                  className="seg-btn"
                  aria-pressed={catalogMode === 'table'}
                  onClick={() => setCatalogMode('table')}
                >
                  {t('searchTab')}
                </button>
              </div>
            </div>

            {catalogMode === 'matrix' ? (
              <div className="stack" style={{ gap: 10 }}>
                {activeMatrixPreview && (
                  <div className="recipe-row" style={{ borderColor: 'var(--border-gold)' }}>
                    <CombinedItemArt item={activeMatrixPreview} size={42} />
                    <div className="recipe-meta">
                      <div className="recipe-head">
                        <span className="recipe-name">{activeMatrixPreview.name}</span>
                        <span className={`tag tag-tier-${activeMatrixPreview.slamTier}`}>
                          Tier {activeMatrixPreview.slamTier}
                        </span>
                        <div className="recipe-pair">
                          <ComponentArt id={activeMatrixPreview.components[0]} size={18} />
                          <span className="recipe-plus">+</span>
                          <ComponentArt id={activeMatrixPreview.components[1]} size={18} />
                        </div>
                      </div>
                      <p className="recipe-desc">{activeMatrixPreview.summary}</p>
                    </div>
                  </div>
                )}

                <div className="table-wrap">
                  <table className="matrix-table">
                    <thead>
                      <tr>
                        <th aria-label="Komponen">9x9</th>
                        {BASE_COMPONENTS.map((col) => (
                          <th
                            key={col.id}
                            title={col.name}
                            className={hoveredCell?.col === col.id ? 'matrix-head-active' : undefined}
                          >
                            <ComponentArt id={col.id} size={28} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {BASE_COMPONENTS.map((row) => (
                        <tr key={row.id}>
                          <th
                            title={row.name}
                            className={hoveredCell?.row === row.id ? 'matrix-head-active' : undefined}
                          >
                            <ComponentArt id={row.id} size={28} />
                          </th>
                          {BASE_COMPONENTS.map((col) => {
                            const recipe = findRecipe(row.id, col.id);
                            const isHovered =
                              hoveredCell?.row === row.id || hoveredCell?.col === col.id;
                            const isCraftable = recipe ? craftableIds.has(recipe.id) : false;
                            const isSelected = activeMatrixPreview?.id === recipe?.id;
                            return (
                              <td
                                key={col.id}
                                className={`matrix-cell ${isCraftable ? 'craftable-cell' : isHovered ? 'highlighted' : ''} ${isSelected ? 'selected-cell' : ''}`}
                                onMouseEnter={() => setHoveredCell({ row: row.id, col: col.id })}
                                onMouseLeave={() => setHoveredCell(null)}
                              >
                                {recipe && (
                                  <button
                                    type="button"
                                    className="matrix-sprite-btn"
                                    onClick={() => setSelectedMatrixItem(recipe)}
                                    title={recipe.name}
                                    aria-label={recipe.name}
                                  >
                                    <CombinedItemArt item={recipe} size={32} />
                                  </button>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 8,
                    alignItems: 'center',
                    marginBottom: 10,
                  }}
                >
                  <div style={{ flex: '1 1 200px' }}>
                    <label htmlFor="item-search" className="sr-only">
                      Cari nama item atau komponen
                    </label>
                    <input
                      id="item-search"
                      type="search"
                      className="input"
                      placeholder="Cari item, efek (anti-heal, shred, mana)..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                  <div className="pill-group" role="group" aria-label="Filter role item">
                    {ROLE_FILTERS.map((rf) => (
                      <button
                        key={rf.id}
                        type="button"
                        className="seg-btn"
                        aria-pressed={roleFilter === rf.id}
                        onClick={() => setRoleFilter(rf.id)}
                      >
                        {rf.label}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredCatalog.length === 0 ? (
                  <div className="empty-state">
                    <strong>Tidak ada item cocok</strong>
                    Hapus kata kunci atau ganti filter role ke Semua.
                  </div>
                ) : (
                  <div className="table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Item</th>
                          <th>Resep</th>
                          <th>Tier</th>
                          <th>Efek Utama</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCatalog.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                                <CombinedItemArt item={item} size={28} />
                                <span>{item.name}</span>
                              </div>
                            </td>
                            <td>
                              <div className="recipe-pair">
                                <ComponentArt id={item.components[0]} size={22} />
                                <span className="recipe-plus">+</span>
                                <ComponentArt id={item.components[1]} size={22} />
                              </div>
                            </td>
                            <td>
                              <span className={`tag tag-tier-${item.slamTier}`}>{item.slamTier}</span>
                            </td>
                            <td style={{ whiteSpace: 'normal', minWidth: 240, color: 'var(--text-secondary)' }}>
                              {item.summary}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Right Rail: Carousel Priority */}
        <section className="panel" aria-labelledby="oneaway-heading">
          <h2 id="oneaway-heading" className="panel-title">
            <span>{t('carouselPriority')}</span>
            <span className="tag tabular">{oneAway.length}</span>
          </h2>
          <p className="panel-sub">{t('carouselSub')}</p>
          {oneAway.length === 0 ? (
            <div className="empty-state">
              <strong>Bench kosong</strong>
              Tambahkan minimal 1 komponen untuk melihat prioritas carousel.
            </div>
          ) : (
            <div className="recipe-list">
              {oneAway.slice(0, 10).map((match) => {
                const need = COMPONENT_MAP[match.missingComponent];
                const have = COMPONENT_MAP[match.haveComponent];
                return (
                  <div key={`${match.item.id}-${match.missingComponent}`} className="recipe-row">
                    <CombinedItemArt item={match.item} size={36} />
                    <div className="recipe-meta">
                      <div className="recipe-head">
                        <span className="recipe-name">{match.item.name}</span>
                        <span className={`tag tag-tier-${match.item.slamTier}`}>
                          {match.item.slamTier}
                        </span>
                      </div>
                      <p className="recipe-desc">
                        {have.shortName} + <strong style={{ color: 'var(--accent-bright)' }}>{need.shortName}</strong>
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => addComponent(match.missingComponent)}
                      disabled={bench.length >= 12}
                    >
                      <ComponentArt id={match.missingComponent} size={18} />
                      <span>+</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
