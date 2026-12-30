import React, { useMemo, useState } from 'react';
import { useLang } from '../context/LangContext';
import {
  ChampionCost,
  PlayerLevel,
  SHOP_ODDS_BY_LEVEL,
  TIER_POOL_SPECS,
} from '../data/tftRules';
import { calculateRollOdds } from '../engine/odds';

const LEVELS: PlayerLevel[] = [3, 4, 5, 6, 7, 8, 9, 10];
const COSTS: ChampionCost[] = [1, 2, 3, 4, 5];
const GOLD_PRESETS = [20, 30, 50, 70, 90];

type GoalMode = 'plus1' | '2star' | '3star';

export const RollOddsView: React.FC = () => {
  const { t } = useLang();
  const [level, setLevel] = useState<PlayerLevel>(8);
  const [cost, setCost] = useState<ChampionCost>(4);
  const [copiesOwned, setCopiesOwned] = useState(1);
  const [goalMode, setGoalMode] = useState<GoalMode>('2star');
  const [takenByOpponents, setTakenByOpponents] = useState(1);
  const [otherSameCostTaken, setOtherSameCostTaken] = useState(10);
  const [goldBudget, setGoldBudget] = useState(40);
  const [hoverPointIdx, setHoverPointIdx] = useState<number | null>(null);

  const spec = TIER_POOL_SPECS[cost];

  const targetCopies = useMemo(() => {
    if (goalMode === '2star') return Math.max(3, copiesOwned);
    if (goalMode === '3star') return Math.max(9, copiesOwned);
    return copiesOwned + 1;
  }, [goalMode, copiesOwned]);

  const result = useMemo(
    () =>
      calculateRollOdds({
        level,
        cost,
        copiesOwned,
        targetCopies,
        copiesTakenByOpponents: takenByOpponents,
        otherSameCostTaken,
        goldBudget,
      }),
    [level, cost, copiesOwned, targetCopies, takenByOpponents, otherSameCostTaken, goldBudget]
  );

  const pct = result.hitProbability * 100;
  const tone = pct >= 70 ? 'good' : pct >= 40 ? 'warn' : 'bad';
  const verdict =
    result.copiesNeeded === 0
      ? 'Target sudah tercapai'
      : pct >= 75
        ? 'Peluang kuat untuk rolldown'
        : pct >= 45
          ? 'Peluang sedang, siapkan plan B'
          : pct > 0
            ? 'Berisiko tinggi, pertimbangkan tahan gold atau naik level'
            : 'Tidak mungkin tercapai di kondisi pool/level saat ini';

  // SVG Chart geometry
  const chartW = 540;
  const chartH = 190;
  const padL = 40;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const maxGold = Math.max(1, result.curve[result.curve.length - 1]?.gold ?? 80);

  const polylinePoints = result.curve
    .map((pt) => {
      const x = padL + (pt.gold / maxGold) * innerW;
      const y = padT + (1 - pt.probability) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const areaPoints =
    result.curve.length > 1
      ? `${padL},${padT + innerH} ${polylinePoints} ${(padL + innerW).toFixed(1)},${padT + innerH}`
      : '';

  const hoveredPoint =
    hoverPointIdx !== null && result.curve[hoverPointIdx] ? result.curve[hoverPointIdx] : null;

  const budgetX = padL + (Math.min(goldBudget, maxGold) / maxGold) * innerW;
  const budgetY = padT + (1 - result.hitProbability) * innerH;

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1>{t('oddsTitle')}</h1>
          <p>{t('oddsSub')}</p>
        </div>
      </div>

      <div className="grid-asymmetric">
        {/* Controls */}
        <section className="panel stack" aria-labelledby="roll-inputs-heading">
          <h2 id="roll-inputs-heading" className="panel-title" style={{ marginBottom: 0 }}>
            {t('oddsParams')}
          </h2>

          <div>
            <div className="field-label">Level Pemain</div>
            <div className="pill-group" role="group" aria-label="Pilih level pemain">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className="seg-btn tabular"
                  aria-pressed={level === lvl}
                  onClick={() => setLevel(lvl)}
                >
                  Lv {lvl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="field-label">Tier Harga Champion</div>
            <div className="pill-group" role="group" aria-label="Pilih harga champion">
              {COSTS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="seg-btn tabular"
                  aria-pressed={cost === c}
                  onClick={() => {
                    setCost(c);
                    setTakenByOpponents(0);
                  }}
                  style={{
                    borderBottomWidth: 3,
                    borderBottomColor: `var(--cost-${c})`,
                  }}
                >
                  {c}-Cost
                </button>
              ))}
            </div>
          </div>

          <div className="grid-2">
            <div>
              <div className="field-label">Target Upgrade</div>
              <div className="pill-group" role="group" aria-label="Pilih target upgrade">
                <button
                  type="button"
                  className="seg-btn"
                  aria-pressed={goalMode === 'plus1'}
                  onClick={() => setGoalMode('plus1')}
                >
                  +1 Copy
                </button>
                <button
                  type="button"
                  className="seg-btn"
                  aria-pressed={goalMode === '2star'}
                  onClick={() => setGoalMode('2star')}
                >
                  2-Star (3)
                </button>
                <button
                  type="button"
                  className="seg-btn"
                  aria-pressed={goalMode === '3star'}
                  onClick={() => setGoalMode('3star')}
                >
                  3-Star (9)
                </button>
              </div>
            </div>

            <div>
              <div className="field-label">Copy yang Sudah Kamu Punya</div>
              <div className="stepper">
                <button
                  type="button"
                  aria-label="Kurangi copy dimiliki"
                  onClick={() => setCopiesOwned((v) => Math.max(0, v - 1))}
                  disabled={copiesOwned <= 0}
                >
                  -
                </button>
                <span className="tabular">{copiesOwned}</span>
                <button
                  type="button"
                  aria-label="Tambah copy dimiliki"
                  onClick={() => setCopiesOwned((v) => Math.min(8, v + 1))}
                  disabled={copiesOwned >= 8}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="grid-2">
            <div>
              <div className="field-label">Copy Diambil Lawan (Scout)</div>
              <div className="stepper">
                <button
                  type="button"
                  aria-label="Kurangi copy diambil lawan"
                  onClick={() => setTakenByOpponents((v) => Math.max(0, v - 1))}
                  disabled={takenByOpponents <= 0}
                >
                  -
                </button>
                <span className="tabular">{takenByOpponents}</span>
                <button
                  type="button"
                  aria-label="Tambah copy diambil lawan"
                  onClick={() =>
                    setTakenByOpponents((v) => Math.min(spec.copiesPerChampion, v + 1))
                  }
                  disabled={takenByOpponents >= spec.copiesPerChampion}
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="other-taken-range" className="field-label">
                Unit {cost}-Cost Lain Keluar Pool:{' '}
                <strong className="tabular">{otherSameCostTaken}</strong>
              </label>
              <input
                id="other-taken-range"
                type="range"
                className="range-input"
                min={0}
                max={45}
                value={otherSameCostTaken}
                onChange={(e) => setOtherSameCostTaken(Number(e.target.value))}
              />
            </div>
          </div>

          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 6,
              }}
            >
              <label htmlFor="gold-budget-range" className="field-label" style={{ margin: 0 }}>
                Budget Gold untuk Roll: <strong className="tabular">{goldBudget}g</strong> (
                {result.rollsAvailable} roll)
              </label>
              <div className="pill-group">
                {GOLD_PRESETS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    className="btn"
                    style={{ minHeight: 28, padding: '2px 8px', fontSize: 12 }}
                    onClick={() => setGoldBudget(g)}
                  >
                    {g}g
                  </button>
                ))}
              </div>
            </div>
            <input
              id="gold-budget-range"
              type="range"
              className="range-input"
              min={0}
              max={120}
              step={2}
              value={goldBudget}
              onChange={(e) => setGoldBudget(Number(e.target.value))}
            />
          </div>
        </section>

        {/* Results & Curve */}
        <section className="panel" aria-labelledby="roll-result-heading">
          <h2 id="roll-result-heading" className="panel-title">
            <span>{t('oddsResult')}</span>
            <span className="tag tabular">
              {result.copiesNeeded} copy
            </span>
          </h2>

          <div className="odds-hero" aria-live="polite">
            <div className={`odds-pct tabular ${tone}`}>{pct.toFixed(1)}%</div>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>{verdict}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                Sisa target di pool:{' '}
                <strong className="tabular">
                  {result.remainingTargetCopies} / {spec.copiesPerChampion}
                </strong>{' '}
                copy. Peluang per slot shop:{' '}
                <strong className="tabular">
                  {(result.singleSlotHitChance * 100).toFixed(2)}%
                </strong>
                .
              </div>
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: 16 }}>
            <div
              style={{
                padding: 12,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>
                Gold untuk 50% Peluang
              </div>
              <div className="tabular" style={{ fontSize: 20, fontWeight: 800, marginTop: 2 }}>
                {result.goldFor50Pct !== null ? `${result.goldFor50Pct}g` : '> 200g'}
              </div>
            </div>
            <div
              style={{
                padding: 12,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>
                Gold untuk 80% Peluang
              </div>
              <div className="tabular" style={{ fontSize: 20, fontWeight: 800, marginTop: 2 }}>
                {result.goldFor80Pct !== null ? `${result.goldFor80Pct}g` : '> 200g'}
              </div>
            </div>
          </div>

          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              <span className="field-label" style={{ margin: 0 }}>
                {t('oddsChartTitle')}
              </span>
              {hoveredPoint && (
                <span className="tag tag-tier-S tabular">
                  {hoveredPoint.gold}g ({hoveredPoint.rolls} roll): {(hoveredPoint.probability * 100).toFixed(1)}%
                </span>
              )}
            </div>
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              width="100%"
              height="190"
              role="img"
              aria-label="Grafik peluang mendapatkan champion berdasarkan jumlah gold"
              onMouseLeave={() => setHoverPointIdx(null)}
              style={{
                display: 'block',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <defs>
                <linearGradient id="oddsAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[0, 0.5, 0.8, 1].map((tick) => {
                const y = padT + (1 - tick) * innerH;
                return (
                  <g key={tick}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      stroke="var(--border-subtle)"
                      strokeDasharray={tick === 0.5 || tick === 0.8 ? '4 4' : undefined}
                    />
                    <text
                      x={padL - 6}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="var(--text-muted)"
                    >
                      {Math.round(tick * 100)}%
                    </text>
                  </g>
                );
              })}

              {areaPoints && <polygon points={areaPoints} fill="url(#oddsAreaGrad)" />}

              <polyline
                fill="none"
                stroke="var(--accent-bright)"
                strokeWidth="2.5"
                strokeLinejoin="round"
                points={polylinePoints}
              />

              {result.curve.map((pt, idx) => {
                const x = padL + (pt.gold / maxGold) * innerW;
                const y = padT + (1 - pt.probability) * innerH;
                const isHover = hoverPointIdx === idx;
                return (
                  <g key={pt.gold} onMouseEnter={() => setHoverPointIdx(idx)}>
                    <rect
                      x={x - 10}
                      y={padT}
                      width={20}
                      height={innerH}
                      fill="transparent"
                      style={{ cursor: 'crosshair' }}
                    />
                    {isHover && (
                      <circle
                        cx={x}
                        cy={y}
                        r="5"
                        fill="var(--hextech-teal)"
                        stroke="var(--bg-surface)"
                        strokeWidth="2"
                      />
                    )}
                  </g>
                );
              })}

              <line
                x1={budgetX}
                y1={padT}
                x2={budgetX}
                y2={chartH - padB}
                stroke="var(--text-muted)"
                strokeDasharray="3 3"
              />
              <circle
                cx={budgetX}
                cy={budgetY}
                r="5"
                fill="var(--accent-bright)"
                stroke="var(--bg-surface)"
                strokeWidth="2"
              />

              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const gVal = Math.round(frac * maxGold);
                const x = padL + frac * innerW;
                return (
                  <text
                    key={frac}
                    x={x}
                    y={chartH - 8}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--text-muted)"
                  >
                    {gVal}g
                  </text>
                );
              })}
            </svg>
          </div>
        </section>
      </div>

      {/* Reference Table */}
      <section className="panel" aria-labelledby="shop-odds-table-heading">
        <h2 id="shop-odds-table-heading" className="panel-title">
          {t('oddsTableTitle')}
        </h2>
        <div className="table-wrap">
          <table className="data-table tabular">
            <thead>
              <tr>
                <th>Level</th>
                <th>1-Cost</th>
                <th>2-Cost</th>
                <th>3-Cost</th>
                <th>4-Cost</th>
                <th>5-Cost</th>
              </tr>
            </thead>
            <tbody>
              {LEVELS.map((lvl) => {
                const row = SHOP_ODDS_BY_LEVEL[lvl];
                const isCurrentLvl = lvl === level;
                return (
                  <tr key={lvl} className={isCurrentLvl ? 'row-active' : undefined}>
                    <td style={{ fontWeight: 700 }}>Level {lvl}</td>
                    {COSTS.map((c) => (
                      <td
                        key={c}
                        className={isCurrentLvl && c === cost ? 'cell-highlight' : undefined}
                      >
                        {row[c]}%
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
