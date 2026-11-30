/* ============================================ /
/ BloodyArmy /
/ ============================================ /
/*

Team Lineups
Hier werden alle Mannschaftsaufstellungen
zentral über die Member-ID gepflegt.
Beispiel:
"BA-001"
Leere Positionen können einfach
als "" stehen bleiben.
*/

/* ============================================ /
/ TYPES /
/ ============================================ */

export type ForwardLine = {

lw: string;

c: string;

rw: string;

};

export type DefensePair = {

ld: string;

rd: string;

};

export type TeamLeadership = {

captain: string;

assistantLeft: string;

assistantRight: string;

};

export type ReservePlayer = {

memberId: string;

position: string;

};

export type TeamLineup = {

forwards: {

    line1: ForwardLine;

    line2: ForwardLine;

    line3: ForwardLine;

    line4: ForwardLine;

};

defense: {

    pair1: DefensePair;

    pair2: DefensePair;

    pair3: DefensePair;

};

goalies: {

    starter: string;

    backup: string;

};

leadership: TeamLeadership;

reserves: ReservePlayer[];

};

/* ============================================ /
/ BLOODYARMY /
/ ============================================ */

export const BLOODY_ARMY_LINEUP: TeamLineup = {

leadership: {

    captain: "",

    assistantLeft: "",

    assistantRight: "",

},

forwards: {

    line1: {

        lw: "BA-007",

        c: "BA-010",

        rw: "BA-009",

    },

    line2: {

        lw: "BA-020",

        c: "BA-015",

        rw: "BA-002",

    },

    line3: {

        lw: "BA-001",

        c: "BA-013",

        rw: "BA-006",

    },

    line4: {

        lw: "BA-029",

        c: "BA-041",

        rw: "BA-014",

    },

},

defense: {

    pair1: {

        ld: "BA-023",

        rd: "BA-018",

    },

    pair2: {

        ld: "BA-021",

        rd: "BA-024",

    },

    pair3: {

        ld: "BA-012",

        rd: "BA-051",

    },

},

goalies: {

    starter: "BA-003",

    backup: "BA-005",

},

reserves: [],

};

/* ============================================ /
/ YOUNG ARMY /
/ ============================================ */

export const YOUNG_ARMY_LINEUP: TeamLineup = {

leadership: {

    captain: "",

    assistantLeft: "",

    assistantRight: "",

},

forwards: {

    line1: {

        lw: "BA-019",

        c: "BA-043",

        rw: "BA-046",

    },

    line2: {

        lw: "BA-017",

        c: "BA-045",

        rw: "BA-042",

    },

    line3: {

        lw: "BA-062",

        c: "BA-040",

        rw: "BA-016",

    },

    line4: {

        lw: "BA-054",

        c: "BA-057",

        rw: "BA-048",

    },

},

defense: {

    pair1: {

        ld: "BA-059",

        rd: "BA-050",

    },

    pair2: {

        ld: "BA-061",

        rd: "BA-055",

    },

    pair3: {

        ld: "BA-008",

        rd: "BA-056",

    },

},

goalies: {

    starter: "BA-053",

    backup: "BA-052",

},

reserves: [


    {
        memberId: "BA-011",
        position: "LW",
    },

    {
        memberId: "BA-034",
        position: "LD",
    },

    {
        memberId: "BA-035",
        position: "RD",
    },

    {
        memberId: "BA-038",
        position: "RV",
    },

    {
        memberId: "BA-039",
        position: "C",
    },

        {
        memberId: "BA-004",
        position: "LW",
    },

                        {
        memberId: "BA-058",
        position: "RW",
    },

                            {
        memberId: "BA-049",
        position: "LD",
    },

                                {
        memberId: "BA-026",
        position: "C",
    },

                                {
        memberId: "BA-060",
        position: "RW",
    },

  

],

};