
/*
 * ============================================
 * BloodyLP
 *
 * Project: BloodyLP Website
 *
 * File: components/live/data/esport/
 *       deg-standings.ts
 *
 * Description:
 * DEG eSports – ECL 27 Winter Season PRO
 * ============================================
 */

export type DegStandingsLeague = {
    name: string;
    logo: string;
    group: string;
    season: string;
};

export const degStandingsLeague: DegStandingsLeague = {
    name: "ECL 27",
    logo: "/images/esport/logos/eclpro.png",
    group: "PRO",
    season: "WINTER SEASON",
};


export type DegStanding = {
    position: number;
    team: string;
    logo: string;
    players: number;

    gamesPlayed: number;
    wins: number;
    overtimeWins: number;
    overtimeLosses: number;
    losses: number;

    goalsFor: number;
    goalsAgainst: number;
    points: number;

    powerplayPercentage?: number | null;
    penaltyKillPercentage?: number | null;
    pim: number;
    shots: number;
    faceoffPercentage?: number | null;
    hits: number;
    last10: string;

    isDeg?: boolean;
};


const createTeam = (
    position: number,
    team: string,
    logo: string,
    isDeg = false
): DegStanding => ({
    position,
    team,
    logo,
    players: 0,

    gamesPlayed: 0,
    wins: 0,
    overtimeWins: 0,
    overtimeLosses: 0,
    losses: 0,

    goalsFor: 0,
    goalsAgainst: 0,
    points: 0,

    powerplayPercentage: null,
    penaltyKillPercentage: null,
    pim: 0,
    shots: 0,
    faceoffPercentage: null,
    hits: 0,
    last10: "",

    ...(isDeg ? { isDeg: true } : {}),
});


const logoPath = "/images/esport/ecl27-winter/";


export const degStandings: DegStanding[] = [

    createTeam(
        1,
        "Refuse Too Lose",
        `${logoPath}refuse-too-lose.png`
    ),

    createTeam(
        2,
        "Bladerunners HC",
        `${logoPath}bladerunners-hc.png`
    ),

    createTeam(
        3,
        "VALOR",
        `${logoPath}valor.png`
    ),

    createTeam(
        4,
        "HC Kasapallo",
        `${logoPath}hc-kasapallo.png`
    ),

    createTeam(
        5,
        "DEG eSports",
        `${logoPath}deg-esports.png`,
        true
    ),

    createTeam(
        6,
        "Almost Famous",
        `${logoPath}almost-famous.png`
    ),

    createTeam(
        7,
        "Traitors",
        `${logoPath}traitors.png`
    ),

    createTeam(
        8,
        "Wida",
        `${logoPath}wida.png`
    ),

    createTeam(
        9,
        "Deadly Phantoms",
        `${logoPath}deadly-phantoms.png`
    ),

    createTeam(
        10,
        "PENTA",
        `${logoPath}penta.png`
    ),

    createTeam(
        11,
        "Cityboys",
        `${logoPath}cityboys.png`
    ),

    createTeam(
        12,
        "HK Poprad Esports",
        `${logoPath}hk-poprad-esports.png`
    ),

    createTeam(
        13,
        "Turun Gasellit",
        `${logoPath}turun-gasellit.png`
    ),

    createTeam(
        14,
        "Unique",
        `${logoPath}unique.png`
    ),

    createTeam(
        15,
        "Mystery HC",
        `${logoPath}mystery-hc.png`
    ),

    createTeam(
        16,
        "Puck Over Glass",
        `${logoPath}puck-over-glass.png`
    ),

];
