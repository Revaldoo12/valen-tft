import React, { useEffect, useMemo, useState } from 'react';
import { useLang } from '../context/LangContext';
import { usePlus } from '../context/PlusContext';
import { COMBINED_ITEMS, ITEM_BY_ID } from '../data/items';
import {
  DDRAGON_CHAMP_BASE,
  DDRAGON_ITEM_BASE,
  DDRAGON_TRAIT_BASE,
  RIOT_CHAMPIONS,
  RiotChampion,
} from '../data/riotChampions';
import { MetaDeck } from '../data/metaDecks';
import { CompNote, PlacedUnit, STARTER_COMPS, UnitRole } from '../data/starterComps';
import { decodeCompFromCode, encodeCompToCode, getRecommendedBisItems } from '../engine/compShare';
import { computeActiveTraits } from '../engine/traits';
import { CombinedItemArt, StarPip } from './ComponentArt';

const CHAMP_BY_ID = new Map(RIOT_CHAMPIONS.map((c) => [c.id, c]));

const STORAGE_KEY = 'hexboard_saved_comps_v2';

const ROLES: Array<{ id: UnitRole; label: string }> = [
  { id: 'frontline', label: 'Frontline / Tank' },
  { id: 'carry', label: 'Main Carry' },
  { id: 'support', label: 'Support / Utility' },
  { id: 'assassin', label: 'Melee / Diver' },
];

const COST_FILTERS: Array<0 | 1 | 2 | 3 | 4 | 5> = [0, 1, 2, 3, 4, 5];

function loadSavedComps(): CompNote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return STARTER_COMPS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].units) {
      return parsed;
    }
    return STARTER_COMPS;
  } catch {
    return STARTER_COMPS;
  }
}

interface HexBoardViewProps {
  incomingDeck?: MetaDeck | null;
  onDeckConsumed?: () => void;
}

