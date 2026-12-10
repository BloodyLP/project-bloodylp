
/**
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
 * Group B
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
    stats: Partial<DegStanding> = {},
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
    last10: "0-0-0",

    ...stats,

    ...(isDeg ? { isDeg: true } : {}),
});

const logoPath = "/images/esport/ecl27-winter/";

export const degStandings: DegStanding[] = [

    // 1. Mystery HC
    createTeam(
        1,
        "Mystery HC",
        `${logoPath}mystery-hc2.png`,
        {
            gamesPlayed: 4,
            wins: 3,
            losses: 1,
            goalsFor: 16,
            goalsAgainst: 5,
            points: 9,
            powerplayPercentage: null,
            penaltyKillPercentage: 83.33,
            pim: 12,
            shots: 73,
            faceoffPercentage: 45.36,
            hits: 35,
            last10: "3-1-0",
        }
    ),

    // 2. Deadly Phantoms
    createTeam(
        2,
        "Deadly Phantoms",
        `${logoPath}deadly-phantoms.png`,
        {
            gamesPlayed: 4,
            wins: 2,
            overtimeWins: 0,
            overtimeLosses: 1,
            losses: 1,
            goalsFor: 10,
            goalsAgainst: 12,
            points: 7,
            powerplayPercentage: 33.33,
            penaltyKillPercentage: 83.33,
            pim: 12,
            shots: 38,
            faceoffPercentage: 50,
            hits: 29,
            last10: "2-1-1",
        }
    ),

    // 3. VALOR
    createTeam(
        3,
        "VALOR",
        `${logoPath}valor.png`,
        {
            gamesPlayed: 2,
            wins: 2,
            goalsFor: 9,
            goalsAgainst: 4,
            points: 6,
            powerplayPercentage: 50,
            penaltyKillPercentage: null,
            pim: 0,
            shots: 19,
            faceoffPercentage: 54.55,
            hits: 8,
            last10: "2-0-0",
        }
    ),

    // 4. Bladerunners HC
    createTeam(
        4,
        "Bladerunners HC",
        `${logoPath}bladerunners-hc.png`,
        {
            gamesPlayed: 2,
            wins: 2,
            goalsFor: 9,
            goalsAgainst: 6,
            points: 6,
            powerplayPercentage: 66.67,
            penaltyKillPercentage: 100,
            pim: 8,
            shots: 27,
            faceoffPercentage: 45.28,
            hits: 15,
            last10: "2-0-0",
        }
    ),

    // 5. PENTA
    createTeam(
        5,
        "PENTA",
        `${logoPath}penta.png`,
        {
            gamesPlayed: 2,
            wins: 2,
            goalsFor: 11,
            goalsAgainst: 9,
            points: 6,
            powerplayPercentage: 40,
            penaltyKillPercentage: null,
            pim: 0,
            shots: 26,
            faceoffPercentage: 52.17,
            hits: 17,
            last10: "2-0-0",
        }
    ),

    // 6. HK Poprad Esports
    createTeam(
        6,
        "HK Poprad Esports",
        `${logoPath}hk-poprad-esports.png`,
        {
            gamesPlayed: 4,
            wins: 2,
            losses: 2,
            goalsFor: 18,
            goalsAgainst: 17,
            points: 6,
            powerplayPercentage: 33.33,
            penaltyKillPercentage: 100,
            pim: 6,
            shots: 66,
            faceoffPercentage: 66.99,
            hits: 25,
            last10: "2-2-0",
        }
    ),

    // 7. Wida
    createTeam(
        7,
        "Wida",
        `${logoPath}wida.png`,
        {
            gamesPlayed: 4,
            wins: 1,
            overtimeWins: 1,
            losses: 2,
            goalsFor: 12,
            goalsAgainst: 11,
            points: 5,
            powerplayPercentage: 28.57,
            penaltyKillPercentage: 66.67,
            pim: 6,
            shots: 54,
            faceoffPercentage: 52.13,
            hits: 13,
            last10: "2-2-0",
        }
    ),

    // 8. Almost Famous
    createTeam(
        8,
        "Almost Famous",
        `${logoPath}almost-famous.png`,
        {
            gamesPlayed: 2,
            wins: 1,
            losses: 1,
            goalsFor: 6,
            goalsAgainst: 7,
            points: 3,
            powerplayPercentage: null,
            penaltyKillPercentage: 50,
            pim: 4,
            shots: 29,
            faceoffPercentage: 54.55,
            hits: 13,
            last10: "1-1-0",
        }
    ),

    // 9. Unique
    createTeam(
        9,
        "Unique",
        `${logoPath}unique.png`,
        {
            gamesPlayed: 4,
            wins: 1,
            losses: 3,
            goalsFor: 11,
            goalsAgainst: 14,
            points: 3,
            powerplayPercentage: null,
            penaltyKillPercentage: 66.67,
            pim: 6,
            shots: 47,
            faceoffPercentage: 42.68,
            hits: 40,
            last10: "1-3-0",
        }
    ),

    // 10. HC Kasapallo
    createTeam(
        10,
        "HC Kasapallo",
        `${logoPath}hc-kasapallo.png`,
        {
            gamesPlayed: 2,
            wins: 1,
            losses: 1,
            goalsFor: 11,
            goalsAgainst: 15,
            points: 3,
            powerplayPercentage: null,
            penaltyKillPercentage: 75,
            pim: 8,
            shots: 26,
            faceoffPercentage: 30.19,
            hits: 26,
            last10: "1-1-0",
        }
    ),

    // 11. Refuse Too Lose
    createTeam(
        11,
        "Refuse Too Lose",
        `${logoPath}refuse-too-lose.png`
    ),

    // 12. Cityboys
    createTeam(
        12,
        "Cityboys",
        `${logoPath}cityboys.png`
    ),

    // 13. Puck Over Glass
    createTeam(
        13,
        "Puck Over Glass",
        `${logoPath}puck-over-glass.png`
    ),

    // 14. Traitors
    createTeam(
        14,
        "Traitors",
        `${logoPath}traitors.png`,
        {
            gamesPlayed: 2,
            wins: 0,
            losses: 2,
            goalsFor: 9,
            goalsAgainst: 11,
            points: 0,
            powerplayPercentage: null,
            penaltyKillPercentage: 60,
            pim: 10,
            shots: 28,
            faceoffPercentage: 47.83,
            hits: 9,
            last10: "0-2-0",
        }
    ),

    // 15. DEG eSports
    createTeam(
        15,
        "DEG eSports",
        `${logoPath}deg-esports.png`,
        {
            gamesPlayed: 2,
            wins: 0,
            overtimeWins: 0,
            overtimeLosses: 0,
            losses: 2,
            goalsFor: 6,
            goalsAgainst: 9,
            points: 0,
            powerplayPercentage: null,
            penaltyKillPercentage: 33.33,
            pim: 6,
            shots: 26,
            faceoffPercentage: 54.72,
            hits: 8,
            last10: "0-2-0",
        },
        true
    ),

    // 16. Turun Gasellit
    createTeam(
        16,
        "Turun Gasellit",
        `${logoPath}turun-gasellit.png`,
        {
            gamesPlayed: 2,
            wins: 0,
            losses: 2,
            goalsFor: 2,
            goalsAgainst: 10,
            points: 0,
            powerplayPercentage: null,
            penaltyKillPercentage: 100,
            pim: 6,
            shots: 16,
            faceoffPercentage: 44.68,
            hits: 2,
            last10: "0-2-0",
        }
    ),

];
