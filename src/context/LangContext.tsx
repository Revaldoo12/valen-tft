import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Lang = 'id' | 'en';

const LANG_STORAGE_KEY = 'hexboard_lang_v1';

const DICT = {
  id: {
    // Nav & Global
    navMeta: 'Meta & Pro',
    navForge: 'Item Forge',
    navAugments: 'Augments',
    navOdds: 'Roll Odds',
    navEconomy: 'Ekonomi',
    navBoard: 'Hex Board',
    navHistory: 'Match Log',
    navTools: 'Alat Lainnya',
    upgradePlus: 'Upgrade Plus',
    plusBadge: 'PLUS',
    miniBtn: 'Mini',
    fullBtn: 'Penuh',
    popoutBtn: 'Pop-out',
    closeBtn: 'Tutup',
    footerLeft: 'Valen TFT Companion: 100% lokal di browser, aman tanpa injeksi ke client Riot.',
    footerRight: 'Shortcut: Alt+1..7 | Mode Mini: Alt+M',

    // Meta Hero & Decks
    heroEyebrow: 'SET 19: PRISMATIC TOUR · PATCH 16.24.1',
    heroTitle: 'Dominasi Lobby dengan Deck Meta & Pro Player',
    heroSub: 'Akses 8 comp terkuat Set 19 lengkap dengan potret resmi, item BIS, prioritas carousel, dan muat langsung ke Hex Board dalam 1 klik.',
    heroCtaBoard: 'Buka Hex Board',
    heroCtaForge: 'Cek Item Forge',
    statChamps: 'Champion Set 19',
    statTraits: 'Sinergi Trait',
    statAugs: 'Augment Resmi',
    statRecipes: 'Resep Item',
    allLabel: 'Semua',
    metaSet19: 'Meta Set 19',
    proPlayer: 'Pro Player',
    allTier: 'Semua Tier',
    allStyle: 'Semua Gaya',
    searchDeckPlaceholder: 'Cari comp, champion (Ahri, Baron, Akali), atau pro (Dishsoap, Sologesang, k3soju)...',
    difficulty: 'Kesulitan',
    guideOpen: 'Guide & Transisi',
    guideClose: 'Tutup Guide',
    checkItem: 'Cek Item',
    openInBoard: 'Buka di Hex Board',
    unlockPlus: 'Buka dengan Plus',
    carouselPriority: 'Prioritas Carousel',
    earlyGame: 'Early Game & Opener',
    gameplan: 'Gameplan & Transisi',
    winCondition: 'Win Condition',
    sourceRef: 'Sumber referensi',
    noDeckFound: 'Tidak ada deck yang cocok dengan filter',
    noDeckHint: 'Ubah kata kunci pencarian atau reset filter ke Semua.',

    // Item Forge
    forgeTitle: 'Item Forge',
    forgeSub: 'Klik kiri komponen untuk tambah ke bench, klik kanan untuk kurangi.',
    clearBtn: 'Kosongkan',
    resetSlam: 'Reset Slam',
    benchEmpty: 'Bench kosong. Klik ikon komponen di atas untuk mulai mencocokkan resep.',
    slamNow: 'Bisa Langsung Di-Slam',
    noSlamTitle: 'Belum ada kombinasi siap dibuat',
    noSlamHint: 'Tambahkan minimal 2 komponen ke bench untuk melihat opsi slam.',
    slammedUndo: 'Item sudah di-slam (klik untuk Undo):',
    matrixTitle: 'Matriks Resep 9x9 & Kamus Item',
    matrixTab: 'Matriks 9x9',
    searchTab: 'Cari & Filter',
    carouselSub: '1 komponen dari Carousel/Anvil untuk langsung jadi item Tier S/A.',

    // Augments
    augTitle: 'Augment Helper (Set 19)',
    augSub: 'Cari cepat Augment resmi Set 19 dan susun rencana 3 slot Augment (2-1, 3-2, 4-2).',
    augSlotsTitle: 'Rencana 3 Slot Augment Match Ini',
    augReset: 'Reset 3 Slot',
    augActiveSlot: 'Slot aktif',
    augSearchPlaceholder: 'Cari augment (gold, XP, emblem, K/DA, reroll, anvil)...',
    augShowMore: 'Tampilkan Lebih Banyak',

    // Roll Odds
    oddsTitle: 'Kalkulator Rolldown & Peluang Shop',
    oddsSub: 'Hitung peluang eksak mendapatkan copy champion berdasarkan level, pool TFT, unit lawan, dan budget gold.',
    oddsParams: 'Parameter Rolldown',
    oddsResult: 'Hasil Perhitungan',
    oddsChartTitle: 'Peluang dapat target berdasarkan jumlah gold yang di-roll',
    oddsTableTitle: 'Referensi Peluang Shop per Level (Lv 3 sampai Lv 10)',

    // Economy
    econTitle: 'Ekonomi, Interest & Biaya Leveling',
    econSub: 'Proyeksikan pertumbuhan gold tiap ronde dan hitung sisa gold untuk rolldown setelah naik level.',
    econSimTitle: 'Simulasi Income & Interest',
    econLvlTitle: 'Kalkulator Biaya Level Up',
    econTempoTitle: 'Patokan Tempo & Timing Stage TFT',

    // Hex Board
    boardArenaTitle: 'Arena Posisi Set 19',
    boardValue: 'Nilai Board',
    boardClear: 'Bersihkan',
    boardTips: 'Tips: Drag champion langsung ke hex untuk pasang atau tukar posisi. Klik kanan hex untuk hapus unit.',
    traitAutoTitle: 'Trait Aktif Otomatis',
    rosterTitle: 'Champion Set 19 (Klik / Drag ke',
    newComp: '+ Baru',
    shareLink: 'Share Link',
    duplicate: 'Duplikat',
    deleteBtn: 'Hapus',
    compNotesTitle: 'Catatan Comp',
    autoEquipBis: 'Auto-Equip 3 Item BIS',

    // Match Log
    historyTitle: 'Match History & Tracker',
    historySub: 'Tarik histori match resmi lewat Riot API atau catat sesi ranked harianmu secara lokal.',
    historyClear: 'Hapus Semua Log',
    riotSyncTitle: 'Sinkron Riot API Resmi',
    manualLogTitle: 'Catat Match Cepat (Tanpa API Key)',
    historyTableTitle: 'Riwayat Match Tercatat',

    // Plus Modal
    plusModalTitle: 'Buka Fitur Pro Player & Tactical Suite',
    monthlyLabel: 'Bulanan (Rp 29.000)',
    yearlyLabel: 'Tahunan (Rp 249.000, Hemat 28%)',
    freePlan: 'Gratis',
    activateDemo: 'Aktifkan Demo Valen Plus',
    backToFree: 'Kembali ke Paket Gratis',
    redeemBtn: 'Aktifkan Kode',

    // Patch Notice & Plus Banner
    patchBadge: 'Update TFT Terbaru',
    patchTitle: 'Patch 19.2b • Set 19: Prismatic Tour',
    patchSummary: 'Aset Data Dragon disinkronkan ke versi 16.24.1 (94 Champion, 50 Trait, 346 Augment).',
    patchDetailOpen: 'Detail Patch',
    patchDetailClose: 'Ringkas',
    plusBannerTitle: 'Valen Plus: Paket Pro Player (Rp 29.000/bln)',
    plusBannerSub: 'Buka semua Deck Pro Player (Sologesang, k3soju, Setsuko, Robinsongz), Detail Skill & Auto-Equip 3 BIS, Share Link Comp, Unlimited Comp, dan Sinkron Riot API.',
    plusBannerActive: 'Valen Plus sedang aktif di akun lokal ini. Semua fitur Pro sudah terbuka.',
    plusBannerCta: 'Lihat Paket & Harga',
    plusBannerManage: 'Kelola Paket Plus',

    // Phase Progression & Live Status
    phaseEarly: 'Early (Lv 4–5)',
    phaseMid: 'Mid (Lv 6–7)',
    phaseLate: 'Late (Lv 8–9)',
    midGame: 'Mid Game & Pivot',
    tftLiveActive: 'TFT · Ctrl+Z',
    tftLiveOffline: 'TFT Offline',

    // Pin Comp, Fallback Items, Augments & Backup
    pinDeck: 'Pin',
    pinnedDeck: 'Pinned',
    unpinDeck: 'Lepas Pin',
    pinnedActiveLabel: 'PINNED COMP · OVERLAY CTRL+Z',
    fallbackItemsLabel: 'Alternatif:',
    recAugmentsLabel: 'Rekomendasi Augment',
    backupExport: 'Export JSON',
    backupImport: 'Import JSON',
    backupSuccess: 'Backup lokal berhasil dipulihkan.',
    backupError: 'File backup tidak valid.',
  },
  en: {
    // Nav & Global
    navMeta: 'Meta & Pro',
    navForge: 'Item Forge',
    navAugments: 'Augments',
    navOdds: 'Roll Odds',
    navEconomy: 'Economy',
    navBoard: 'Hex Board',
    navHistory: 'Match Log',
    navTools: 'More Tools',
    upgradePlus: 'Upgrade Plus',
    plusBadge: 'PLUS',
    miniBtn: 'Mini',
    fullBtn: 'Full',
    popoutBtn: 'Pop-out',
    closeBtn: 'Close',
    footerLeft: 'Valen TFT Companion: 100% local in browser, safe with zero Riot client injection.',
    footerRight: 'Shortcuts: Alt+1..7 | Mini Mode: Alt+M',

    // Meta Hero & Decks
    heroEyebrow: 'SET 19: PRISMATIC TOUR · PATCH 16.24.1',
    heroTitle: 'Dominate Your Lobby with Meta & Pro Player Decks',
    heroSub: 'Explore top Set 19 comps with official portraits, BIS items, carousel priorities, and 1-click Hex Board sync.',
    heroCtaBoard: 'Open Hex Board',
    heroCtaForge: 'Open Item Forge',
    statChamps: 'Set 19 Champions',
    statTraits: 'Trait Synergies',
    statAugs: 'Official Augments',
    statRecipes: 'Item Recipes',
    allLabel: 'All',
    metaSet19: 'Set 19 Meta',
    proPlayer: 'Pro Players',
    allTier: 'All Tiers',
    allStyle: 'All Playstyles',
    searchDeckPlaceholder: 'Search comps, champions (Ahri, Baron, Akali), or pros (Dishsoap, Sologesang, k3soju)...',
    difficulty: 'Difficulty',
    guideOpen: 'Guide & Transition',
    guideClose: 'Hide Guide',
    checkItem: 'Check Items',
    openInBoard: 'Open in Hex Board',
    unlockPlus: 'Unlock with Plus',
    carouselPriority: 'Carousel Priority',
    earlyGame: 'Early Game & Opener',
    gameplan: 'Gameplan & Transition',
    winCondition: 'Win Condition',
    sourceRef: 'Reference source',
    noDeckFound: 'No decks match your filters',
    noDeckHint: 'Adjust your search keyword or reset filters to All.',

    // Item Forge
    forgeTitle: 'Item Forge',
    forgeSub: 'Left-click a component to add to bench, right-click to remove.',
    clearBtn: 'Clear',
    resetSlam: 'Reset Slammed',
    benchEmpty: 'Bench is empty. Click any component above to match craftable recipes.',
    slamNow: 'Craftable Now (Slam)',
    noSlamTitle: 'No craftable combinations yet',
    noSlamHint: 'Add at least 2 components to your bench to see slam options.',
    slammedUndo: 'Slammed items (click to Undo):',
    matrixTitle: '9x9 Recipe Matrix & Item Catalog',
    matrixTab: '9x9 Matrix',
    searchTab: 'Search & Filter',
    carouselSub: 'Grab 1 component from Carousel/Anvil to finish a Tier S/A item.',

    // Augments
    augTitle: 'Augment Helper (Set 19)',
    augSub: 'Search official Set 19 Augments and plan your 3 match slots (2-1, 3-2, 4-2).',
    augSlotsTitle: 'Active Match 3-Slot Augment Plan',
    augReset: 'Reset 3 Slots',
    augActiveSlot: 'Active slot',
    augSearchPlaceholder: 'Search augments (gold, XP, emblem, K/DA, reroll, anvil)...',
    augShowMore: 'Show More',

    // Roll Odds
    oddsTitle: 'Rolldown & Shop Odds Calculator',
    oddsSub: 'Compute exact hit probability from player level, TFT bag pool, scouted copies, and gold budget.',
    oddsParams: 'Rolldown Parameters',
    oddsResult: 'Calculated Odds',
    oddsChartTitle: 'Hit probability curve by gold spent rolling',
    oddsTableTitle: 'Shop Odds Reference by Level (Lv 3 to Lv 10)',

    // Economy
    econTitle: 'Economy, Interest & Leveling Planner',
    econSub: 'Project gold growth over upcoming rounds and calculate remaining rolldown gold after leveling.',
    econSimTitle: 'Income & Interest Simulation',
    econLvlTitle: 'Level Up Cost Calculator',
    econTempoTitle: 'Standard TFT Tempo Checkpoints',

    // Hex Board
    boardArenaTitle: 'Set 19 Positioning Arena',
    boardValue: 'Board Value',
    boardClear: 'Clear',
    boardTips: 'Tip: Drag champions onto hexes to place or swap. Right-click a hex to remove.',
    traitAutoTitle: 'Live Trait Synergies',
    rosterTitle: 'Set 19 Champions (Click / Drag to',
    newComp: '+ New',
    shareLink: 'Share Link',
    duplicate: 'Duplicate',
    deleteBtn: 'Delete',
    compNotesTitle: 'Comp Notes',
    autoEquipBis: 'Auto-Equip 3 BIS Items',

    // Match Log
    historyTitle: 'Match History & Tracker',
    historySub: 'Sync official TFT matches via Riot API or log your ranked sessions locally.',
    historyClear: 'Clear All Logs',
    riotSyncTitle: 'Official Riot API Sync',
    manualLogTitle: 'Quick Match Logger (No API Key)',
    historyTableTitle: 'Recorded Match History',

    // Plus Modal
    plusModalTitle: 'Unlock Pro Player Decks & Tactical Suite',
    monthlyLabel: 'Monthly (Rp 29.000)',
    yearlyLabel: 'Yearly (Rp 249.000, Save 28%)',
    freePlan: 'Free',
    activateDemo: 'Activate Valen Plus Demo',
    backToFree: 'Switch Back to Free',
    redeemBtn: 'Redeem Code',

    // Patch Notice & Plus Banner
    patchBadge: 'Latest TFT Update',
    patchTitle: 'Patch 19.2b • Set 19: Prismatic Tour',
    patchSummary: 'Data Dragon assets synced to 16.24.1 (94 Champions, 50 Traits, 346 Augments).',
    patchDetailOpen: 'Patch Details',
    patchDetailClose: 'Hide Details',
    plusBannerTitle: 'Valen Plus: Pro Player Tier (Rp 29.000/mo)',
    plusBannerSub: 'Unlock all Pro Player Decks (Sologesang, k3soju, Setsuko, Robinsongz), Champion Ability & Auto-Equip 3 BIS, Comp Share Link, Unlimited Comps, and Riot API Sync.',
    plusBannerActive: 'Valen Plus is active on this local profile. All Pro features are unlocked.',
    plusBannerCta: 'View Plans & Pricing',
    plusBannerManage: 'Manage Plus Plan',

    // Phase Progression & Live Status
    phaseEarly: 'Early (Lv 4–5)',
    phaseMid: 'Mid (Lv 6–7)',
    phaseLate: 'Late (Lv 8–9)',
    midGame: 'Mid Game & Pivot',
    tftLiveActive: 'TFT · Ctrl+Z',
    tftLiveOffline: 'TFT Offline',

    // Pin Comp, Fallback Items, Augments & Backup
    pinDeck: 'Pin',
    pinnedDeck: 'Pinned',
    unpinDeck: 'Unpin',
    pinnedActiveLabel: 'PINNED COMP · CTRL+Z OVERLAY',
    fallbackItemsLabel: 'Flex:',
    recAugmentsLabel: 'Recommended Augments',
    backupExport: 'Export JSON',
    backupImport: 'Import JSON',
    backupSuccess: 'Local backup restored successfully.',
    backupError: 'Invalid backup file.',
  },
} as const;

export type TranslationKey = keyof typeof DICT.id;

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'id';
    } catch {
      return 'id';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'id' ? 'en' : 'id')), []);
  const t = useCallback((key: TranslationKey) => DICT[lang][key], [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