export const HexBoardView: React.FC<HexBoardViewProps> = ({
  incomingDeck,
  onDeckConsumed,
}) => {
  const { isPlus, openUpgradeModal } = usePlus();
  const { t } = useLang();
  const [comps, setComps] = useState<CompNote[]>(loadSavedComps);
  const [activeId, setActiveId] = useState<string>(() => loadSavedComps()[0]?.id ?? '');
  const [selectedHex, setSelectedHex] = useState<{ row: number; col: number }>({
    row: 3,
    col: 6,
  });
  const [dragOverKey, setDragOverKey] = useState<string | null>(null);
  const [costFilter, setCostFilter] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [champSearch, setChampSearch] = useState('');
  const [itemPickerSearch, setItemPickerSearch] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'good' | 'bad'; text: string } | null>(null);

  // Auto-import shared comp from URL hash (#comp=...)
  useEffect(() => {
    if (window.location.hash.startsWith('#comp=')) {
      const decoded = decodeCompFromCode(window.location.hash);
      if (decoded) {
        setComps((prev) => [decoded, ...prev]);
        setActiveId(decoded.id);
        setFeedback({
          type: 'good',
          text: `Comp bagikan "${decoded.title}" berhasil dibuka (${decoded.units.length} unit).`,
        });
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  }, []);

  useEffect(() => {
    if (!incomingDeck) return;
    const deckCompId = `loaded-${incomingDeck.id}`;
    const imported: CompNote = {
      id: deckCompId,
      title: incomingDeck.proPlayer
        ? `${incomingDeck.name} (${incomingDeck.proPlayer})`
        : incomingDeck.name,
      playstyle: incomingDeck.playstyle,
      rollTiming: incomingDeck.rollTiming,
      notes: `${incomingDeck.earlyGame} ${incomingDeck.gameplan}`,
      units: incomingDeck.units.map((u) => ({ ...u, itemIds: [...u.itemIds] })),
      updatedAt: new Date().toLocaleTimeString('id-ID'),
    };
    setComps((prev) => {
      const withoutDup = prev.filter((c) => c.id !== deckCompId);
      return [imported, ...withoutDup];
    });
    setActiveId(deckCompId);
    if (incomingDeck.units[0]) {
      setSelectedHex({ row: incomingDeck.units[0].row, col: incomingDeck.units[0].col });
    }
    setFeedback({
      type: 'good',
      text: `Deck "${imported.title}" dimuat ke Hex Board (${incomingDeck.units.length} unit + BIS item).`,
    });
    onDeckConsumed?.();
  }, [incomingDeck, onDeckConsumed]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comps));
    } catch {
      // Ignore storage quota errors
    }
  }, [comps]);

  const activeComp = comps.find((c) => c.id === activeId) ?? comps[0] ?? null;

  const selectedUnit = activeComp
    ? activeComp.units.find((u) => u.row === selectedHex.row && u.col === selectedHex.col) ?? null
    : null;

  const activeTraits = useMemo(
    () => (activeComp ? computeActiveTraits(activeComp.units) : []),
    [activeComp]
  );

  const filteredChampions = useMemo(() => {
    const q = champSearch.trim().toLowerCase();
    return RIOT_CHAMPIONS.filter((ch) => {
      if (costFilter !== 0 && ch.cost !== costFilter) return false;
      if (!q) return true;
      return ch.name.toLowerCase().includes(q);
    });
  }, [costFilter, champSearch]);

  const filteredItems = useMemo(() => {
    const q = itemPickerSearch.trim().toLowerCase();
    const list = COMBINED_ITEMS.filter((it) => !it.roles.includes('Emblem') || q.length > 0);
    if (!q) return list.slice(0, 18);
    return list.filter((it) => it.name.toLowerCase().includes(q)).slice(0, 18);
  }, [itemPickerSearch]);

  const updateActiveComp = (updater: (comp: CompNote) => CompNote) => {
    if (!activeComp) return;
    setComps((prev) =>
      prev.map((c) =>
        c.id === activeComp.id
          ? { ...updater(c), updatedAt: new Date().toLocaleTimeString('id-ID') }
          : c
      )
    );
  };

  const placeChampionAt = (champ: RiotChampion, row: number, col: number) => {
    if (!activeComp) return;
    const defaultRole: UnitRole = row <= 1 ? 'frontline' : 'carry';
    const existing = activeComp.units.find((u) => u.row === row && u.col === col);

    const newUnit: PlacedUnit = {
      row,
      col,
      championId: champ.id,
      name: champ.name,
      cost: champ.cost,
      img: champ.img,
      role: existing?.role ?? defaultRole,
      stars: existing?.stars ?? 2,
      itemIds: existing?.itemIds ?? [],
    };

    updateActiveComp((comp) => ({
      ...comp,
      units: [...comp.units.filter((u) => !(u.row === row && u.col === col)), newUnit],
    }));
    setSelectedHex({ row, col });
    setFeedback({
      type: 'good',
      text: `${champ.name} (${champ.cost}-Cost) dipasang di R${row + 1}C${col + 1}.`,
    });
  };

  const moveOrSwapUnit = (fromRow: number, fromCol: number, toRow: number, toCol: number) => {
    if (!activeComp || (fromRow === toRow && fromCol === toCol)) return;
    const source = activeComp.units.find((u) => u.row === fromRow && u.col === fromCol);
    if (!source) return;
    const target = activeComp.units.find((u) => u.row === toRow && u.col === toCol);

    updateActiveComp((comp) => ({
      ...comp,
      units: comp.units.map((u) => {
        if (u.row === fromRow && u.col === fromCol) return { ...u, row: toRow, col: toCol };
        if (target && u.row === toRow && u.col === toCol) return { ...u, row: fromRow, col: fromCol };
        return u;
      }),
    }));
    setSelectedHex({ row: toRow, col: toCol });
    setFeedback({
      type: 'good',
      text: target
        ? `Posisi ${source.name} ditukar dengan ${target.name}.`
        : `${source.name} dipindahkan ke R${toRow + 1}C${toCol + 1}.`,
    });
  };

  const equipItemAt = (itemId: string, row: number, col: number) => {
    if (!activeComp) return;
    const unit = activeComp.units.find((u) => u.row === row && u.col === col);
    if (!unit || unit.itemIds.length >= 3) return;
    updateActiveComp((comp) => ({
      ...comp,
      units: comp.units.map((u) =>
        u.row === row && u.col === col ? { ...u, itemIds: [...u.itemIds, itemId] } : u
      ),
    }));
    setSelectedHex({ row, col });
  };

  const removeUnitAt = (row: number, col: number) => {
    if (!activeComp) return;
    updateActiveComp((comp) => ({
      ...comp,
      units: comp.units.filter((u) => !(u.row === row && u.col === col)),
    }));
    setFeedback({ type: 'good', text: `Unit di R${row + 1}C${col + 1} dihapus.` });
  };

  const updateSelectedUnit = (patch: Partial<PlacedUnit>) => {
    if (!activeComp || !selectedUnit) return;
    updateActiveComp((comp) => ({
      ...comp,
      units: comp.units.map((u) =>
        u.row === selectedHex.row && u.col === selectedHex.col ? { ...u, ...patch } : u
      ),
    }));
  };

  const removeItemFromSelected = (idx: number) => {
    if (!selectedUnit) return;
    updateSelectedUnit({
      itemIds: selectedUnit.itemIds.filter((_, i) => i !== idx),
    });
  };

  const handleHexDrop = (e: React.DragEvent, row: number, col: number) => {
    e.preventDefault();
    setDragOverKey(null);
    const payload = e.dataTransfer.getData('application/json');
    if (!payload) return;
    try {
      const data = JSON.parse(payload);
      if (data.type === 'roster-champ') {
        const champ = RIOT_CHAMPIONS.find((c) => c.id === data.championId);
        if (champ) placeChampionAt(champ, row, col);
      } else if (data.type === 'hex-unit') {
        moveOrSwapUnit(data.row, data.col, row, col);
      } else if (data.type === 'equip-item') {
        equipItemAt(data.itemId, row, col);
      }
    } catch {
      // Ignore invalid drag payload
    }
  };

  const createNewComp = () => {
    if (!isPlus && comps.length >= 3) {
      openUpgradeModal('Unlimited Comp Tersimpan');
      return;
    }
    const id = `comp-${Date.now()}`;
    const fresh: CompNote = {
      id,
      title: `Comp Baru ${comps.length + 1}`,
      playstyle: 'Fast 8',
      rollTiming: 'Stage 4-2 di Level 8',
      notes: '',
      units: [],
      updatedAt: new Date().toLocaleTimeString('id-ID'),
    };
    setComps((prev) => [fresh, ...prev]);
    setActiveId(id);
    setSelectedHex({ row: 0, col: 3 });
    setFeedback({ type: 'good', text: 'Comp baru dibuat. Drag atau klik champion untuk pasang ke hex.' });
  };

  const duplicateComp = () => {
    if (!activeComp) return;
    if (!isPlus && comps.length >= 3) {
      openUpgradeModal('Unlimited Comp Tersimpan');
      return;
    }
    const id = `comp-${Date.now()}`;
    const copy: CompNote = {
      ...activeComp,
      id,
      title: `${activeComp.title} (Salinan)`,
      units: activeComp.units.map((u) => ({ ...u, itemIds: [...u.itemIds] })),
      updatedAt: new Date().toLocaleTimeString('id-ID'),
    };
    setComps((prev) => [copy, ...prev]);
    setActiveId(id);
    setFeedback({ type: 'good', text: 'Comp berhasil diduplikasi.' });
  };

  const shareCompLink = async () => {
    if (!activeComp) return;
    if (!isPlus) {
      openUpgradeModal('Share Comp 1-Klik via Link Pendek');
      return;
    }
    const code = encodeCompToCode(activeComp);
    const shareUrl = `${window.location.origin}${window.location.pathname}#comp=${code}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setFeedback({ type: 'good', text: 'Link bagikan comp berhasil disalin ke clipboard!' });
    } catch {
      window.location.hash = `comp=${code}`;
      setFeedback({ type: 'good', text: 'Link bagikan dipasang di address bar browser.' });
    }
  };

  const autoEquipBis = () => {
    if (!selectedUnit) return;
    if (!isPlus) {
      openUpgradeModal('1-Klik Auto-Equip 3 Item BIS');
      return;
    }
    const champMeta = CHAMP_BY_ID.get(selectedUnit.championId);
    const bis = getRecommendedBisItems(
      selectedUnit.championId,
      selectedUnit.role,
      champMeta?.range ?? 1
    );
    updateSelectedUnit({ itemIds: bis });
    setFeedback({ type: 'good', text: `3 Item BIS otomatis dipasang untuk ${selectedUnit.name}.` });
  };

  const deleteComp = () => {
    if (!activeComp || comps.length <= 1) return;
    const remaining = comps.filter((c) => c.id !== activeComp.id);
    setComps(remaining);
    setActiveId(remaining[0].id);
    setFeedback({ type: 'good', text: `Comp "${activeComp.title}" dihapus.` });
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(comps, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'valen-tft-comps.json';
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'good', text: 'Comp di-export ke valen-tft-comps.json.' });
  };

  const importJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed) || parsed.length === 0 || !parsed[0].title) {
          throw new Error('Format JSON tidak sesuai');
        }
        setComps(parsed);
        setActiveId(parsed[0].id);
        setFeedback({ type: 'good', text: `${parsed.length} comp berhasil di-import.` });
      } catch {
        setFeedback({
          type: 'bad',
          text: 'Gagal membaca file JSON. Pastikan file berasal dari export Valen TFT.',
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  if (!activeComp) return null;

  return (
    <div className="stack">
      {/* Compact Inline Preset + Actions Bar */}
      <div className="comp-bar">
        <div className="pill-group" role="group" aria-label="Pilih comp tersimpan">
          {comps.map((c) => (
            <button
              key={c.id}
              type="button"
              className="seg-btn"
              aria-pressed={c.id === activeComp.id}
              onClick={() => {
                setActiveId(c.id);
                setFeedback(null);
              }}
            >
              {c.title}
            </button>
          ))}
        </div>
        <div className="pill-group">
          <button type="button" className="btn btn-primary" onClick={createNewComp}>
            {t('newComp')}
          </button>
          <button type="button" className="btn" onClick={shareCompLink}>
            {t('shareLink')} {!isPlus && <span className="tag tag-tier-S">Plus</span>}
          </button>
          <button type="button" className="btn" onClick={duplicateComp}>
            {t('duplicate')}
          </button>
          <button type="button" className="btn" onClick={exportJson}>
            Export
          </button>
          <label className="btn" htmlFor="import-comp-json">
            Import
            <input
              id="import-comp-json"
              type="file"
              accept="application/json"
              onChange={importJson}
              className="sr-only"
            />
          </label>
          <button
            type="button"
            className="btn btn-danger"
            onClick={deleteComp}
            disabled={comps.length <= 1}
          >
            {t('deleteBtn')}
          </button>
        </div>
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.type}`} role="status">
          {feedback.text}
        </div>
      )}

      <div className="grid-asymmetric">
        {/* Left Main: Drag-and-Drop 4x7 Hex Board + Set 19 Roster */}
        <div className="stack">
          <section className="panel" aria-labelledby="board-heading">
            <h1 id="board-heading" className="panel-title">
              <span>{t('boardArenaTitle')}</span>
              <div className="pill-group">
                <span className="tag tabular">{activeComp.units.length} unit</span>
                <span className="tag tag-tier-S tabular">
                  {t('boardValue')}: {activeComp.units.reduce((sum, u) => sum + u.cost * (u.stars === 3 ? 9 : u.stars === 2 ? 3 : 1), 0)}g
                </span>
                <button
                  type="button"
                  className="btn"
                  style={{ minHeight: 26, padding: '2px 8px', fontSize: 11.5 }}
                  disabled={activeComp.units.length === 0}
                  onClick={() => {
                    updateActiveComp((c) => ({ ...c, units: [] }));
                    setFeedback({ type: 'good', text: 'Board cleared.' });
                  }}
                >
                  {t('boardClear')}
                </button>
              </div>
            </h1>

            <div className="hex-arena">
              <div className="hex-board" role="grid" aria-label="Papan hex TFT 4 baris 7 kolom">
                {[0, 1, 2, 3].map((row) => (
                  <div
                    key={row}
                    role="row"
                    className={`hex-row ${row % 2 === 1 ? 'offset' : ''}`}
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map((col) => {
                      const hexKey = `${row}-${col}`;
                      const unit = activeComp.units.find((u) => u.row === row && u.col === col);
                      const isSelected = selectedHex.row === row && selectedHex.col === col;
                      const isDragOver = dragOverKey === hexKey;
                      const clipId = `hex-clip-${hexKey}`;
                      const gradId = `hex-grad-${hexKey}`;
                      const costBorderColor = unit ? `var(--cost-${unit.cost})` : undefined;

                      return (
                        <button
                          key={hexKey}
                          type="button"
                          draggable={Boolean(unit)}
                          className={`hex-btn ${unit ? 'has-unit' : ''} ${isSelected ? 'selected' : ''} ${isDragOver ? 'drag-over' : ''}`}
                          onClick={() => setSelectedHex({ row, col })}
                          onContextMenu={(e) => {
                            if (unit) {
                              e.preventDefault();
                              removeUnitAt(row, col);
                            }
                          }}
                          onDragStart={(e) => {
                            if (!unit) return;
                            e.dataTransfer.setData(
                              'application/json',
                              JSON.stringify({ type: 'hex-unit', row, col })
                            );
                          }}
                          onDragOver={(e) => {
                            e.preventDefault();
                            if (dragOverKey !== hexKey) setDragOverKey(hexKey);
                          }}
                          onDragLeave={() => {
                            if (dragOverKey === hexKey) setDragOverKey(null);
                          }}
                          onDrop={(e) => handleHexDrop(e, row, col)}
                          aria-label={
                            unit
                              ? `Baris ${row + 1} Kolom ${col + 1}: ${unit.name} ${unit.stars} bintang`
                              : `Baris ${row + 1} Kolom ${col + 1}: kosong`
                          }
                        >
                          <svg
                            className="hex-svg"
                            viewBox="0 0 86 98"
                            fill="none"
                            aria-hidden="true"
                          >
                            <defs>
                              <clipPath id={clipId}>
                                <polygon points="43,4 82,26.5 82,71.5 43,94 4,71.5 4,26.5" />
                              </clipPath>
                              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="rgba(6, 13, 24, 0.25)" />
                                <stop offset="48%" stopColor="rgba(6, 13, 24, 0.05)" />
                                <stop offset="100%" stopColor="rgba(6, 13, 24, 0.88)" />
                              </linearGradient>
                            </defs>
                            <polygon
                              className="hex-polygon"
                              points="43,4 82,26.5 82,71.5 43,94 4,71.5 4,26.5"
                            />
                            {unit && (
                              <g clipPath={`url(#${clipId})`}>
                                <image
                                  href={`${DDRAGON_CHAMP_BASE}${unit.img}`}
                                  x="-6"
                                  y="0"
                                  width="92"
                                  height="98"
                                  preserveAspectRatio="xMaxYMid slice"
                                />
                                <rect x="0" y="0" width="86" height="98" fill={`url(#${gradId})`} />
                              </g>
                            )}
                            <polygon
                              points="43,4 82,26.5 82,71.5 43,94 4,71.5 4,26.5"
                              fill="none"
                              stroke={
                                isDragOver || isSelected
                                  ? 'var(--accent-bright)'
                                  : costBorderColor ?? 'var(--border-strong)'
                              }
                              strokeWidth={isDragOver || isSelected ? 2.8 : unit ? 2.2 : 1.3}
                            />
                          </svg>

                          {unit ? (
                            <div className="hex-unit-overlay">
                              <span className="hex-unit-stars">
                                <StarPip count={unit.stars} />
                              </span>
                              <span className="hex-unit-name">{unit.name}</span>
                              {unit.itemIds.length > 0 && (
                                <span className="hex-item-strip">
                                  {unit.itemIds.map((itId, idx) => {
                                    const itemObj = ITEM_BY_ID[itId];
                                    if (!itemObj) return null;
                                    return (
                                      <img
                                        key={`${itId}-${idx}`}
                                        src={`${DDRAGON_ITEM_BASE}${itemObj.img}`}
                                        alt=""
                                        width={17}
                                        height={17}
                                        className="hex-mini-item"
                                      />
                                    );
                                  })}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="hex-coord">
                              R{row + 1}C{col + 1}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 8, fontSize: 11.5, color: 'var(--text-muted)' }}>
              {t('boardTips')}
            </div>

            {/* Live Trait Counter HUD */}
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
              <div className="field-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{t('traitAutoTitle')}</span>
                <span className="tabular" style={{ color: 'var(--text-muted)' }}>
                  {activeTraits.filter((t) => t.isActive).length} aktif / {activeTraits.length} total
                </span>
              </div>
              {activeTraits.length === 0 ? (
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  Pasang champion di board untuk melihat sinergi trait otomatis.
                </div>
              ) : (
                <div className="trait-strip" aria-live="polite">
                  {activeTraits.map((item) => (
                    <div
                      key={item.trait.id}
                      className={`trait-pill trait-${item.styleTier}`}
                      title={`${item.trait.name}: ${item.count} unit (${item.trait.breakpoints.map((b) => b.minUnits).join(' / ')})`}
                    >
                      {item.trait.img && (
                        <img
                          src={`${DDRAGON_TRAIT_BASE}${item.trait.img}`}
                          alt=""
                          width={16}
                          height={16}
                          className="trait-icon-img"
                        />
                      )}
                      <span className="trait-count tabular">{item.count}</span>
                      <span className="trait-name">{item.trait.name}</span>
                      <span className="trait-bp tabular">
                        {item.trait.breakpoints.map((b) => b.minUnits).join('/')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Visual Set 19 Champion Roster Picker */}
          <section className="panel" aria-labelledby="roster-heading">
            <div className="panel-title">
              <h2 id="roster-heading" style={{ margin: 0, fontSize: 13.5 }}>
                {t('rosterTitle')} R{selectedHex.row + 1}C{selectedHex.col + 1})
              </h2>
              <span className="tag tabular">{filteredChampions.length}</span>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                alignItems: 'center',
                marginBottom: 10,
              }}
            >
              <div style={{ flex: '1 1 180px' }}>
                <label htmlFor="champ-search" className="sr-only">
                  Cari nama champion
                </label>
                <input
                  id="champ-search"
                  type="search"
                  className="input"
                  placeholder="Cari champion (Ahri, Akali, Braum, Aphelios)..."
                  value={champSearch}
                  onChange={(e) => setChampSearch(e.target.value)}
                />
              </div>
              <div className="pill-group" role="group" aria-label="Filter cost champion">
                {COST_FILTERS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className="seg-btn tabular"
                    aria-pressed={costFilter === c}
                    onClick={() => setCostFilter(c)}
                    style={
                      c !== 0
                        ? { borderBottomWidth: 3, borderBottomColor: `var(--cost-${c})` }
                        : undefined
                    }
                  >
                    {c === 0 ? 'Semua' : `${c}g`}
                  </button>
                ))}
              </div>
            </div>

            {filteredChampions.length === 0 ? (
              <div className="empty-state">
                <strong>Champion tidak ditemukan</strong>
                Ubah kata kunci pencarian atau pilih filter cost Semua.
              </div>
            ) : (
              <div className="champ-roster-grid">
                {filteredChampions.map((champ) => (
                  <button
                    key={champ.id}
                    type="button"
                    draggable
                    className="champ-card"
                    style={{ borderColor: `var(--cost-${champ.cost})` }}
                    onClick={() => placeChampionAt(champ, selectedHex.row, selectedHex.col)}
                    onDragStart={(e) => {
                      e.dataTransfer.setData(
                        'application/json',
                        JSON.stringify({ type: 'roster-champ', championId: champ.id })
                      );
                    }}
                    aria-label={`Pasang ${champ.name} (${champ.cost} cost) ke R${selectedHex.row + 1}C${selectedHex.col + 1}`}
                  >
                    <img
                      src={`${DDRAGON_CHAMP_BASE}${champ.img}`}
                      alt={champ.name}
                      width={66}
                      height={46}
                      loading="lazy"
                      className="champ-card-img"
                    />
                    <span
                      className="champ-cost-badge tabular"
                      style={{ color: `var(--cost-${champ.cost})` }}
                    >
                      {champ.cost}
                    </span>
                    <span className="champ-card-name">{champ.name}</span>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Rail: Hex Inspector + Comp Notes */}
        <div className="stack">
          <section className="panel" aria-labelledby="hex-editor-heading">
            <h2 id="hex-editor-heading" className="panel-title">
              <span>Hex R{selectedHex.row + 1}C{selectedHex.col + 1}</span>
              {selectedUnit && (
                <span className="tag tabular" style={{ borderColor: `var(--cost-${selectedUnit.cost})` }}>
                  {selectedUnit.cost}-Cost
                </span>
              )}
            </h2>

            {!selectedUnit ? (
              <div className="empty-state">
                <strong>Petak hex kosong</strong>
                Klik atau drag salah satu potret champion di roster untuk memasangnya ke hex ini.
              </div>
            ) : (
              <div className="stack" style={{ gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img
                    src={`${DDRAGON_CHAMP_BASE}${selectedUnit.img}`}
                    alt={selectedUnit.name}
                    width={56}
                    height={56}
                    className="inspector-champ-img"
                    style={{ borderColor: `var(--cost-${selectedUnit.cost})` }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 16, fontWeight: 800 }}>{selectedUnit.name}</div>
                    <div className="pill-group" style={{ marginTop: 4 }}>
                      {([1, 2, 3] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          className="seg-btn"
                          style={{ minHeight: 28, padding: '2px 8px' }}
                          aria-pressed={selectedUnit.stars === st}
                          onClick={() => updateSelectedUnit({ stars: st })}
                        >
                          <StarPip count={st} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => removeUnitAt(selectedHex.row, selectedHex.col)}
                  >
                    Hapus
                  </button>
                </div>

                {/* Champion Ability & Stats Inspector (Hexboard Plus) */}
                {(() => {
                  const meta = CHAMP_BY_ID.get(selectedUnit.championId);
                  if (!meta) return null;
                  return (
                    <div className="ability-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                        <strong style={{ fontSize: 12.5 }}>{meta.abilityName}</strong>
                        <span className="tag tabular">
                          HP {meta.hp} | Mana {meta.mana} | Rng {meta.range}
                        </span>
                      </div>
                      {isPlus ? (
                        <>
                          <p className="recipe-desc" style={{ marginBottom: 8 }}>{meta.abilityDesc}</p>
                          <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={autoEquipBis}>
                            {t('autoEquipBis')}
                          </button>
                        </>
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 4 }}>
                          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                            Detail skill &amp; Auto-Equip BIS khusus Plus.
                          </span>
                          <button
                            type="button"
                            className="btn btn-primary"
                            style={{ minHeight: 28, padding: '2px 9px', fontSize: 11.5 }}
                            onClick={() => openUpgradeModal('Detail Skill Champion & Auto-Equip BIS')}
                          >
                            Buka Plus
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })()}

                <div>
                  <label htmlFor="unit-role-select" className="field-label">
                    Role Posisi
                  </label>
                  <select
                    id="unit-role-select"
                    className="select"
                    value={selectedUnit.role}
                    onChange={(e) => updateSelectedUnit({ role: e.target.value as UnitRole })}
                  >
                    {ROLES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="field-label">
                    Item ({selectedUnit.itemIds.length}/3, klik untuk lepas / drag ikon ke hex):
                  </div>
                  <div className="bench-strip" style={{ minHeight: 40, marginBottom: 8 }}>
                    {selectedUnit.itemIds.length === 0 ? (
                      <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                        Klik atau drag ikon item di bawah.
                      </span>
                    ) : (
                      selectedUnit.itemIds.map((itId, idx) => {
                        const itemObj = ITEM_BY_ID[itId];
                        if (!itemObj) return null;
                        return (
                          <button
                            key={`${itId}-${idx}`}
                            type="button"
                            className="bench-chip"
                            onClick={() => removeItemFromSelected(idx)}
                            aria-label={`Lepas ${itemObj.name}`}
                          >
                            <CombinedItemArt item={itemObj} size={20} />
                            <span>{itemObj.name}</span>
                            <span style={{ color: 'var(--text-muted)' }}>x</span>
                          </button>
                        );
                      })
                    )}
                  </div>

                  <label htmlFor="equip-item-search" className="sr-only">
                    Cari item untuk dipasang
                  </label>
                  <input
                    id="equip-item-search"
                    type="search"
                    className="input"
                    placeholder="Cari item..."
                    value={itemPickerSearch}
                    onChange={(e) => setItemPickerSearch(e.target.value)}
                    style={{ marginBottom: 6 }}
                  />
                  <div className="item-mini-picker">
                    {filteredItems.map((it) => (
                      <button
                        key={it.id}
                        type="button"
                        draggable
                        className="item-mini-btn"
                        disabled={selectedUnit.itemIds.length >= 3}
                        onClick={() => equipItemAt(it.id, selectedHex.row, selectedHex.col)}
                        onDragStart={(e) => {
                          e.dataTransfer.setData(
                            'application/json',
                            JSON.stringify({ type: 'equip-item', itemId: it.id })
                          );
                        }}
                        title={it.name}
                        aria-label={`Pasang ${it.name}`}
                      >
                        <CombinedItemArt item={it} size={30} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="panel stack" style={{ gap: 10 }} aria-labelledby="comp-meta-heading">
            <h2 id="comp-meta-heading" className="panel-title" style={{ marginBottom: 0 }}>
              {t('compNotesTitle')}
            </h2>
            <div>
              <label htmlFor="comp-title-input" className="field-label">
                Judul Comp
              </label>
              <input
                id="comp-title-input"
                type="text"
                className="input"
                value={activeComp.title}
                onChange={(e) => updateActiveComp((c) => ({ ...c, title: e.target.value }))}
              />
            </div>
            <div className="grid-2">
              <div>
                <label htmlFor="comp-style-input" className="field-label">
                  Gaya Main
                </label>
                <input
                  id="comp-style-input"
                  type="text"
                  className="input"
                  value={activeComp.playstyle}
                  onChange={(e) => updateActiveComp((c) => ({ ...c, playstyle: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="comp-timing-input" className="field-label">
                  Timing Roll
                </label>
                <input
                  id="comp-timing-input"
                  type="text"
                  className="input"
                  value={activeComp.rollTiming}
                  onChange={(e) => updateActiveComp((c) => ({ ...c, rollTiming: e.target.value }))}
                />
              </div>
            </div>
            <div>
              <label htmlFor="comp-notes-input" className="field-label">
                Catatan Augment &amp; Transisi
              </label>
              <textarea
                id="comp-notes-input"
                className="textarea"
                placeholder="Tulis catatan penting..."
                value={activeComp.notes}
                onChange={(e) => updateActiveComp((c) => ({ ...c, notes: e.target.value }))}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
