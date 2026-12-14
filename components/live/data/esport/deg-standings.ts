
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
            gamesPlayed: 8,
            wins: 6,
            losses: 2,
            goalsFor: 27,
            goalsAgainst: 11,
            points: 18,
            powerplayPercentage: null,
            penaltyKillPercentage: 77.78,
            pim: 18,
            shots: 131,
            faceoffPercentage: 46.15,
            hits: 56,
            last10: "6-2-0",
        }
    ),

    // 2. VALOR
    createTeam(
        2,
        "VALOR",
        `${logoPath}valor.png`,
        {
            gamesPlayed: 7,
            wins: 6,
            losses: 1,
            goalsFor: 20,
            goalsAgainst: 9,
            points: 18,
            powerplayPercentage: 50,
            penaltyKillPercentage: 100,
            pim: 4,
            shots: 77,
            faceoffPercentage: 55.41,
            hits: 33,
            last10: "6-1-0",
        }
    ),

    // 3. Deadly Phantoms
    createTeam(
        3,
        "Deadly Phantoms",
        `${logoPath}deadly-phantoms.png`,
        {
            gamesPlayed: 6,
            wins: 4,
            overtimeLosses: 1,
            losses: 1,
            goalsFor: 16,
            goalsAgainst: 13,
            points: 13,
            powerplayPercentage: 28.57,
            penaltyKillPercentage: 87.5,
            pim: 16,
            shots: 73,
            faceoffPercentage: 50,
            hits: 44,
            last10: "4-1-1",
        }
    ),

    // 4. Wida
    createTeam(
        4,
        "Wida",
        `${logoPath}wida.png`,
        {
            gamesPlayed: 6,
            wins: 3,
            overtimeWins: 1,
            losses: 2,
            goalsFor: 24,
            goalsAgainst: 14,
            points: 11,
            powerplayPercentage: 33.33,
            penaltyKillPercentage: 66.67,
            pim: 6,
            shots: 106,
            faceoffPercentage: 59.6,
            hits: 21,
            last10: "4-2-0",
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

    // 7. Bladerunners HC
    createTeam(
        7,
        "Bladerunners HC",
        `${logoPath}bladerunners-hc.png`,
        {
            gamesPlayed: 4,
            wins: 2,
            losses: 2,
            goalsFor: 12,
            goalsAgainst: 18,
            points: 6,
            powerplayPercentage: 66.67,
            penaltyKillPercentage: 77.78,
            pim: 18,
            shots: 41,
            faceoffPercentage: 36.36,
            hits: 37,
            last10: "2-2-0",
        }
    ),

    // 8. Cityboys
    createTeam(
        8,
        "Cityboys",
        `${logoPath}cityboys.png`,
        {
            gamesPlayed: 2,
            wins: 1,
            overtimeLosses: 1,
            goalsFor: 5,
            goalsAgainst: 4,
            points: 4,
            powerplayPercentage: null,
            penaltyKillPercentage: 100,
            pim: 6,
            shots: 15,
            faceoffPercentage: 63.33,
            hits: 8,
            last10: "1-0-1",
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

    // 11. Almost Famous
    createTeam(
        11,
        "Almost Famous",
        `${logoPath}almost-famous.png`,
        {
            gamesPlayed: 5,
            wins: 1,
            losses: 4,
            goalsFor: 7,
            goalsAgainst: 15,
            points: 3,
            powerplayPercentage: null,
            penaltyKillPercentage: 66.67,
            pim: 12,
            shots: 53,
            faceoffPercentage: 50,
            hits: 26,
            last10: "1-4-0",
        }
    ),

    // 12. Traitors
    createTeam(
        12,
        "Traitors",
        `${logoPath}traitors.png`,
        {
            gamesPlayed: 6,
            overtimeWins: 1,
            losses: 5,
            goalsFor: 15,
            goalsAgainst: 23,
            points: 2,
            powerplayPercentage: null,
            penaltyKillPercentage: 71.43,
            pim: 14,
            shots: 69,
            faceoffPercentage: 45.37,
            hits: 22,
            last10: "1-5-0",
        }
    ),

    // 13. Refuse Too Lose
    createTeam(
        13,
        "Refuse Too Lose",
        `${logoPath}refuse-too-lose.png`
    ),

    // 14. Puck Over Glass
    createTeam(
        14,
        "Puck Over Glass",
        `${logoPath}puck-over-glass.png`
    ),

    // 15. DEG eSports
    createTeam(
        15,
        "DEG eSports",
        `${logoPath}deg-esports.png`,
        {
            gamesPlayed: 4,
            losses: 4,
            goalsFor: 7,
            goalsAgainst: 14,
            points: 0,
            powerplayPercentage: null,
            penaltyKillPercentage: 42.86,
            pim: 14,
            shots: 49,
            faceoffPercentage: 50.54,
            hits: 17,
            last10: "0-4-0",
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
