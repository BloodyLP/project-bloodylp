/*
 * ============================================
 * BloodyLP
 *
 * Project:
 * BloodyLP Website
 *
 * File:
 * components/live/data/esport/deg-roster.ts
 *
 * Description:
 * Spielerdaten des aktuellen DEG eSports Kaders.
 *
 * ECL 27 – Winter Season – PRO
 * ============================================
 */

export type DegPlayer = {
  number: number;
  gamerTag: string;
  name: string;
  nationality: string;
  flag: string;
  image?: string;

  position:
    | "goalie"
    | "defense"
    | "forward";

  sportsgamerUrl: string;
};

/* ============================================
 * GOALIES
 * ============================================ */

export const degGoalies: DegPlayer[] = [
  {
    number: 26,
    gamerTag: "Houddel_26",
    name: "M. Houdelet",
    nationality: "/images/esport/flags/de.png",
    flag: "/images/esport/flags/de.png",
    image: "/images/esport/players/houddel_262.png",
    position: "goalie",
    sportsgamerUrl: "https://sportsgamer.gg/players/477",
  },
  {
    number: 39,
    gamerTag: "MEAZZA1704",
    name: "D. Otten",
    nationality: "/images/esport/flags/de.png",
    flag: "/images/esport/flags/de.png",
    image: "/images/esport/players/meazza17042.png",
    position: "goalie",
    sportsgamerUrl: "https://sportsgamer.gg/players/5944",
  },
  {
    number: 67,
    gamerTag: "DBerni99999",
    name: "B. Angenendt",
    nationality: "/images/esport/flags/de.png",
    flag: "/images/esport/flags/de.png",
    image: "/images/esport/players/DBerni99999.png",
    position: "goalie",
    sportsgamerUrl: "https://sportsgamer.gg/players/5946",
  },
];

/* ============================================
 * DEFENSEMEN
 * ============================================ */

export const degDefensemen: DegPlayer[] = [
  {
    number: 5,
    gamerTag: "Alex96rizz",
    name: "A. Rindå",
    nationality: "/images/esport/flags/swe.png",
    flag: "/images/esport/flags/swe.png",
    image: "/images/esport/players/FellyKnight.png",
    position: "defense",
    sportsgamerUrl: "https://sportsgamer.gg/players/4835",
  },
  {
    number: 9,
    gamerTag: "PantherOnSkates",
    name: "L. Fedra",
    nationality: "/images/esport/flags/de.png",
    flag: "/images/esport/flags/de.png",
    image: "/images/esport/players/PantherOnSkates.png",
    position: "defense",
    sportsgamerUrl: "https://sportsgamer.gg/players/5995",
  },
  {
    number: 17,
    gamerTag: "Pasq86uale",
    name: "P. Schultz",
    nationality: "/images/esport/flags/de.png",
    flag: "/images/esport/flags/de.png",
    image: "/images/esport/players/Pasq86ualePS2.png",
    position: "defense",
    sportsgamerUrl: "https://sportsgamer.gg/players/15266",
  },
  {
    number: 97,
    gamerTag: "Official_Fungus",
    name: "N. Kempe",
    nationality: "/images/esport/flags/de.png",
    flag: "/images/esport/flags/de.png",
    image: "/images/esport/players/original-fungus.png",
    position: "defense",
    sportsgamerUrl: "https://sportsgamer.gg/players/8930",
  },
];

/* ============================================
 * FORWARDS
 * ============================================ */

export const degForwards: DegPlayer[] = [
  {
    number: 71,
    gamerTag: "Akin_Penta",
    name: "A. Isik",
    nationality: "/images/esport/flags/de.png",
    flag: "/images/esport/flags/de.png",
    image: "/images/esport/players/akin_penta.png",
    position: "forward",
    sportsgamerUrl: "https://sportsgamer.gg/players/607",
  },
  {
    number: 91,
    gamerTag: "TooEzXx",
    name: "L. Hansen",
    nationality: "/images/esport/flags/de.png",
    flag: "/images/esport/flags/de.png",
    image: "/images/esport/players/TooEzXx2.png",
    position: "forward",
    sportsgamerUrl: "https://sportsgamer.gg/players/10333",
  },
  {
    number: 97,
    gamerTag: "GPT_DirtyDangIer",
    name: "L. Knoll",
    nationality: "/images/esport/flags/de.png",
    flag: "/images/esport/flags/de.png",
    image: "/images/esport/players/placeholder.png",
    position: "forward",
    sportsgamerUrl: "https://sportsgamer.gg/players/9133",
  },
];