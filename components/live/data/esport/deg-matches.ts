/* ============================================ */
/*                                              */
/* BloodyArmy                                   */
/*                                              */
/* ============================================ */
/*                                              */
/* Project:                                     */
/* BloodyLP Website                             */
/*                                              */
/* File:                                        */
/* deg-matches.ts                               */
/*                                              */
/* Description:                                 */
/* Spiel- und Ergebnisdaten der                 */
/* DEG eSport Mannschaft.                       */
/*                                              */
/* ============================================ */


/* ============================================ */
/* TYPES                                        */
/* ============================================ */

export type DegMatch = {
    date: string;

    league: string;

    opponent: string;

    opponentLogo: string;

    degScore: number | null;

    opponentScore: number | null;

    /**
     * true = Spiel wurde nach Verlängerung entschieden
     * Anzeige: n.V.
     */
    overtime?: boolean;

    /**
     * true = Spiel wurde nach Penaltyschießen entschieden
     * Anzeige: n.P.
     */
    shootout?: boolean;

    home: boolean;
};


/* ============================================ */
/* UPCOMING MATCH TYPE                          */
/* ============================================ */

export type UpcomingMatch = {
    date: string;

    league: string;

    opponent: string;

    opponentLogo: string;

    opponent2?: string;

    opponentLogo2?: string;
};


/* ============================================ */
/* DEG TEAM                                     */
/* ============================================ */

export const degTeam = {
    name: "DEG eSports",

    logo: "/images/esport/deg-esports-logo.png",
};



/* ============================================
 * NEXT MATCH
 * ============================================ */

export const upcomingMatch: UpcomingMatch = {
    date: "Mittwoch, 16. Dezember 2026 ab 20.50 Uhr",

    league: "ECL PRO - WINTER SEASON 3. & 4. Spieltag",

    // Gegner 1
    opponent: "HC Kasapallo",
    opponentLogo: "/images/esport/ecl27-winter/hc-kasapallo.png",

    // Gegner 2
    opponent2: "Cityboys",
    opponentLogo2: "/images/esport/ecl27-winter/cityboys.png",
};



/* ============================================ */
/* SEASON STATS                                 */
/* ============================================ */

export const degSeasonStats = {
    games: 33,
    wins: 20,
    losses: 11,
    overtimeLosses: 2,
    goalsFor: 84,
    goalsAgainst: 75,
};


/* ============================================ */
/* MATCH RESULTS                                */
/* ============================================ */

export const degMatches: DegMatch[] = [

    /* ======================================== */
    /* MATCH 01                                  */
    /* ======================================== */

    {
        date: "08. Dezember 2026",

        league: "ECL 27'Winter - PRO - 2. Spieltag",

        opponent: "VALOR",

        opponentLogo:
            "/images/esport/ecl27-winter/valor.png",

        degScore: 0,

        opponentScore: 3,

        overtime: false,

        shootout: false,

        home: false,
    },


    /* ======================================== */
    /* MATCH 02                                  */
    /* ======================================== */

    {
        date: "08. Dezember 2026",

        league: "ECL 27'Winter - PRO - 2. Spieltag",

        opponent: "VALOR",

        opponentLogo:
            "/images/esport/ecl27-winter/valor.png",

        degScore: 1,

        opponentScore: 2,

        overtime: false,

        shootout: false,

        home: true,
    },


    /* ======================================== */
    /* MATCH 03                                  */
    /* ======================================== */

    {
        date: "08. Dezember 2026",

        league: "ECL 27'Winter - PRO - 1. Spieltag",

        opponent: "Bladerunners HC",

        opponentLogo:
            "/images/esport/ecl27-winter/bladerunners-hc.png",

        degScore: 3,

        opponentScore: 4,

        overtime: false,

        shootout: false,

        home: false,
    },
];