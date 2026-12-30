export interface TraitBreakpoint {
  minUnits: number;
  style: number; // 1=bronze, 3=silver, 4=gold, 5=prismatic, 6=unique
}

export interface RiotTrait {
  id: string;
  name: string;
  img: string;
  breakpoints: TraitBreakpoint[];
}

export const RIOT_TRAITS: RiotTrait[] = [
    {
        "id":  "DA_MissFortune19_UniqueTrait",
        "name":  "8-Bit",
        "img":  "DA_MissFortune19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Arcanist19",
        "name":  "Arcanist",
        "img":  "DA_Arcanist19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  6,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_OceanSong19",
        "name":  "Beach Pop",
        "img":  "DA_OceanSong19.png",
        "breakpoints":  [
                            {
                                "minUnits":  0,
                                "style":  1
                            }
                        ]
    },
    {
        "id":  "DA_Rell19_UniqueTrait",
        "name":  "Beat Master",
        "img":  "DA_Rell19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Bodyguard19",
        "name":  "Bodyguard",
        "img":  "DA_Bodyguard19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  6,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Rakan19_UniqueTrait",
        "name":  "Boy Band",
        "img":  "DA_Rakan19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Choreographer19",
        "name":  "Choreographer",
        "img":  "DA_Choreographer19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  3
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  5,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Virtuosos19",
        "name":  "Classical",
        "img":  "DA_Virtuosos19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  6,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Collab19",
        "name":  "Collab",
        "img":  "DA_Collab19.png",
        "breakpoints":  [
                            {
                                "minUnits":  3,
                                "style":  1
                            },
                            {
                                "minUnits":  5,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Malzahar19_UniqueTrait",
        "name":  "Composer",
        "img":  "DA_Malzahar19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Alistar19_UniqueTrait",
        "name":  "Country",
        "img":  "DA_Alistar19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Nunu19_UniqueTrait",
        "name":  "Disco",
        "img":  "DA_Nunu19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_EDM19",
        "name":  "EDM",
        "img":  "DA_EDM19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Amumu19_UniqueTrait",
        "name":  "Emo",
        "img":  "DA_Amumu19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Encore19",
        "name":  "Encore",
        "img":  "DA_Encore19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  4,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Akali_TrueDamage19_UniqueTrait",
        "name":  "Freestyle",
        "img":  "DA_Akali_TrueDamage19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Frontman19",
        "name":  "Frontman",
        "img":  "DA_Frontman19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  6,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Zeri19_UniqueTrait",
        "name":  "Goth",
        "img":  "DA_Zeri19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Heavenscale19",
        "name":  "Gu Feng",
        "img":  "DA_Heavenscale19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  3
                            },
                            {
                                "minUnits":  4,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Heartsteel19",
        "name":  "Heartsteel",
        "img":  "DA_Heartsteel19.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  3
                            },
                            {
                                "minUnits":  5,
                                "style":  3
                            },
                            {
                                "minUnits":  7,
                                "style":  6
                            },
                            {
                                "minUnits":  7,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Hitmaker19",
        "name":  "Hitmaker",
        "img":  "DA_Hitmaker19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  4,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Teemo19_UniqueTrait",
        "name":  "Hype Man",
        "img":  "DA_Teemo19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_GlitterBomb19",
        "name":  "Hyperpop",
        "img":  "DA_GlitterBomb19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  3
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  5,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Illbeats19",
        "name":  "Illbeats",
        "img":  "DA_Illbeats19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  3
                            },
                            {
                                "minUnits":  4,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Seraphine19_IndieTrait",
        "name":  "Indie",
        "img":  "DA_Seraphine19_IndieTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_IonicSpark19",
        "name":  "Ionic Spark",
        "img":  "DA_IonicSpark19.png",
        "breakpoints":  [
                            {
                                "minUnits":  3,
                                "style":  1
                            },
                            {
                                "minUnits":  5,
                                "style":  3
                            },
                            {
                                "minUnits":  7,
                                "style":  5
                            },
                            {
                                "minUnits":  10,
                                "style":  6
                            }
                        ]
    },
    {
        "id":  "DA_Jazz19",
        "name":  "Jazz",
        "img":  "DA_Jazz19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  3
                            },
                            {
                                "minUnits":  4,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Juggernaut19",
        "name":  "Juggernaut",
        "img":  "DA_Juggernaut19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  6,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_KDA19",
        "name":  "K/DA",
        "img":  "DA_KDA19.png",
        "breakpoints":  [
                            {
                                "minUnits":  3,
                                "style":  1
                            },
                            {
                                "minUnits":  5,
                                "style":  3
                            },
                            {
                                "minUnits":  7,
                                "style":  3
                            },
                            {
                                "minUnits":  10,
                                "style":  3
                            },
                            {
                                "minUnits":  13,
                                "style":  3
                            },
                            {
                                "minUnits":  15,
                                "style":  5
                            },
                            {
                                "minUnits":  21,
                                "style":  6
                            }
                        ]
    },
    {
        "id":  "DA_Manager19",
        "name":  "Manager",
        "img":  "DA_Manager19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  5
                            },
                            {
                                "minUnits":  4,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Nidalee19_UniqueTrait",
        "name":  "Mariachi",
        "img":  "DA_Nidalee19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Gwen19_UniqueTrait",
        "name":  "Melodic Heart",
        "img":  "DA_Gwen19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_MysticInstrument19",
        "name":  "Mystical Instrument",
        "img":  "DA_MysticInstrument19.png",
        "breakpoints":  [
                            {
                                "minUnits":  0,
                                "style":  1
                            }
                        ]
    },
    {
        "id":  "DA_BaronNashor19_UniqueTrait",
        "name":  "One Monster Band",
        "img":  "DA_BaronNashor19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Pentakill19",
        "name":  "Pentakill",
        "img":  "DA_Pentakill19.png",
        "breakpoints":  [
                            {
                                "minUnits":  3,
                                "style":  1
                            },
                            {
                                "minUnits":  5,
                                "style":  3
                            },
                            {
                                "minUnits":  7,
                                "style":  6
                            },
                            {
                                "minUnits":  7,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Prodigy19",
        "name":  "Prodigy",
        "img":  "DA_Prodigy19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  3
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  5,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Sona19_UniqueTrait",
        "name":  "Producer",
        "img":  "DA_Sona19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_RnB19",
        "name":  "R\u0026B",
        "img":  "DA_RnB19.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  1
                            },
                            {
                                "minUnits":  2,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_DrMundo19_UniqueTrait",
        "name":  "Record Mogul",
        "img":  "DA_DrMundo19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Renegade19",
        "name":  "Renegade",
        "img":  "DA_Renegade19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  3
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  5,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Seraphine19_RisingStarTrait",
        "name":  "Rising Star",
        "img":  "DA_Seraphine19_RisingStarTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_DemonVision19",
        "name":  "Rock",
        "img":  "DA_DemonVision19.png",
        "breakpoints":  [
                            {
                                "minUnits":  3,
                                "style":  1
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  5,
                                "style":  3
                            },
                            {
                                "minUnits":  7,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Mosher19",
        "name":  "Slayer",
        "img":  "DA_Mosher19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  6,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Seraphine19_SuperstarTrait",
        "name":  "Superstar",
        "img":  "DA_Seraphine19_SuperstarTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Swiftstriker19",
        "name":  "Swiftstriker",
        "img":  "DA_Swiftstriker19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  3
                            },
                            {
                                "minUnits":  4,
                                "style":  3
                            },
                            {
                                "minUnits":  5,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_Garen19_UniqueTrait",
        "name":  "Synthwave",
        "img":  "DA_Garen19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_TwistedFate19_UniqueTrait",
        "name":  "Tango",
        "img":  "DA_TwistedFate19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    },
    {
        "id":  "DA_Trickshot19",
        "name":  "Trickshot",
        "img":  "DA_Trickshot19.png",
        "breakpoints":  [
                            {
                                "minUnits":  2,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  3
                            },
                            {
                                "minUnits":  4,
                                "style":  5
                            }
                        ]
    },
    {
        "id":  "DA_TrueDamage19",
        "name":  "True Damage",
        "img":  "DA_TrueDamage19.png",
        "breakpoints":  [
                            {
                                "minUnits":  3,
                                "style":  1
                            },
                            {
                                "minUnits":  3,
                                "style":  1
                            },
                            {
                                "minUnits":  5,
                                "style":  6
                            },
                            {
                                "minUnits":  5,
                                "style":  5
                            },
                            {
                                "minUnits":  5,
                                "style":  5
                            },
                            {
                                "minUnits":  5,
                                "style":  6
                            }
                        ]
    },
    {
        "id":  "DA_Janna19_UniqueTrait",
        "name":  "Windblessed",
        "img":  "DA_Janna19_UniqueTrait.png",
        "breakpoints":  [
                            {
                                "minUnits":  1,
                                "style":  4
                            }
                        ]
    }
];
