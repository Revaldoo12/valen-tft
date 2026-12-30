import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AugmentsView } from './components/AugmentsView';
import { EconomyView } from './components/EconomyView';
import { HexBoardView } from './components/HexBoardView';
import {
  AugmentIcon,
  BoardIcon,
  EconomyIcon,
  ForgeIcon,
  HexLogoIcon,
  HistoryIcon,
  MenuIcon,
  MetaDeckIcon,
  MiniModeIcon,
  MoonIcon,
  OddsIcon,
  SunIcon,
} from './components/Icons';
import { ItemForgeView } from './components/ItemForgeView';
import { MatchTrackerView } from './components/MatchTrackerView';
import { MetaDecksView } from './components/MetaDecksView';
import { PlusModal } from './components/PlusModal';
import { RollOddsView } from './components/RollOddsView';
import { TranslationKey, useLang } from './context/LangContext';
import { usePlus } from './context/PlusContext';
import { ComponentId } from './data/items';
import { MetaDeck } from './data/metaDecks';

type TabId = 'meta' | 'forge' | 'augments' | 'odds' | 'economy' | 'board' | 'history';
type ThemeMode = 'dark' | 'light';
type TftLiveState = 'OFFLINE' | 'CLIENT_OPEN' | 'IN_MATCH';

interface NavItem {
  id: TabId;
  labelKey: TranslationKey;
  shortLabel: string;
  shortcut: string;
  icon: React.ReactNode;
}

const PRIMARY_NAV: NavItem[] = [
  { id: 'meta', labelKey: 'navMeta', shortLabel: 'Meta', shortcut: 'Alt+1', icon: <MetaDeckIcon /> },
  { id: 'forge', labelKey: 'navForge', shortLabel: 'Item', shortcut: 'Alt+2', icon: <ForgeIcon /> },
  { id: 'board', labelKey: 'navBoard', shortLabel: 'Board', shortcut: 'Alt+6', icon: <BoardIcon /> },
];

const TOOLS_NAV: NavItem[] = [
  { id: 'augments', labelKey: 'navAugments', shortLabel: 'Aug', shortcut: 'Alt+3', icon: <AugmentIcon /> },
  { id: 'odds', labelKey: 'navOdds', shortLabel: 'Odds', shortcut: 'Alt+4', icon: <OddsIcon /> },
  { id: 'economy', labelKey: 'navEconomy', shortLabel: 'Econ', shortcut: 'Alt+5', icon: <EconomyIcon /> },
  { id: 'history', labelKey: 'navHistory', shortLabel: 'Log', shortcut: 'Alt+7', icon: <HistoryIcon /> },
];

const ALL_NAV: NavItem[] = [
  PRIMARY_NAV[0],
  PRIMARY_NAV[1],
  TOOLS_NAV[0],
  TOOLS_NAV[1],
  TOOLS_NAV[2],
  PRIMARY_NAV[2],
  TOOLS_NAV[3],
];

