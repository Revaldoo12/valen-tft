export type ComponentId =
  | 'sword'
  | 'bow'
  | 'rod'
  | 'tear'
  | 'vest'
  | 'cloak'
  | 'belt'
  | 'glove'
  | 'spatula';

export type ItemRole = 'AD' | 'AP' | 'Tank' | 'Utility' | 'Emblem';

export interface BaseComponent {
  id: ComponentId;
  name: string;
  shortName: string;
  stat: string;
  color: string;
  img: string;
}

export interface CombinedItem {
  id: string;
  name: string;
  components: [ComponentId, ComponentId];
  roles: ItemRole[];
  summary: string;
  slamTier: 'S' | 'A' | 'B';
  img: string;
}

export const BASE_COMPONENTS: BaseComponent[] = [
  { id: 'sword', name: 'B.F. Sword', shortName: 'Sword', stat: '+10% AD', color: '#D97736', img: 'DA_Component_BFSword.png' },
  { id: 'bow', name: 'Recurve Bow', shortName: 'Bow', stat: '+10% AS', color: '#C8A236', img: 'DA_Component_RecurveBow.png' },
  { id: 'rod', name: 'Needlessly Large Rod', shortName: 'Rod', stat: '+10 AP', color: '#4E8FD9', img: 'DA_Component_NeedlesslyLargeRod.png' },
  { id: 'tear', name: 'Tear of the Goddess', shortName: 'Tear', stat: '+15 Mana', color: '#39A7C9', img: 'DA_Component_TearOfTheGoddess.png' },
  { id: 'vest', name: 'Chain Vest', shortName: 'Vest', stat: '+20 Armor', color: '#8A96A8', img: 'DA_Component_ChainVest.png' },
  { id: 'cloak', name: 'Negatron Cloak', shortName: 'Cloak', stat: '+20 MR', color: '#6E7ED6', img: 'DA_Component_NegatronCloak.png' },
  { id: 'belt', name: "Giant's Belt", shortName: 'Belt', stat: '+150 HP', color: '#3BA36C', img: 'DA_Component_GiantsBelt.png' },
  { id: 'glove', name: 'Sparring Gloves', shortName: 'Gloves', stat: '+20% Crit', color: '#C75874', img: 'DA_Component_SparringGloves.png' },
  { id: 'spatula', name: 'Spatula', shortName: 'Spatula', stat: 'Emblem', color: '#D4A346', img: 'DA_Component_Spatula.png' },
];

export const COMPONENT_MAP: Record<ComponentId, BaseComponent> = BASE_COMPONENTS.reduce(
  (acc, comp) => {
    acc[comp.id] = comp;
    return acc;
  },
  {} as Record<ComponentId, BaseComponent>
);

