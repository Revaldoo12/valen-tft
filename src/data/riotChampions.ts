export interface RiotChampion {
  id: string;
  name: string;
  cost: 1 | 2 | 3 | 4 | 5;
  img: string;
  traits: string[];
  hp: number;
  mana: string;
  range: number;
  abilityName: string;
  abilityDesc: string;
}

export const DDRAGON_VERSION = '16.24.1';
export const DDRAGON_ITEM_BASE = 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/tft-item/';
export const DDRAGON_CHAMP_BASE = 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/tft-champion/';
export const DDRAGON_TRAIT_BASE = 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/tft-trait/';
export const DDRAGON_AUGMENT_BASE = 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/tft-augment/';

export const RIOT_CHAMPIONS: RiotChampion[] = [
    {
        "id":  "DA_Elise19",
        "name":  "Elise",
        "cost":  1,
        "img":  "DA_Elise19_Splash.png",
        "traits":  [
                       "Ionic Spark",
                       "Frontman"
                   ],
        "hp":  700,
        "mana":  "60/120",
        "range":  1,
        "abilityName":  "Cocoon",
        "abilityDesc":  "Transform into Spider Form, gaining ? () Health. Then, fire webbing at the enemy that dealt the most damage this round, Stunning the first enemy hit for ? seconds and dealing ? () magic damage. Sub..."
    },
    {
        "id":  "DA_Gnar19",
        "name":  "Gnar",
        "cost":  1,
        "img":  "DA_Gnar19_Splash.png",
        "traits":  [
                       "Pentakill",
                       "Trickshot"
                   ],
        "hp":  500,
        "mana":  "0/3",
        "range":  4,
        "abilityName":  "Hard Rock",
        "abilityDesc":  "Passive: Every 3rd attack is replaced with a rock that deals ? () physical damage and grants Gnar ?% () Attack Speed."
    },
    {
        "id":  "DA_Katarina19",
        "name":  "Katarina",
        "cost":  1,
        "img":  "DA_Katarina19_Splash.png",
        "traits":  [
                       "Classical",
                       "Slayer"
                   ],
        "hp":  650,
        "mana":  "0/40",
        "range":  1,
        "abilityName":  "Blade Sonata",
        "abilityDesc":  "Twirl, slashing adjacent enemies for ? () magic damage. Then, eviscerate the current target, dealing ? () magic damage to them. Enemies hit are Captivated for ? seconds. Captivated enemies grant bo..."
    },
    {
        "id":  "DA_Kayn19",
        "name":  "Kayn",
        "cost":  1,
        "img":  "DA_Kayn19_Splash.png",
        "traits":  [
                       "Heartsteel",
                       "Slayer"
                   ],
        "hp":  650,
        "mana":  "0/30",
        "range":  1,
        "abilityName":  "Shadow of the Night",
        "abilityDesc":  "Dash and swipe, dealing ? () physical damage to enemies in a 2 hex line. Heartsteel Upgrade: At ?% Health, turn into the Shadow Assassin, briefly becoming untargetable and dealing ?% bonus magic da..."
    },
    {
        "id":  "DA_Kennen19",
        "name":  "Kennen",
        "cost":  1,
        "img":  "DA_Kennen19_Splash.png",
        "traits":  [
                       "True Damage",
                       "Bodyguard"
                   ],
        "hp":  700,
        "mana":  "0/60",
        "range":  1,
        "abilityName":  "Electric Shock",
        "abilityDesc":  "Passive: Reduce all incoming damage by ? (). Every second, zap adjacent enemies, dealing ? () magic damage."
    },
    {
        "id":  "DA_Kobuko19",
        "name":  "Kobuko",
        "cost":  1,
        "img":  "DA_Kobuko19_Splash.png",
        "traits":  [
                       "Hyperpop",
                       "Frontman"
                   ],
        "hp":  700,
        "mana":  "40/90",
        "range":  1,
        "abilityName":  "Pump It Up!",
        "abilityDesc":  "Passive: Your strongest Kobuko gains bonus Health equal to ?% of your Hyperpop Hype. ( Current Health: ? ) Active: Amp Up for ? seconds, healing ? () each second."
    },
    {
        "id":  "DA_Lillia19",
        "name":  "Lillia",
        "cost":  1,
        "img":  "DA_Lillia19_Splash.png",
        "traits":  [
                       "K/DA",
                       "Bodyguard"
                   ],
        "hp":  700,
        "mana":  "40/100",
        "range":  1,
        "abilityName":  "We Love You K/DA",
        "abilityDesc":  "Heal ? () Health and strike the target, dealing ? () magic damage to enemies in a 1 hex radius and ?% Weakening them for ? seconds. Weaken: reduce Damage Amp"
    },
    {
        "id":  "DA_Neeko19",
        "name":  "Neeko",
        "cost":  1,
        "img":  "DA_Neeko19_Splash.png",
        "traits":  [
                       "K/DA",
                       "Encore",
                       "Prodigy"
                   ],
        "hp":  500,
        "mana":  "0/40",
        "range":  4,
        "abilityName":  "K/DA Fan Club",
        "abilityDesc":  "Convene the K/DA fan club, throwing ? confetti streams at the target that each deal ? () magic damage. If they kill, permanently gain ?% Ability Power. Current Bonus: ?% Ability Power"
    },
    {
        "id":  "DA_Olaf19",
        "name":  "Olaf",
        "cost":  1,
        "img":  "DA_Olaf19_Splash.png",
        "traits":  [
                       "Pentakill",
                       "Rock",
                       "Juggernaut"
                   ],
        "hp":  650,
        "mana":  "0/60",
        "range":  1,
        "abilityName":  "Ragnarok \u0027n\u0027 Roll",
        "abilityDesc":  "Passive: On attack, heal ? () . On death, instead heal to full and gain ?% Attack Speed, but continuously lose ?% max Health each second."
    },
    {
        "id":  "DA_Sett19",
        "name":  "Sett",
        "cost":  1,
        "img":  "DA_Sett19_Splash.png",
        "traits":  [
                       "Heartsteel",
                       "Frontman"
                   ],
        "hp":  700,
        "mana":  "30/90",
        "range":  1,
        "abilityName":  "Live My Life",
        "abilityDesc":  "Passive: Gain ?% more max Health from all sources. Active: Heal ? () . Strike the target twice, dealing ? () physical damage on each hit. Heartsteel Upgrade: Every ? seconds, heal ?% max Health, in..."
    },
    {
        "id":  "DA_Taric19",
        "name":  "Taric",
        "cost":  1,
        "img":  "DA_Taric19_Splash.png",
        "traits":  [
                       "Beach Pop",
                       "Juggernaut"
                   ],
        "hp":  700,
        "mana":  "30/90",
        "range":  1,
        "abilityName":  "Good Reverberations",
        "abilityDesc":  "Grant ? () Shield to Taric and a nearby damaged ally for ? seconds."
    },
    {
        "id":  "DA_Varus19",
        "name":  "Varus",
        "cost":  1,
        "img":  "DA_Varus19_Splash.png",
        "traits":  [
                       "Rock",
                       "Encore"
                   ],
        "hp":  500,
        "mana":  "30/65",
        "range":  4,
        "abilityName":  "One Thousand Arrows",
        "abilityDesc":  "Fire a hail of arrows, dealing ? () physical damage to the target and ? () damage to adjacent enemies. ?% Slow them for ? seconds. Slow: Reduce Attack Speed"
    },
    {
        "id":  "DA_Yunara19",
        "name":  "Yunara",
        "cost":  1,
        "img":  "DA_Yunara19_Splash.png",
        "traits":  [
                       "Ionic Spark",
                       "Swiftstriker"
                   ],
        "hp":  500,
        "mana":  "50/80",
        "range":  4,
        "abilityName":  "Cultivation of Teen Spirit",
        "abilityDesc":  "For the rest of combat, attacks fire an additional orb that deals ? () physical damage."
    },
    {
        "id":  "DA_Ziggs19",
        "name":  "Ziggs",
        "cost":  1,
        "img":  "DA_Ziggs19_Splash.png",
        "traits":  [
                       "Hyperpop",
                       "Arcanist",
                       "Swiftstriker"
                   ],
        "hp":  500,
        "mana":  "0/50",
        "range":  4,
        "abilityName":  "GlitterBOM3S",
        "abilityDesc":  "Passive: Attacks deal ? () bonus magic damage. Active: Throw a bomb at the target that deals ? () magic damage to them and ? () magic damage to adjacent enemies."
    },
    {
        "id":  "DA_Zoe19",
        "name":  "Zoe",
        "cost":  1,
        "img":  "DA_Zoe19_Splash.png",
        "traits":  [
                       "Beach Pop",
                       "Arcanist"
                   ],
        "hp":  500,
        "mana":  "15/90",
        "range":  4,
        "abilityName":  "Paddle Ball",
        "abilityDesc":  "Fire a paddle ball backwards and redirect it towards the farthest enemy, dealing ? () magic damage to the first enemy hit. If they die, the ball ricochets, dealing excess damage to the next enemy hit."
    },
    {
        "id":  "DA_Annie19",
        "name":  "Annie",
        "cost":  2,
        "img":  "DA_Annie19_Splash.png",
        "traits":  [
                       "Ionic Spark",
                       "Arcanist",
                       "Juggernaut"
                   ],
        "hp":  900,
        "mana":  "20/80",
        "range":  1,
        "abilityName":  "We DID Start the Fire",
        "abilityDesc":  "Gain ? () Shield for ? seconds. Unleash a cone of fire, dealing ? () magic damage to enemies. ?% Burn and Wound them for 4 seconds."
    },
    {
        "id":  "DA_Ashe19",
        "name":  "Ashe",
        "cost":  2,
        "img":  "DA_Ashe19_Splash.png",
        "traits":  [
                       "Beach Pop",
                       "Swiftstriker"
                   ],
        "hp":  550,
        "mana":  "20/60",
        "range":  5,
        "abilityName":  "Feelin\u0027 Shot Shot Shot",
        "abilityDesc":  "The next ? attacks have ?% () Attack Speed and are replaced with flurries of ? arrows. Each arrow deals ? () physical damage."
    },
    {
        "id":  "DA_Camille19",
        "name":  "Camille",
        "cost":  2,
        "img":  "DA_Camille19_Splash.png",
        "traits":  [
                       "Rock",
                       "Slayer"
                   ],
        "hp":  750,
        "mana":  "0/40",
        "range":  1,
        "abilityName":  "Hookshot Through the Heart",
        "abilityDesc":  "Passive: When the target dies, hookshot to the next one and deal ? () physical damage to them. Active: Do a sweeping kick, dealing ? () physical damage in a cone."
    },
    {
        "id":  "DA_Ezreal19",
        "name":  "Ezreal",
        "cost":  2,
        "img":  "DA_Ezreal19_Splash.png",
        "traits":  [
                       "Heartsteel",
                       "Encore"
                   ],
        "hp":  550,
        "mana":  "0/35",
        "range":  4,
        "abilityName":  "Bite the Bullet",
        "abilityDesc":  "Fire a missile that marks the target, then fire a second blast that detonates it. The explosion deals ? () physical damage to the target and ? () physical damage to enemies within 1 hex. Heartsteel..."
    },
    {
        "id":  "DA_Gragas19",
        "name":  "Gragas",
        "cost":  2,
        "img":  "DA_Gragas19_Splash.png",
        "traits":  [
                       "K/DA",
                       "Juggernaut"
                   ],
        "hp":  950,
        "mana":  "30/80",
        "range":  1,
        "abilityName":  "Fan Clubbing",
        "abilityDesc":  "Become boisterous for ? seconds, restoring ? () Health per second and dealing ? () bonus magic damage on attack. For every 3-star K/DA ally, increase both effects by ?%. (Total Increase: ?% )"
    },
    {
        "id":  "DA_Illaoi19",
        "name":  "Illaoi",
        "cost":  2,
        "img":  "DA_Illaoi19_Splash.png",
        "traits":  [
                       "Illbeats",
                       "Frontman"
                   ],
        "hp":  950,
        "mana":  "30/90",
        "range":  1,
        "abilityName":  "Smash-Hit Royalties",
        "abilityDesc":  "Active: Heal ? () and deal ? () magic damage in a 2 hex line. Quest: On cast during player combat, Illaoi gains ? Fame + 1 more for every 10g you have, up to ?g. At ? Fame, Illaoi goes Platinum, ga..."
    },
    {
        "id":  "DA_Jax19",
        "name":  "Jax",
        "cost":  2,
        "img":  "DA_Jax19_Splash.png",
        "traits":  [
                       "EDM",
                       "Bodyguard",
                       "Swiftstriker"
                   ],
        "hp":  750,
        "mana":  "0/30",
        "range":  1,
        "abilityName":  "Instant Crush",
        "abilityDesc":  "Bash the current target, dealing ? () magic damage and healing for ?% of damage dealt. Gain ?% Attack Speed for the rest of combat. EDM Upgrade: Fire beams at the ? nearest enemies that deal ? () ?..."
    },
    {
        "id":  "DA_Karthus19",
        "name":  "Karthus",
        "cost":  2,
        "img":  "DA_Karthus19_Splash.png",
        "traits":  [
                       "Pentakill",
                       "Arcanist"
                   ],
        "hp":  550,
        "mana":  "10/50",
        "range":  4,
        "abilityName":  "Requiem",
        "abilityDesc":  "After a brief delay, deal ? () magic damage to the current target. If they die, recast this ability at ?% effectiveness."
    },
    {
        "id":  "DA_Lucian19",
        "name":  "Lucian",
        "cost":  2,
        "img":  "DA_Lucian19_Splash.png",
        "traits":  [
                       "Jazz",
                       "Hitmaker",
                       "Encore"
                   ],
        "hp":  550,
        "mana":  "0/20",
        "range":  4,
        "abilityName":  "Relentless Pursuit",
        "abilityDesc":  "Dash to a nearby hex, then fire 2 shots at target that each deal ? () physical damage."
    },
    {
        "id":  "DA_Lulu19",
        "name":  "Lulu",
        "cost":  2,
        "img":  "DA_Lulu19_Splash.png",
        "traits":  [
                       "Hyperpop",
                       "Choreographer"
                   ],
        "hp":  550,
        "mana":  "0/40",
        "range":  4,
        "abilityName":  "Hype Girl",
        "abilityDesc":  "Rotate between 2 effects: Whimsy!: Grant an ally ?% () decaying Attack Speed and ? () magic damage on hit for ? seconds. Wild Growth: Increase an ally\u0027s Health by ? () for ? seconds. While active, ..."
    },
    {
        "id":  "DA_Lux19",
        "name":  "Lux",
        "cost":  2,
        "img":  "DA_Lux19_Splash.png",
        "traits":  [
                       "Ionic Spark",
                       "Prodigy"
                   ],
        "hp":  550,
        "mana":  "0/40",
        "range":  4,
        "abilityName":  "Lux Lux Beam!",
        "abilityDesc":  "Toss a prism into the air, then blast it with a beam of light. The beam splits, dealing ? () magic damage to the target, and ? () to another nearby enemy. For each one that dies, gain ? Mana."
    },
    {
        "id":  "DA_Nasus19",
        "name":  "Nasus",
        "cost":  2,
        "img":  "DA_Nasus19_Splash.png",
        "traits":  [
                       "Classical",
                       "Bodyguard"
                   ],
        "hp":  950,
        "mana":  "25/75",
        "range":  1,
        "abilityName":  "Patron of the Arts",
        "abilityDesc":  "Create a magnificent ? hex field that lasts ? seconds. While active, heal ? () each second and allies within the field heal ? () . Enemies take ? () magic damage and are Captivated if they have les..."
    },
    {
        "id":  "DA_Qiyana19",
        "name":  "Qiyana",
        "cost":  2,
        "img":  "DA_Qiyana19_Splash.png",
        "traits":  [
                       "True Damage",
                       "Renegade"
                   ],
        "hp":  750,
        "mana":  "0/40",
        "range":  1,
        "abilityName":  "Shuffled Playlist",
        "abilityDesc":  "Passive: Qiyana\u0027s ring changes color periodically, giving her Ability bonus effects. Active: Dash to strike enemies in a line, dealing ? () physical damage to the target and ? () to other enemies h..."
    },
    {
        "id":  "DA_RenataGlasc19",
        "name":  "Renata Glasc",
        "cost":  2,
        "img":  "DA_RenataGlasc19_Splash.png",
        "traits":  [
                       "Classical",
                       "Choreographer"
                   ],
        "hp":  550,
        "mana":  "0/45",
        "range":  4,
        "abilityName":  "Hostile Measures",
        "abilityDesc":  "Fire a musical bar at the target, applying ? stacks of Toxin. Toxin stacks deal ? () magic damage over ? seconds. Additionally, apply ? stack of Toxin to ? nearby enemies, prioritizing unpoisoned e..."
    },
    {
        "id":  "DA_Renekton19",
        "name":  "Renekton",
        "cost":  2,
        "img":  "DA_Renekton19_Splash.png",
        "traits":  [
                       "Beach Pop",
                       "Frontman"
                   ],
        "hp":  950,
        "mana":  "60/110",
        "range":  1,
        "abilityName":  "Crocodile Rock",
        "abilityDesc":  "Grow larger, gaining ? () max Health for the rest of combat. Then spin, dealing ? () physical damage to adjacent enemies."
    },
    {
        "id":  "DA_Samira19",
        "name":  "Samira",
        "cost":  2,
        "img":  "DA_Samira19_Splash.png",
        "traits":  [
                       "Classical",
                       "Renegade",
                       "Trickshot"
                   ],
        "hp":  550,
        "mana":  "0/55",
        "range":  4,
        "abilityName":  "Bullets N\u0027 Roses",
        "abilityDesc":  "Passive: When Samira critically strikes an enemy, they become Captivated for ? seconds. Active: Fire ? bullets at the current target, each dealing ? () damage. Captivated enemies grant bonuses to C..."
    },
    {
        "id":  "DA_Seraphine19_Indie",
        "name":  "Seraphine",
        "cost":  2,
        "img":  "DA_Seraphine19_Indie_Splash.png",
        "traits":  [
                       "Indie"
                   ],
        "hp":  700,
        "mana":  "0/50",
        "range":  4,
        "abilityName":  "Livestream of Note",
        "abilityDesc":  "Indie: Release a stream of notes at the target while posing for the fans, dealing ? () magic damage over 2.5 seconds. Rising Star: Release bonus notes at nearby enemies. Superstar: Toss high notes ..."
    },
    {
        "id":  "DA_Tristana19",
        "name":  "Tristana",
        "cost":  2,
        "img":  "DA_Tristana19_Splash.png",
        "traits":  [
                       "Hyperpop",
                       "Hitmaker"
                   ],
        "hp":  550,
        "mana":  "0/55",
        "range":  4,
        "abilityName":  "Head Banger",
        "abilityDesc":  "Throw bombs at 3 nearby enemies and detonate them, each dealing ? () physical damage. The final blast deals ? () damage instead."
    },
    {
        "id":  "DA_Amumu19",
        "name":  "Amumu",
        "cost":  3,
        "img":  "DA_Amumu19_Splash.png",
        "traits":  [
                       "Emo"
                   ],
        "hp":  1200,
        "mana":  "60/120",
        "range":  1,
        "abilityName":  "So Sad and Lorn",
        "abilityDesc":  "Heal ? () . Toss bandages at the ? nearest enemies, dealing ? () magic damage and Stunning them for ? seconds."
    },
    {
        "id":  "DA_Bard19",
        "name":  "Bard",
        "cost":  3,
        "img":  "DA_Bard19_Splash.png",
        "traits":  [
                       "Jazz",
                       "Swiftstriker"
                   ],
        "hp":  650,
        "mana":  "20/80",
        "range":  4,
        "abilityName":  "Come Chime With Me",
        "abilityDesc":  "Passive: Gain the Horn of the Traveler. While equipped, casts generate XP and attacks grant bonus Mana. Active: Summon a wave of meeps that deal ? () magic damage to enemies hit, reduced by ?% for ..."
    },
    {
        "id":  "DA_Braum19",
        "name":  "Braum",
        "cost":  3,
        "img":  "DA_Braum19_Splash.png",
        "traits":  [
                       "Illbeats",
                       "Juggernaut"
                   ],
        "hp":  1100,
        "mana":  "75/135",
        "range":  1,
        "abilityName":  "Percussive Slam",
        "abilityDesc":  "Gain ? () Shield for ? seconds. Then slam the ground, dealing ? () magic damage to adjacent enemies and Stunning them for ? seconds."
    },
    {
        "id":  "DA_Briar19",
        "name":  "Briar",
        "cost":  3,
        "img":  "DA_Briar19_Splash.png",
        "traits":  [
                       "Ionic Spark",
                       "Slayer"
                   ],
        "hp":  850,
        "mana":  "0/30",
        "range":  1,
        "abilityName":  "Snack Attack",
        "abilityDesc":  "Heal ? () and kick a snack at the furthest enemy within ? hexes. Dash toward it, dealing ? () physical damage in a ? hex area. Then chow down, gaining ?% Attack Speed for the next ? attacks and rep..."
    },
    {
        "id":  "DA_Draven19",
        "name":  "Draven",
        "cost":  3,
        "img":  "DA_Draven19_Splash.png",
        "traits":  [
                       "Illbeats",
                       "Trickshot"
                   ],
        "hp":  650,
        "mana":  "0/60",
        "range":  4,
        "abilityName":  "You Spin Me Round (Like An Axe)",
        "abilityDesc":  "Throw a massive spinning record at the target, dealing ? () physical damage. The record leaves behind a vortex that lasts ? seconds and deals ? () physical damage per second split amongst enemies w..."
    },
    {
        "id":  "DA_Ekko19",
        "name":  "Ekko",
        "cost":  3,
        "img":  "DA_Ekko19_Splash.png",
        "traits":  [
                       "True Damage",
                       "Juggernaut",
                       "Prodigy"
                   ],
        "hp":  1100,
        "mana":  "30/120",
        "range":  1,
        "abilityName":  "Turn Back Time",
        "abilityDesc":  "Passive: Rewind ?% of damage taken over ? seconds. Active: Instantly heal all damage being rewinded + ? () Health. Then whack the current target for ? () magic damage."
    },
    {
        "id":  "DA_Evelynn19",
        "name":  "Evelynn",
        "cost":  3,
        "img":  "DA_Evelynn19_Splash.png",
        "traits":  [
                       "K/DA",
                       "Renegade"
                   ],
        "hp":  850,
        "mana":  "0/40",
        "range":  1,
        "abilityName":  "Villainous",
        "abilityDesc":  "Passive: At combat start, teleport behind the current target, then become enshrouded for ? seconds. While enshrouded, become untargetable to attacks and gain ?% Durability if at least ? other allie..."
    },
    {
        "id":  "DA_Galio19",
        "name":  "Galio",
        "cost":  3,
        "img":  "DA_Galio19_Splash.png",
        "traits":  [
                       "Jazz",
                       "Frontman"
                   ],
        "hp":  1100,
        "mana":  "50/120",
        "range":  1,
        "abilityName":  "Blow Up a Storm",
        "abilityDesc":  "Gain ? () Shield for ? seconds. Stun for ? second and deal ? () magic damage to the enemy that\u0027s dealt the most damage this combat."
    },
    {
        "id":  "DA_Kaisa19",
        "name":  "Kai\u0027Sa",
        "cost":  3,
        "img":  "DA_Kaisa19_Splash.png",
        "traits":  [
                       "K/DA",
                       "Trickshot"
                   ],
        "hp":  650,
        "mana":  "0/30",
        "range":  5,
        "abilityName":  "Make it Rain",
        "abilityDesc":  "Passive: Every ? attacks, fire ? missiles that deal ? () physical damage. Active: Gain ?% Attack Speed for the rest of combat."
    },
    {
        "id":  "DA_KSante19",
        "name":  "K\u0027Sante",
        "cost":  3,
        "img":  "DA_KSante19_Splash.png",
        "traits":  [
                       "Heartsteel",
                       "Bodyguard"
                   ],
        "hp":  1100,
        "mana":  "70/140",
        "range":  1,
        "abilityName":  "In Your House!",
        "abilityDesc":  "Gain ? () Shield for ? seconds. Charge and push the target, Stunning them and other enemies hit for ? seconds. Then slam them, dealing ? () physical damage. After charging, Taunt nearby enemies. He..."
    },
    {
        "id":  "DA_Malzahar19",
        "name":  "Malzahar",
        "cost":  3,
        "img":  "DA_Malzahar19_Splash.png",
        "traits":  [
                       "Composer",
                       "Prodigy"
                   ],
        "hp":  800,
        "mana":  "0/55",
        "range":  4,
        "abilityName":  "Forbidden Cacophony",
        "abilityDesc":  "Fire a beam at the target for ? seconds, dealing ? () magic damage. The energy rhythmically explodes 4 times, ?% Shredding enemies in a ? hex area for ? seconds, and dealing ? () magic damage each ..."
    },
    {
        "id":  "DA_Senna19",
        "name":  "Senna",
        "cost":  3,
        "img":  "DA_Senna19_Splash.png",
        "traits":  [
                       "True Damage",
                       "Hitmaker"
                   ],
        "hp":  650,
        "mana":  "0/20",
        "range":  4,
        "abilityName":  "Reverberation Devastation",
        "abilityDesc":  "Blast the target, dealing ? () physical damage and marking them. If they are marked, detonate it instead, dealing ? () damage. On detonation or killing a marked enemy, gain ?% Damage Amp until the ..."
    },
    {
        "id":  "DA_Swain19",
        "name":  "Swain",
        "cost":  3,
        "img":  "DA_Swain19_Splash.png",
        "traits":  [
                       "Rock",
                       "Arcanist",
                       "Frontman"
                   ],
        "hp":  1100,
        "mana":  "70/120",
        "range":  1,
        "abilityName":  "A Cruel Devil\u0027s Thesis",
        "abilityDesc":  "Enter Demon Form, gaining ? () max Health and dealing ? () magic damage to adjacent enemies every second. Subsequent casts heal ? () and increase damage by ? () ."
    },
    {
        "id":  "DA_Syndra19",
        "name":  "Syndra",
        "cost":  3,
        "img":  "DA_Syndra19_Splash.png",
        "traits":  [
                       "Beach Pop",
                       "Choreographer"
                   ],
        "hp":  650,
        "mana":  "0/30",
        "range":  4,
        "abilityName":  "Serve\u0027s Up",
        "abilityDesc":  "Spike a volleyball at target, dealing ? () magic damage. It bounces to an enemy behind them with the least items, dealing ? () magic damage."
    },
    {
        "id":  "DA_Tibbers19",
        "name":  "Tibbers",
        "cost":  3,
        "img":  "DA_Tibbers19_Splash.png",
        "traits":  [
                       "Ionic Spark",
                       "Bodyguard"
                   ],
        "hp":  700,
        "mana":  "40/100",
        "range":  1,
        "abilityName":  "Girl\u0027s Best Friend",
        "abilityDesc":  "Passive: At ?% Health or when your strongest Annie dies, become enraged, gaining ? max Health, ?% Attack Damage, and ?% Attack Speed that decays over ? seconds. Active: Gain ? () Shield for ? secon..."
    },
    {
        "id":  "DA_Viego19",
        "name":  "Viego",
        "cost":  3,
        "img":  "DA_Viego19_Splash.png",
        "traits":  [
                       "Pentakill",
                       "Choreographer",
                       "Slayer"
                   ],
        "hp":  850,
        "mana":  "0/40",
        "range":  1,
        "abilityName":  "Singled Out",
        "abilityDesc":  "Summon ? swords around the target. After a brief delay, impale them, dealing ? () physical damage per sword. Every ? takedowns, gain a permanent sword. (Current Takedowns: ? )"
    },
    {
        "id":  "DA_19_Ahri",
        "name":  "Ahri",
        "cost":  4,
        "img":  "DA_19_Ahri_Splash.png",
        "traits":  [
                       "K/DA",
                       "Choreographer"
                   ],
        "hp":  850,
        "mana":  "0/30",
        "range":  4,
        "abilityName":  "Burn it Down",
        "abilityDesc":  "Passive: Start combat with ? fox-fires and gain ? after casting, up to ?. Then enter a flow state, moving faster and empowering subsequent casts. Active: Launch all fox-fires at the target, each de..."
    },
    {
        "id":  "DA_Alistar19",
        "name":  "Alistar",
        "cost":  4,
        "img":  "DA_Alistar19_Splash.png",
        "traits":  [
                       "Country"
                   ],
        "hp":  1400,
        "mana":  "70/155",
        "range":  1,
        "abilityName":  "Blue Cow Crying in the Rain",
        "abilityDesc":  "Heal ? () , increased by up to ?% based on missing Health. Then slam the target, knocking up enemies within ? hexes of them for ? seconds and dealing ? () magic damage to all enemies hit."
    },
    {
        "id":  "DA_Alune19",
        "name":  "Alune",
        "cost":  4,
        "img":  "DA_Alune19_Splash.png",
        "traits":  [
                       "Heartsteel",
                       "Manager",
                       "Prodigy"
                   ],
        "hp":  800,
        "mana":  "20/65",
        "range":  4,
        "abilityName":  "Spotlight",
        "abilityDesc":  "Call down a spotlight on the target, dealing ? () magic damage. All enemies within ? hexes of them split ? () magic damage. If the target dies, split excess damage between the ? nearest enemies. He..."
    },
    {
        "id":  "DA_Aurora19",
        "name":  "Aurora",
        "cost":  4,
        "img":  "DA_Aurora19_Splash.png",
        "traits":  [
                       "Ionic Spark",
                       "Renegade"
                   ],
        "hp":  850,
        "mana":  "0/60",
        "range":  4,
        "abilityName":  "Between Worlds Apart",
        "abilityDesc":  "Blink away and fire a blast through the best line. The blast deals ? () magic damage to the 2 highest Health enemies, and ? () magic damage to the rest. Then, blink back."
    },
    {
        "id":  "DA_Garen19",
        "name":  "Garen",
        "cost":  4,
        "img":  "DA_Garen19_Splash.png",
        "traits":  [
                       "Synthwave",
                       "Choreographer"
                   ],
        "hp":  1300,
        "mana":  "30/100",
        "range":  1,
        "abilityName":  "Sword of Truth",
        "abilityDesc":  "Heal ? () , then fire a wave towards the current target, dealing ? () physical damage to enemies hit and ?% Weakening them for ? seconds. Weaken: Reduce Damage Dealt"
    },
    {
        "id":  "DA_Graves19",
        "name":  "Graves",
        "cost":  4,
        "img":  "DA_Graves19_Splash.png",
        "traits":  [
                       "Beach Pop",
                       "Renegade"
                   ],
        "hp":  1100,
        "mana":  "0/30",
        "range":  2,
        "abilityName":  "Left Hand Free",
        "abilityDesc":  "For the next ? attacks, gain ?% Attack Speed, dash to targets, and replace attacks with a cone of ? bullets that deal ? () physical damage each. On kill, empower an additional attack."
    },
    {
        "id":  "DA_Jhin19",
        "name":  "Jhin",
        "cost":  4,
        "img":  "DA_Jhin19_Splash.png",
        "traits":  [
                       "Classical",
                       "Encore"
                   ],
        "hp":  804,
        "mana":  "4/4",
        "range":  5,
        "abilityName":  "String Quartet",
        "abilityDesc":  "Passive: Convert 1% bonus Attack Speed into 0.8% Attack Damage. Attacks summon violins that attack in unison, dealing ? () physical damage and Captivating the target for ? seconds. Every 4th attack..."
    },
    {
        "id":  "DA_Jinx19",
        "name":  "Jinx",
        "cost":  4,
        "img":  "DA_Jinx19_Splash.png",
        "traits":  [
                       "Ionic Spark",
                       "Hitmaker"
                   ],
        "hp":  850,
        "mana":  "30/90",
        "range":  4,
        "abilityName":  "Boom Boom POW POW",
        "abilityDesc":  "Rapidly fire ? () missiles at nearby enemies, each dealing ? () physical damage."
    },
    {
        "id":  "DA_Kayle19",
        "name":  "Kayle",
        "cost":  4,
        "img":  "DA_Kayle19_Splash.png",
        "traits":  [
                       "Pentakill",
                       "Swiftstriker"
                   ],
        "hp":  850,
        "mana":  "0/50",
        "range":  4,
        "abilityName":  "Stairway to Hell",
        "abilityDesc":  "Passive: Attacks deal ? () bonus magic damage. Active: For ? seconds, gain ?% Attack Speed, infinite range, and summon a sword with each attack. Afterwards, rain swords on the target, dealing ? () ..."
    },
    {
        "id":  "DA_Leona19",
        "name":  "Leona",
        "cost":  4,
        "img":  "DA_Leona19_Splash.png",
        "traits":  [
                       "K/DA",
                       "Bodyguard",
                       "Manager"
                   ],
        "hp":  1300,
        "mana":  "60/115",
        "range":  1,
        "abilityName":  "Coordinated Light Show",
        "abilityDesc":  "Gain ? () Shield for ? seconds. Call down ? beams of light on nearby enemies, each dealing ? () magic damage and reducing their target\u0027s Magic Resist by ?."
    },
    {
        "id":  "DA_Locke19",
        "name":  "Locke",
        "cost":  4,
        "img":  "DA_Locke19_Splash.png",
        "traits":  [
                       "Rock",
                       "Swiftstriker"
                   ],
        "hp":  700,
        "mana":  "0/25",
        "range":  1,
        "abilityName":  "Pursue Sin (The Soul Nail Song)",
        "abilityDesc":  "Passive: Attacks deal ? () bonus magic damage. All damage Locke deals to enemies is increased by ?% for each mark he has applied to them. Active: Hurl 3 Soul Nails at the furthest enemy within ? he..."
    },
    {
        "id":  "DA_Mel19",
        "name":  "Mel",
        "cost":  4,
        "img":  "DA_Mel19_Splash.png",
        "traits":  [
                       "R\u0026B",
                       "Arcanist"
                   ],
        "hp":  850,
        "mana":  "0/40",
        "range":  4,
        "abilityName":  "Chain of Blues",
        "abilityDesc":  "Fire ? missiles split between the ? closest enemies that each deal ? () magic damage and apply a stack of Blues. For every ? stacks of Blues, enemies take ?% more damage from this Ability."
    },
    {
        "id":  "DA_Shyvana19",
        "name":  "Shyvana",
        "cost":  4,
        "img":  "DA_Shyvana19_Splash.png",
        "traits":  [
                       "Ionic Spark",
                       "Frontman"
                   ],
        "hp":  700,
        "mana":  "40/100",
        "range":  1,
        "abilityName":  "Dragon Force",
        "abilityDesc":  "Passive: At ?% Health, transform into Dragon Form. While transformed, gain ? max Health, ?% Attack Speed, and every 3rd attacks deals ? () bonus magic damage in a 1 hex area. Active: Gain ? () Shie..."
    },
    {
        "id":  "DA_Thresh19",
        "name":  "Thresh",
        "cost":  4,
        "img":  "DA_Thresh19_Splash.png",
        "traits":  [
                       "Classical",
                       "Frontman"
                   ],
        "hp":  1200,
        "mana":  "40/100",
        "range":  1,
        "abilityName":  "Dark Passage (Reprise)",
        "abilityDesc":  "Passive: Every ? seconds, Captivate the farthest enemy who is not already Captivated for ? seconds. Active: Heal ? () . Then drain ? () max Health from up to ? nearby enemies over ? seconds. While ..."
    },
    {
        "id":  "DA_Vayne19",
        "name":  "Vayne",
        "cost":  4,
        "img":  "DA_Vayne19_Splash.png",
        "traits":  [
                       "Rock",
                       "Trickshot"
                   ],
        "hp":  850,
        "mana":  "0/50",
        "range":  5,
        "abilityName":  "Darkest Hour",
        "abilityDesc":  "Passive: On cast or when hit, tumble and gain ?% () Durability for ? seconds. ( ? second cooldown) Active: Gain demonic power, enhancing the next ? attacks to deal ? () physical damage + ?% of the ..."
    },
    {
        "id":  "DA_Wukong19",
        "name":  "Wukong",
        "cost":  4,
        "img":  "DA_Wukong19_Splash.png",
        "traits":  [
                       "Gu Feng"
                   ],
        "hp":  1350,
        "mana":  "40/100",
        "range":  1,
        "abilityName":  "The Tricks of the Many Mythical Tricksters",
        "abilityDesc":  "Heal ? () and send out ? clones in a 2 Hex circle that quickly return. Clones steal ? Armor and Magic Resist from enemies they pass through and deal ? () physical damage. When they return, Wukong g..."
    },
    {
        "id":  "DA_Xayah19",
        "name":  "Xayah",
        "cost":  4,
        "img":  "DA_Xayah19_Splash.png",
        "traits":  [
                       "Gu Feng",
                       "Hitmaker"
                   ],
        "hp":  850,
        "mana":  "0/60",
        "range":  4,
        "abilityName":  "Feathers Flying Like Leaves on the Wind",
        "abilityDesc":  "Summon ? feathers that strike the target, each dealing ? () physical damage and reducing Armor by ?."
    },
    {
        "id":  "DA_Yasuo19",
        "name":  "Yasuo",
        "cost":  4,
        "img":  "DA_Yasuo19_Splash.png",
        "traits":  [
                       "True Damage",
                       "Slayer"
                   ],
        "hp":  1100,
        "mana":  "0/30",
        "range":  1,
        "abilityName":  "Last Breath",
        "abilityDesc":  "Dash and thrust forward, dealing ? () physical damage to enemies in a line. Every 3rd cast, knock up the target and deal ? () physical damage. Then slam them down, dealing ? () physical damage to e..."
    },
    {
        "id":  "DA_Yone19",
        "name":  "Yone",
        "cost":  4,
        "img":  "DA_Yone19_Splash.png",
        "traits":  [
                       "Heartsteel",
                       "Slayer"
                   ],
        "hp":  1150,
        "mana":  "0/50",
        "range":  1,
        "abilityName":  "Two Sides",
        "abilityDesc":  "Passive: This ability scales Attack Damage or Ability Power, whichever is higher. Attacks deal ? () physical damage. Active: Rapidly strike the target and up to ? nearby enemies ? times, each deali..."
    },
    {
        "id":  "DA_Yorick19",
        "name":  "Yorick",
        "cost":  4,
        "img":  "DA_Yorick19_Splash.png",
        "traits":  [
                       "Pentakill",
                       "Juggernaut"
                   ],
        "hp":  1300,
        "mana":  "50/100",
        "range":  1,
        "abilityName":  "Danse Macabre",
        "abilityDesc":  "Play an epic solo, restoring ? () Health and creating a ? Hex zone that deals ? () magic damage each second to enemies. The final note deals ? () damage to enemies within and ?% Slows them for ? se..."
    },
    {
        "id":  "DA_Yuumi19",
        "name":  "Yuumi",
        "cost":  4,
        "img":  "DA_Yuumi19_Splash.png",
        "traits":  [
                       "Illbeats",
                       "Encore"
                   ],
        "hp":  850,
        "mana":  "0/20",
        "range":  4,
        "abilityName":  "Girl, Put Your Records On (Your Head)",
        "abilityDesc":  "Throw a spinning disc that deals ? () magic damage and stacks on the target\u0027s head, reducing their Magic Resist by 1 every second. When they have ? discs, the stack topples over, dealing ?% of the ..."
    },
    {
        "id":  "DA_Zac19",
        "name":  "Zac",
        "cost":  4,
        "img":  "DA_Zac19_Splash.png",
        "traits":  [
                       "Beach Pop",
                       "Juggernaut"
                   ],
        "hp":  1300,
        "mana":  "60/110",
        "range":  1,
        "abilityName":  "Cannonball!",
        "abilityDesc":  "Charge up for ? seconds, gaining ?% Durability and healing for ? () . Then leap and crash on the target, dealing ? () magic damage to adjacent enemies and briefly knocking them up."
    },
    {
        "id":  "DA_AkaliKDA19",
        "name":  "Akali",
        "cost":  5,
        "img":  "DA_AkaliKDA19_Splash.png",
        "traits":  [
                       "K/DA"
                   ],
        "hp":  1200,
        "mana":  "0/45",
        "range":  1,
        "abilityName":  "Sk8er Gurl",
        "abilityDesc":  "Skateboard through the longest line of unpainted enemies, dealing ? () physical damage to enemies hit and spray-painting them and any hexes along the path. Enemies covered in paint or standing in p..."
    },
    {
        "id":  "DA_Akali_TrueDamage19",
        "name":  "Akali",
        "cost":  5,
        "img":  "DA_Akali_TrueDamage19_Splash.png",
        "traits":  [
                       "True Damage",
                       "Freestyle"
                   ],
        "hp":  1200,
        "mana":  "0/50",
        "range":  1,
        "abilityName":  "Killin\u0027 Like Domino",
        "abilityDesc":  "B-Side Passive: After every ? takedowns, gain ? Player Health. ( ? / ? ) Active: Rapidly slash through the current target, dealing ? () magic damage, increased by ?% against Tanks. While casting, g..."
    },
    {
        "id":  "DA_Aphelios19",
        "name":  "Aphelios",
        "cost":  5,
        "img":  "DA_Aphelios19_Splash.png",
        "traits":  [
                       "Heartsteel"
                   ],
        "hp":  900,
        "mana":  "50/180",
        "range":  5,
        "abilityName":  "BANG BANG BANGERS",
        "abilityDesc":  "Passive: Gain a Chakram every ? attacks, up to ?. Attacks deal ? () bonus physical damage for every Chakram equipped. After collecting ?, gain ?% Attack Damage and infinite range. Active: Fire bolt..."
    },
    {
        "id":  "DA_BaronNashor19",
        "name":  "Baron Nashor",
        "cost":  5,
        "img":  "DA_BaronNashor19_Splash.png",
        "traits":  [
                       "One Monster Band"
                   ],
        "hp":  2500,
        "mana":  "80/120",
        "range":  2,
        "abilityName":  "Assemble the Ensemble",
        "abilityDesc":  "Summon an 8-man orchestra and a Riff Herald, knocking up all enemies for ? seconds. Deal ? () physical damage and ? () magic damage split among all enemies. Each minion attacks ? times, with each a..."
    },
    {
        "id":  "DA_DrMundo19",
        "name":  "Dr. Mundo",
        "cost":  5,
        "img":  "DA_DrMundo19_Splash.png",
        "traits":  [
                       "Record Mogul",
                       "Manager"
                   ],
        "hp":  1300,
        "mana":  "20/80",
        "range":  1,
        "abilityName":  "Big Business",
        "abilityDesc":  "Passive: While Dr. Mundo has ? max Health or more, he becomes Pumped Up, gaining ?% max Health and causing attacks to deal an additional ? () magic damage. Active: Restore ? () Health over ? second..."
    },
    {
        "id":  "DA_Gwen19",
        "name":  "Gwen",
        "cost":  5,
        "img":  "DA_Gwen19_Splash.png",
        "traits":  [
                       "Ionic Spark",
                       "Melodic Heart"
                   ],
        "hp":  1200,
        "mana":  "0/100",
        "range":  2,
        "abilityName":  "Glimmer in the Night",
        "abilityDesc":  "Passive: Attacks deal ? () bonus magic damage to the target and ? () to other enemies in a cone. Dash to new targets. Active: Summon a massive pair of scissors over the battlefield. After a short d..."
    },
    {
        "id":  "DA_Janna19",
        "name":  "Janna",
        "cost":  5,
        "img":  "DA_Janna19_Splash.png",
        "traits":  [
                       "Windblessed",
                       "Gu Feng",
                       "Prodigy"
                   ],
        "hp":  900,
        "mana":  "0/45",
        "range":  4,
        "abilityName":  "Hymn of the Heaven\u0027s Gale",
        "abilityDesc":  "Fire celestial dragons at up to ? nearby enemies, each dealing ? () magic damage. After ? casts, the arena is enveloped by the Heaven\u0027s Gale, dealing ? () magic damage to every enemy over ? seconds."
    },
    {
        "id":  "DA_LeeSin19",
        "name":  "Lee Sin",
        "cost":  5,
        "img":  "DA_LeeSin19_Splash.png",
        "traits":  [
                       "Gu Feng"
                   ],
        "hp":  1300,
        "mana":  "0/50",
        "range":  1,
        "abilityName":  "Celestial Combo To Impress The Heavens",
        "abilityDesc":  "Unleash a devastating ?-part combo attack, starting from Dragon Slam and performing moves in sequence. Subsequent casts increase the length of the combo. Dragon Slam: Deal ? () physical damage to t..."
    },
    {
        "id":  "DA_MissFortune19",
        "name":  "Miss Fortune",
        "cost":  5,
        "img":  "DA_MissFortune19_Splash.png",
        "traits":  [
                       "8-Bit",
                       "Hitmaker"
                   ],
        "hp":  900,
        "mana":  "0/50",
        "range":  4,
        "abilityName":  "Pinball Wizard",
        "abilityDesc":  "Fire a pinball towards the target, dealing ? () physical damage. After hitting an enemy, it continues bouncing until damaging enemies ? times, reducing its damage by ?% each hit. (Minimum damage: ?%)"
    },
    {
        "id":  "DA_Mordekaiser19",
        "name":  "Mordekaiser",
        "cost":  5,
        "img":  "DA_Mordekaiser19_Splash.png",
        "traits":  [
                       "Pentakill"
                   ],
        "hp":  1250,
        "mana":  "0/60",
        "range":  1,
        "abilityName":  "Hand of Doom",
        "abilityDesc":  "Briefly gain ?% Durability. Summon a claw that deals ? () magic damage in a massive line. The ? closest enemies take ?% more damage and are pulled towards Mordekaiser. For the rest of combat, gain ..."
    },
    {
        "id":  "DA_Nidalee19",
        "name":  "Nidalee",
        "cost":  5,
        "img":  "DA_Nidalee19_Splash.png",
        "traits":  [
                       "Mariachi",
                       "Choreographer"
                   ],
        "hp":  1200,
        "mana":  "20/45",
        "range":  6,
        "abilityName":  "Pounce Party/Dance of Life",
        "abilityDesc":  "Pounce Party: Pounce ? times on enemies, dealing ? () magic damage, increased by ?% each pounce. Dance of Life: Heal ? () . Hurl a javelin at the target, dealing ? () magic damage and scattering ? ..."
    },
    {
        "id":  "DA_Nunu19",
        "name":  "Nunu \u0026 Willump",
        "cost":  5,
        "img":  "DA_Nunu19_Splash.png",
        "traits":  [
                       "Disco",
                       "Frontman"
                   ],
        "hp":  1200,
        "mana":  "20/75",
        "range":  1,
        "abilityName":  "It\u0027s the Time to Disco!",
        "abilityDesc":  "Passive: Gain ? Mana Regen. Slowly roll around a disco ball, dealing ? () magic damage to all enemies it passes through. Active: For the rest of combat, move faster and increase the size and damage..."
    },
    {
        "id":  "DA_Pyke19",
        "name":  "Pyke",
        "cost":  5,
        "img":  "DA_Pyke19_Splash.png",
        "traits":  [
                       "Rock",
                       "Renegade"
                   ],
        "hp":  1200,
        "mana":  "0/30",
        "range":  1,
        "abilityName":  "Execute Gon\u0027 Give it to Ya",
        "abilityDesc":  "Passive: Whenever an enemy drops below ?% () max Health, instantly cast on them, then dash back to the current target. Active: Deal ? () physical damage to the target and ? () to all other enemies ..."
    },
    {
        "id":  "DA_Rakan19",
        "name":  "Rakan",
        "cost":  5,
        "img":  "DA_Rakan19_Splash.png",
        "traits":  [
                       "Boy Band",
                       "Choreographer"
                   ],
        "hp":  1450,
        "mana":  "0/55",
        "range":  2,
        "abilityName":  "Fly like a Peacock",
        "abilityDesc":  "Dash to a nearby group of enemies, then fling ? feathers split amongst enemies within 1 hex, each dealing ? () magic damage. The main Rakan hits enemies within 2 hexes and briefly knocks up them up."
    },
    {
        "id":  "DA_Rell19",
        "name":  "Rell",
        "cost":  5,
        "img":  "DA_Rell19_Splash.png",
        "traits":  [
                       "R\u0026B",
                       "Beat Master"
                   ],
        "hp":  1400,
        "mana":  "40/100",
        "range":  1,
        "abilityName":  "Rhythm Blaster / Metal Pony Club",
        "abilityDesc":  "Rhythm Blaster: For ? seconds, gain ? () Shield and summon 3 speakers. Each second, they blast a wave of sound, dealing ? () magic damage to enemies hit. Metal Pony Club: Slam into a crowd of enemi..."
    },
    {
        "id":  "DA_Smeech19",
        "name":  "Smeech",
        "cost":  5,
        "img":  "DA_Smeech19_Splash.png",
        "traits":  [
                       "Jazz",
                       "Slayer"
                   ],
        "hp":  1300,
        "mana":  "0/4",
        "range":  1,
        "abilityName":  "Upswing",
        "abilityDesc":  "Passive: Gain between ? and ? Beats per attack. Every ? seconds, cast. Active: Gain ? () Shield for ? seconds and deal ? () physical damage to all enemies within 2 hexes. Then strike the current ta..."
    },
    {
        "id":  "DA_Sona19",
        "name":  "Sona",
        "cost":  5,
        "img":  "DA_Sona19_Splash.png",
        "traits":  [
                       "Producer",
                       "Collab"
                   ],
        "hp":  700,
        "mana":  "0/240",
        "range":  10,
        "abilityName":  "feat. Sona",
        "abilityDesc":  "Passive: Cannot attack, instead every ? seconds, gain ? Mana, deal ? () magic damage to the ? nearest enemies, and ? allies gain ? () Shield for ? seconds. Sona is Unstoppable. Active: Unleash a so..."
    },
    {
        "id":  "DA_Taliyah19",
        "name":  "Taliyah",
        "cost":  5,
        "img":  "DA_Taliyah19_Splash.png",
        "traits":  [
                       "Beach Pop",
                       "Encore"
                   ],
        "hp":  950,
        "mana":  "0/40",
        "range":  4,
        "abilityName":  "Crowd Surfing",
        "abilityDesc":  "Throw ? rocks at the target, each dealing ? () magic damage. Every ?rd cast, quickly reposition and surf in a line instead. Enemies hit take ? () + ?% () max Health magic damage and are briefly kno..."
    },
    {
        "id":  "DA_Teemo19",
        "name":  "Teemo",
        "cost":  5,
        "img":  "DA_Teemo19_Splash.png",
        "traits":  [
                       "Hyperpop",
                       "Hype Man"
                   ],
        "hp":  900,
        "mana":  "0/100",
        "range":  4,
        "abilityName":  "Going Viral",
        "abilityDesc":  "Passive: Attacks apply Viral, dealing ? () magic damage over ? seconds. Infected enemies become zombies on death, seeking out unaffected enemies and exploding, dealing ? () damage to adjacent enemi..."
    },
    {
        "id":  "DA_TwistedFate19",
        "name":  "Twisted Fate",
        "cost":  5,
        "img":  "DA_TwistedFate19_Splash.png",
        "traits":  [
                       "Tango",
                       "Trickshot"
                   ],
        "hp":  900,
        "mana":  "0/50",
        "range":  4,
        "abilityName":  "Wildcard Cortado",
        "abilityDesc":  "Passive: At Combat Start, draw a card for each champion in the shop. If your shop has refreshed this round, gain loot based on the cards drawn! 1 or 2 of a Kind: ? Gold 3 of a Kind: Random champion..."
    },
    {
        "id":  "DA_Vi19",
        "name":  "Vi",
        "cost":  5,
        "img":  "DA_Vi19_Splash.png",
        "traits":  [
                       "EDM",
                       "Juggernaut"
                   ],
        "hp":  1200,
        "mana":  "0/50",
        "range":  1,
        "abilityName":  "Drop the Beatdown",
        "abilityDesc":  "Summon 2 giant hologram fists. Gain ? () Shield for ? seconds and grant ? () Shield to ? nearby allies. Slam the target ? times, each dealing ? () physical damage to them and ? () damage to all oth..."
    },
    {
        "id":  "DA_Vladimir19",
        "name":  "Vladimir",
        "cost":  5,
        "img":  "DA_Vladimir19_Splash.png",
        "traits":  [
                       "Classical",
                       "Arcanist"
                   ],
        "hp":  1150,
        "mana":  "0/40",
        "range":  2,
        "abilityName":  "The Opera Phantom",
        "abilityDesc":  "Passive: Gain ?% Omnivamp. Debuffed enemies are Captivated . Active: Deal ? () magic damage to the ? nearest enemies and Captivate them for ? seconds. Every ?th cast, drop a chandelier on the board..."
    },
    {
        "id":  "DA_Zeri19",
        "name":  "Zeri",
        "cost":  5,
        "img":  "DA_Zeri19_Splash.png",
        "traits":  [
                       "Goth",
                       "Swiftstriker"
                   ],
        "hp":  900,
        "mana":  "0/150",
        "range":  4,
        "abilityName":  "Lasers After Midnight",
        "abilityDesc":  "Quickly dash around the arena, aiming ? lasers at the current target. Lasers fire in rapid succession, each dealing ? () physical damage to enemies hit and ignoring ?% of their Armor."
    }
];
