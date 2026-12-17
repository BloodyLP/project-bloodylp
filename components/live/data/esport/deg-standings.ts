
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

    // 1. VALOR
    createTeam(
        1,
        "VALOR",
        `${logoPath}valor.png`,
        {
            gamesPlayed: 10,
            wins: 7,
            overtimeWins: 1,
            overtimeLosses: 1,
            losses: 1,
            goalsFor: 29,
            goalsAgainst: 16,
            points: 24,
            powerplayPercentage: 33.33,
            penaltyKillPercentage: 100,
            pim: 8,
            shots: 126,
            faceoffPercentage: 51.14,
            hits: 47,
            last10: "8-1-1",
        }
    ),

    // 2. Wida
    createTeam(
        2,
        "Wida",
        `${logoPath}wida.png`,
        {
            gamesPlayed: 10,
            wins: 7,
            overtimeWins: 1,
            losses: 2,
            goalsFor: 49,
            goalsAgainst: 22,
            points: 23,
            powerplayPercentage: 37.5,
            penaltyKillPercentage: 87.5,
            pim: 16,
            shots: 178,
            faceoffPercentage: 52.63,
            hits: 38,
            last10: "8-2-0",
        }
    ),

    // 3. Mystery HC
    createTeam(
        3,
        "Mystery HC",
        `${logoPath}mystery-hc2.png`,
        {
            gamesPlayed: 10,
            wins: 7,
            overtimeWins: 1,
            losses: 2,
            goalsFor: 35,
            goalsAgainst: 16,
            points: 23,
            powerplayPercentage: null,
            penaltyKillPercentage: 66.67,
            pim: 24,
            shots: 160,
            faceoffPercentage: 44.7,
            hits: 62,
            last10: "8-2-0",
        }
    ),

    // 4. Deadly Phantoms
    createTeam(
        4,
        "Deadly Phantoms",
        `${logoPath}deadly-phantoms.png`,
        {
            gamesPlayed: 10,
            wins: 6,
            overtimeLosses: 2,
            losses: 2,
            goalsFor: 24,
            goalsAgainst: 22,
            points: 20,
            powerplayPercentage: 18.18,
            penaltyKillPercentage: 88.89,
            pim: 18,
            shots: 143,
            faceoffPercentage: 48.74,
            hits: 92,
            last10: "6-2-2",
        }
    ),

    // 5. Unique
    createTeam(
        5,
        "Unique",
        `${logoPath}unique.png`,
        {
            gamesPlayed: 12,
            wins: 4,
            overtimeWins: 1,
            overtimeLosses: 2,
            losses: 5,
            goalsFor: 33,
            goalsAgainst: 36,
            points: 16,
            powerplayPercentage: 22.22,
            penaltyKillPercentage: 87.5,
            pim: 16,
            shots: 187,
            faceoffPercentage: 46.25,
            hits: 115,
            last10: "5-3-2",
        }
    ),

    // 6. HK Poprad Esports
    createTeam(
        6,
        "HK Poprad Esports",
        `${logoPath}hk-poprad-esports.png`,
        {
            gamesPlayed: 16,
            wins: 5,
            overtimeLosses: 1,
            losses: 10,
            goalsFor: 48,
            goalsAgainst: 64,
            points: 16,
            powerplayPercentage: 17.65,
            penaltyKillPercentage: 81.25,
            pim: 32,
            shots: 219,
            faceoffPercentage: 60.78,
            hits: 104,
            last10: "3-6-1",
        }
    ),

    // 7. Cityboys
    createTeam(
        7,
        "Cityboys",
        `${logoPath}cityboys.png`,
        {
            gamesPlayed: 8,
            wins: 4,
            overtimeLosses: 2,
            losses: 2,
            goalsFor: 27,
            goalsAgainst: 28,
            points: 14,
            powerplayPercentage: 16.67,
            penaltyKillPercentage: 80,
            pim: 20,
            shots: 86,
            faceoffPercentage: 51.57,
            hits: 42,
            last10: "4-2-2",
        }
    ),

    // 8. PENTA
    createTeam(
        8,
        "PENTA",
        `${logoPath}penta.png`,
        {
            gamesPlayed: 4,
            wins: 4,
            goalsFor: 18,
            goalsAgainst: 12,
            points: 12,
            powerplayPercentage: 42.86,
            penaltyKillPercentage: null,
            pim: 2,
            shots: 53,
            faceoffPercentage: 50.56,
            hits: 24,
            last10: "4-0-0",
        }
    ),

    // 9. HC Kasapallo
    createTeam(
        9,
        "HC Kasapallo",
        `${logoPath}hc-kasapallo.png`,
        {
            gamesPlayed: 4,
            wins: 2,
            overtimeLosses: 1,
            losses: 1,
            goalsFor: 18,
            goalsAgainst: 22,
            points: 7,
            powerplayPercentage: 25,
            penaltyKillPercentage: 75,
            pim: 8,
            shots: 49,
            faceoffPercentage: 45.74,
            hits: 41,
            last10: "2-1-1",
        }
    ),

    // 10. Bladerunners HC
    createTeam(
        10,
        "Bladerunners HC",
        `${logoPath}bladerunners-hc.png`,
        {
            gamesPlayed: 6,
            wins: 2,
            losses: 4,
            goalsFor: 15,
            goalsAgainst: 25,
            points: 6,
            powerplayPercentage: 75,
            penaltyKillPercentage: 72.73,
            pim: 22,
            shots: 69,
            faceoffPercentage: 40.52,
            hits: 56,
            last10: "2-4-0",
        }
    ),

    // 11. Almost Famous
    createTeam(
        11,
        "Almost Famous",
        `${logoPath}almost-famous.png`,
        {
            gamesPlayed: 6,
            wins: 1,
            overtimeWins: 1,
            losses: 4,
            goalsFor: 10,
            goalsAgainst: 17,
            points: 5,
            powerplayPercentage: null,
            penaltyKillPercentage: 80,
            pim: 20,
            shots: 68,
            faceoffPercentage: 52.35,
            hits: 27,
            last10: "2-4-0",
        }
    ),

    // 12. Puck Over Glass
    createTeam(
        12,
        "Puck Over Glass",
        `${logoPath}puck-over-glass.png`,
        {
            gamesPlayed: 4,
            overtimeWins: 2,
            losses: 2,
            goalsFor: 4,
            goalsAgainst: 5,
            points: 4,
            powerplayPercentage: null,
            penaltyKillPercentage: 100,
            pim: 6,
            shots: 25,
            faceoffPercentage: 55.1,
            hits: 27,
            last10: "2-2-0",
        }
    ),

    // 13. DEG eSports
    createTeam(
        13,
        "DEG eSports",
        `${logoPath}deg-esports.png`,
        {
            gamesPlayed: 8,
            overtimeWins: 2,
            losses: 6,
            goalsFor: 19,
            goalsAgainst: 27,
            points: 4,
            powerplayPercentage: null,
            penaltyKillPercentage: 54.55,
            pim: 22,
            shots: 109,
            faceoffPercentage: 48.57,
            hits: 52,
            last10: "2-6-0",
        },
        true
    ),

    // 14. Refuse Too Lose
    createTeam(
        14,
        "Refuse Too Lose",
        `${logoPath}refuse-too-lose.png`,
        {
            gamesPlayed: 4,
            wins: 1,
            overtimeLosses: 1,
            losses: 2,
            goalsFor: 9,
            goalsAgainst: 10,
            points: 4,
            powerplayPercentage: null,
            penaltyKillPercentage: 83.33,
            pim: 12,
            shots: 45,
            faceoffPercentage: 43.42,
            hits: 27,
            last10: "1-2-1",
        }
    ),

    // 15. Traitors
    createTeam(
        15,
        "Traitors",
        `${logoPath}traitors.png`,
        {
            gamesPlayed: 6,
            overtimeWins: 1,
            losses: 5,
            goalsFor: 15,
            goalsAgainst: 23,
            points: 2,
            powerplayPercentage: 25,
            penaltyKillPercentage: 71.43,
            pim: 14,
            shots: 69,
            faceoffPercentage: 45.37,
            hits: 22,
            last10: "1-5-0",
        }
    ),

    // 16. Turun Gasellit
    createTeam(
        16,
        "Turun Gasellit",
        `${logoPath}turun-gasellit.png`,
        {
            gamesPlayed: 2,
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
