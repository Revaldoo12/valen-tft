import React, { useMemo, useState } from 'react';
import { useLang } from '../context/LangContext';
import {
  PlayerLevel,
  TEMPO_CHECKPOINTS,
  XP_TO_NEXT_LEVEL,
} from '../data/tftRules';
import {
  calculateInterest,
  calculateLevelingCost,
  calculateStreakBonus,
  projectEconomy,
} from '../engine/economy';

const LEVELS: PlayerLevel[] = [3, 4, 5, 6, 7, 8, 9, 10];

export const EconomyView: React.FC = () => {
  const { t } = useLang();
  const [gold, setGold] = useState(32);
  const [streak, setStreak] = useState(3);
  const [keepStreak, setKeepStreak] = useState(true);

  const [currentLevel, setCurrentLevel] = useState<PlayerLevel>(6);
  const [currentXp, setCurrentXp] = useState(12);
  const [targetLevel, setTargetLevel] = useState<PlayerLevel>(8);

  const maxXpAtLevel =
    currentLevel === 10
      ? 0
      : XP_TO_NEXT_LEVEL[currentLevel as Exclude<PlayerLevel, 10>];

  const safeCurrentXp = Math.min(currentXp, Math.max(0, maxXpAtLevel - 2));

  const interestNow = calculateInterest(gold);
  const streakBonusNow = calculateStreakBonus(streak);

  const projection = useMemo(
    () => projectEconomy(gold, streak, 6, keepStreak),
    [gold, streak, keepStreak]
  );

  const levelCalc = useMemo(
    () => calculateLevelingCost(currentLevel, safeCurrentXp, targetLevel, gold),
    [currentLevel, safeCurrentXp, targetLevel, gold]
  );

  const applyCheckpoint = (lvl: PlayerLevel) => {
    setTargetLevel(lvl);
    if (currentLevel >= lvl) {
      setCurrentLevel((Math.max(3, lvl - 1) as PlayerLevel));
      setCurrentXp(0);
    }
  };

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1>{t('econTitle')}</h1>
          <p>{t('econSub')}</p>
        </div>
      </div>

      <div className="grid-2">
        {/* Economy & Streak */}
        <section className="panel stack" aria-labelledby="econ-heading">
          <h2 id="econ-heading" className="panel-title" style={{ marginBottom: 0 }}>
            <span>{t('econSimTitle')}</span>
            <span className="tag tag-good tabular">
              +{5 + interestNow + streakBonusNow}g ronde depan
            </span>
          </h2>

          <div>
            <label htmlFor="econ-gold-range" className="field-label">
              Gold Saat Ini: <strong className="tabular">{gold}g</strong> (Interest +{interestNow}g)
            </label>
            <input
              id="econ-gold-range"
              type="range"
              className="range-input"
              min={0}
              max={100}
              value={gold}
              onChange={(e) => setGold(Number(e.target.value))}
            />
            <div className="interest-track" style={{ marginTop: 8 }} aria-label="Batas interest gold">
              {[10, 20, 30, 40, 50].map((mark, idx) => (
                <button
                  key={mark}
                  type="button"
                  className={`interest-pip tabular ${gold >= mark ? 'lit' : ''}`}
                  onClick={() => setGold(mark)}
                  aria-label={`Set gold ke ${mark}g (+${idx + 1} interest)`}
                >
                  {mark}g (+{idx + 1})
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div className="field-label">Win / Loss Streak ({streakBonusNow}g bonus)</div>
              <div className="stepper">
                <button
                  type="button"
                  aria-label="Kurangi streak"
                  onClick={() => setStreak((s) => Math.max(0, s - 1))}
                  disabled={streak <= 0}
                >
                  -
                </button>
                <span className="tabular">{streak}</span>
                <button
                  type="button"
                  aria-label="Tambah streak"
                  onClick={() => setStreak((s) => Math.min(10, s + 1))}
                  disabled={streak >= 10}
                >
                  +
                </button>
              </div>
            </div>

            <label
              htmlFor="keep-streak-toggle"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13 }}
            >
              <input
                id="keep-streak-toggle"
                type="checkbox"
                checked={keepStreak}
                onChange={(e) => setKeepStreak(e.target.checked)}
              />
              Asumsikan streak berlanjut tiap ronde
            </label>
          </div>

          <div
            style={{
              padding: 12,
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              fontSize: 13,
            }}
          >
            {projection.roundsTo50Gold === 0 ? (
              <span>
                Kamu sudah mencapai <strong>50+ gold</strong> (interest maksimal +5g).
              </span>
            ) : projection.roundsTo50Gold !== null ? (
              <span>
                Dengan tidak belanja, kamu akan menyentuh <strong>50 gold</strong> dalam{' '}
                <strong className="tabular" style={{ color: 'var(--accent)' }}>
                  {projection.roundsTo50Gold} ronde
                </strong>
                .
              </span>
            ) : (
              <span>Butuh lebih dari 6 ronde untuk mencapai 50 gold dari posisi sekarang.</span>
            )}
          </div>

          <div className="table-wrap">
            <table className="data-table tabular">
              <thead>
                <tr>
                  <th>Ronde</th>
                  <th>Awal</th>
                  <th>Pasif</th>
                  <th>Interest</th>
                  <th>Streak</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {projection.rows.map((r) => (
                  <tr key={r.roundOffset} className={r.endGold >= 50 ? 'row-active' : undefined}>
                    <td>+{r.roundOffset}</td>
                    <td>{r.startGold}g</td>
                    <td>+{r.passive}</td>
                    <td>+{r.interest}</td>
                    <td>+{r.streakBonus}</td>
                    <td style={{ fontWeight: 800 }}>{r.endGold}g</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Leveling Cost */}
        <section className="panel stack" aria-labelledby="lvl-heading">
          <h2 id="lvl-heading" className="panel-title" style={{ marginBottom: 0 }}>
            <span>{t('econLvlTitle')}</span>
            <span
              className={`tag tabular ${levelCalc.canAffordNow ? 'tag-good' : 'tag-warn'}`}
            >
              {levelCalc.canAffordNow ? 'Cukup Sekarang' : `Kurang ${Math.abs(levelCalc.remainingGold)}g`}
            </span>
          </h2>

          <div className="grid-2">
            <div>
              <label htmlFor="cur-level-select" className="field-label">
                Level Saat Ini
              </label>
              <select
                id="cur-level-select"
                className="select"
                value={currentLevel}
                onChange={(e) => {
                  const next = Number(e.target.value) as PlayerLevel;
                  setCurrentLevel(next);
                  setCurrentXp(0);
                  if (targetLevel <= next && next < 10) {
                    setTargetLevel((next + 1) as PlayerLevel);
                  }
                }}
              >
                {LEVELS.filter((l) => l < 10).map((l) => (
                  <option key={l} value={l}>
                    Level {l} (Max {XP_TO_NEXT_LEVEL[l as Exclude<PlayerLevel, 10>]} XP)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="target-level-select" className="field-label">
                Target Level
              </label>
              <select
                id="target-level-select"
                className="select"
                value={targetLevel}
                onChange={(e) => setTargetLevel(Number(e.target.value) as PlayerLevel)}
              >
                {LEVELS.filter((l) => l > currentLevel).map((l) => (
                  <option key={l} value={l}>
                    Level {l}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cur-xp-range" className="field-label">
              XP Saat Ini di Level {currentLevel}:{' '}
              <strong className="tabular">
                {safeCurrentXp} / {maxXpAtLevel} XP
              </strong>
            </label>
            <input
              id="cur-xp-range"
              type="range"
              className="range-input"
              min={0}
              max={Math.max(0, maxXpAtLevel - 2)}
              step={2}
              value={safeCurrentXp}
              onChange={(e) => setCurrentXp(Number(e.target.value))}
            />
          </div>

          <div className="grid-2">
            <div
              style={{
                padding: 14,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>
                Total Biaya Level Up
              </div>
              <div className="tabular" style={{ fontSize: 28, fontWeight: 800, color: 'var(--accent)' }}>
                {levelCalc.goldCost}g
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                {levelCalc.xpPurchases}x klik Beli XP ({levelCalc.xpNeeded} XP dibutuhkan)
              </div>
            </div>

            <div
              style={{
                padding: 14,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>
                Sisa Gold untuk Rolldown
              </div>
              <div
                className="tabular"
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: levelCalc.remainingGold >= 20 ? 'var(--status-good)' : 'var(--status-warn)',
                }}
              >
                {levelCalc.remainingGold}g
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                {levelCalc.remainingGold > 0
                  ? `Setara ${Math.floor(levelCalc.remainingGold / 2)}x roll`
                  : 'Tunggu ronde berikutnya untuk rolldown'}
              </div>
            </div>
          </div>

          {levelCalc.overflowXp > 0 && (
            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Catatan: ada kelebihan <strong>{levelCalc.overflowXp} XP</strong> yang otomatis terbawa ke level berikutnya.
            </div>
          )}
        </section>
      </div>

      {/* Tempo Checkpoints */}
      <section className="panel" aria-labelledby="tempo-heading">
        <h2 id="tempo-heading" className="panel-title">
          {t('econTempoTitle')}
        </h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Strategi</th>
                <th>Timing Stage</th>
                <th>Target</th>
                <th>Min. Gold</th>
                <th>Rencana Aksi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {TEMPO_CHECKPOINTS.map((cp) => (
                <tr key={cp.id}>
                  <td style={{ fontWeight: 700 }}>{cp.strategy}</td>
                  <td>{cp.targetStage}</td>
                  <td className="tabular">Lv {cp.targetLevel}</td>
                  <td className="tabular">{cp.minGoldToRoll}g</td>
                  <td style={{ whiteSpace: 'normal', minWidth: 260, color: 'var(--text-secondary)' }}>
                    {cp.focus}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => applyCheckpoint(cp.targetLevel)}
                    >
                      Set Target Lv {cp.targetLevel}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
