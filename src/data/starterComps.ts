export type UnitRole = 'frontline' | 'carry' | 'support' | 'assassin';

export interface PlacedUnit {
  row: number; // 0 (front) to 3 (back)
  col: number; // 0 to 6
  championId: string; // matches RIOT_CHAMPIONS.id
  name: string;
  cost: 1 | 2 | 3 | 4 | 5;
  img: string;
  role: UnitRole;
  stars: 1 | 2 | 3;
  itemIds: string[]; // matches COMBINED_ITEMS.id
}

export interface CompNote {
  id: string;
  title: string;
  playstyle: string;
  rollTiming: string;
  notes: string;
  units: PlacedUnit[];
  updatedAt: string;
}

export const STARTER_COMPS: CompNote[] = [
  {
    id: 'starter-ahri-fast8',
    title: 'Ahri & Aurora AP Fast 8',
    playstyle: 'Fast 8',
    rollTiming: 'Stage 4-2 di Level 8',
    notes: 'Baris depan Braum, Alistar, dan Amumu menahan damage agar Ahri dan Aurora bisa cast berkali-kali dari sudut belakang.',
    updatedAt: 'Template Set 19',
    units: [
      {
        row: 0,
        col: 2,
        championId: 'DA_Alistar19',
        name: 'Alistar',
        cost: 4,
        img: 'DA_Alistar19_Splash.png',
        role: 'frontline',
        stars: 2,
        itemIds: ['warmogs-armor', 'gargoyle-stoneplate'],
      },
      {
        row: 0,
        col: 3,
        championId: 'DA_Braum19',
        name: 'Braum',
        cost: 3,
        img: 'DA_Braum19_Splash.png',
        role: 'frontline',
        stars: 2,
        itemIds: ['sunfire-cape', 'ionic-spark'],
      },
      {
        row: 0,
        col: 4,
        championId: 'DA_Amumu19',
        name: 'Amumu',
        cost: 3,
        img: 'DA_Amumu19_Splash.png',
        role: 'frontline',
        stars: 2,
        itemIds: ['spirit-visage'],
      },
      {
        row: 2,
        col: 5,
        championId: 'DA_Bard19',
        name: 'Bard',
        cost: 3,
        img: 'DA_Bard19_Splash.png',
        role: 'support',
        stars: 2,
        itemIds: ['morellonomicon'],
      },
      {
        row: 3,
        col: 6,
        championId: 'DA_19_Ahri',
        name: 'Ahri',
        cost: 4,
        img: 'DA_19_Ahri_Splash.png',
        role: 'carry',
        stars: 2,
        itemIds: ['spear-of-shojin', 'jeweled-gauntlet', 'nashors-tooth'],
      },
      {
        row: 3,
        col: 0,
        championId: 'DA_Aurora19',
        name: 'Aurora',
        cost: 4,
        img: 'DA_Aurora19_Splash.png',
        role: 'carry',
        stars: 2,
        itemIds: ['void-staff', 'rabadons-deathcap'],
      },
    ],
  },
  {
    id: 'starter-aphelios-front',
    title: 'Aphelios & Akali Cap 9',
    playstyle: 'Fast 9',
    rollTiming: 'Stage 5-1 di Level 9',
    notes: 'Solo tank Alistar di tengah untuk stack Gargoyle, Aphelios AD carry di pojok kiri dengan perlindungan Ashe, Akali flank di sisi kanan.',
    updatedAt: 'Template Set 19',
    units: [
      {
        row: 0,
        col: 3,
        championId: 'DA_Alistar19',
        name: 'Alistar',
        cost: 4,
        img: 'DA_Alistar19_Splash.png',
        role: 'frontline',
        stars: 2,
        itemIds: ['gargoyle-stoneplate', 'warmogs-armor', 'evenshroud'],
      },
      {
        row: 1,
        col: 5,
        championId: 'DA_AkaliKDA19',
        name: 'Akali',
        cost: 5,
        img: 'DA_AkaliKDA19_Splash.png',
        role: 'assassin',
        stars: 2,
        itemIds: ['bloodthirster', 'edge-of-night', 'hand-of-justice'],
      },
      {
        row: 1,
        col: 2,
        championId: 'DA_Briar19',
        name: 'Briar',
        cost: 3,
        img: 'DA_Briar19_Splash.png',
        role: 'assassin',
        stars: 2,
        itemIds: ['steraks-gage'],
      },
      {
        row: 3,
        col: 0,
        championId: 'DA_Aphelios19',
        name: 'Aphelios',
        cost: 5,
        img: 'DA_Aphelios19_Splash.png',
        role: 'carry',
        stars: 2,
        itemIds: ['guinsoos-rageblade', 'infinity-edge', 'last-whisper'],
      },
      {
        row: 3,
        col: 1,
        championId: 'DA_Ashe19',
        name: 'Ashe',
        cost: 2,
        img: 'DA_Ashe19_Splash.png',
        role: 'support',
        stars: 2,
        itemIds: ['red-buff'],
      },
    ],
  },
  {
    id: 'starter-annie-reroll',
    title: 'Annie & Camille Reroll',
    playstyle: 'Slow Roll Lv 6',
    rollTiming: 'Stage 3-2 di Level 6',
    notes: 'Slow roll di 50 gold pada Level 6 untuk mencari Annie dan Camille 3-star, didukung Alune dan Braum sebagai penguat mid-game.',
    updatedAt: 'Template Set 19',
    units: [
      {
        row: 0,
        col: 2,
        championId: 'DA_Camille19',
        name: 'Camille',
        cost: 2,
        img: 'DA_Camille19_Splash.png',
        role: 'frontline',
        stars: 3,
        itemIds: ['bloodthirster', 'titans-resolve', 'steraks-gage'],
      },
      {
        row: 0,
        col: 3,
        championId: 'DA_Braum19',
        name: 'Braum',
        cost: 3,
        img: 'DA_Braum19_Splash.png',
        role: 'frontline',
        stars: 2,
        itemIds: ['bramble-vest', 'dragons-claw'],
      },
      {
        row: 3,
        col: 6,
        championId: 'DA_Annie19',
        name: 'Annie',
        cost: 2,
        img: 'DA_Annie19_Splash.png',
        role: 'carry',
        stars: 3,
        itemIds: ['blue-buff', 'jeweled-gauntlet', 'hextech-gunblade'],
      },
      {
        row: 3,
        col: 5,
        championId: 'DA_Alune19',
        name: 'Alune',
        cost: 4,
        img: 'DA_Alune19_Splash.png',
        role: 'support',
        stars: 2,
        itemIds: ['morellonomicon'],
      },
    ],
  },
];