export const COMBINED_ITEMS: CombinedItem[] = [
  // Sword recipes (9)
  {
    id: 'deathblade',
    name: 'Deathblade',
    components: ['sword', 'sword'],
    roles: ['AD'],
    summary: 'Bonus Attack Damage besar dan Damage Amp untuk AD carry murni.',
    slamTier: 'A',
    img: 'DA_Deathblade.png',
  },
  {
    id: 'giant-slayer',
    name: 'Giant Slayer',
    components: ['sword', 'bow'],
    roles: ['AD', 'AP'],
    summary: 'Tambahan Damage Amp terhadap musuh dengan Max HP tinggi (tank/bruiser).',
    slamTier: 'A',
    img: 'DA_GiantSlayer.png',
  },
  {
    id: 'hextech-gunblade',
    name: 'Hextech Gunblade',
    components: ['sword', 'rod'],
    roles: ['AP', 'Utility'],
    summary: 'Memberikan Omnivamp dan menyembuhkan rekan dengan persentase HP terendah.',
    slamTier: 'A',
    img: 'DA_HextechGunblade.png',
  },
  {
    id: 'spear-of-shojin',
    name: 'Spear of Shojin',
    components: ['sword', 'tear'],
    roles: ['AP', 'AD'],
    summary: 'Memulihkan Mana tambahan setiap serangan dasar. Sangat fleksibel untuk caster.',
    slamTier: 'S',
    img: 'DA_SpearOfShojin.png',
  },
  {
    id: 'edge-of-night',
    name: 'Edge of Night',
    components: ['sword', 'vest'],
    roles: ['AD', 'Utility'],
    summary: 'Saat HP turun ke 60%, unit menjadi untargetable sebentar dan menghapus efek negatif.',
    slamTier: 'A',
    img: 'DA_EdgeOfNight.png',
  },
  {
    id: 'bloodthirster',
    name: 'Bloodthirster',
    components: ['sword', 'cloak'],
    roles: ['AD', 'Tank'],
    summary: 'Omnivamp kuat plus shield besar saat HP turun ke 40%. Cocok untuk melee carry.',
    slamTier: 'S',
    img: 'DA_Bloodthirster.png',
  },
  {
    id: 'steraks-gage',
    name: "Sterak's Gage",
    components: ['sword', 'belt'],
    roles: ['AD', 'Tank'],
    summary: 'Saat HP turun ke 60%, menambah Max HP dan Attack Damage hingga akhir combat.',
    slamTier: 'A',
    img: 'DA_SteraksGage.png',
  },
  {
    id: 'infinity-edge',
    name: 'Infinity Edge',
    components: ['sword', 'glove'],
    roles: ['AD'],
    summary: 'Ability dapat menghasilkan Critical Strike dengan bonus Crit Chance tinggi.',
    slamTier: 'S',
    img: 'DA_InfinityEdge.png',
  },
  {
    id: 'emblem-sword',
    name: 'Pentakill Emblem',
    components: ['sword', 'spatula'],
    roles: ['Emblem', 'AD'],
    summary: 'Emblem trait berbasis B.F. Sword untuk Set 19.',
    slamTier: 'B',
    img: 'DA_Pentakill19_Emblem.png',
  },

  // Bow recipes (8)
  {
    id: 'red-buff',
    name: 'Red Buff',
    components: ['bow', 'bow'],
    roles: ['AD', 'Utility'],
    summary: 'Attack Speed tinggi plus efek Burn dan Wound (anti-heal) ke target serangan.',
    slamTier: 'S',
    img: 'DA_RedBuff.png',
  },
  {
    id: 'guinsoos-rageblade',
    name: "Guinsoo's Rageblade",
    components: ['bow', 'rod'],
    roles: ['AD', 'AP'],
    summary: 'Menambah Attack Speed bertumpuk setiap serangan hingga akhir ronde.',
    slamTier: 'S',
    img: 'DA_GuinsoosRageblade.png',
  },
  {
    id: 'void-staff',
    name: 'Void Staff',
    components: ['bow', 'tear'],
    roles: ['AP', 'Utility'],
    summary: 'Serangan dan ability mengurangi Magic Resist (Shred) musuh untuk tim AP.',
    slamTier: 'S',
    img: 'DA_VoidStaff.png',
  },
  {
    id: 'titans-resolve',
    name: "Titan's Resolve",
    components: ['bow', 'vest'],
    roles: ['AD', 'Tank'],
    summary: 'Menumpuk AD dan AP saat menyerang/diserang; penuh di 25 stack untuk bonus Armor & MR.',
    slamTier: 'A',
    img: 'DA_TitansResolve.png',
  },
  {
    id: 'krakens-fury',
    name: "Kraken's Fury",
    components: ['bow', 'cloak'],
    roles: ['AD'],
    summary: 'Setiap serangan menumpuk Attack Damage tambahan hingga akhir ronde.',
    slamTier: 'A',
    img: 'DA_KrakensFury.png',
  },
  {
    id: 'nashors-tooth',
    name: "Nashor's Tooth",
    components: ['bow', 'belt'],
    roles: ['AP'],
    summary: 'Setelah memakai ability, mendapat lonjakan Attack Speed besar selama beberapa detik.',
    slamTier: 'A',
    img: 'DA_NashorsTooth.png',
  },
  {
    id: 'last-whisper',
    name: 'Last Whisper',
    components: ['bow', 'glove'],
    roles: ['AD', 'Utility'],
    summary: 'Damage fisik menerapkan Sunder (mengurangi Armor musuh) untuk tim AD.',
    slamTier: 'S',
    img: 'DA_LastWhisper.png',
  },
  {
    id: 'emblem-bow',
    name: 'Swiftstriker Emblem',
    components: ['bow', 'spatula'],
    roles: ['Emblem', 'AD'],
    summary: 'Emblem trait berbasis Recurve Bow untuk Set 19.',
    slamTier: 'B',
    img: 'DA_Swiftstriker19_Emblem.png',
  },

  // Rod recipes (7)
  {
    id: 'rabadons-deathcap',
    name: "Rabadon's Deathcap",
    components: ['rod', 'rod'],
    roles: ['AP'],
    summary: 'Tambahan Ability Power dan Damage Amp besar untuk burst caster.',
    slamTier: 'A',
    img: 'DA_RabadonsDeathcap.png',
  },
  {
    id: 'archangels-staff',
    name: "Archangel's Staff",
    components: ['rod', 'tear'],
    roles: ['AP'],
    summary: 'Menambah Ability Power secara berkala setiap 5 detik selama combat berjalan.',
    slamTier: 'A',
    img: 'DA_ArchangelsStaff.png',
  },
  {
    id: 'crownguard',
    name: 'Crownguard',
    components: ['rod', 'vest'],
    roles: ['Tank', 'AP'],
    summary: 'Memberi shield di awal combat; saat shield habis, unit mendapat bonus AP.',
    slamTier: 'A',
    img: 'DA_Crownguard.png',
  },
  {
    id: 'ionic-spark',
    name: 'Ionic Spark',
    components: ['rod', 'cloak'],
    roles: ['Tank', 'Utility'],
    summary: 'Mengurangi Magic Resist (Shred) musuh di sekitar dan menyetrum musuh yang cast.',
    slamTier: 'S',
    img: 'DA_IonicSpark.png',
  },
  {
    id: 'morellonomicon',
    name: 'Morellonomicon',
    components: ['rod', 'belt'],
    roles: ['AP', 'Utility'],
    summary: 'Serangan dan ability menerapkan Burn dan Wound (anti-heal) ke banyak target.',
    slamTier: 'S',
    img: 'DA_Morellonomicon.png',
  },
  {
    id: 'jeweled-gauntlet',
    name: 'Jeweled Gauntlet',
    components: ['rod', 'glove'],
    roles: ['AP'],
    summary: 'Ability dapat melakukan Critical Strike untuk burst AP maksimal.',
    slamTier: 'S',
    img: 'DA_JeweledGauntlet.png',
  },
  {
    id: 'emblem-rod',
    name: 'Arcanist Emblem',
    components: ['rod', 'spatula'],
    roles: ['Emblem', 'AP'],
    summary: 'Emblem trait berbasis Needlessly Large Rod untuk Set 19.',
    slamTier: 'B',
    img: 'DA_Arcanist19_Emblem.png',
  },

  // Tear recipes (6)
  {
    id: 'blue-buff',
    name: 'Blue Buff',
    components: ['tear', 'tear'],
    roles: ['AP', 'AD'],
    summary: 'Mengurangi Max Mana dan memberi bonus Damage Amp setelah takedown. Ideal untuk low-mana carry.',
    slamTier: 'A',
    img: 'DA_BlueBuff.png',
  },
  {
    id: 'protectors-vow',
    name: "Protector's Vow",
    components: ['tear', 'vest'],
    roles: ['Tank', 'Utility'],
    summary: 'Mana awal cepat plus shield, Armor, dan MR saat HP turun ke 40%.',
    slamTier: 'A',
    img: 'DA_ProtectorsVow.png',
  },
  {
    id: 'adaptive-helm',
    name: 'Adaptive Helm',
    components: ['tear', 'cloak'],
    roles: ['Tank', 'AP'],
    summary: '2 baris depan: bonus Armor/MR dan mana saat diserang. 2 baris belakang: bonus AP dan mana pasif.',
    slamTier: 'S',
    img: 'DA_AdaptiveHelm.png',
  },
  {
    id: 'spirit-visage',
    name: 'Spirit Visage',
    components: ['tear', 'belt'],
    roles: ['Tank', 'Utility'],
    summary: 'Memulihkan persentase HP yang hilang setiap detik dan memberi durability tambahan.',
    slamTier: 'S',
    img: 'DA_SpiritVisage.png',
  },
  {
    id: 'hand-of-justice',
    name: 'Hand of Justice',
    components: ['tear', 'glove'],
    roles: ['AD', 'AP'],
    summary: 'Memberi bonus AD/AP serta Omnivamp; salah satunya berlipat ganda tiap ronde.',
    slamTier: 'A',
    img: 'DA_HandOfJustice.png',
  },
  {
    id: 'emblem-tear',
    name: 'K/DA Emblem',
    components: ['tear', 'spatula'],
    roles: ['Emblem', 'Utility'],
    summary: 'Emblem trait berbasis Tear of the Goddess untuk Set 19.',
    slamTier: 'B',
    img: 'DA_KDA19_Emblem.png',
  },

  // Vest recipes (5)
  {
    id: 'bramble-vest',
    name: 'Bramble Vest',
    components: ['vest', 'vest'],
    roles: ['Tank'],
    summary: 'Armor tinggi, mengurangi damage dari serangan dan meredam bonus Critical Strike.',
    slamTier: 'A',
    img: 'DA_BrambleVest.png',
  },
  {
    id: 'gargoyle-stoneplate',
    name: 'Gargoyle Stoneplate',
    components: ['vest', 'cloak'],
    roles: ['Tank'],
    summary: 'Menambah Armor dan MR untuk setiap musuh yang menarget pemakainya. Terbaik untuk solo tank.',
    slamTier: 'S',
    img: 'DA_GargoyleStoneplate.png',
  },
  {
    id: 'sunfire-cape',
    name: 'Sunfire Cape',
    components: ['vest', 'belt'],
    roles: ['Tank', 'Utility'],
    summary: 'Menerapkan Burn dan Wound (anti-heal) ke musuh terdekat setiap 2 detik. Slam early terkuat.',
    slamTier: 'S',
    img: 'DA_SunfireCape.png',
  },
  {
    id: 'steadfast-heart',
    name: 'Steadfast Heart',
    components: ['vest', 'glove'],
    roles: ['Tank'],
    summary: 'Mengurangi semua damage yang diterima; efek lebih kuat saat HP di atas 50%.',
    slamTier: 'A',
    img: 'DA_SteadfastHeart.png',
  },
  {
    id: 'emblem-vest',
    name: 'Bodyguard Emblem',
    components: ['vest', 'spatula'],
    roles: ['Emblem', 'Tank'],
    summary: 'Emblem trait berbasis Chain Vest untuk Set 19.',
    slamTier: 'B',
    img: 'DA_Bodyguard19_Emblem.png',
  },

  // Cloak recipes (4)
  {
    id: 'dragons-claw',
    name: "Dragon's Claw",
    components: ['cloak', 'cloak'],
    roles: ['Tank'],
    summary: 'Magic Resist tinggi dan regenerasi Max HP berkala setiap 2 detik.',
    slamTier: 'A',
    img: 'DA_DragonsClaw.png',
  },
  {
    id: 'evenshroud',
    name: 'Evenshroud',
    components: ['cloak', 'belt'],
    roles: ['Tank', 'Utility'],
    summary: 'Menerapkan Sunder (mengurangi Armor) musuh di sekitar dan bonus Armor/MR di 10 detik awal.',
    slamTier: 'S',
    img: 'DA_Evenshroud.png',
  },
  {
    id: 'quicksilver',
    name: 'Quicksilver',
    components: ['cloak', 'glove'],
    roles: ['AD', 'Utility'],
    summary: 'Kebal Crowd Control selama awal combat dan terus mendapat Attack Speed tambahan.',
    slamTier: 'B',
    img: 'DA_Quicksilver.png',
  },
  {
    id: 'emblem-cloak',
    name: 'Jazz Emblem',
    components: ['cloak', 'spatula'],
    roles: ['Emblem', 'Tank'],
    summary: 'Emblem trait berbasis Negatron Cloak untuk Set 19.',
    slamTier: 'B',
    img: 'DA_Jazz19_Emblem.png',
  },

  // Belt recipes (3)
  {
    id: 'warmogs-armor',
    name: "Warmog's Armor",
    components: ['belt', 'belt'],
    roles: ['Tank'],
    summary: 'Tambahan Max HP paling besar untuk memperpanjang daya tahan frontline.',
    slamTier: 'S',
    img: 'DA_WarmogsArmor.png',
  },
  {
    id: 'strikers-flail',
    name: "Striker's Flail",
    components: ['belt', 'glove'],
    roles: ['AD', 'AP'],
    summary: 'Critical Strike memberikan stack Damage Amp tambahan untuk carry crit.',
    slamTier: 'A',
    img: 'DA_StrikersFlail.png',
  },
  {
    id: 'emblem-belt',
    name: 'Heartsteel Emblem',
    components: ['belt', 'spatula'],
    roles: ['Emblem', 'Tank'],
    summary: 'Emblem trait berbasis Giant Belt untuk Set 19.',
    slamTier: 'B',
    img: 'DA_Heartsteel19_Emblem.png',
  },

  // Glove recipes (2)
  {
    id: 'thiefs-gloves',
    name: "Thief's Gloves",
    components: ['glove', 'glove'],
    roles: ['Utility'],
    summary: 'Setiap ronde memberikan 2 item acak yang skalanya mengikuti level pemain.',
    slamTier: 'A',
    img: 'DA_ThiefsGloves.png',
  },
  {
    id: 'emblem-glove',
    name: 'Slayer Emblem',
    components: ['glove', 'spatula'],
    roles: ['Emblem', 'AD'],
    summary: 'Emblem trait berbasis Sparring Gloves untuk Set 19.',
    slamTier: 'B',
    img: 'DA_Mosher19_Emblem.png',
  },

  // Spatula recipe (1)
  {
    id: 'tacticians-crown',
    name: "Tactician's Crown",
    components: ['spatula', 'spatula'],
    roles: ['Utility', 'Emblem'],
    summary: 'Menambah +1 kapasitas unit di board tanpa perlu level up.',
    slamTier: 'S',
    img: 'DA_TacticiansCrown.png',
  },
];

export const ITEM_BY_ID: Record<string, CombinedItem> = COMBINED_ITEMS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, CombinedItem>
);
