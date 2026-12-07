
/*
 * =========================================
 * BloodyLP
 *
 * Project:
 * BloodyLP Website
 *
 * File:
 * components/live/data/esport/playerStats.ts
 *
 * Description:
 * Aktueller Spielerkader und Statistiken
 * =========================================
 */

export type PlayerPosition =
    | "goalie"
    | "defense"
    | "forward";


/* =========================================
 * FELDSPIELER-STATS
 * ========================================= */

export type SkaterStats = {
    games: number;
    goals: number;
    assists: number;
    points: number;
    plusMinus: number;
    pim: number;
    powerplayGoals: number;
    shorthandedGoals: number;
    gameWinningGoals: number;
    shots: number;
    shootingPercentage: number;
    hits: number;
    faceoffWinPercentage: number;
};


/* =========================================
 * GOALIE-STATS
 * ========================================= */

export type GoalieStats = {
    games: number;
    wins: number;
    losses: number;
    overtimeLosses: number;
    saves: number;
    goalsAgainst: number;
    savePercentage: number;
    goalsAgainstAverage: number;
    shutouts: number;
};


/* =========================================
 * SPIELERTYPEN
 * ========================================= */

type BasePlayer = {
    number: number;
    gamerTag: string;
    name: string;
    image: string;
};

export type SkaterPlayer = BasePlayer & {
    position: "defense" | "forward";
    stats: SkaterStats;
};

export type GoaliePlayer = BasePlayer & {
    position: "goalie";
    stats: GoalieStats;
};

export type PlayerStat =
    | SkaterPlayer
    | GoaliePlayer;


/* =========================================
 * LEERE STATISTIKEN
 * ========================================= */

const emptySkaterStats: SkaterStats = {
    games: 0,
    goals: 0,
    assists: 0,
    points: 0,
    plusMinus: 0,
    pim: 0,
    powerplayGoals: 0,
    shorthandedGoals: 0,
    gameWinningGoals: 0,
    shots: 0,
    shootingPercentage: 0,
    hits: 0,
    faceoffWinPercentage: 0,
};

const emptyGoalieStats: GoalieStats = {
    games: 0,
    wins: 0,
    losses: 0,
    overtimeLosses: 0,
    saves: 0,
    goalsAgainst: 0,
    savePercentage: 0,
    goalsAgainstAverage: 0,
    shutouts: 0,
};


/* =========================================
 * GOALIES
 * ========================================= */

export const goalieStats: GoaliePlayer[] = [
    {
        number: 26,
        gamerTag: "Houddel_26",
        name: "M. Houdelet",
        position: "goalie",
        image: "/images/esport/players/houddel_26.png",
        stats: { ...emptyGoalieStats },
    },
    {
        number: 39,
        gamerTag: "MEAZZA1704",
        name: "D. Otten",
        position: "goalie",
        image: "/images/esport/players/meazza17042.png",
        stats: { ...emptyGoalieStats },
    },
    {
        number: 67,
        gamerTag: "DBerni99999",
        name: "B. Angenendt",
        position: "goalie",
        image: "/images/esport/players/DBerni99999.png",
        stats: { ...emptyGoalieStats },
    },
];


/* =========================================
 * VERTEIDIGER
 * ========================================= */

export const defenseStats: SkaterPlayer[] = [
    {
        number: 5,
        gamerTag: "Alex96rizz",
        name: "A. Rindå",
        position: "defense",
        image: "/images/esport/players/FellyKnight.png",
        stats: { ...emptySkaterStats },
    },
    {
        number: 9,
        gamerTag: "PantherOnSkates",
        name: "L. Fedra",
        position: "defense",
        image: "/images/esport/players/PantherOnSkates.png",
        stats: { ...emptySkaterStats },
    },
    {
        number: 17,
        gamerTag: "Pasq86uale",
        name: "P. Schultz",
        position: "defense",
        image: "/images/esport/players/Pasq86ualePS.png",
        stats: { ...emptySkaterStats },
    },
    {
        number: 97,
        gamerTag: "Official_Fungus",
        name: "N. Kempe",
        position: "defense",
        image: "/images/esport/players/kempe.png",
        stats: { ...emptySkaterStats },
    },
];


/* =========================================
 * STÜRMER
 * ========================================= */

export const forwardStats: SkaterPlayer[] = [
    {
        number: 71,
        gamerTag: "Akin_Penta",
        name: "A. Isik",
        position: "forward",
        image: "/images/esport/players/akin_penta.png",
        stats: { ...emptySkaterStats },
    },
    {
        number: 91,
        gamerTag: "TooEzXx",
        name: "L. Hansen",
        position: "forward",
        image: "/images/esport/players/TooEzXx.png",
        stats: { ...emptySkaterStats },
    },
    {
        number: 97,
        gamerTag: "GPT_DirtyDangler",
        name: "L. Knoll",
        position: "forward",
        image: "/images/esport/players/GPT_DirtyDangler.png",
        stats: { ...emptySkaterStats },
    },
];


/* =========================================
 * ALLE SPIELER – REGULAR SEASON
 * ========================================= */

export const playerStats: PlayerStat[] = [
    ...goalieStats,
    ...defenseStats,
    ...forwardStats,
];


/* =========================================
 * PLAYOFFS – GOALIES
 * ========================================= */

export const playoffGoalieStats: GoaliePlayer[] =
    goalieStats.map((player) => ({
        ...player,
        stats: { ...emptyGoalieStats },
    }));


/* =========================================
 * PLAYOFFS – FELDSPIELER
 * ========================================= */

export const playoffSkaterStats: SkaterPlayer[] = [
    ...defenseStats,
    ...forwardStats,
].map((player) => ({
    ...player,
    stats: { ...emptySkaterStats },
}));


/* =========================================
 * PLAYOFFS – ALLE SPIELER
 * ========================================= */

export const playoffPlayerStats: PlayerStat[] = [
    ...playoffGoalieStats,
    ...playoffSkaterStats,
];
