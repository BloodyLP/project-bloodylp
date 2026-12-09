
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

    // 1. Deadly Phantoms
    createTeam(
        1,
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

    // 2. VALOR
    createTeam(
        2,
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

    // 3. Bladerunners HC
    createTeam(
        3,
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

    // 4. Unique
    createTeam(
        4,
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

    // 5. Wida
    createTeam(
        5,
        "Wida",
        `${logoPath}wida.png`,
        {
            gamesPlayed: 2,
            wins: 0,
            overtimeWins: 1,
            losses: 1,
            goalsFor: 5,
            goalsAgainst: 5,
            points: 2,
            powerplayPercentage: 20,
            penaltyKillPercentage: 50,
            pim: 4,
            shots: 26,
            faceoffPercentage: 58,
            hits: 4,
            last10: "1-1-0",
        }
    ),

    // 6. Almost Famous
    createTeam(
        6,
        "Almost Famous",
        `${logoPath}almost-famous.png`
    ),

    // 7. HC Kasapallo
    createTeam(
        7,
        "HC Kasapallo",
        `${logoPath}hc-kasapallo.png`
    ),

    // 8. Refuse Too Lose
    createTeam(
        8,
        "Refuse Too Lose",
        `${logoPath}refuse-too-lose.png`
    ),

    // 9. Traitors
    createTeam(
        9,
        "Traitors",
        `${logoPath}traitors.png`
    ),

    // 10. PENTA
    createTeam(
        10,
        "PENTA",
        `${logoPath}penta.png`
    ),

    // 11. Cityboys
    createTeam(
        11,
        "Cityboys",
        `${logoPath}cityboys.png`
    ),

    // 12. HK Poprad Esports
    createTeam(
        12,
        "HK Poprad Esports",
        `${logoPath}hk-poprad-esports.png`
    ),

    // 13. Turun Gasellit
    createTeam(
        13,
        "Turun Gasellit",
        `${logoPath}turun-gasellit.png`
    ),

    // 14. Mystery HC
    createTeam(
        14,
        "Mystery HC",
        `${logoPath}mystery-hc.png`
    ),

    // 15. Puck Over Glass
    createTeam(
        15,
        "Puck Over Glass",
        `${logoPath}puck-over-glass.png`
    ),

    // 16. DEG eSports
    createTeam(
        16,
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

];
