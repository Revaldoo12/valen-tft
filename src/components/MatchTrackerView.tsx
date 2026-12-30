import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../context/LangContext';
import { usePlus } from '../context/PlusContext';
import { exportLocalBackup, importLocalBackup } from '../engine/localBackup';

type RegionalRoute = 'sea' | 'asia' | 'americas' | 'europe';

export interface LoggedMatch {
  id: string;
  source: 'riot' | 'manual';
  placement: number; // 1..8
  compLabel: string;
  level: number;
  lpDelta?: number;
  dateLabel: string;
}

const LOG_STORAGE_KEY = 'hexboard_match_history_v1';
const RIOT_PREFS_KEY = 'hexboard_riot_prefs_v1';

function loadMatches(): LoggedMatch[] {
  try {
    const raw = localStorage.getItem(LOG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const MatchTrackerView: React.FC = () => {
  const { isPlus, openUpgradeModal } = usePlus();
  const { t } = useLang();
  const [matches, setMatches] = useState<LoggedMatch[]>(loadMatches);

  // Riot API form state
  const [riotId, setRiotId] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(RIOT_PREFS_KEY) || '{}').riotId || '';
    } catch {
      return '';
    }
  });
  const [region, setRegion] = useState<RegionalRoute>(() => {
    try {
      return JSON.parse(localStorage.getItem(RIOT_PREFS_KEY) || '{}').region || 'sea';
    } catch {
      return 'sea';
    }
  });
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [apiStatus, setApiStatus] = useState<string | null>(null);

  // Manual quick match logger
  const [manualPlacement, setManualPlacement] = useState(2);
  const [manualComp, setManualComp] = useState('');
  const [manualLevel, setManualLevel] = useState(8);
  const [manualLp, setManualLp] = useState('25');
  const [backupNotice, setBackupNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(matches));
    } catch {
      // Ignore storage quota errors
    }
  }, [matches]);

  useEffect(() => {
    try {
      localStorage.setItem(RIOT_PREFS_KEY, JSON.stringify({ riotId, region }));
    } catch {
      // Ignore storage errors
    }
  }, [riotId, region]);

  const stats = useMemo(() => {
    if (matches.length === 0) return null;
    const total = matches.length;
    const avgPlacement = matches.reduce((s, m) => s + m.placement, 0) / total;
    const top4Count = matches.filter((m) => m.placement <= 4).length;
    const winCount = matches.filter((m) => m.placement === 1).length;
    return {
      total,
      avgPlacement,
      top4Rate: (top4Count / total) * 100,
      winRate: (winCount / total) * 100,
    };
  }, [matches]);

  const fetchFromRiotApi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPlus) {
      openUpgradeModal('Sinkron Match History Riot API');
      return;
    }
    setApiError(null);
    setApiStatus(null);

    const parts = riotId.trim().split('#');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      setApiError('Format Riot ID harus Nama#Tag (contoh: PlayerName#4455).');
      return;
    }
    if (!apiKey.trim()) {
      setApiError('Masukkan Riot API Key (RGAPI-...) dari developer.riotgames.com terlebih dahulu.');
      return;
    }

    const [gameName, tagLine] = parts;
    const accountRoute = region === 'sea' ? 'asia' : region;

    setLoading(true);
    try {
      const headers = { 'X-Riot-Token': apiKey.trim() };

      // 1. Resolve Riot ID -> PUUID
      const accRes = await fetch(
        `/riot-api/${accountRoute}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`,
        { headers }
      );
      if (!accRes.ok) {
        if (accRes.status === 401 || accRes.status === 403) {
          throw new Error('API Key ditolak atau sudah kedaluwarsa (Dev Key Riot aktif 24 jam).');
        }
        if (accRes.status === 404) {
          throw new Error(`Riot ID "${riotId}" tidak ditemukan di region ${region.toUpperCase()}.`);
        }
        throw new Error(`Gagal menghubungi Riot Account API (HTTP ${accRes.status}).`);
      }
      const accData = await accRes.json();
      const puuid: string = accData.puuid;

      // 2. Fetch last 8 TFT match IDs
      const idsRes = await fetch(
        `/riot-api/${region}/tft/match/v1/matches/by-puuid/${encodeURIComponent(puuid)}/ids?count=8`,
        { headers }
      );
      if (!idsRes.ok) {
        throw new Error(`Gagal mengambil daftar match TFT (HTTP ${idsRes.status}).`);
      }
      const matchIds: string[] = await idsRes.json();
      if (!Array.isArray(matchIds) || matchIds.length === 0) {
        setApiStatus('Akun ditemukan, tetapi belum ada histori match TFT terbaru di region ini.');
        return;
      }

      // 3. Fetch details for each match
      const fetched: LoggedMatch[] = [];
      for (const mid of matchIds.slice(0, 8)) {
        const mRes = await fetch(
          `/riot-api/${region}/tft/match/v1/matches/${encodeURIComponent(mid)}`,
          { headers }
        );
        if (!mRes.ok) continue;
        const mData = await mRes.json();
        const me = mData?.info?.participants?.find(
          (p: { puuid: string }) => p.puuid === puuid
        );
        if (!me) continue;

        const topTraits = (me.traits || [])
          .filter((t: { tier_current: number }) => t.tier_current > 0)
          .sort((a: { num_units: number }, b: { num_units: number }) => b.num_units - a.num_units)
          .slice(0, 2)
          .map((t: { name: string; num_units: number }) => {
            const clean = t.name.replace(/^TFT\d+_|^DA_|19$/g, '');
            return `${clean} (${t.num_units})`;
          })
          .join(', ');

        const dt = mData?.info?.game_datetime
          ? new Date(mData.info.game_datetime).toLocaleDateString('id-ID', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            })
          : 'Baru saja';

        fetched.push({
          id: mid,
          source: 'riot',
          placement: Number(me.placement) || 8,
          compLabel: topTraits || 'TFT Match',
          level: Number(me.level) || 8,
          dateLabel: dt,
        });
      }

      setMatches((prev) => {
        const existingIds = new Set(fetched.map((f) => f.id));
        return [...fetched, ...prev.filter((p) => !existingIds.has(p.id))];
      });
      setApiStatus(`Berhasil menarik ${fetched.length} match terbaru untuk ${riotId}.`);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Terjadi kesalahan saat menarik data Riot API.');
    } finally {
      setLoading(false);
    }
  };

  const addManualMatch = (e: React.FormEvent) => {
    e.preventDefault();
    const label = manualComp.trim() || 'Comp Custom';
    const lpNum = Number(manualLp);
    const entry: LoggedMatch = {
      id: `manual-${Date.now()}`,
      source: 'manual',
      placement: manualPlacement,
      compLabel: label,
      level: manualLevel,
      lpDelta: Number.isFinite(lpNum) ? lpNum : undefined,
      dateLabel: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };
    setMatches((prev) => [entry, ...prev]);
    setManualComp('');
  };

  const removeMatch = (id: string) => {
    setMatches((prev) => prev.filter((m) => m.id !== id));
  };

  const handleExportBackup = () => {
    const json = exportLocalBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `valen-tft-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const res = importLocalBackup(text);
      if (res.ok) {
        setMatches(loadMatches());
        setBackupNotice({ type: 'ok', text: `${t('backupSuccess')} (${res.restoredKeys})` });
      } else {
        setBackupNotice({ type: 'err', text: `${t('backupError')} (${res.error})` });
      }
    } catch {
      setBackupNotice({ type: 'err', text: t('backupError') });
    }
  };

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1>{t('historyTitle')}</h1>
          <p>{t('historySub')}</p>
        </div>
        <div className="pill-group">
          <button type="button" className="btn" onClick={handleExportBackup}>
            {t('backupExport')}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => fileInputRef.current?.click()}
          >
            {t('backupImport')}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            aria-label={t('backupImport')}
            onChange={handleImportBackup}
          />
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setMatches([])}
            disabled={matches.length === 0}
          >
            {t('historyClear')} ({matches.length})
          </button>
        </div>
      </div>

      {backupNotice && (
        <div
          className="panel"
          style={{
            padding: '10px 14px',
            borderColor:
              backupNotice.type === 'ok' ? 'var(--status-good)' : 'var(--status-bad)',
            color:
              backupNotice.type === 'ok' ? 'var(--status-good)' : 'var(--status-bad)',
            fontSize: 13,
            fontWeight: 600,
          }}
          role="status"
        >
          {backupNotice.text}
        </div>
      )}

      {/* Real Stats Summary (only shown when real matches exist) */}
      {stats && (
        <section className="grid-2" aria-label="Ringkasan performa match">
          <div className="panel" style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
            <div>
              <div className="field-label">Rata-rata Peringkat</div>
              <div
                className="odds-pct tabular"
                style={{
                  fontSize: 36,
                  color: stats.avgPlacement <= 4.0 ? 'var(--status-good)' : 'var(--status-warn)',
                }}
              >
                #{stats.avgPlacement.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="field-label">Top 4 Rate</div>
              <div className="odds-pct tabular" style={{ fontSize: 36, color: 'var(--accent-bright)' }}>
                {stats.top4Rate.toFixed(0)}%
              </div>
            </div>
          </div>
          <div className="panel" style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
            <div>
              <div className="field-label">Win Rate (#1)</div>
              <div className="odds-pct tabular" style={{ fontSize: 36, color: 'var(--hextech-teal)' }}>
                {stats.winRate.toFixed(0)}%
              </div>
            </div>
            <div>
              <div className="field-label">Total Match Tercatat</div>
              <div className="odds-pct tabular" style={{ fontSize: 36 }}>
                {stats.total}
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="grid-2">
        {/* Riot Games Official API Sync */}
        <section className="panel" aria-labelledby="riot-api-heading">
          <h2 id="riot-api-heading" className="panel-title">
            <span>{t('riotSyncTitle')}</span>
            <span className={`tag ${isPlus ? 'tag-good' : 'tag-tier-S'}`}>
              {isPlus ? 'Plus Aktif' : 'Fitur Plus'}
            </span>
          </h2>
          <p className="panel-sub">
            API Key hanya dipakai di sesi browser lokal kamu (tidak dikirim ke server pihak ketiga).
          </p>

          {apiError && (
            <div className="feedback-banner bad" role="alert" style={{ marginBottom: 10 }}>
              {apiError}
            </div>
          )}
          {apiStatus && (
            <div className="feedback-banner good" role="status" style={{ marginBottom: 10 }}>
              {apiStatus}
            </div>
          )}

          <form onSubmit={fetchFromRiotApi} className="stack" style={{ gap: 10 }}>
            <div className="grid-2">
              <div>
                <label htmlFor="riot-id-input" className="field-label">
                  Riot ID (Nama#Tag)
                </label>
                <input
                  id="riot-id-input"
                  type="text"
                  className="input"
                  placeholder="Contoh: PlayerName#4455"
                  value={riotId}
                  onChange={(e) => setRiotId(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="riot-region-select" className="field-label">
                  Regional Server
                </label>
                <select
                  id="riot-region-select"
                  className="select"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as RegionalRoute)}
                >
                  <option value="sea">SEA (SG2 / ID / MY / PH / TH / VN)</option>
                  <option value="asia">ASIA (KR / JP)</option>
                  <option value="americas">AMERICAS (NA / BR / LAN / LAS)</option>
                  <option value="europe">EUROPE (EUW / EUNE / TR)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="riot-apikey-input" className="field-label">
                Riot API Key (dari developer.riotgames.com)
              </label>
              <input
                id="riot-apikey-input"
                type="password"
                className="input"
                placeholder="RGAPI-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Mengambil Match dari Riot...' : 'Tarik 8 Match Terakhir'}
            </button>
          </form>
        </section>

        {/* Offline Quick Session Logger */}
        <section className="panel" aria-labelledby="manual-log-heading">
          <h2 id="manual-log-heading" className="panel-title">
            <span>{t('manualLogTitle')}</span>
            <span className="tag">Offline Lokal</span>
          </h2>
          <p className="panel-sub">
            Catat hasil tiap game secara manual untuk memantau rata-rata placement dan Top-4 rate sesi ini.
          </p>
          <form onSubmit={addManualMatch} className="stack" style={{ gap: 10 }}>
            <div>
              <div className="field-label">Peringkat Akhir (#1 sampai #8)</div>
              <div className="pill-group" role="group" aria-label="Pilih peringkat akhir">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((p) => (
                  <button
                    key={p}
                    type="button"
                    className="seg-btn tabular"
                    aria-pressed={manualPlacement === p}
                    onClick={() => setManualPlacement(p)}
                  >
                    #{p}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2">
              <div>
                <label htmlFor="manual-comp-input" className="field-label">
                  Comp yang Dimainkan
                </label>
                <input
                  id="manual-comp-input"
                  type="text"
                  className="input"
                  placeholder="Contoh: K/DA Ahri, Fast 9 Baron"
                  value={manualComp}
                  onChange={(e) => setManualComp(e.target.value)}
                />
              </div>
              <div className="grid-2" style={{ gap: 8 }}>
                <div>
                  <label htmlFor="manual-lvl-input" className="field-label">
                    Level Akhir
                  </label>
                  <input
                    id="manual-lvl-input"
                    type="number"
                    min={5}
                    max={10}
                    className="input tabular"
                    value={manualLevel}
                    onChange={(e) => setManualLevel(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label htmlFor="manual-lp-input" className="field-label">
                    Perubahan LP
                  </label>
                  <input
                    id="manual-lp-input"
                    type="number"
                    className="input tabular"
                    placeholder="+25"
                    value={manualLp}
                    onChange={(e) => setManualLp(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              + Simpan Hasil Match
            </button>
          </form>
        </section>
      </div>

      {/* Match History Table */}
      <section className="panel" aria-labelledby="history-table-heading">
        <h2 id="history-table-heading" className="panel-title">
          {t('historyTableTitle')}
        </h2>
        {matches.length === 0 ? (
          <div className="empty-state">
            <strong>Belum ada match tercatat</strong>
            Tarik histori lewat Riot API di kiri atau catat hasil match pertamamu di formulir sebelah kanan.
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table tabular">
              <thead>
                <tr>
                  <th>Peringkat</th>
                  <th>Comp / Trait</th>
                  <th>Level</th>
                  <th>LP</th>
                  <th>Sumber</th>
                  <th>Waktu</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {matches.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <span
                        className={`tag ${
                          m.placement === 1
                            ? 'tag-tier-S'
                            : m.placement <= 4
                              ? 'tag-good'
                              : 'tag-bad'
                        }`}
                      >
                        #{m.placement}
                      </span>
                    </td>
                    <td style={{ fontWeight: 700 }}>{m.compLabel}</td>
                    <td>Lv {m.level}</td>
                    <td>
                      {m.lpDelta !== undefined
                        ? `${m.lpDelta >= 0 ? '+' : ''}${m.lpDelta} LP`
                        : '-'}
                    </td>
                    <td>
                      <span className="tag">{m.source === 'riot' ? 'Riot API' : 'Manual'}</span>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>{m.dateLabel}</td>
                    <td>
                      <button
                        type="button"
                        className="btn"
                        style={{ minHeight: 26, padding: '2px 8px', fontSize: 11.5 }}
                        onClick={() => removeMatch(m.id)}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
