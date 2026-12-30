import React, { useEffect, useState } from 'react';
import { useLang } from '../context/LangContext';
import { usePlus } from '../context/PlusContext';

export const PlusModal: React.FC = () => {
  const { t } = useLang();
  const {
    isPlus,
    modalOpen,
    modalReason,
    closeUpgradeModal,
    activateDemoPlus,
    deactivatePlus,
    redeemCode,
  } = usePlus();

  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeUpgradeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen, closeUpgradeModal]);

  if (!modalOpen) return null;

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    const res = redeemCode(codeInput);
    if (!res.ok) {
      setCodeError(res.message);
    } else {
      setCodeError(null);
      setCodeInput('');
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plus-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeUpgradeModal();
      }}
    >
      <div className="modal-card">
        <div className="modal-head">
          <div>
            <span className="tag tag-tier-S" style={{ marginBottom: 6 }}>
              Valen Plus
            </span>
            <h2 id="plus-modal-title" className="modal-title">
              {t('plusModalTitle')}
            </h2>
          </div>
          <button type="button" className="btn" onClick={closeUpgradeModal}>
            {t('closeBtn')}
          </button>
        </div>

        {modalReason && (
          <div className="feedback-banner good" style={{ marginBottom: 14 }}>
            Fitur "{modalReason}" termasuk dalam paket Valen Plus.
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
          <div className="pill-group" role="group" aria-label="Pilih periode langganan">
            <button
              type="button"
              className="seg-btn"
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
            >
              {t('monthlyLabel')}
            </button>
            <button
              type="button"
              className="seg-btn"
              aria-pressed={billing === 'yearly'}
              onClick={() => setBilling('yearly')}
            >
              {t('yearlyLabel')}
            </button>
          </div>
          {isPlus && (
            <span className="tag tag-good">Status: Valen Plus Aktif</span>
          )}
        </div>

        <div className="grid-2" style={{ marginBottom: 16 }}>
          {/* Free Tier */}
          <div className="plan-box">
            <div className="plan-name">Gratis</div>
            <div className="plan-price tabular">Rp 0</div>
            <ul className="plan-features">
              <li>Item Forge + Matriks Resep 9x9</li>
              <li>Kalkulator Rolldown &amp; Ekonomi</li>
              <li>Deck Meta Set 19 + 1 Preview Deck Pro</li>
              <li>Hex Board 4x7 + Trait Counter (maks. 3 comp)</li>
              <li>Augment Helper + Match Log Offline</li>
              <li>Mode Mini Split-Screen</li>
            </ul>
          </div>

          {/* Plus Tier */}
          <div className="plan-box plan-plus">
            <div className="plan-name" style={{ color: 'var(--accent-bright)' }}>
              Valen Plus
            </div>
            <div className="plan-price tabular">
              {billing === 'monthly' ? 'Rp 29.000 / bln' : 'Rp 249.000 / thn'}
            </div>
            <ul className="plan-features">
              <li>Semua 5+ Deck Pro Player (Dishsoap, Sologesang, k3soju, Setsuko, Robinsongz)</li>
              <li>Detail Skill, Mana, HP &amp; Range Champion di Hex Board</li>
              <li>1-Klik Auto-Equip 3 Item BIS per Champion</li>
              <li>Share Comp 1-Klik via Link Pendek &amp; Unlimited Comp</li>
              <li>Sinkron Match History Otomatis lewat Riot API</li>
              <li>Launcher Mini App Window (Launch Valen TFT.bat)</li>
            </ul>
          </div>
        </div>

        {/* Activation / Demo Payment Hook */}
        <div className="plan-activate-bar">
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 3 }}>
              Aktivasi Lisensi / Mode Uji Coba Plus
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              Checkout pembayaran (Midtrans / QRIS / Stripe) siap disambungkan ke backend. Untuk mencoba semua fitur Plus sekarang, klik tombol Demo atau masukkan kode <code>VALEN-PLUS</code>.
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            {!isPlus ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={activateDemoPlus}
              >
                {t('activateDemo')}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-danger"
                onClick={deactivatePlus}
              >
                {t('backToFree')}
              </button>
            )}

            <form onSubmit={handleRedeem} style={{ display: 'flex', gap: 6, flex: '1 1 220px' }}>
              <label htmlFor="plus-code-input" className="sr-only">
                Valen Plus activation code
              </label>
              <input
                id="plus-code-input"
                type="text"
                className="input"
                placeholder="VALEN-PLUS"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
              />
              <button type="submit" className="btn">
                {t('redeemBtn')}
              </button>
            </form>
          </div>

          {codeError && (
            <div className="feedback-banner bad" style={{ marginTop: 8, marginBottom: 0 }}>
              {codeError}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
