
/**
 * ============================================
 * BloodyArmy
 * ============================================
 *
 * Project:
 * BloodyArmy Website
 *
 * Data:
 * Nightbot
 *
 * Description:
 * Service Record Datensatz von Nightbot
 *
 * ============================================
 */

import type { ServiceRecordMember } from "@/types/service-record";

export const nightbot: ServiceRecordMember = {

    /**
     * Interne UUID
     */
    id: "BA-061",

    /**
     * URL
     */
    slug: "nightbot",

    /**
     * Service Record Nummer
     */
    recordNumber: "BA-061",

    /**
     * Anzeigename
     */
    name: "Nightbot",

    /**
     * Avatar
     */
    avatar: "/members/nightbot/avatar.png",

    /**
     * Dienstgrad
     */
    rank: "bundeswehr-gefreiter",

    /**
     * Organisation
     */
    organization: "youngArmy",

    /**
     * Position
     */
    position: "leftDefense",

    /**
     * Spielertyp
     * Ab 2026/2027 Feldspieler
     */
    playerType: "skater",

    /**
     * Dual Role
     * Nightbot war sowohl Torhüter
     * als auch Feldspieler.
     */
    dualRole: true,

    /**
     * Trikotnummer
     */
    playerNumber: "30",

    /**
     * Reihe
     */
    line: 2,

    /**
     * Eintrittsjahr
     */
    enlisted: "18. Oktober 2018",

    /**
     * Prestige
     */
    prestige: 0,

    /**
     * Patreon
     */
    patreon: 0,

    /**
     * Aktiv
     */
    active: true,

    /**
     * Sichtbar
     */
    visible: true,

    /**
     * Decorations
     */
    decorations: [],

    /**
     * Calder Cup
     */
    calderCup: {
        years: [
            2020,
        ],
    },

    /**
     * Robert W. Clarke Trophy
     */
    robertWClarkeTrophy: {
        years: [
            2020,
        ],
    },

    /**
     * Ribbon Rack
     */
    ribbons: [],

    /**
     * Medaillen
     */
    medals: [],

    /**
     * Abzeichen
     */
    badges: [],

    /**
     * Achievements
     */
    achievements: [],

    /*
     ========================================
     STATISTIKEN
     ========================================
     */

    stats: {

        /*
         ========================================
         SKATER • FELDSPIELER-STATISTIKEN
         ========================================
         */

        skater: {

            seasons: [

                /*
                 --------------------------------
                 26/27
                 --------------------------------
                 */

                {
                    year: "26/27",

                    team: "Young Army",

                    games: 0,
                    goals: 0,
                    assists: 0,
                    points: 0,
                    plusMinus: 0,
                    penaltyMinutes: 0,

                    playoffGames: 0,
                    playoffGoals: 0,
                    playoffAssists: 0,
                    playoffPoints: 0,
                    playoffPlusMinus: 0,
                    playoffPenaltyMinutes: 0,

                    titles: [],
                },

            ],

        },

        /*
         ========================================
         GOALIE • HISTORISCHE TORHÜTER-STATISTIKEN
         ========================================
         */

        goalie: {

            seasons: [

                /*
                 --------------------------------
                 19/20
                 --------------------------------
                 */

                {
                    year: "19/20",

                    team: "Young Army",

                    games: 30,

                    goalsAgainstAverage: 2.01,

                    savePercentage: 88.7,

                    shutouts: 4,

                    wins: 18,

                    losses: 7,

                    overtimeLosses: 3,

                    playoffGames: 1,

                    playoffGoalsAgainstAverage: 2.43,

                    playoffSavePercentage: 88.5,

                    playoffShutouts: 0,

                    playoffWins: 0,

                    playoffLosses: 0,

                    playoffOvertimeLosses: 1,

                    titles: [],
                },

            ],

        },

    },

    /**
     * Bemerkung
     */
    remarks: "",

};