export const App: React.FC = () => {
  const { isPlus, openUpgradeModal } = usePlus();
  const { lang, setLang, t } = useLang();

  const [activeTab, setActiveTab] = useState<TabId>(() => {
    try {
      if (window.location.hash.startsWith('#comp=')) return 'board';
      return 'meta';
    } catch {
      return 'meta';
    }
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem('hexboard_theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [compactMode, setCompactMode] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('mini') === '1';
    } catch {
      return false;
    }
  });
  const [tftLiveState, setTftLiveState] = useState<TftLiveState>('OFFLINE');
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pendingDeck, setPendingDeck] = useState<MetaDeck | null>(null);
  const [pendingBench, setPendingBench] = useState<ComponentId[] | null>(null);

  const mobileMenuBtnRef = useRef<HTMLButtonElement | null>(null);
  const toolsDropdownRef = useRef<HTMLDivElement | null>(null);

  const activeToolItem = TOOLS_NAV.find((item) => item.id === activeTab) ?? null;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('hexboard_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (
        toolsMenuOpen &&
        toolsDropdownRef.current &&
        !toolsDropdownRef.current.contains(e.target as Node)
      ) {
        setToolsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, [toolsMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (toolsMenuOpen) setToolsMenuOpen(false);
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          mobileMenuBtnRef.current?.focus();
        }
        return;
      }
      if (e.altKey) {
        if (e.key === '1') setActiveTab('meta');
        if (e.key === '2') setActiveTab('forge');
        if (e.key === '3') setActiveTab('augments');
        if (e.key === '4') setActiveTab('odds');
        if (e.key === '5') setActiveTab('economy');
        if (e.key === '6') setActiveTab('board');
        if (e.key === '7') setActiveTab('history');
        if (e.key.toLowerCase() === 'm') setCompactMode((c) => !c);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, toolsMenuOpen]);

  useEffect(() => {
    let cancelled = false;
    const pollTftStatus = async () => {
      try {
        const res = await fetch('/api/live-tft', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && (data.state === 'IN_MATCH' || data.state === 'CLIENT_OPEN' || data.state === 'OFFLINE')) {
          setTftLiveState(data.state);
        }
      } catch {
        if (!cancelled) setTftLiveState('OFFLINE');
      }
    };
    pollTftStatus();
    const timer = window.setInterval(pollTftStatus, 6000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const handleSelectTab = (id: TabId) => {
    setActiveTab(id);
    setToolsMenuOpen(false);
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  };

  const handleOpenDeckInBoard = useCallback((deck: MetaDeck) => {
    setPendingDeck(deck);
    setActiveTab('board');
  }, []);

  const handleOpenComponentsInForge = useCallback((components: ComponentId[]) => {
    setPendingBench(components);
    setActiveTab('forge');
  }, []);

  const clearPendingDeck = useCallback(() => setPendingDeck(null), []);
  const clearPendingBench = useCallback(() => setPendingBench(null), []);

  return (
    <div className={`app-shell ${compactMode ? 'compact-mode' : ''}`}>
      {/* Refined Luxury Top Navigation Bar */}
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand-mark">
            <div className="brand-crest">
              <HexLogoIcon size={18} />
            </div>
            <div className="brand-title">Valen TFT</div>
          </div>

          <nav className="nav-rail" aria-label="Primary TFT navigation">
            <ul className="top-nav">
              {PRIMARY_NAV.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="top-nav-btn"
                    aria-current={activeTab === item.id ? 'page' : undefined}
                    onClick={() => handleSelectTab(item.id)}
                  >
                    {item.icon}
                    <span>{t(item.labelKey)}</span>
                  </button>
                </li>
              ))}
              <li>
                <div className="nav-dropdown-wrap" ref={toolsDropdownRef}>
                  <button
                    type="button"
                    className="top-nav-btn"
                    aria-expanded={toolsMenuOpen}
                    aria-haspopup="menu"
                    aria-current={activeToolItem ? 'page' : undefined}
                    onClick={() => setToolsMenuOpen((o) => !o)}
                  >
                    {activeToolItem ? activeToolItem.icon : <OddsIcon />}
                    <span>{activeToolItem ? t(activeToolItem.labelKey) : t('navTools')}</span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      style={{
                        transform: toolsMenuOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 140ms ease',
                      }}
                    >
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {toolsMenuOpen && (
                    <div className="nav-dropdown-menu" role="menu">
                      {TOOLS_NAV.map((tool) => (
                        <button
                          key={tool.id}
                          type="button"
                          role="menuitem"
                          className={`nav-dropdown-item ${activeTab === tool.id ? 'is-active' : ''}`}
                          onClick={() => handleSelectTab(tool.id)}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                            {tool.icon}
                            <span>{t(tool.labelKey)}</span>
                          </span>
                          <span className="nav-key">{tool.shortcut}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            </ul>
          </nav>

          <div className="topbar-actions">
            <span
              className={`live-status-pill ${tftLiveState !== 'OFFLINE' ? 'is-online' : ''}`}
              title={
                tftLiveState !== 'OFFLINE'
                  ? 'TFT terdeteksi. Tekan Ctrl+Z (via Launch Valen TFT.bat) untuk toggle overlay.'
                  : 'Buka League / TFT lalu jalankan Launch Valen TFT.bat untuk hotkey Ctrl+Z.'
              }
            >
              <span className="live-dot" aria-hidden="true" />
              <span>{tftLiveState !== 'OFFLINE' ? t('tftLiveActive') : t('tftLiveOffline')}</span>
            </span>

            <div className="lang-toggle" role="group" aria-label="Language switch">
              <button
                type="button"
                aria-pressed={lang === 'id'}
                onClick={() => setLang('id')}
              >
                ID
              </button>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className="btn btn-icon"
              aria-pressed={compactMode}
              onClick={() => setCompactMode((c) => !c)}
              aria-label={compactMode ? t('fullBtn') : t('miniBtn')}
              title={compactMode ? 'Mode Penuh (Alt+M)' : 'Mode Mini (Alt+M)'}
            >
              <MiniModeIcon />
            </button>

            <button
              type="button"
              className="btn btn-icon"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              type="button"
              className={isPlus ? 'btn btn-plus-active' : 'btn btn-primary'}
              onClick={() => openUpgradeModal()}
            >
              {isPlus ? t('plusBadge') : t('upgradePlus')}
            </button>

            <button
              ref={mobileMenuBtnRef}
              type="button"
              className="btn btn-icon mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {compactMode && (
        <nav className="compact-tab-strip" aria-label="Compact mode tabs">
          {ALL_NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              className="seg-btn"
              aria-pressed={activeTab === item.id}
              onClick={() => handleSelectTab(item.id)}
            >
              {item.shortLabel}
            </button>
          ))}
        </nav>
      )}

      {mobileMenuOpen && (
        <div
          className="mobile-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Valen TFT menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setMobileMenuOpen(false);
              mobileMenuBtnRef.current?.focus();
            }
          }}
        >
          <div className="mobile-drawer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="brand-mark">
                <div className="brand-crest">
                  <HexLogoIcon size={18} />
                </div>
                <div className="brand-title">Valen TFT</div>
              </div>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  mobileMenuBtnRef.current?.focus();
                }}
              >
                {t('closeBtn')}
              </button>
            </div>
            <ul className="mobile-nav-list">
              {ALL_NAV.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="mobile-nav-btn"
                    aria-current={activeTab === item.id ? 'page' : undefined}
                    onClick={() => handleSelectTab(item.id)}
                  >
                    {item.icon}
                    <span>{t(item.labelKey)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="main-area">
        <main className="main-inner">
          {activeTab === 'meta' && (
            <MetaDecksView
              onOpenInBoard={handleOpenDeckInBoard}
              onOpenInForge={handleOpenComponentsInForge}
              onJumpToBoard={() => setActiveTab('board')}
              onJumpToForge={() => setActiveTab('forge')}
            />
          )}
          {activeTab === 'forge' && (
            <ItemForgeView
              initialBench={pendingBench}
              onBenchConsumed={clearPendingBench}
            />
          )}
          {activeTab === 'augments' && <AugmentsView />}
          {activeTab === 'odds' && <RollOddsView />}
          {activeTab === 'economy' && <EconomyView />}
          {activeTab === 'board' && (
            <HexBoardView
              incomingDeck={pendingDeck}
              onDeckConsumed={clearPendingDeck}
            />
          )}
          {activeTab === 'history' && <MatchTrackerView />}
        </main>
        <footer className="app-footer">
          <span>{t('footerLeft')}</span>
          <span>{t('footerRight')}</span>
        </footer>
      </div>

      <PlusModal />
    </div>
  );
};

export default App;
