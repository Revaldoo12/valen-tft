export type AugmentTier = 'Silver' | 'Gold' | 'Prismatic';
export type AugmentCategory = 'Combat' | 'Economy' | 'Item' | 'Trait';

export interface RiotAugment {
  id: string;
  name: string;
  tier: AugmentTier;
  category: AugmentCategory;
  desc: string;
  img: string;
}

export const RIOT_AUGMENTS: RiotAugment[] = [
    {
        "id":  "DA_19_HundredPercentChanceOfSlay",
        "name":  "100% Chance of Slay",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Kai\u0027Sa and an Evelynn. When your strongest Kai\u0027Sa attacks, she and your strongest Evelynn gain ?%%i:scaleCrit%Â Critical Strike Chance. At 100%%i:scaleCrit%, Evelynn executes enemies below ?%Â Health.",
        "img":  "DA_19_HundredPercentChanceOfSlay.png"
    },
    {
        "id":  "DA_ThreeFourTime",
        "name":  "3/4 Time",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold, ? player Health, and ? rerolls now, and a random ?-cost champion in ? rounds.",
        "img":  "DA_ThreeFourTime.png"
    },
    {
        "id":  "DA_FourFourTime",
        "name":  "4/4 Time",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold, ? player Health, and ? rerolls now, and a random ?-cost champion in ? rounds.",
        "img":  "DA_FourFourTime.png"
    },
    {
        "id":  "DA_AdvancedLoan",
        "name":  "Advanced Loan",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? Gold. Your next augment is one tier lower.",
        "img":  "DA_AdvancedLoan.png"
    },
    {
        "id":  "DA_AdvancedLoanPlus",
        "name":  "Advanced Loan+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? Gold. Your next augment is one tier lower.",
        "img":  "DA_AdvancedLoanPlus.png"
    },
    {
        "id":  "DA_19_AimHigh",
        "name":  "Aim High",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "The first ? times you purchase a unique unlockable 5-cost champion, gain a recommended item for them and ? gold.",
        "img":  "DA_19_AimHigh.png"
    },
    {
        "id":  "DA_AllThatShimmers",
        "name":  "All That Shimmers",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Choose a gold-generating Artifact. Gain a Magnetic Remover.",
        "img":  "DA_AllThatShimmers.png"
    },
    {
        "id":  "DA_AllThatShimmers+",
        "name":  "All That Shimmers+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Choose a gold-generating Artifact. Gain a Magnetic Remover and ? gold.",
        "img":  "DA_AllThatShimmers+.png"
    },
    {
        "id":  "DA_ArcaneViktory",
        "name":  "Arcane Viktor-y",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "After ? seconds of combat, stun the enemy team for ? seconds. Repeat this after ? seconds of combat. TFT Macao Open, 2024",
        "img":  "DA_ArcaneViktory.png"
    },
    {
        "id":  "DA_19_ArcanistCirclet",
        "name":  "Arcanist Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain an Arcanist Emblem, a Tear Of The Goddess, a Swain, and a Karthus.",
        "img":  "DA_19_ArcanistCirclet.png"
    },
    {
        "id":  "DA_ArmedAndGenerous",
        "name":  "Armed and Generous",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Hextech Gunblade. Your Gunblades\u0027 ally heal is now granted to a second target at ?% effectiveness.",
        "img":  "DA_ArmedAndGenerous.png"
    },
    {
        "id":  "DA_ArmorStand",
        "name":  "Armor Stand",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain a Training Dummy with a Thief\u0027s Gloves. It always rolls Tank items.",
        "img":  "DA_ArmorStand.png"
    },
    {
        "id":  "DA_Ascension",
        "name":  "Ascension",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "After ? seconds of combat, your team gains ?% Damage Amp.",
        "img":  "DA_Ascension.png"
    },
    {
        "id":  "DA_AugmentedPower",
        "name":  "Augmented Power",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your next augment is one tier higher.",
        "img":  "DA_AugmentedPower.png"
    },
    {
        "id":  "DA_Olaf19_HeroAugment",
        "name":  "Axe Crescendo",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain an Olaf. Your strongest Olaf becomes a ranged Attack Marksman with a single target Ability that gets stronger with each cast.",
        "img":  "DA_Olaf19_HeroAugment.png"
    },
    {
        "id":  "DA_BacklineBlueprint",
        "name":  "Backline Blueprint",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a 3-cost non-Tank champion and an Emblem that matches their class.",
        "img":  "DA_BacklineBlueprint.png"
    },
    {
        "id":  "DA_BackupBows",
        "name":  "Backup Bows",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Recurve Bow. After your champions attack ? times, get ? more.",
        "img":  "DA_BackupBows.png"
    },
    {
        "id":  "DA_BandOfThieves",
        "name":  "Band of Thieves",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain ? Thief\u0027s Gloves.",
        "img":  "DA_BandOfThieves.png"
    },
    {
        "id":  "DA_BandOfThievesIIPlus",
        "name":  "Band of Thieves II+",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain ? Thief\u0027s Gloves. After ? player combats, gain another.",
        "img":  "DA_BandOfThievesIIPlus.png"
    },
    {
        "id":  "DA_BandOfThievesIIPlusPlus",
        "name":  "Band of Thieves II++",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain ? Thief\u0027s Gloves. After ? player combats, gain another.",
        "img":  "DA_BandOfThievesIIPlusPlus.png"
    },
    {
        "id":  "DA_BaronsLair",
        "name":  "Baron\u0027s Lair",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain a random Tank item. After ? seconds of combat, your team gains ?% bonus Attack Damage and Ability Power every second for the rest of combat. TFT Paris Open, 2025",
        "img":  "DA_BaronsLair.png"
    },
    {
        "id":  "DA_BattleOfTheBands",
        "name":  "Battle of the Bands",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "If you have ? or more active Bands, your team gains ?% Attack Damage and Ability Power.",
        "img":  "DA_BattleOfTheBands.png"
    },
    {
        "id":  "DA_19_OceanSongCirclet",
        "name":  "Beach Pop Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Beach Pop Emblem, a Sparring Gloves, and a Renekton.",
        "img":  "DA_19_OceanSongCirclet.png"
    },
    {
        "id":  "DA_BeltOverflow",
        "name":  "Belt Overflow",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain ? Giant\u0027s Belts. Your Giant\u0027s Belts grant +? bonus Health.",
        "img":  "DA_BeltOverflow.png"
    },
    {
        "id":  "DA_BeltSmith2",
        "name":  "Beltsmith II",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain 1 random completed item that builds from Giant\u0027s Belt now and another in ? round.",
        "img":  "DA_BeltSmith2.png"
    },
    {
        "id":  "DA_BigGrabBag",
        "name":  "Big Grab Bag",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain 3 random components, ? gold, and 1 Reforger.",
        "img":  "DA_BigGrabBag.png"
    },
    {
        "id":  "DA_Augment19_Heartsteel_BigSolo",
        "name":  "Big Solo",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your Heartsteel Biases gain ?% more of all active Heartsteel bonuses. Gain a Sett, a Kayn, and an Ezreal.",
        "img":  "DA_Augment19_Heartsteel_BigSolo.png"
    },
    {
        "id":  "DA_BirthdayPresent",
        "name":  "Birthday Present",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a 2-star champion and ? gold each time you level up. The champion\u0027s cost tier is your level minus ? (max: ?-cost).",
        "img":  "DA_BirthdayPresent.png"
    },
    {
        "id":  "DA_BirthdayReunion",
        "name":  "Birthday Reunion",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random ?-star ?-cost champion. At Level ?, gain a random item component. At Level ?, gain a random ?-star ?-cost champion. Inkborn Fables Tactician\u0027s Crown, 2024",
        "img":  "DA_BirthdayReunion.png"
    },
    {
        "id":  "DA_Elise19_HeroAugment",
        "name":  "Bite Marks",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain an Elise. Your strongest Elise becomes a Magic Assassin with a bite that she recasts on low Health enemies on kill.",
        "img":  "DA_Elise19_HeroAugment.png"
    },
    {
        "id":  "DA_VIPAccess",
        "name":  "Blind Box",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random Gold Augment, but lose ? gold.",
        "img":  "DA_VIPAccess.png"
    },
    {
        "id":  "DA_VIPAccessPlusPlus",
        "name":  "Blind Box",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random Gold Augment, but lose ? gold.",
        "img":  "DA_VIPAccessPlusPlus.png"
    },
    {
        "id":  "DA_VIPAccessPlus",
        "name":  "Blind Box",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random Gold Augment, but lose ? gold.",
        "img":  "DA_VIPAccessPlus.png"
    },
    {
        "id":  "DA_VIPAccessIIPlus",
        "name":  "Blind Box II",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random Prismatic Augment, but lose ? gold.",
        "img":  "DA_VIPAccessIIPlus.png"
    },
    {
        "id":  "DA_BodyguardTraining",
        "name":  "Bodyguard Training",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Allies gain ? Armor and Magic Resist, increased by ? per player level. Gizmos \u0026 Gadgets Championship, 2022",
        "img":  "DA_BodyguardTraining.png"
    },
    {
        "id":  "DA_BonusGift",
        "name":  "Bonus Gifts",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Whenever you open a loot orb, you have a ?% chance to gain a gray loot orb. Gain ? gray loot orbs. Loot orbs not dropped by monsters have reduced odds.",
        "img":  "DA_BonusGift.png"
    },
    {
        "id":  "DA_BonusGiftPlus",
        "name":  "Bonus Gifts+",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Whenever you open a loot orb, you have a ?% chance to gain a gray loot orb. Gain ? gray loot orbs. Loot orbs not dropped by monsters have reduced odds.",
        "img":  "DA_BonusGiftPlus.png"
    },
    {
        "id":  "DA_BoosterBox",
        "name":  "Booster Box",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Now and at the start of the next ? stages, gain a pack of champions. (At least one holographic guaranteed!)",
        "img":  "DA_BoosterBox.png"
    },
    {
        "id":  "DA_BoosterPack",
        "name":  "Booster Pack",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold of random champions. (At least one ?-cost guaranteed!)",
        "img":  "DA_BoosterPack.png"
    },
    {
        "id":  "DA_BoosterPackPlus",
        "name":  "Booster Pack+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold of random champions. (At least one ?-cost guaranteed!)",
        "img":  "DA_BoosterPackPlus.png"
    },
    {
        "id":  "DA_BoosterPackPlusPlus",
        "name":  "Booster Pack++",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold of random champions. (At least one ?-cost guaranteed!)",
        "img":  "DA_BoosterPackPlusPlus.png"
    },
    {
        "id":  "DA_BoxingLessons",
        "name":  "Boxing Lessons",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your team gains ? Health for each ally that starts combat in the front row.",
        "img":  "DA_BoxingLessons.png"
    },
    {
        "id":  "DA_BranchingOut",
        "name":  "Branching Out",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a random Emblem.",
        "img":  "DA_BranchingOut.png"
    },
    {
        "id":  "DA_BranchingOutPlus",
        "name":  "Branching Out+",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a random Emblem and a Reforger.",
        "img":  "DA_BranchingOutPlus.png"
    },
    {
        "id":  "DA_BuildABud",
        "name":  "Build A Bud",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random ?-star ?-cost champion. Gain ? gold.",
        "img":  "DA_BuildABud.png"
    },
    {
        "id":  "DA_BundleOShrooms",
        "name":  "Bundle o\u0027 Shrooms II",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? mushrooms, which each grant either ? reroll, ? XP, or ? Tactician Health. Mushrooms have a small chance to be HUGE and grant double loot.",
        "img":  "DA_BundleOShrooms.png"
    },
    {
        "id":  "DA_CalculatedLoss",
        "name":  "Calculated Loss",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "After losing your combat, gain ? gold and a free Shop reroll.",
        "img":  "DA_CalculatedLoss.png"
    },
    {
        "id":  "DA_CallToChaos",
        "name":  "Call To Chaos",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a powerful and random reward.",
        "img":  "DA_CallToChaos.png"
    },
    {
        "id":  "DA_CalledShot",
        "name":  "Called Shot",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Set your win streak to +?. Gain ? gold.",
        "img":  "DA_CalledShot.png"
    },
    {
        "id":  "DA_CaretakersAlly",
        "name":  "Caretaker\u0027s Ally",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random 2-cost champion now. Gain the same one again every time you level up.",
        "img":  "DA_CaretakersAlly.png"
    },
    {
        "id":  "DA_CaretakersFavor",
        "name":  "Caretaker\u0027s Favor",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a component anvil when you reach level 5, 6, 7, and 8. Component anvils offer 4 choices.",
        "img":  "DA_CaretakersFavor.png"
    },
    {
        "id":  "DA_CarveAPath",
        "name":  "Carve a Path",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a B.F. Sword. After your champions deal ? physical damage, gain ? more.",
        "img":  "DA_CarveAPath.png"
    },
    {
        "id":  "DA_CasterApprentice",
        "name":  "Caster Apprentice",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Tear Of The Goddess. After ? player combats, gain a Needlessly Large Rod.",
        "img":  "DA_CasterApprentice.png"
    },
    {
        "id":  "DA_ChaliceOfPowerAugment",
        "name":  "Chalice of Power",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Augment resmi Set 19: Prismatic Tour.",
        "img":  "DA_ChaliceOfPowerAugment.png"
    },
    {
        "id":  "DA_ChampDelivery",
        "name":  "Champ Delivery",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain ? ?-cost champions. After ? rounds, gain ? more.",
        "img":  "DA_ChampDelivery.png"
    },
    {
        "id":  "DA_ChampDeliveryPlus",
        "name":  "Champ Delivery+",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain ? ?-cost champions. After ? rounds, gain ? more.",
        "img":  "DA_ChampDeliveryPlus.png"
    },
    {
        "id":  "DA_ChampDeliveryPlusPlus",
        "name":  "Champ Delivery++",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain ? ?-cost champions. After ? rounds, gain ? more.",
        "img":  "DA_ChampDeliveryPlusPlus.png"
    },
    {
        "id":  "DA_ChampionAirdrop",
        "name":  "Champion Airdrop",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain ? ?-cost champions now and ? more after ? rounds. After each airdrop, increase the round delay and the number of champions by ?.",
        "img":  "DA_ChampionAirdrop.png"
    },
    {
        "id":  "DA_CheatCode",
        "name":  "Cheat Code",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Now and at the start of each stage, get a new cheat code. The first time you perform that exact sequence of actions, gain a reward.",
        "img":  "DA_CheatCode.png"
    },
    {
        "id":  "DA_CheatCodeGold",
        "name":  "Cheat Code II",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Now and at the start of each stage, get a new cheat code. The first time you perform that exact sequence of actions, gain a reward.",
        "img":  "DA_CheatCodeGold.png"
    },
    {
        "id":  "DA_19_ChoreographerCirclet",
        "name":  "Choreographer Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Choreographer Emblem, a Giant\u0027s Belt, and a Garen.",
        "img":  "DA_19_ChoreographerCirclet.png"
    },
    {
        "id":  "DA_19_VirtuososCirclet",
        "name":  "Classical Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Classical Emblem, a Tear Of The Goddess, and a 2-star Renata.",
        "img":  "DA_19_VirtuososCirclet.png"
    },
    {
        "id":  "DA_ClearMind",
        "name":  "Clear Mind",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "If there are no champions on your bench at the end of player combat, gain ? XP.",
        "img":  "DA_ClearMind.png"
    },
    {
        "id":  "DA_Cloning",
        "name":  "Cloning",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "After each player combat, gain a copy of a random champion on your board. If you have fewer than ? unique champions, you may instead gain gold.",
        "img":  "DA_Cloning.png"
    },
    {
        "id":  "DA_ClutteredMind",
        "name":  "Cluttered Mind",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? ?-cost champions now. If your bench is full at the end of player combat, gain ? XP.",
        "img":  "DA_ClutteredMind.png"
    },
    {
        "id":  "DA_CognitiveOverload",
        "name":  "Cognitive Overload",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold, ? ?-star ?-cost champion, ? ?-cost champion, ? ?-cost champions, ? XP, and ? Shop reroll.",
        "img":  "DA_CognitiveOverload.png"
    },
    {
        "id":  "DA_ComebackStory",
        "name":  "Comeback Story",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your team gains ? Health and ?% Attack Speed per missing player Health.",
        "img":  "DA_ComebackStory.png"
    },
    {
        "id":  "DA_CommerceCore",
        "name":  "Commerce Core",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? free Shop rerolls now and ? every round for the rest of the game.",
        "img":  "DA_CommerceCore.png"
    },
    {
        "id":  "DA_ComponentQuest",
        "name":  "Component Quest",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random component and ? gold. The next 7 times you win a player combat, gain a different random component. Afterwards, gain ? gold.",
        "img":  "DA_ComponentQuest.png"
    },
    {
        "id":  "DA_ConstructACompanion",
        "name":  "Construct a Companion",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "The next ?-cost champion you buy is ?-star. Gain ? gold.",
        "img":  "DA_ConstructACompanion.png"
    },
    {
        "id":  "DA_CookingPot",
        "name":  "Cooking Pot",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "At the start of each round, all allies holding a Frying Pan or Spatula item grant the nearest champion ? permanent Health. Gain a Frying Pan.",
        "img":  "DA_CookingPot.png"
    },
    {
        "id":  "DA_Corrosion",
        "name":  "Corrosion",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Enemies in the first two rows lose ? Armor and Magic Resist every ? seconds.",
        "img":  "DA_Corrosion.png"
    },
    {
        "id":  "DA_CraftedCrafting",
        "name":  "Crafted Crafting",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Whenever you craft a completed item, gain ? rerolls.",
        "img":  "DA_CraftedCrafting.png"
    },
    {
        "id":  "DA_CritQuintessence",
        "name":  "Crit Rune+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold. Your team gains ?% Critical Strike Chance.",
        "img":  "DA_CritQuintessence.png"
    },
    {
        "id":  "DA_CryMeARiver",
        "name":  "Cry Me A River",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Tear Of The Goddess. Your team gains ? Mana Regen. After ? seconds in combat, increase this to ?.",
        "img":  "DA_CryMeARiver.png"
    },
    {
        "id":  "DA_CyberneticImplants_Gold",
        "name":  "Cybernetic Implants",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Your champions holding an item gain ? Health and ?% Attack Damage. Gain a B.F. Sword.",
        "img":  "DA_CyberneticImplants_Gold.png"
    },
    {
        "id":  "DA_CyberneticUplink_Gold",
        "name":  "Cybernetic Uplink",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Your champions holding an item gain ? Health and ? Mana Regen. Gain a Tear Of The Goddess.",
        "img":  "DA_CyberneticUplink_Gold.png"
    },
    {
        "id":  "DA_Choreographer19_DanceParty",
        "name":  "Dance Party",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "When you win combat, each surviving champion has a ?% chance to drop ? gold. The chance increases by ?% for each Choreographer you\u0027re fielding. Gain 2 Choreographers.",
        "img":  "DA_Choreographer19_DanceParty.png"
    },
    {
        "id":  "DA_Lillia19_HeroAugment",
        "name":  "Dancin\u0027 n\u0027 Prancin\u0027",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Lillia. Your strongest Lillia becomes a Magic Fighter that prances around the board and deals stacking magic damage over time.",
        "img":  "DA_Lillia19_HeroAugment.png"
    },
    {
        "id":  "DA_DeadlierBlades",
        "name":  "Deadlier Blades",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Deathblade. Deathblades permanently gain ?% Attack Damage whenever their holders score a takedown.",
        "img":  "DA_DeadlierBlades.png"
    },
    {
        "id":  "DA_DeadlierCaps",
        "name":  "Deadlier Caps",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Rabadon\u0027s Deathcap. Rabadon\u0027s Deathcaps grant ? Mana Regen and permanently gain ?% Ability Power whenever their holders score a takedown.",
        "img":  "DA_DeadlierCaps.png"
    },
    {
        "id":  "DA_Swiftstriker19_DeathByAThousandCuts",
        "name":  "Death by a Thousand Cuts",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "After ? and ? Swiftstriker attacks, gain a Completed Item Anvil and ? Gold. Gain a Ziggs and a Yunara.",
        "img":  "DA_Swiftstriker19_DeathByAThousandCuts.png"
    },
    {
        "id":  "DA_DemonVision19_Deathbringer",
        "name":  "Deathbringer",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Every ? takedowns by Rock champions or the Infernal Idol permanently grants him ? Health and ?% Attack Damage and Ability Power. Gain a Varus, an Olaf, and a Camille.",
        "img":  "DA_DemonVision19_Deathbringer.png"
    },
    {
        "id":  "DA_Jazz19_DigOnThis",
        "name":  "Dig on This",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your Jazz champions gain ?% increased Health and Damage Amp from the Jazz trait. Gain a Lucian and a Galio.",
        "img":  "DA_Jazz19_DigOnThis.png"
    },
    {
        "id":  "DA_DoubleTrouble",
        "name":  "Double Trouble",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "When you field exactly 2 copies of a champion, they both gain ?% Attack Damage and Ability Power and ? Armor, and Magic Resist. When you 3-star, gain a 2-star copy.",
        "img":  "DA_DoubleTrouble.png"
    },
    {
        "id":  "DA_Dummify",
        "name":  "Dummify",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Lose all champions on your board and bench. Gain a Training Dummy with ?% of their combined health. The dummy gains ? Health per stage. Gain a random non-tank 2-star 2 cost champion.",
        "img":  "DA_Dummify.png"
    },
    {
        "id":  "DA_DuoQueue",
        "name":  "Duo Queue",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain 2 random 5-cost champions and 2 copies of a random component.",
        "img":  "DA_DuoQueue.png"
    },
    {
        "id":  "DA_DuplicatorDeal",
        "name":  "Duplicator Deal",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain ? Champion Duplicators. You can no longer 3-star champions.",
        "img":  "DA_DuplicatorDeal.png"
    },
    {
        "id":  "DA_EarlyLearnings",
        "name":  "Early Learnings",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your team gains ?% Attack Damage \u0026 Ability Power. This increases by ?% after each player combat. 1-cost champions gain double.",
        "img":  "DA_EarlyLearnings.png"
    },
    {
        "id":  "DA_EpicRolldown",
        "name":  "Epic Rolldown",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "When you reach Level ?, gain ? Shop rerolls. Runeterra Reforged Championship, 2023",
        "img":  "DA_EpicRolldown.png"
    },
    {
        "id":  "DA_Epoch",
        "name":  "Epoch",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Now, and at the start of every stage, gain ? XP and ? free rerolls.",
        "img":  "DA_Epoch.png"
    },
    {
        "id":  "DA_EpochPlus",
        "name":  "Epoch+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Now, and at the start of every stage, gain ? XP and ? free rerolls.",
        "img":  "DA_EpochPlus.png"
    },
    {
        "id":  "DA_ThatsThatEspresso",
        "name":  "Espresso",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Recurve Bow. Your team gains ?% Attack Speed. After ? seconds of combat, increase this to ?%.",
        "img":  "DA_ThatsThatEspresso.png"
    },
    {
        "id":  "DA_ExclusiveCustomization",
        "name":  "Exclusive Customization",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Lucky Item Chest, a Magnetic Remover and ? gold.",
        "img":  "DA_ExclusiveCustomization.png"
    },
    {
        "id":  "DA_ExpectedUnexpectedness",
        "name":  "Expected Unexpectedness",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Now and at the start of the next 2 stages, roll 3 dice. Gain various rewards based on their total.",
        "img":  "DA_ExpectedUnexpectedness.png"
    },
    {
        "id":  "DA_Expedition",
        "name":  "Expedition",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "At the start of every round, lose the champion in the rightmost bench slot. After losing ? gold of champions in this way, gain a powerful reward. Gain a 3-cost champion now.",
        "img":  "DA_Expedition.png"
    },
    {
        "id":  "DA_ExtraBuckles",
        "name":  "Extra Buckles",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Giant\u0027s Belt. After your champions take ? damage, get ? more.",
        "img":  "DA_ExtraBuckles.png"
    },
    {
        "id":  "DA_FeelingLucky",
        "name":  "Feeling Lucky+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold, then flip a coin. If heads, gain ? more gold.",
        "img":  "DA_FeelingLucky.png"
    },
    {
        "id":  "DA_FighterApprentice",
        "name":  "Fighter Apprentice",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain Sparring Gloves. After ? player combats, gain a Chain Vest.",
        "img":  "DA_FighterApprentice.png"
    },
    {
        "id":  "DA_FighterFlight",
        "name":  "Fighter Flight",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your Fighters and Assassins move faster and gain ?% Attack Speed. These bonuses are doubled while below ?% Health.",
        "img":  "DA_FighterFlight.png"
    },
    {
        "id":  "DA_FindYourCenter",
        "name":  "Find Your Center",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your champion that starts combat in the center of the front row gains ?% Damage Amp and ?% max Health.",
        "img":  "DA_FindYourCenter.png"
    },
    {
        "id":  "DA_Flexible",
        "name":  "Flexible",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain 1 random Emblem. At the start of every Stage, gain a random Emblem. Your team gains ? Health for each Emblem they are holding.",
        "img":  "DA_Flexible.png"
    },
    {
        "id":  "DA_FlowingTears",
        "name":  "Flowing Tears",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Tear Of The Goddess. After your champions spend ? Mana, gain ? more.",
        "img":  "DA_FlowingTears.png"
    },
    {
        "id":  "DA_FocusedFire",
        "name":  "Focused Fire",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your team gains ?% Attack Damage. Every ? seconds, they gain ?% more.",
        "img":  "DA_FocusedFire.png"
    },
    {
        "id":  "DA_IonicSpark19_ForeverBurningBrighter",
        "name":  "Forever Burning Brighter",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your Ionic Spark champions gain ?% Attack Damage and Ability Power, increased permanently by ?% for every ? gifts given by fans. Gain an Elise, a Yunara, and an Annie.",
        "img":  "DA_IonicSpark19_ForeverBurningBrighter.png"
    },
    {
        "id":  "DA_ForgeAFriend",
        "name":  "Forge A Friend",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "The next ?-cost champion you buy is ?-star. Gain ? gold.",
        "img":  "DA_ForgeAFriend.png"
    },
    {
        "id":  "DA_ForgedInStrength",
        "name":  "Forged In Strength",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain ? random Artifact. When you drop below ? Health, gain ? more random Artifact, ? random completed item, and ? random components. Remix Rumble Championship, 2023",
        "img":  "DA_ForgedInStrength.png"
    },
    {
        "id":  "DA_18_FOURcing",
        "name":  "FOURcing",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain a random 4-cost champion. For each item equipped to that champion, your team gains ? health.",
        "img":  "DA_18_FOURcing.png"
    },
    {
        "id":  "DA_FrontlineFoundation",
        "name":  "Frontline Foundation",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a 2-star 1-cost Tank champion and an Emblem that matches their class.",
        "img":  "DA_FrontlineFoundation.png"
    },
    {
        "id":  "DA_FutureFocused",
        "name":  "Future Focused",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Your Tactician loses ? Health, but after ? player combats, gain ? 4-cost champions and ? gold.",
        "img":  "DA_FutureFocused.png"
    },
    {
        "id":  "DA_Pentakill19_GatheringStorm",
        "name":  "Gathering Storm",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your Pentakill champions gain ? Health permanently every time the Pentakill trait executes an enemy. Gain an Olaf, a Gnar, and a Karthus.",
        "img":  "DA_Pentakill19_GatheringStorm.png"
    },
    {
        "id":  "DA_GiantAndMighty",
        "name":  "Giant and Mighty",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your team becomes large, gaining ? Health and ?% max Health.",
        "img":  "DA_GiantAndMighty.png"
    },
    {
        "id":  "DA_GildedSteel",
        "name":  "Gilded Steel",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain two 5-cost champions. If you field at least one 5-cost champion, your 1 to 4-cost champions gain ?% Durability. K.O. Coliseum Tactician\u0027s Crown, 2025",
        "img":  "DA_GildedSteel.png"
    },
    {
        "id":  "DA_GlassCannon_Gold",
        "name":  "Glass Cannon II",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Allies that start combat in the back row begin combat at ?% Health but gain ?% Damage Amp.",
        "img":  "DA_GlassCannon_Gold.png"
    },
    {
        "id":  "DA_GoldDestiny",
        "name":  "Gold Destiny",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random Gold Augment and ? gold.",
        "img":  "DA_GoldDestiny.png"
    },
    {
        "id":  "DA_GoldDestinyPlus",
        "name":  "Gold Destiny+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random Gold Augment and ? gold.",
        "img":  "DA_GoldDestinyPlus.png"
    },
    {
        "id":  "DA_GoldenGamble",
        "name":  "Golden Gamble",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold and flip a coin. If heads, gain a Radiant Lucky Item Chest. If tails, gain ? Completed Item anvils.",
        "img":  "DA_GoldenGamble.png"
    },
    {
        "id":  "DA_GoldenGamblePlus",
        "name":  "Golden Gamble+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold and flip a coin. If heads, gain a Radiant Lucky Item Chest. If tails, gain ? Completed Item anvils.",
        "img":  "DA_GoldenGamblePlus.png"
    },
    {
        "id":  "DA_GoldenGamblePlusPlus",
        "name":  "Golden Gamble++",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold and flip a coin. If heads, gain a Radiant Lucky Item Chest. If tails, gain ? Completed Item anvils.",
        "img":  "DA_GoldenGamblePlusPlus.png"
    },
    {
        "id":  "DA_GoodFOURtune",
        "name":  "Good FOURtune",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Open a shop of 2-star 4-cost champions. You can only buy 1. Gain ? gold.",
        "img":  "DA_GoodFOURtune.png"
    },
    {
        "id":  "DA_HardBargain",
        "name":  "Hard Bargain",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "You cannot choose your Carousel rewards. Gain an additional ? player health and ? gold each carousel round. When you do not pick a Carousel Reward, you are given an unpicked champion and the item it carries.",
        "img":  "DA_HardBargain.png"
    },
    {
        "id":  "DA_HeartOfSteel",
        "name":  "Heart of Steel",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Steadfast Heart. Every ? seconds of combat its holder survives, Steadfast Heart gains additional ? permanent max Health.",
        "img":  "DA_HeartOfSteel.png"
    },
    {
        "id":  "DA_19_HeartsteelCirclet",
        "name":  "Heartsteel Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Heartsteel Emblem, a Sparring Gloves, a K\u0027Sante, and an Ezreal.",
        "img":  "DA_19_HeartsteelCirclet.png"
    },
    {
        "id":  "DA_HedgeFund",
        "name":  "Hedge Fund",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold. Your max interest is increased to 10.",
        "img":  "DA_HedgeFund.png"
    },
    {
        "id":  "DA_HeroicGrabBag",
        "name":  "Heroic Grab Bag",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain 2 Lesser Champion Duplicators. Gain ? gold.",
        "img":  "DA_HeroicGrabBag.png"
    },
    {
        "id":  "DA_HeroicGrabBagPlus",
        "name":  "Heroic Grab Bag+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain 2 Lesser Champion Duplicators. Gain ? gold.",
        "img":  "DA_HeroicGrabBagPlus.png"
    },
    {
        "id":  "DA_HeroicGrabBagPlusPlus",
        "name":  "Heroic Grab Bag++",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain 2 Lesser Champion Duplicators. Gain ? gold.",
        "img":  "DA_HeroicGrabBagPlusPlus.png"
    },
    {
        "id":  "DA_Kennen19_HeroAugment",
        "name":  "He\u0027s Electric",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Kennen. Your strongest Kennen becomes a Magic Assassin who permanently adds True Damage to his Ability on kills.",
        "img":  "DA_Kennen19_HeroAugment.png"
    },
    {
        "id":  "DA_Renegade19_HighRolling",
        "name":  "High Rolling",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Renegade kills have a chance to drop loot, scaling with Critical Strike Chance. The value of the loot given can also critically strike, granting even more loot. Gain a Qiyana.",
        "img":  "DA_Renegade19_HighRolling.png"
    },
    {
        "id":  "DA_19_HitmakerCirclet",
        "name":  "Hitmaker Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Hitmaker Emblem, a B.F. Sword, a Senna, and a Lucian.",
        "img":  "DA_19_HitmakerCirclet.png"
    },
    {
        "id":  "DA_HoldTheLine",
        "name":  "Hold the Line",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Allies in your back 2 rows gain ?% Ability Power and ?% Attack Damage for each ally that starts combat in your front row.",
        "img":  "DA_HoldTheLine.png"
    },
    {
        "id":  "DA_Hustler",
        "name":  "Hustler",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "You no longer gain interest but gain ? gold at the start of every player combat round. Gain ? gold now. Interest is extra gold you gain per ? g saved.",
        "img":  "DA_Hustler.png"
    },
    {
        "id":  "DA_19_IllBeatsCirclet",
        "name":  "Illbeats Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain an Illbeats Emblem, a Tear Of The Goddess, and a Draven.",
        "img":  "DA_19_IllBeatsCirclet.png"
    },
    {
        "id":  "DA_Classical19_CombatAugment",
        "name":  "Immortalized in Theater",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "The first ? allies to die each combat become statues. When the statues die, they Captivate adjacent enemies for ? seconds. Gain a Katarina and a Renata Glasc.",
        "img":  "DA_Classical19_CombatAugment.png"
    },
    {
        "id":  "DA_InfinityProtection",
        "name":  "Infinity Protection",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold now. On Stage ?-?, gain an Infinity Force. Infinity Force gives allies in the same row a ?% Health shield. Monsters Attack Championship, 2023",
        "img":  "DA_InfinityProtection.png"
    },
    {
        "id":  "DA_InvestedPlus",
        "name":  "Invested+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain 26 gold. At the start of each round, gain 1 Shop reroll for every 10 gold above 50 (max 80 gold).",
        "img":  "DA_InvestedPlus.png"
    },
    {
        "id":  "DA_InvestedPlusPlus",
        "name":  "Invested++",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain 45 gold. At the start of each round, gain 1 Shop reroll for every 10 gold above 50 (max 80 gold).",
        "img":  "DA_InvestedPlusPlus.png"
    },
    {
        "id":  "DA_InvestmentStrategy",
        "name":  "Investment Strategy II",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Your champions gain ? permanent max health per interest you earn. Your max interest is increased by ?. Gain ? gold now.",
        "img":  "DA_InvestmentStrategy.png"
    },
    {
        "id":  "DA_19_IonicSparkCirclet",
        "name":  "Ionic Spark Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain an Ionic Spark Emblem, a Needlessly Large Rod, and a Briar.",
        "img":  "DA_19_IonicSparkCirclet.png"
    },
    {
        "id":  "DA_IronAssets",
        "name":  "Iron Assets",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a component anvil and ? gold.",
        "img":  "DA_IronAssets.png"
    },
    {
        "id":  "DA_ItemGrabBag",
        "name":  "Item Grab Bag",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain 1 random completed item.",
        "img":  "DA_ItemGrabBag.png"
    },
    {
        "id":  "DA_ItsMeBaby",
        "name":  "It\u0027s Me, Baby",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a championship hex in the bottom right corner. The champion in it gains ?% Damage Amp and ?% Attack Speed, and drops ? gold every ? takedowns. Lore \u0026 Legends Tactician\u0027s Crown, 2026",
        "img":  "DA_ItsMeBaby.png"
    },
    {
        "id":  "DA_19_JazzCirclet",
        "name":  "Jazz Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Jazz Emblem, a Recurve Bow, a Bard, and a 2-star Lucian.",
        "img":  "DA_19_JazzCirclet.png"
    },
    {
        "id":  "DA_19_KDACirclet",
        "name":  "K/DA Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a K/DA Emblem, a Needlessly Large Rod, and a Kai\u0027Sa.",
        "img":  "DA_19_KDACirclet.png"
    },
    {
        "id":  "DA_Steamroll",
        "name":  "Keeping Tempo",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "After winning player combat, gain a free Shop reroll.",
        "img":  "DA_Steamroll.png"
    },
    {
        "id":  "DA_KickStart",
        "name":  "Kick Start",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a random ?-star ?-cost champion and ? gold.",
        "img":  "DA_KickStart.png"
    },
    {
        "id":  "DA_Kingslayer",
        "name":  "Kingslayer",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "After winning player combat, gain ? gold. If they had more health than you, gain ? Gold instead. Gain ? gold.",
        "img":  "DA_Kingslayer.png"
    },
    {
        "id":  "DA_KnowledgeDownload",
        "name":  "Knowledge Download",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? XP.",
        "img":  "DA_KnowledgeDownload.png"
    },
    {
        "id":  "DA_GainGold",
        "name":  "Knowledge Download II",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold.",
        "img":  "DA_GainGold.png"
    },
    {
        "id":  "DA_LateGameScaling",
        "name":  "Late Game Scaling",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? XP at the start of player combat rounds. Your 5-cost champions gain ?% Health and ?% Attack Speed. Cyber City Tactician\u0027s Crown, 2025",
        "img":  "DA_LateGameScaling.png"
    },
    {
        "id":  "DA_LateGameSpecialist",
        "name":  "Late Game Specialist",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "When you reach Level ?, gain ? gold.",
        "img":  "DA_LateGameSpecialist.png"
    },
    {
        "id":  "DA_LatentForge",
        "name":  "Latent Forge",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "After ? player combats, gain an Artifact Anvil.",
        "img":  "DA_LatentForge.png"
    },
    {
        "id":  "DA_LegionOfThrees",
        "name":  "Legion Of Threes",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a random Emblem. Your 3-cost champions and all allies equipped with an Emblem gain ? Health and ?% Attack Speed. Reckoning Championship, 2021",
        "img":  "DA_LegionOfThrees.png"
    },
    {
        "id":  "DA_LevelUp",
        "name":  "Level Up!",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "When you buy XP, gain an additional ?. Gain ? immediately.",
        "img":  "DA_LevelUp.png"
    },
    {
        "id":  "DA_Renekton19_HeroAugment",
        "name":  "Lifeguard on Duty",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Renekton. Your strongest Renekton becomes an Attack Fighter who starts combat sunbathing, diving into action when an ally is in danger.",
        "img":  "DA_Renekton19_HeroAugment.png"
    },
    {
        "id":  "DA_IonicSpark19_LightUpTheSky",
        "name":  "Light up the Sky",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Every ? seconds, the ? highest Health enemies take ?% max Health magic damage + ?% for every Ionic Spark champion you have fielded. Gain an Elise, a Yunara, and an Annie.",
        "img":  "DA_IonicSpark19_LightUpTheSky.png"
    },
    {
        "id":  "DA_LivingForge",
        "name":  "Living Forge",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain an Artifact Anvil now and after every ? player combats.",
        "img":  "DA_LivingForge.png"
    },
    {
        "id":  "DA_LuckyGloves",
        "name":  "Lucky Gloves",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Thief\u0027s Gloves will always give your champions ideal items. Gain ? Sparring Gloves and ? gold.",
        "img":  "DA_LuckyGloves.png"
    },
    {
        "id":  "DA_LuckyGlovesPlus",
        "name":  "Lucky Gloves+",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Thief\u0027s Gloves will always give your champions ideal items. Gain ? Sparring Gloves now, then another after ? player combats.",
        "img":  "DA_LuckyGlovesPlus.png"
    },
    {
        "id":  "DA_LuxurySubscription",
        "name":  "Luxury Subscription",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a package containing a ?-cost champion, a 2-star ?-cost champion, and ? gold. At the start of the next ? stages, gain the package again.",
        "img":  "DA_LuxurySubscription.png"
    },
    {
        "id":  "DA_MadScience",
        "name":  "Mad Science",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Each ally randomly becomes huge or tiny. Huge allies gain ?% max Health and ?% Attack Damage and Ability Power. Tiny allies gain ?% Durability and ?% Attack Speed",
        "img":  "DA_MadScience.png"
    },
    {
        "id":  "DA_MagicRoll",
        "name":  "Magic Roll",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Roll 3 dice. Gain rewards based on their total. {Augment.Variant.MagicRoll.Reward}",
        "img":  "DA_MagicRoll.png"
    },
    {
        "id":  "DA_Augment19_Manager_ManagementTrack",
        "name":  "Management Track",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Manager Emblem and a Leona. When champions gain bonuses from Manager there is a ?% chance to gain ? gold. After collecting ? gold from the Manager trait, gain a Dr. Mundo and a Warmog\u0027s Armor.",
        "img":  "DA_Augment19_Manager_ManagementTrack.png"
    },
    {
        "id":  "DA_Augment19_Manager_ManagementTrackPlus",
        "name":  "Management Track+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Manager Emblem and a Leona. When champions gain bonuses from Manager there is a ?% chance to gain ? gold. After collecting ? gold from the Manager trait, gain a Dr. Mundo and a Warmog\u0027s Armor.",
        "img":  "DA_Augment19_Manager_ManagementTrackPlus.png"
    },
    {
        "id":  "DA_MarksmanApprentice",
        "name":  "Marksman Apprentice",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Recurve Bow. After ? player combats, gain a B.F. Sword.",
        "img":  "DA_MarksmanApprentice.png"
    },
    {
        "id":  "DA_MaxBuild",
        "name":  "Max Build",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? free Shop rerolls. When you reach level ?, gain ? free Shop rerolls and a Champion Duplicator. Galaxies Championship, 2020",
        "img":  "DA_MaxBuild.png"
    },
    {
        "id":  "DA_Min_Max",
        "name":  "Min-Max",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Golden Item Remover, 4 random components, and ? gold.",
        "img":  "DA_Min_Max.png"
    },
    {
        "id":  "DA_MissedConnections",
        "name":  "Missed Connections",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a copy of each 1-cost champion.",
        "img":  "DA_MissedConnections.png"
    },
    {
        "id":  "DA_MoneyHungry_NotBroken",
        "name":  "Money Hungry",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold now, then ? gold at the start of every stage. Picking up gold makes your Tactician larger.",
        "img":  "DA_MoneyHungry_NotBroken.png"
    },
    {
        "id":  "DA_MoneyHungryPlus",
        "name":  "Money Hungry+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold now, then ? gold at the start of every stage. Picking up gold makes your Tactician larger.",
        "img":  "DA_MoneyHungryPlus.png"
    },
    {
        "id":  "DA_MoneyMonsoon",
        "name":  "Money Monsoon",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold now and every round for the rest of the game.",
        "img":  "DA_MoneyMonsoon.png"
    },
    {
        "id":  "DA_NestingAnvils",
        "name":  "Nesting Anvils",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain an Artifact Anvil. After you open it, gain a Component Anvil. After you open that, gain ? gold.",
        "img":  "DA_NestingAnvils.png"
    },
    {
        "id":  "DA_NestingAnvilsPlus",
        "name":  "Nesting Anvils+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain an Artifact Anvil. After you open it, gain a Component Anvil. After you open that, gain ? gold.",
        "img":  "DA_NestingAnvilsPlus.png"
    },
    {
        "id":  "DA_NoScoutNoPivot",
        "name":  "NO SCOUT NO PIVOT",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Champions that fight in player combat cannot be benched or sold. Your champions gain ?% Health, and ?% Attack Damage and Ability Power after player combat.",
        "img":  "DA_NoScoutNoPivot.png"
    },
    {
        "id":  "DA_OneBuffTwoBuff",
        "name":  "One Buff Two Buff",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Red Buff, a Blue Buff, and a Champion Duplicator.",
        "img":  "DA_OneBuffTwoBuff.png"
    },
    {
        "id":  "DA_OneTwosThree",
        "name":  "One Twos Three",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain 2 1-cost champions, 2 2-cost champions, and 1 3-cost champion.",
        "img":  "DA_OneTwosThree.png"
    },
    {
        "id":  "DA_OneTwoFive",
        "name":  "One, Two, Five!",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain 1 random component, 2 gold, and 1 random 5-cost champion.",
        "img":  "DA_OneTwoFive.png"
    },
    {
        "id":  "DA_IonicSpark19_OurHeartsAligned",
        "name":  "Our Hearts Aligned",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Every time Ionic Spark champions collectively spend ? Mana, they all gain a ?% max Health Shield for ? seconds. Gain an Elise, a Yunara, and an Annie.",
        "img":  "DA_IonicSpark19_OurHeartsAligned.png"
    },
    {
        "id":  "DA_TrueDamage19_PainIntoPassion",
        "name":  "Pain into Passion",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "On the A-Side, True Damage champions gain ?% Attack Speed and ? Health for every ? Bling collected. On the B-Side, gain ? Gold after losing combat. Gain a Kennen, a Qiyana, and a Senna.",
        "img":  "DA_TrueDamage19_PainIntoPassion.png"
    },
    {
        "id":  "DA_PandorasBench",
        "name":  "Pandora\u0027s Bench",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "At the start of every round, champions on the ? rightmost bench slots transform into random champions of the same cost. Gain ? gold.",
        "img":  "DA_PandorasBench.png"
    },
    {
        "id":  "DA_PandorasItemsIIMinus",
        "name":  "Pandora\u0027s Items II",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Round start: items on your bench are randomized. Gain ? random components and ? gold.",
        "img":  "DA_PandorasItemsIIMinus.png"
    },
    {
        "id":  "DA_PandorasItemsIIPlus",
        "name":  "Pandora\u0027s Items II+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Round start: items on your bench are randomized. Gain ? random components and ? gold.",
        "img":  "DA_PandorasItemsIIPlus.png"
    },
    {
        "id":  "DA_PandorasItemsIIPlusPlus",
        "name":  "Pandora\u0027s Items II++",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Round start: items on your bench are randomized. Gain ? random components and ? gold.",
        "img":  "DA_PandorasItemsIIPlusPlus.png"
    },
    {
        "id":  "DA_PartialAscension",
        "name":  "Partial Ascension",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "After ? seconds of combat, your team gains ?% Damage Amp.",
        "img":  "DA_PartialAscension.png"
    },
    {
        "id":  "DA_PatienceIsAVirtue",
        "name":  "Patience Is A Virtue",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? rerolls now. Each round, gain ? free reroll if you did not buy a champion last round.",
        "img":  "DA_PatienceIsAVirtue.png"
    },
    {
        "id":  "DA_PatientStudy",
        "name":  "Patient Study",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "After player combat, gain ? XP if you won or ? XP if you lost.",
        "img":  "DA_PatientStudy.png"
    },
    {
        "id":  "DA_19_PentakillCirclet",
        "name":  "Pentakill Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Pentakill Emblem, a Negatron Cloak, and a Karthus.",
        "img":  "DA_19_PentakillCirclet.png"
    },
    {
        "id":  "DA_Pinata",
        "name":  "PiÃ±ata",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Training Dummy with ? Giant\u0027s Belts. Your training dummies drop 1 gold for every ? damage they take.",
        "img":  "DA_Pinata.png"
    },
    {
        "id":  "DA_Pilfer",
        "name":  "Pilfer",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Each round, gain a 1-star copy of the first champion you killed last combat. The first time you gain ? gold worth of champions in this way, gain a Thief\u0027s Gloves.",
        "img":  "DA_Pilfer.png"
    },
    {
        "id":  "DA_PlotArmor",
        "name":  "Plot Armor",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your team gains ? Armor and Magic Resist. After falling below ?% Health, increase this to ? for the rest of combat.",
        "img":  "DA_PlotArmor.png"
    },
    {
        "id":  "DA_PortableForge",
        "name":  "Portable Forge",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Choose 1 of 4 Artifacts. Artifacts are more powerful items with a unique effect.",
        "img":  "DA_PortableForge.png"
    },
    {
        "id":  "DA_PromisedProtection",
        "name":  "Promised Protection",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Protector\u0027s Vow. Protector\u0027s Vow grants its holder ?% additional Mana from all sources and ? max Health.",
        "img":  "DA_PromisedProtection.png"
    },
    {
        "id":  "DA_Sett19_HeroAugment",
        "name":  "Punch Line",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Sett. Your strongest Sett becomes an Attack Fighter with a punch that can execute enemies, making them fly away.",
        "img":  "DA_Sett19_HeroAugment.png"
    },
    {
        "id":  "DA_19_PyramidScheme",
        "name":  "Pyramid Scheme",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "After fighting a player who isn\u0027t in the Pyramid Scheme, steal ? gold from them and give them a weaker copy of this augment. Round Start: Gain ? gold per player in the Scheme, or ? gold if all players are in the Scheme",
        "img":  "DA_19_PyramidScheme.png"
    },
    {
        "id":  "DA_QuickStreaks",
        "name":  "Quick Streaks",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "You gain twice as much progress towards win and loss streaks. Gain ? gold.",
        "img":  "DA_QuickStreaks.png"
    },
    {
        "id":  "DA_RadiantRascal",
        "name":  "Radiant Rascal",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain a Radiant Thief\u0027s Gloves item. This equips 2 random Radiant items every round.",
        "img":  "DA_RadiantRascal.png"
    },
    {
        "id":  "DA_RadiantRelic",
        "name":  "Radiant Relics",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Choose 1 of 5 Radiant Items. Gain a Magnetic Remover.",
        "img":  "DA_RadiantRelic.png"
    },
    {
        "id":  "DA_RanduinsOmenAugment",
        "name":  "Randuin\u0027s Omen",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Augment resmi Set 19: Prismatic Tour.",
        "img":  "DA_RanduinsOmenAugment.png"
    },
    {
        "id":  "DA_19_RareCollection",
        "name":  "Rare Collection",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Augment resmi Set 19: Prismatic Tour.",
        "img":  "DA_19_RareCollection.png"
    },
    {
        "id":  "DA_Recombobulator",
        "name":  "Recombobulator",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Champions on your board permanently transform into random champions 1 cost tier higher (max 5). Gain ? Magnetic Removers and ? free rerolls.",
        "img":  "DA_Recombobulator.png"
    },
    {
        "id":  "DA_19_RenegadeCirclet",
        "name":  "Renegade Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Renegade Emblem, a Sparring Gloves, and a 2-star Qiyana.",
        "img":  "DA_19_RenegadeCirclet.png"
    },
    {
        "id":  "DA_Replication",
        "name":  "Replication",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Choose 1 of 3 components. For the next ? rounds, gain a copy of that component.",
        "img":  "DA_Replication.png"
    },
    {
        "id":  "DA_Glitterbomb19_RerollExe",
        "name":  "reroll.exe",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "At the start of every stage, including this one, gain ? free rerolls, plus 1 for every ? Hyperpop Hype you have. Gain a 2-star Ziggs.",
        "img":  "DA_Glitterbomb19_RerollExe.png"
    },
    {
        "id":  "DA_DemonVision19_RockAllNite",
        "name":  "Rock All Nite",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Rock champions gain ?% Attack Damage and Ability Power. Every ? seconds the Infernal Idol lives, they gain ?% more. Gain a Varus, an Olaf, and a Camille.",
        "img":  "DA_DemonVision19_RockAllNite.png"
    },
    {
        "id":  "DA_19_DemonVisionCirclet",
        "name":  "Rock Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Rock Emblem, a Needlessly Large Rod, and a Swain.",
        "img":  "DA_19_DemonVisionCirclet.png"
    },
    {
        "id":  "DA_RollingForDays",
        "name":  "Rolling For Days",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? free Shop rerolls.",
        "img":  "DA_RollingForDays.png"
    },
    {
        "id":  "DA_Royalties",
        "name":  "Royalties",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Tacticianâs Crown and ? gold. Every round for the rest of the game, gain ? gold.",
        "img":  "DA_Royalties.png"
    },
    {
        "id":  "DA_KDA19_RunningWild",
        "name":  "Running Wild",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "At Combat Start, your ? strongest K/DA champions without ? items get a temporary recommended item and ? Health. Gain a Neeko and a Lillia.",
        "img":  "DA_KDA19_RunningWild.png"
    },
    {
        "id":  "DA_Omelas",
        "name":  "Sacrificial Dummy",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Training Dummy with ?% Durability. While it lives, all damage your champions would take is redirected to the dummy.",
        "img":  "DA_Omelas.png"
    },
    {
        "id":  "DA_SalvageBin",
        "name":  "Salvage Bin",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain 1 random completed item now, and 1 component after ? player combats. Selling champions breaks completed items into components (excluding Tactician\u0027s items and Emblems).",
        "img":  "DA_SalvageBin.png"
    },
    {
        "id":  "DA_SalvageBinPlus",
        "name":  "Salvage Bin+",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain 1 random completed item now, and 1 component after ? player combats. Selling champions breaks completed items into components (excluding Tactician\u0027s items and Emblems).",
        "img":  "DA_SalvageBinPlus.png"
    },
    {
        "id":  "DA_SeraphimsStaff",
        "name":  "Seraphim\u0027s Staff",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain an Archangel\u0027s Staff. Archangel\u0027s Staff grants ? additional Mana Regen if its holder has ?% or more Ability Power.",
        "img":  "DA_SeraphimsStaff.png"
    },
    {
        "id":  "DA_ShimmerscaleEssence",
        "name":  "Shimmerscale Essence",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Gambler\u0027s Blade. After ? player combats, gain a Mogul\u0027s Mail.",
        "img":  "DA_ShimmerscaleEssence.png"
    },
    {
        "id":  "DA_ShoppingSpree",
        "name":  "Shopping Spree",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "When you level up, gain a number of Shop refreshes equal to your level +?. Gain ? gold.",
        "img":  "DA_ShoppingSpree.png"
    },
    {
        "id":  "DA_Slammin",
        "name":  "Slammin\u0027",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold. After each player combat, if there are no items on your bench (other than consumables), gain ? XP.",
        "img":  "DA_Slammin.png"
    },
    {
        "id":  "DA_SlamminPlus",
        "name":  "Slammin\u0027+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? gold and ? XP now. After each player combat, if there are no items on your bench (other than consumables), gain ? XP.",
        "img":  "DA_SlamminPlus.png"
    },
    {
        "id":  "DA_19_MosherCirclet",
        "name":  "Slayer Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Slayer Emblem, a Chain Vest, and a Briar.",
        "img":  "DA_19_MosherCirclet.png"
    },
    {
        "id":  "DA_SliceOfLife",
        "name":  "Slice of Life",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Twice per stage, gain a random champion. Its cost increases by Stage. This effect ends after receiving ? ?-cost champion.",
        "img":  "DA_SliceOfLife.png"
    },
    {
        "id":  "DA_SlightlyMagicRoll",
        "name":  "Slightly Magic Roll",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Roll a die. Gain rewards based on the number rolled. {Augment.Variant.SlightlyMagicRoll.Reward}",
        "img":  "DA_SlightlyMagicRoll.png"
    },
    {
        "id":  "DA_SmallGrabBag",
        "name":  "Small Grab Bag",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain ? random item components.",
        "img":  "DA_SmallGrabBag.png"
    },
    {
        "id":  "DA_Augment19_Heartsteel_SmallSquad",
        "name":  "Small Squad",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "When you field ? or fewer Heartsteel champions, increase their bonuses by ?%. Gain a Sett and an Ezreal.",
        "img":  "DA_Augment19_Heartsteel_SmallSquad.png"
    },
    {
        "id":  "DA_SoloLeveling",
        "name":  "Solo Leveling",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "For the next ? combats, your team size is ?, but the champion you field has massively increased stats. Gain ? XP for every kill they get. Afterwards, gain ? item components.",
        "img":  "DA_SoloLeveling.png"
    },
    {
        "id":  "DA_SoloPlate",
        "name":  "Solo Plate",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Gargoyle Stoneplate. Allies holding Gargoyle Stoneplate gain ?% max Health if they start combat alone in their row.",
        "img":  "DA_SoloPlate.png"
    },
    {
        "id":  "DA_SoulAwakening",
        "name":  "Soul Awakening",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Combat start: Your team gains ?% Attack Damage and Ability Power per second for ? seconds. At max stacks, deal ?% bonus true damage.",
        "img":  "DA_SoulAwakening.png"
    },
    {
        "id":  "DA_SpeedyDoubleKill",
        "name":  "Speedy Double Kill",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Guinsoo\u0027s Rageblade. When ? players are eliminated, gain ? gold. Fates Championship, 2021",
        "img":  "DA_SpeedyDoubleKill.png"
    },
    {
        "id":  "DA_SpiritOfRedemption",
        "name":  "Spirit Of Redemption",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Spirit Visage. Every ? seconds, Spirit Visage heals allies within ? hex for ?% of their missing Health.",
        "img":  "DA_SpiritOfRedemption.png"
    },
    {
        "id":  "DA_SpreadingRoots",
        "name":  "Spreading Roots",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a random Emblem. After ? combats, gain another.",
        "img":  "DA_SpreadingRoots.png"
    },
    {
        "id":  "DA_SpreadingRootsPlus",
        "name":  "Spreading Roots+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? random Emblems and ? gold.",
        "img":  "DA_SpreadingRootsPlus.png"
    },
    {
        "id":  "DA_Staffsmith",
        "name":  "Staffsmith II",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain ? random completed item that builds from Needlessly Large Rod now and another in ? round.",
        "img":  "DA_Staffsmith.png"
    },
    {
        "id":  "DA_Augment19_Manager_StakeholderMeeting",
        "name":  "Stakeholder Management",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain 2 additional Manager hexes. Managers placed in Manager hexes gain ?% max Health and an additional ?% of hex bonuses. In ? rounds gain a Leona and 2 Prodigy champions.",
        "img":  "DA_Augment19_Manager_StakeholderMeeting.png"
    },
    {
        "id":  "DA_Augment19_Manager_StakeholderMeetingLate",
        "name":  "Stakeholder Management+",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain 2 additional Manager hexes. Managers placed in Manager hexes gain ?% max Health and an additional ?% of hex bonuses. Gain a Leona and 2 Prodigy champions.",
        "img":  "DA_Augment19_Manager_StakeholderMeetingLate.png"
    },
    {
        "id":  "DA_StarOfTheShow",
        "name":  "Star of the Show",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a ?-star ?-cost non-Tank champion and an Emblem for one of their traits. On Stage ?-?, gain ? more copies of that champion.",
        "img":  "DA_StarOfTheShow.png"
    },
    {
        "id":  "DA_KDA19_StarPower",
        "name":  "Star Power",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "When you 2-star a K/DA champion, gain a free K/DA champion. Gain a Lillia and a Neeko.",
        "img":  "DA_KDA19_StarPower.png"
    },
    {
        "id":  "DA_StatsOnStats",
        "name":  "Stats On Stats",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Now and after every ? rounds, gain ? stat boosting consumables.",
        "img":  "DA_StatsOnStats.png"
    },
    {
        "id":  "DA_DangerousDuet",
        "name":  "Strange Duet",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Allies that start combat isolated in pairs gain ?% Durability and ?% Damage Amp.",
        "img":  "DA_DangerousDuet.png"
    },
    {
        "id":  "DA_SubmitToThePit",
        "name":  "Submit to the Pit",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Your and your opponentâs front 2 rows are The Pit. Allies gain ?% Attack Damage and Ability Power for every second they are in The Pit.",
        "img":  "DA_SubmitToThePit.png"
    },
    {
        "id":  "DA_PandorasBox",
        "name":  "Supercombobulator",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Champions on your board permanently transform into random champions 1 cost tier higher (max 5). Then reforge all of your items, gain a random gold augment, and gain a random completed item.",
        "img":  "DA_PandorasBox.png"
    },
    {
        "id":  "DA_SweetTreats",
        "name":  "Sweet Treats",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain an Artifact anvil. Your team gains ? Health for each item equipped on champions.",
        "img":  "DA_SweetTreats.png"
    },
    {
        "id":  "DA_19_SwiftstrikerCirclet",
        "name":  "Swiftstriker Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a Swiftstriker Emblem, a Recurve Bow, a Bard, and a 2-star Yunara.",
        "img":  "DA_19_SwiftstrikerCirclet.png"
    },
    {
        "id":  "DA_SwordOverflow",
        "name":  "Sword Overflow",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain ? BF Swords. Your BF Swords grant +?% Attack Speed.",
        "img":  "DA_SwordOverflow.png"
    },
    {
        "id":  "DA_Swordsmith",
        "name":  "Swordsmith II",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain ? random completed item that builds from B.F. Sword now and another in ? round.",
        "img":  "DA_Swordsmith.png"
    },
    {
        "id":  "DA_TacticiansKitchen",
        "name":  "Tactician\u0027s Kitchen",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a random Emblem. After ? rounds, gain a Tactician\u0027s Cape.",
        "img":  "DA_TacticiansKitchen.png"
    },
    {
        "id":  "DA_TankApprentice",
        "name":  "Tank Apprentice",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a Giant\u0027s Belt. After ? player combats, gain a Negatron Cloak.",
        "img":  "DA_TankApprentice.png"
    },
    {
        "id":  "DA_TeamBuilding",
        "name":  "Team Building",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain a Lesser Champion Duplicator. Gain another after ? player combats. This item allows you to copy a 3-cost or less champion.",
        "img":  "DA_TeamBuilding.png"
    },
    {
        "id":  "DA_TheDrop",
        "name":  "The Drop",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "After ? seconds of combat, your team heals ?% max Health and enemies take ?% max Health true damage.",
        "img":  "DA_TheDrop.png"
    },
    {
        "id":  "DA_TheDropGold",
        "name":  "The Drop II",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "After ? seconds of combat, your team heals ?% max Health and enemies take ?% max Health true damage.",
        "img":  "DA_TheDropGold.png"
    },
    {
        "id":  "DA_TheGoldenDragon",
        "name":  "The Golden Dragon",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Mogul\u0027s Mail. Champions holding Mogul\u0027s Mail take up +? team slot but gain ? Health and ?% Durability. Mogul\u0027s Mail gives gold as well as combat power. Dragonlands Championship, 2022",
        "img":  "DA_TheGoldenDragon.png"
    },
    {
        "id":  "DA_GoldenEgg",
        "name":  "The Golden Egg",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a golden egg that hatches in ? rounds for a huge amount of loot. Winning player combat speeds up the hatch timer by an extra round.",
        "img":  "DA_GoldenEgg.png"
    },
    {
        "id":  "DA_Heavenscale19_TheImmortalJourney",
        "name":  "The Immortal Journey",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Xayah, a Spear of Shojin and ? gold.",
        "img":  "DA_Heavenscale19_TheImmortalJourney.png"
    },
    {
        "id":  "DA_TheTower",
        "name":  "The Tower",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a giant Training Dummy. Every ? seconds, it zaps the ? nearest enemies dealing ?% max Health true damage.",
        "img":  "DA_TheTower.png"
    },
    {
        "id":  "DA_TheTraitTree",
        "name":  "The Trait Tree",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? random Emblems and ? gold.",
        "img":  "DA_TheTraitTree.png"
    },
    {
        "id":  "DA_TheTraitTreePlus",
        "name":  "The Trait Tree+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? random Emblems, a Reforger, and ? gold.",
        "img":  "DA_TheTraitTreePlus.png"
    },
    {
        "id":  "DA_ThreeStepsAhead",
        "name":  "Three Steps Ahead",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "The next ? times you lose a player combat, gain a 5-cost champion and ? components. Space Gods Tactician\u0027s Crown, 2026",
        "img":  "DA_ThreeStepsAhead.png"
    },
    {
        "id":  "DA_Annie19_HeroAugment",
        "name":  "Tibbers! I Can\u0027t See the Stage",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain an Annie and unlock Tibbers. Your strongest Annie becomes a Magic Caster that leaps onto your strongest Tibbers at the start of combat.",
        "img":  "DA_Annie19_HeroAugment.png"
    },
    {
        "id":  "DA_TimeSkip",
        "name":  "Time Skip",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Disable your Shop for the next ? rounds. Then gain ? XP.",
        "img":  "DA_TimeSkip.png"
    },
    {
        "id":  "DA_TradeSector",
        "name":  "Trade Sector",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Shop reroll every round. Gain ? gold.",
        "img":  "DA_TradeSector.png"
    },
    {
        "id":  "DA_TradeSectorPlus",
        "name":  "Trade Sector+",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain a Shop reroll every round. Gain ? gold.",
        "img":  "DA_TradeSectorPlus.png"
    },
    {
        "id":  "DA_TraitLadder",
        "name":  "Trait Ladder",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a random emblem. After fielding ? non-unique traits in a player combat, gain a reward. Then increase the number of traits needed and the size of the reward.",
        "img":  "DA_TraitLadder.png"
    },
    {
        "id":  "DA_19_TrueDamageCirclet",
        "name":  "True Damage Circlet",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "Gain a True Damage Emblem, a Giant\u0027s Belt, an Ekko, and a Qiyana.",
        "img":  "DA_19_TrueDamageCirclet.png"
    },
    {
        "id":  "DA_TwinGuardians",
        "name":  "Twin Guardians",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "If you have exactly ? allies in your first row, grant them ? Health, ? Armor, and ? Magic Resist.",
        "img":  "DA_TwinGuardians.png"
    },
    {
        "id":  "DA_URF",
        "name":  "U.R.F",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain a Spatula. Spatula and Frying Pan items gain ?% Attack Speed and ? Mana Regen.",
        "img":  "DA_URF.png"
    },
    {
        "id":  "DA_Oceansong19_EconAugment",
        "name":  "Unearthed Treasure",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "After player combat, each unique Beach Pop champion empowered by a Beach Pop instrument has a chance to uncover some loot! Gain a Taric, a Zoe, and a Renekton.",
        "img":  "DA_Oceansong19_EconAugment.png"
    },
    {
        "id":  "DA_UpwardMobility",
        "name":  "Upward Mobility",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Buying XP costs ? less. Gain ? Health and ? Shop rerolls whenever you level up.",
        "img":  "DA_UpwardMobility.png"
    },
    {
        "id":  "DA_UrfsGrabBag",
        "name":  "Urf\u0027s Grab Bag",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "Gain ? Spatula, ? random components, and ? gold.",
        "img":  "DA_UrfsGrabBag.png"
    },
    {
        "id":  "DA_WandOverflow",
        "name":  "Wand Overflow",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain ? Needlessly Large Rods. Your Needlessly Large Rods grant +?% Attack Speed.",
        "img":  "DA_WandOverflow.png"
    },
    {
        "id":  "DA_Warpath",
        "name":  "Warpath",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain a 2-star 2-cost champion. After dealing ? player damage, gain a chest of high cost champions and items.",
        "img":  "DA_Warpath.png"
    },
    {
        "id":  "DA_WeStickTogether",
        "name":  "We Stick Together",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain an Emblem of a random trait and a completed item anvil. Allies with that trait gain ?% Attack Speed. {Augment.Variant.WeStickTogether.Tooltip} {Augment.Variant.WeStickTogether.Trait} Into The Arcane Tactician\u0027s C...",
        "img":  "DA_WeStickTogether.png"
    },
    {
        "id":  "DA_18_WeightTheWorth",
        "name":  "Weight The Worth",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "The first time you 3-star a champion, gain a copy of them each round for the rest of the game. 3-starring the same champion again grants additional copies. Gain a Lesser Champion Duplicator.",
        "img":  "DA_18_WeightTheWorth.png"
    },
    {
        "id":  "DA_WorldTour",
        "name":  "World Tour",
        "tier":  "Gold",
        "category":  "Trait",
        "desc":  "After every ? player combats, gain a completed item anvil.",
        "img":  "DA_WorldTour.png"
    },
    {
        "id":  "DA_WorththeWait",
        "name":  "Worth the Wait",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Gain a random 1-cost champion. Gain another copy of them at the start of each round for the rest of the game.",
        "img":  "DA_WorththeWait.png"
    },
    {
        "id":  "DA_WovenMagic",
        "name":  "Woven Magic",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain a random item component. Every ? Mana spent by your champions, grants an additional component (max: ?/?).",
        "img":  "DA_WovenMagic.png"
    },
    {
        "id":  "DA_YoungAndWildAndFree",
        "name":  "Young and Wild and Free",
        "tier":  "Gold",
        "category":  "Economy",
        "desc":  "You can always move freely on Carousel rounds. Gain ? gold.",
        "img":  "DA_YoungAndWildAndFree.png"
    },
    {
        "id":  "DA_ZekesHeraldAugment",
        "name":  "Zeke\u0027s Herald",
        "tier":  "Gold",
        "category":  "Combat",
        "desc":  "Augment resmi Set 19: Prismatic Tour.",
        "img":  "DA_ZekesHeraldAugment.png"
    },
    {
        "id":  "DA_ZZRotAugment",
        "name":  "Zz\u0027Rot Portal",
        "tier":  "Gold",
        "category":  "Item",
        "desc":  "Gain a Zz\u0027Rot Portal, an item which summons a large Voidspawn.",
        "img":  "DA_ZZRotAugment.png"
    },
    {
        "id":  "DA_19_ArcanistCrown",
        "name":  "Arcanist Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain an Arcanist Emblem, a Jeweled Gauntlet, a Swain, and a Ziggs.",
        "img":  "DA_19_ArcanistCrown.png"
    },
    {
        "id":  "DA_19_OceanSongCrown",
        "name":  "Beach Pop Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Beach Pop Emblem, a Tear Of The Goddess, and a Syndra.",
        "img":  "DA_19_OceanSongCrown.png"
    },
    {
        "id":  "DA_BuriedTreasuresIII",
        "name":  "Buried Treasures III",
        "tier":  "Prismatic",
        "category":  "Item",
        "desc":  "Gain a random item component now and at the start of the next ? rounds.",
        "img":  "DA_BuriedTreasuresIII.png"
    },
    {
        "id":  "DA_CelestialBlessingIII",
        "name":  "Celestial Blessing III",
        "tier":  "Prismatic",
        "category":  "Combat",
        "desc":  "Your team gains ?% Omnivamp. Excess healing is converted to a shield up to ? Health.",
        "img":  "DA_CelestialBlessingIII.png"
    },
    {
        "id":  "DA_CheatCodePrismatic",
        "name":  "Cheat Code III",
        "tier":  "Prismatic",
        "category":  "Combat",
        "desc":  "Now and at the start of each stage, get a new cheat code. The first time you perform that exact sequence of actions, gain a reward.",
        "img":  "DA_CheatCodePrismatic.png"
    },
    {
        "id":  "DA_19_ChoreographerCrown",
        "name":  "Choreographer Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Choreographer Emblem, an Adaptive Helm, and a Syndra.",
        "img":  "DA_19_ChoreographerCrown.png"
    },
    {
        "id":  "DA_19_VirtuososCrown",
        "name":  "Classical Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Classical Emblem, a Gargoyle Stoneplate, and a Nasus.",
        "img":  "DA_19_VirtuososCrown.png"
    },
    {
        "id":  "DA_CursedCrown",
        "name":  "Cursed Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain +? max team size, but you take double player damage when you lose a player combat.",
        "img":  "DA_CursedCrown.png"
    },
    {
        "id":  "DA_19_HeartsteelCrown",
        "name":  "Heartsteel Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Heartsteel Emblem, a Steadfast Heart, a K\u0027Sante, and a Kayn.",
        "img":  "DA_19_HeartsteelCrown.png"
    },
    {
        "id":  "DA_19_HeartsteelPrismaticTour",
        "name":  "Heartsteel Prismatic Tour",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain the Heartsteel Prismatic Quest, ?Â Heartsteel champions, a Lucky Item Chest, and ?Â gold. Have Heartsteel allies deal damage, block damage, and heal health with 7 Heartsteel active!",
        "img":  "DA_19_HeartsteelPrismaticTour.png"
    },
    {
        "id":  "DA_19_HeartsteelPrismaticTourPlus",
        "name":  "Heartsteel Prismatic Tour+",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain the Heartsteel Prismatic Quest, ?Â Heartsteel champions, ?Â components, and ?Â gold. Have Heartsteel allies deal damage, block damage, and heal health with 7 Heartsteel active!",
        "img":  "DA_19_HeartsteelPrismaticTourPlus.png"
    },
    {
        "id":  "DA_19_HitmakerCrown",
        "name":  "Hitmaker Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Hitmaker Emblem, an Infinity Edge, a Senna, and a Lucian.",
        "img":  "DA_19_HitmakerCrown.png"
    },
    {
        "id":  "DA_19_IllBeatsCrown",
        "name":  "Illbeats Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain an Illbeats Emblem, a B.F. Sword, and a Draven.",
        "img":  "DA_19_IllBeatsCrown.png"
    },
    {
        "id":  "DA_19_IonicSparkCrown",
        "name":  "Ionic Spark Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain an Ionic Spark Emblem, a Negatron Cloak, an Elise, and an Annie.",
        "img":  "DA_19_IonicSparkCrown.png"
    },
    {
        "id":  "DA_19_IonicSparkPrismaticTour",
        "name":  "Ionic Spark Prismatic Tour",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain the Ionic Spark Prismatic Quest, ?Â Ionic Spark champions, a Lucky Item Chest, and ?Â gold. With 7 Ionic Spark active, collect album signatures over ? Â rounds, then field ? Â Ionic Spark!",
        "img":  "DA_19_IonicSparkPrismaticTour.png"
    },
    {
        "id":  "DA_19_IonicSparkPrismaticTourPlus",
        "name":  "Ionic Spark Prismatic Tour+",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain the Ionic Spark Prismatic Quest, ?Â Ionic Spark champions, ?Â components, and ?Â gold. With 7 Ionic Spark active, collect album signatures over ? Â rounds, then field ? Â Ionic Spark!",
        "img":  "DA_19_IonicSparkPrismaticTourPlus.png"
    },
    {
        "id":  "DA_19_JazzCrown",
        "name":  "Jazz Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Jazz Emblem, a Spirit Visage, a Galio, and a Lucian.",
        "img":  "DA_19_JazzCrown.png"
    },
    {
        "id":  "DA_19_KDACrown",
        "name":  "K/DA Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a K/DA Emblem, a Needlessly Large Rod, a Neeko, and a Gragas.",
        "img":  "DA_19_KDACrown.png"
    },
    {
        "id":  "DA_19_KDAPrismaticTour",
        "name":  "K/DA Prismatic Tour",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain the K/DA Prismatic Quest, ?Â K/DA champions, ?Â Tiny Duplicators, a Lesser Champion Duplicator, and ?Â gold. Reach ? Â star levels of K/DA champions!",
        "img":  "DA_19_KDAPrismaticTour.png"
    },
    {
        "id":  "DA_19_KDAPrismaticTourPlus",
        "name":  "K/DA Prismatic Tour+",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain the K/DA Prismatic Quest, ?Â K/DA champions, aÂ Lesser Champion Duplicator, and ?Â free rerolls. Reach ? Â star levels of K/DA champions!",
        "img":  "DA_19_KDAPrismaticTourPlus.png"
    },
    {
        "id":  "DA_PandorasItemsIII",
        "name":  "Pandora\u0027s Items III",
        "tier":  "Prismatic",
        "category":  "Item",
        "desc":  "Round start: items on your bench are randomized. Gain ? Radiant item.",
        "img":  "DA_PandorasItemsIII.png"
    },
    {
        "id":  "DA_19_PentakillCrown",
        "name":  "Pentakill Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Pentakill Emblem, a Recurve Bow, and a Gnar.",
        "img":  "DA_19_PentakillCrown.png"
    },
    {
        "id":  "DA_19_PentakillPrismaticTour",
        "name":  "Pentakill Prismatic Tour",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain the Pentakill Prismatic Quest, ?Â Pentakill champions, a Lucky Item Chest, and ?Â gold. With 7 Pentakill active, have the Lightbringer get kills and reach level 10!",
        "img":  "DA_19_PentakillPrismaticTour.png"
    },
    {
        "id":  "DA_19_PentakillPrismaticTourPlus",
        "name":  "Pentakill Prismatic Tour+",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain the Pentakill Prismatic Quest, ?Â Pentakill champions, ?Â components, and ?Â gold. With 7 Pentakill active, have the Lightbringer get kills and reach level 10!",
        "img":  "DA_19_PentakillPrismaticTourPlus.png"
    },
    {
        "id":  "DA_PrismaticDestiny",
        "name":  "Prismatic Destiny",
        "tier":  "Prismatic",
        "category":  "Economy",
        "desc":  "Gain a random Prismatic Augment and ? gold.",
        "img":  "DA_PrismaticDestiny.png"
    },
    {
        "id":  "DA_PrismaticDestinyPlus",
        "name":  "Prismatic Destiny+",
        "tier":  "Prismatic",
        "category":  "Economy",
        "desc":  "Gain a random Prismatic Augment and ? gold.",
        "img":  "DA_PrismaticDestinyPlus.png"
    },
    {
        "id":  "DA_PrismaticTicket",
        "name":  "Prismatic Ticket",
        "tier":  "Prismatic",
        "category":  "Economy",
        "desc":  "Each time your shop is rerolled you have a ?% chance to gain a free reroll.",
        "img":  "DA_PrismaticTicket.png"
    },
    {
        "id":  "DA_19_RenegadeCrown",
        "name":  "Renegade Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Renegade Emblem, a Hand of Justice, and 2 Qiyanas.",
        "img":  "DA_19_RenegadeCrown.png"
    },
    {
        "id":  "DA_19_DemonVisionCrown",
        "name":  "Rock Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Rock Emblem, a Hand Of Justice, and a Camille.",
        "img":  "DA_19_DemonVisionCrown.png"
    },
    {
        "id":  "DA_19_MosherCrown",
        "name":  "Slayer Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Slayer Emblem, a Titan\u0027s Resolve, and a Camille.",
        "img":  "DA_19_MosherCrown.png"
    },
    {
        "id":  "DA_DangerousDuetIII",
        "name":  "Strange Duet III",
        "tier":  "Prismatic",
        "category":  "Combat",
        "desc":  "Allies that start combat isolated in pairs gain ?% Durability and ?% Damage Amp.",
        "img":  "DA_DangerousDuetIII.png"
    },
    {
        "id":  "DA_19_SwiftstrikerCrown",
        "name":  "Swiftstriker Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a Swiftstriker Emblem, a Rabadon\u0027s Deathcap, a Bard, and a Jax.",
        "img":  "DA_19_SwiftstrikerCrown.png"
    },
    {
        "id":  "DA_19_TrueDamageCrown",
        "name":  "True Damage Crown",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain a True Damage Emblem, an Infinity Edge, and a Senna.",
        "img":  "DA_19_TrueDamageCrown.png"
    },
    {
        "id":  "DA_19_TrueDamagePrismaticTour",
        "name":  "True Damage Prismatic Tour",
        "tier":  "Prismatic",
        "category":  "Trait",
        "desc":  "Gain the True Damage Prismatic Quest, ?Â True Damage champions, ?Â components, and ?Â gold. Hit the right sequence of wins and losses with 5 True Damage active!",
        "img":  "DA_19_TrueDamagePrismaticTour.png"
    },
    {
        "id":  "DA_VerticalityIII",
        "name":  "Verticality III",
        "tier":  "Prismatic",
        "category":  "Combat",
        "desc":  "Champions gain ?% Attack Damage, ?% Ability Power, ? Armor, and ? Magic Resist for each ally that shares a trait with them.",
        "img":  "DA_VerticalityIII.png"
    },
    {
        "id":  "DA_BandOfThievesII",
        "name":  "Band of Thieves II",
        "tier":  "Silver",
        "category":  "Item",
        "desc":  "Gain ? Thief\u0027s Gloves. After ? player combats, gain another.",
        "img":  "DA_BandOfThievesII.png"
    },
    {
        "id":  "DA_BeltSmith1",
        "name":  "Beltsmith",
        "tier":  "Silver",
        "category":  "Item",
        "desc":  "Gain ? random completed item that builds from Giant\u0027s Belt.",
        "img":  "DA_BeltSmith1.png"
    },
    {
        "id":  "DA_VIPAccessII",
        "name":  "Blind Box II",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Gain a random Prismatic Augment, but lose ? gold.",
        "img":  "DA_VIPAccessII.png"
    },
    {
        "id":  "DA_CapitalGainsI",
        "name":  "Capital Gains",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Store gold equal to the interest you earn. On ?-?, gain gold equal to ?% of the stored gold. Gain ? gold now.",
        "img":  "DA_CapitalGainsI.png"
    },
    {
        "id":  "DA_CapitalGainsII",
        "name":  "Capital Gains II",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Store gold equal to the interest you earn. On ?-?, gain gold equal to ?% of the stored gold. Gain ? gold now.",
        "img":  "DA_CapitalGainsII.png"
    },
    {
        "id":  "DA_CelestialBlessingI",
        "name":  "Celestial Blessing",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Your team gains ?% Omnivamp. Excess healing is converted to a shield up to ? Health.",
        "img":  "DA_CelestialBlessingI.png"
    },
    {
        "id":  "DA_CelestialBlessingII",
        "name":  "Celestial Blessing II",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Your team gains ?% Omnivamp. Excess healing is converted to a shield up to ? Health.",
        "img":  "DA_CelestialBlessingII.png"
    },
    {
        "id":  "DA_ElectrochargeI",
        "name":  "Electrocharge",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Every ? attacks an ally takes, they deal ?-? (based on current Stage) magic damage to nearby enemies (? second cooldown).",
        "img":  "DA_ElectrochargeI.png"
    },
    {
        "id":  "DA_ElectrochargeII",
        "name":  "Electrocharge II",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Every ? attacks an ally takes, they deal ?-? (based on current Stage) magic damage to nearby enemies (? second cooldown).",
        "img":  "DA_ElectrochargeII.png"
    },
    {
        "id":  "DA_FighterFlightII",
        "name":  "Fighter Flight II",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Your Fighters and Assassins move faster and gain ?% Attack Speed. These bonuses are doubled while below ?% Health.",
        "img":  "DA_FighterFlightII.png"
    },
    {
        "id":  "DA_GlassCannon_Silver",
        "name":  "Glass Cannon",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Allies that start combat in the back row begin combat at ?% Health but gain ?% Damage Amp.",
        "img":  "DA_GlassCannon_Silver.png"
    },
    {
        "id":  "DA_GoodForSomethingI",
        "name":  "Good For Something",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Champions that aren\u0027t holding items have a ?% chance to drop ? gold on death.",
        "img":  "DA_GoodForSomethingI.png"
    },
    {
        "id":  "DA_GroupHugI",
        "name":  "Group Hug",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Combat start: Allies grant other adjacent allies ? Armor and Magic Resist. This effect stacks.",
        "img":  "DA_GroupHugI.png"
    },
    {
        "id":  "DA_GroupHugII",
        "name":  "Group Hug II",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Combat start: Allies grant other adjacent allies ? Armor and Magic Resist. This effect stacks.",
        "img":  "DA_GroupHugII.png"
    },
    {
        "id":  "DA_HealingOrbsI",
        "name":  "Healing Orbs",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "When an enemy dies, a nearby ally is healed for ? Health.",
        "img":  "DA_HealingOrbsI.png"
    },
    {
        "id":  "DA_HealingOrbsII",
        "name":  "Healing Orbs II",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "When an enemy dies, a nearby ally is healed for ? Health.",
        "img":  "DA_HealingOrbsII.png"
    },
    {
        "id":  "DA_InvestmentStrategyI",
        "name":  "Investment Strategy",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Your champions gain ? permanent max health per interest you earn. Gain ? gold now.",
        "img":  "DA_InvestmentStrategyI.png"
    },
    {
        "id":  "DA_JeweledLotus_I",
        "name":  "Jeweled Lotus",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Your team gains ?% Critical Strike Chance and Precision. Precision: Ability damage can critically strike. Additional Precision grants 10% Critical Strike Damage.",
        "img":  "DA_JeweledLotus_I.png"
    },
    {
        "id":  "DA_JeweledLotus_II",
        "name":  "Jeweled Lotus II",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Your team gains ?% Critical Strike Chance, ?% Critical Strike Damage, and Precision . Precision: Ability damage can critically strike. Additional Precision grants 10% Critical Strike Damage.",
        "img":  "DA_JeweledLotus_II.png"
    },
    {
        "id":  "DA_MakeshiftArmorI",
        "name":  "Makeshift Armor",
        "tier":  "Silver",
        "category":  "Item",
        "desc":  "Champions without items equipped gain ? Armor and Magic Resist.",
        "img":  "DA_MakeshiftArmorI.png"
    },
    {
        "id":  "DA_MakeshiftArmorII",
        "name":  "Makeshift Armor II",
        "tier":  "Silver",
        "category":  "Item",
        "desc":  "Champions without items equipped gain ? Armor and Magic Resist.",
        "img":  "DA_MakeshiftArmorII.png"
    },
    {
        "id":  "DA_PandorasItemsI",
        "name":  "Pandora\u0027s Items",
        "tier":  "Silver",
        "category":  "Item",
        "desc":  "Round start: items on your bench are randomized. Gain ? random component.",
        "img":  "DA_PandorasItemsI.png"
    },
    {
        "id":  "DA_ReunionShowI",
        "name":  "Reunion Show",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Gain ? gold of champions that all share a trait.",
        "img":  "DA_ReunionShowI.png"
    },
    {
        "id":  "DA_ReunionShowII",
        "name":  "Reunion Show II",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Gain ? gold of champions that all share a trait.",
        "img":  "DA_ReunionShowII.png"
    },
    {
        "id":  "DA_SilverDestiny",
        "name":  "Silver Destiny",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Gain a random Silver Augment and ? gold.",
        "img":  "DA_SilverDestiny.png"
    },
    {
        "id":  "DA_SilverDestinyPlus",
        "name":  "Silver Destiny+",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Gain a random Silver Augment and ? gold.",
        "img":  "DA_SilverDestinyPlus.png"
    },
    {
        "id":  "DA_SilverDestinyPlusPlus",
        "name":  "Silver Destiny++",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Gain a random Silver Augment and ? gold.",
        "img":  "DA_SilverDestinyPlusPlus.png"
    },
    {
        "id":  "DA_SilverSpoon",
        "name":  "Silver Spoon",
        "tier":  "Silver",
        "category":  "Economy",
        "desc":  "Gain ? XP.",
        "img":  "DA_SilverSpoon.png"
    },
    {
        "id":  "DA_StaffSmith1",
        "name":  "Staffsmith",
        "tier":  "Silver",
        "category":  "Item",
        "desc":  "Gain ? random completed item that builds from Needlessly Large Rod.",
        "img":  "DA_StaffSmith1.png"
    },
    {
        "id":  "DA_StatsOnStatsII",
        "name":  "Stats On Stats II",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Now and after every ? rounds, gain ? stat boosting consumables.",
        "img":  "DA_StatsOnStatsII.png"
    },
    {
        "id":  "DA_DangerousDuetII",
        "name":  "Strange Duet II",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Allies that start combat isolated in pairs gain ?% Durability and ?% Damage Amp.",
        "img":  "DA_DangerousDuetII.png"
    },
    {
        "id":  "DA_SwordSmith1",
        "name":  "Swordsmith",
        "tier":  "Silver",
        "category":  "Item",
        "desc":  "Gain ? random completed item that builds from B.F. Sword.",
        "img":  "DA_SwordSmith1.png"
    },
    {
        "id":  "DA_TonsOfStatsII",
        "name":  "TONS of Stats!",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Your team gains ? Health, ?% Attack Damage, ?% Ability Power, ? Armor, ? Magic Resist, ?% Attack Speed, and ? Mana.",
        "img":  "DA_TonsOfStatsII.png"
    },
    {
        "id":  "DA_TonsOfStatsI",
        "name":  "Tons of Stats!",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Your team gains ? Health, ?% Attack Damage, ?% Ability Power, ? Armor, ? Magic Resist, ?% Attack Speed, and ? Mana.",
        "img":  "DA_TonsOfStatsI.png"
    },
    {
        "id":  "DA_VerticalityI",
        "name":  "Verticality",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Champions gain ?% Attack Damage, ?% Ability Power, ? Armor, and ? Magic Resist for each ally that shares a trait with them.",
        "img":  "DA_VerticalityI.png"
    },
    {
        "id":  "DA_VerticalityII",
        "name":  "Verticality II",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Champions gain ?% Attack Damage, ?% Ability Power, ? Armor, and ? Magic Resist for each ally that shares a trait with them.",
        "img":  "DA_VerticalityII.png"
    },
    {
        "id":  "DA_WorththeWaitII",
        "name":  "Worth the Wait II",
        "tier":  "Silver",
        "category":  "Combat",
        "desc":  "Gain 2 copies of a random 2-cost champion. Gain another copy of them at the start of each round for the rest of the game.",
        "img":  "DA_WorththeWaitII.png"
    }
];
