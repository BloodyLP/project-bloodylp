/**
 * NHL 27 – Los Angeles BloodyArmy
 * Pacific Division | 20 Spieler der Aufstellung – aktualisierte Statistiken
 * 18 Feldspieler + 2 Torhüter
 */

export interface DivisionStanding {
    rank: number;
    team: string;
    games: number;
    points: number;
    wins: number;
    losses: number;
    overtimeWins: number;
    overtimeLosses: number;
    goalsFor: number;
    goalsAgainst: number;
}

export type PlayerPosition = "LF" | "C" | "RF" | "LV" | "RV";

export interface PlayerStat {
    gamertag: string;
    jerseyNumber: number;
    position: PlayerPosition;
    games: number;
    goals: number;
    assists: number;
    points: number;
    plusMinus: number;
    penaltyMinutes: number;
    shots: number;
    shootingPercentage: number;
    hits: number;
    powerPlayGoals: number;
    powerPlayPoints: number;
}

export interface GoalieStat {
    gamertag: string;
    jerseyNumber: number;
    position: "TW";
    games: number;
    starts: number;
    wins: number;
    losses: number;
    overtimeLosses: number;
    shutouts: number;
    saves: number;
    shotsAgainst: number;
    goalsAgainst: number;
    savePercentage: number;
    goalsAgainstAverage: number;
}

export interface TeamGame {
    gameDay: number;
    date: string;
    home: string;
    away: string;
    homeScore: number | null;
    awayScore: number | null;
    overtime?: boolean;
}

const zeroSkater = {
    games: 0,
    goals: 0,
    assists: 0,
    points: 0,
    plusMinus: 0,
    penaltyMinutes: 0,
    shots: 0,
    shootingPercentage: 0,
    hits: 0,
    powerPlayGoals: 0,
    powerPlayPoints: 0,
};

const zeroGoalie = {
    games: 0,
    starts: 0,
    wins: 0,
    losses: 0,
    overtimeLosses: 0,
    shutouts: 0,
    saves: 0,
    shotsAgainst: 0,
    goalsAgainst: 0,
    savePercentage: 0,
    goalsAgainstAverage: 0,
};

const standingsRows: [
    number, string, number, number, number, number, number, number, number, number
][] = [
    // Pacific Division – aktualisierte Werte aus dem Screenshot
    // [Platz, Team, Spiele, Punkte, Siege, Niederlagen, OT-Siege, OT-Niederlagen, Tore, Gegentore]
    [1, "Los Angeles BloodyArmy", 8, 14, 7, 1, 0, 0, 28, 13],
    [2, "San Jose Sharks", 7, 12, 6, 1, 0, 0, 23, 18],
    [3, "Vegas Golden Knights", 9, 11, 5, 3, 0, 1, 24, 25],
    [4, "Anaheim Ducks", 8, 10, 5, 3, 0, 0, 28, 22],
    [5, "Calgary Flames", 7, 9, 4, 2, 0, 1, 25, 21],
    [6, "Edmonton Oilers", 8, 5, 2, 5, 0, 1, 19, 29],
    [7, "Vancouver Canucks", 7, 3, 1, 5, 0, 1, 18, 28],
    [8, "Seattle Kraken", 8, 3, 1, 6, 0, 1, 19, 32],
];

export const divisionStandings: DivisionStanding[] =
    standingsRows.map(
        ([
            rank,
            team,
            games,
            points,
            wins,
            losses,
            overtimeWins,
            overtimeLosses,
            goalsFor,
            goalsAgainst,
        ]) => ({
            rank,
            team,
            games,
            points,
            wins,
            losses,
            overtimeWins,
            overtimeLosses,
            goalsFor,
            goalsAgainst,
        })
    );

const roster: [string, number, PlayerPosition][] = [
    ["David211197", 21, "LF"],
    ["stevethebever", 96, "C"],
    ["Kn3cht82", 14, "RF"],
    ["HightowerSL", 73, "LF"],
    ["Surstroemingtyp124", 22, "C"],
    ["dungeon_02", 62, "RF"],
    ["derPolarstern", 18, "LV"],
    ["BloodyLP", 13, "LF"],
    ["LOLFury37", 37, "RF"],
    ["condor1986", 10, "C"],
    ["annihilatorLP97", 97, "RF"],
    ["B0bbe1e", 72, "LV"],
    ["NurSoEinDoggie", 58, "RV"],
    ["SBC Schmiedli68", 68, "RV"],
    ["ZentralratderSchneemänner", 66, "C"],   
    ["hockeyboyaustria20", 9, "RV"],
    ["sackzefix", 15, "LV"],
    ["Maddog291201", 29, "LF"],

];

const scorerStats: Record<string, Partial<PlayerStat>> = {
    "David211197": {
        games: 8, goals: 5, assists: 0, points: 5, plusMinus: 4,
        penaltyMinutes: 0, shots: 21, shootingPercentage: 23.8,
        hits: 1, powerPlayGoals: 1, powerPlayPoints: 1,
    },
    "stevethebever": {
        games: 8, goals: 1, assists: 4, points: 5, plusMinus: 6,
        penaltyMinutes: 0, shots: 19, shootingPercentage: 5.3,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 1,
    },
    "Kn3cht82": {
        games: 8, goals: 2, assists: 4, points: 6, plusMinus: 3,
        penaltyMinutes: 0, shots: 22, shootingPercentage: 9.1,
        hits: 1, powerPlayGoals: 0, powerPlayPoints: 0,
    },
    "HightowerSL": {
        games: 8, goals: 3, assists: 1, points: 4, plusMinus: 2,
        penaltyMinutes: 2, shots: 17, shootingPercentage: 17.6,
        hits: 0, powerPlayGoals: 1, powerPlayPoints: 1,
    },
    "Surstroemingtyp124": {
        games: 8, goals: 0, assists: 2, points: 2, plusMinus: 1,
        penaltyMinutes: 0, shots: 5, shootingPercentage: 0,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 0,
    },
    "dungeon_02": {
        games: 8, goals: 1, assists: 2, points: 3, plusMinus: 2,
        penaltyMinutes: 0, shots: 15, shootingPercentage: 6.7,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 0,
    },
    "derPolarstern": {
        games: 8, goals: 0, assists: 7, points: 7, plusMinus: 5,
        penaltyMinutes: 0, shots: 6, shootingPercentage: 0,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 2,
    },
    "BloodyLP": {
        games: 8, goals: 3, assists: 3, points: 6, plusMinus: 7,
        penaltyMinutes: 2, shots: 21, shootingPercentage: 14.3,
        hits: 1, powerPlayGoals: 0, powerPlayPoints: 1,
    },
    "LOLFury37": {
        games: 8, goals: 5, assists: 2, points: 7, plusMinus: 8,
        penaltyMinutes: 0, shots: 13, shootingPercentage: 38.5,
        hits: 2, powerPlayGoals: 1, powerPlayPoints: 1,
    },
    "condor1986": {
        games: 8, goals: 1, assists: 5, points: 6, plusMinus: 5,
        penaltyMinutes: 0, shots: 8, shootingPercentage: 12.5,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 1,
    },
    "annihilatorLP97": {
        games: 8, goals: 0, assists: 2, points: 2, plusMinus: -1,
        penaltyMinutes: 0, shots: 3, shootingPercentage: 0,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 0,
    },
    "B0bbe1e": {
        games: 8, goals: 1, assists: 1, points: 2, plusMinus: 5,
        penaltyMinutes: 0, shots: 6, shootingPercentage: 16.7,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 0,
    },
    "NurSoEinDoggie": {
        games: 8, goals: 1, assists: 5, points: 6, plusMinus: 5,
        penaltyMinutes: 2, shots: 6, shootingPercentage: 16.7,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 0,
    },
    "SBC Schmiedli68": {
        games: 8, goals: 0, assists: 3, points: 3, plusMinus: 7,
        penaltyMinutes: 0, shots: 5, shootingPercentage: 0,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 0,
    },
    "ZentralratderSchneemänner": {
        games: 8, goals: 1, assists: 1, points: 2, plusMinus: -2,
        penaltyMinutes: 0, shots: 7, shootingPercentage: 14.3,
        hits: 1, powerPlayGoals: 0, powerPlayPoints: 0,
    },
    "hockeyboyaustria20": {
        games: 8, goals: 1, assists: 1, points: 2, plusMinus: 1,
        penaltyMinutes: 0, shots: 3, shootingPercentage: 33.3,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 0,
    },
    "sackzefix": {
        games: 8, goals: 1, assists: 1, points: 2, plusMinus: 1,
        penaltyMinutes: 0, shots: 4, shootingPercentage: 25.0,
        hits: 0, powerPlayGoals: 0, powerPlayPoints: 0,
    },
    "Maddog291201": {
        games: 8, goals: 2, assists: 1, points: 3, plusMinus: -1,
        penaltyMinutes: 0, shots: 8, shootingPercentage: 25.0,
        hits: 1, powerPlayGoals: 0, powerPlayPoints: 0,
    },
};

export const teamScorers: PlayerStat[] = roster.map(
    ([gamertag, jerseyNumber, position]) => ({
        gamertag,
        jerseyNumber,
        position,
        ...zeroSkater,
        ...scorerStats[gamertag],
    })
);

const goalieRoster: [string, number][] = [
    ["O1L3R5", 27],
    ["Ligoween", 50],
];

const goalieStats: Record<string, Partial<GoalieStat>> = {
    "O1L3R5": {
        games: 2, starts: 2, wins: 2, losses: 0, overtimeLosses: 0,
        shutouts: 0, saves: 39, shotsAgainst: 42, goalsAgainst: 3,
        savePercentage: 0.929, goalsAgainstAverage: 1.50,
    },
    "Ligoween": {
        games: 6, starts: 6, wins: 5, losses: 1, overtimeLosses: 0,
        shutouts: 0, saves: 109, shotsAgainst: 119, goalsAgainst: 10,
        savePercentage: 0.916, goalsAgainstAverage: 1.66,
    },
};

export const teamGoalies: GoalieStat[] = goalieRoster.map(
    ([gamertag, jerseyNumber]) => ({
        gamertag,
        jerseyNumber,
        position: "TW",
        ...zeroGoalie,
        ...goalieStats[gamertag],
    })
);


const schedule: [
    number,
    string,
    string,
    string,
    number | null,
    number | null,
    boolean?
][] = [
    // OKTOBER 2026
    [1, "02.10.2026", "Los Angeles BloodyArmy", "San Jose Sharks", 4, 1, false],
    [2, "04.10.2026", "Los Angeles BloodyArmy", "Florida Panthers", 3, 1, false],
    [3, "07.10.2026", "Dallas Stars", "Los Angeles BloodyArmy", 2, 4, false],
    [4, "09.10.2026", "Seattle Kraken", "Los Angeles BloodyArmy", 2, 4, false],
    [5, "11.10.2026", "Los Angeles BloodyArmy", "Pittsburgh Penguins", 2, 1, true],
    [6, "13.10.2026", "Los Angeles BloodyArmy", "Dallas Stars", 4, 1, false],
    [7, "15.10.2026", "Los Angeles BloodyArmy", "New Jersey Devils", 2, 4, false],
    [8, "17.10.2026", "Pittsburgh Penguins", "Los Angeles BloodyArmy", 1, 5, false],
    [9, "19.10.2026", "Dallas Stars", "Los Angeles BloodyArmy", null, null, false],
    [10, "22.10.2026", "Los Angeles BloodyArmy", "Washington Capitals", null, null, false],
    [11, "23.10.2026", "Los Angeles BloodyArmy", "Buffalo Sabres", null, null, false],
    [12, "26.10.2026", "Florida Panthers", "Los Angeles BloodyArmy", null, null, false],
    [13, "29.10.2026", "Los Angeles BloodyArmy", "Edmonton Oilers", null, null, false],

    // NOVEMBER 2026
    [14, "03.11.2026", "Los Angeles BloodyArmy", "San Jose Sharks", null, null, false],
    [15, "06.11.2026", "Edmonton Oilers", "Los Angeles BloodyArmy", null, null, false],
    [16, "08.11.2026", "San Jose Sharks", "Los Angeles BloodyArmy", null, null, false],
    [17, "12.11.2026", "Los Angeles BloodyArmy", "Boston Bruins", null, null, false],
    [18, "16.11.2026", "Seattle Kraken", "Los Angeles BloodyArmy", null, null, false],
    [19, "18.11.2026", "Montreal Canadiens", "Los Angeles BloodyArmy", null, null, false],
    [20, "21.11.2026", "Los Angeles BloodyArmy", "Utah Mammoth", null, null, false],
    [21, "24.11.2026", "San Jose Sharks", "Los Angeles BloodyArmy", null, null, false],
    [22, "26.11.2026", "St. Louis Blues", "Los Angeles BloodyArmy", null, null, false],
    [23, "28.11.2026", "Utah Mammoth", "Los Angeles BloodyArmy", null, null, false],
    [24, "30.11.2026", "Los Angeles BloodyArmy", "Columbus Blue Jackets", null, null, false],

    // DEZEMBER 2026
    [25, "02.12.2026", "Los Angeles BloodyArmy", "Montreal Canadiens", null, null, false],
    [26, "03.12.2026", "Los Angeles BloodyArmy", "Vegas Golden Knights", null, null, false],
    [27, "05.12.2026", "Los Angeles BloodyArmy", "Vegas Golden Knights", null, null, false],
    [28, "08.12.2026", "Columbus Blue Jackets", "Los Angeles BloodyArmy", null, null, false],
    [29, "10.12.2026", "Vegas Golden Knights", "Los Angeles BloodyArmy", null, null, false],
    [30, "12.12.2026", "New York Islanders", "Los Angeles BloodyArmy", null, null, false],
    [31, "15.12.2026", "Los Angeles BloodyArmy", "Chicago Blackhawks", null, null, false],
    [32, "16.12.2026", "Los Angeles BloodyArmy", "Carolina Hurricanes", null, null, false],
    [33, "18.12.2026", "Los Angeles BloodyArmy", "Minnesota Wild", null, null, false],
    [34, "19.12.2026", "Los Angeles BloodyArmy", "Tampa Bay Lightning", null, null, false],
    [35, "21.12.2026", "Toronto Maple Leafs", "Los Angeles BloodyArmy", null, null, false],
    [36, "23.12.2026", "Philadelphia Flyers", "Los Angeles BloodyArmy", null, null, false],
    [37, "28.12.2026", "Vegas Golden Knights", "Los Angeles BloodyArmy", null, null, false],
    [38, "30.12.2026", "Los Angeles BloodyArmy", "Nashville Predators", null, null, false],

    // JANUAR 2027
    [39, "02.01.2027", "Los Angeles BloodyArmy", "Philadelphia Flyers", null, null, false],
    [40, "04.01.2027", "Los Angeles BloodyArmy", "New York Islanders", null, null, false],
    [41, "06.01.2027", "Vancouver Canucks", "Los Angeles BloodyArmy", null, null, false],
    [42, "07.01.2027", "Colorado Avalanche", "Los Angeles BloodyArmy", null, null, false],
    [43, "09.01.2027", "Ottawa Senators", "Los Angeles BloodyArmy", null, null, false],
    [44, "15.01.2027", "Los Angeles BloodyArmy", "Vancouver Canucks", null, null, false],
    [45, "16.01.2027", "Los Angeles BloodyArmy", "Colorado Avalanche", null, null, false],
    [46, "18.01.2027", "Los Angeles BloodyArmy", "Winnipeg Jets", null, null, false],
    [47, "21.01.2027", "Washington Capitals", "Los Angeles BloodyArmy", null, null, false],
    [48, "23.01.2027", "Winnipeg Jets", "Los Angeles BloodyArmy", null, null, false],
    [49, "25.01.2027", "Vancouver Canucks", "Los Angeles BloodyArmy", null, null, false],
    [50, "27.01.2027", "Nashville Predators", "Los Angeles BloodyArmy", null, null, false],
    [51, "29.01.2027", "New York Rangers", "Los Angeles BloodyArmy", null, null, false],

    // FEBRUAR 2027
    [52, "02.02.2027", "Los Angeles BloodyArmy", "Toronto Maple Leafs", null, null, false],
    [53, "05.02.2027", "Calgary Flames", "Los Angeles BloodyArmy", null, null, false],
    [54, "07.02.2027", "Tampa Bay Lightning", "Los Angeles BloodyArmy", null, null, false],
    [55, "10.02.2027", "Los Angeles BloodyArmy", "Edmonton Oilers", null, null, false],
    [56, "11.02.2027", "Los Angeles BloodyArmy", "Calgary Flames", null, null, false],
    [57, "15.02.2027", "Utah Mammoth", "Los Angeles BloodyArmy", null, null, false],
    [58, "17.02.2027", "Chicago Blackhawks", "Los Angeles BloodyArmy", null, null, false],
    [59, "19.02.2027", "Los Angeles BloodyArmy", "Anaheim Ducks", null, null, false],
    [60, "25.02.2027", "Boston Bruins", "Los Angeles BloodyArmy", null, null, false],
    [61, "27.02.2027", "Detroit Red Wings", "Los Angeles BloodyArmy", null, null, false],

    // MÄRZ 2027
    [62, "01.03.2027", "Los Angeles BloodyArmy", "Utah Mammoth", null, null, false],
    [63, "02.03.2027", "Los Angeles BloodyArmy", "Ottawa Senators", null, null, false],
    [64, "04.03.2027", "Los Angeles BloodyArmy", "New York Rangers", null, null, false],
    [65, "05.03.2027", "Los Angeles BloodyArmy", "Vancouver Canucks", null, null, false],
    [66, "07.03.2027", "Anaheim Ducks", "Los Angeles BloodyArmy", null, null, false],
    [67, "09.03.2027", "Nashville Predators", "Los Angeles BloodyArmy", null, null, false],
    [68, "12.03.2027", "Los Angeles BloodyArmy", "Chicago Blackhawks", null, null, false],
    [69, "13.03.2027", "Los Angeles BloodyArmy", "Edmonton Oilers", null, null, false],
    [70, "15.03.2027", "Los Angeles BloodyArmy", "Anaheim Ducks", null, null, false],
    [71, "17.03.2027", "Buffalo Sabres", "Los Angeles BloodyArmy", null, null, false],
    [72, "19.03.2027", "Los Angeles BloodyArmy", "Detroit Red Wings", null, null, false],
    [73, "20.03.2027", "Los Angeles BloodyArmy", "Seattle Kraken", null, null, false],
    [74, "22.03.2027", "New Jersey Devils", "Los Angeles BloodyArmy", null, null, false],
    [75, "24.03.2027", "Calgary Flames", "Los Angeles BloodyArmy", null, null, false],
    [76, "26.03.2027", "Los Angeles BloodyArmy", "Calgary Flames", null, null, false],
    [77, "28.03.2027", "Los Angeles BloodyArmy", "St. Louis Blues", null, null, false],
    [78, "30.03.2027", "Minnesota Wild", "Los Angeles BloodyArmy", null, null, false],

    // APRIL 2027
    [79, "01.04.2027", "Anaheim Ducks", "Los Angeles BloodyArmy", null, null, false],
    [80, "04.04.2027", "Carolina Hurricanes", "Los Angeles BloodyArmy", null, null, false],
    [81, "06.04.2027", "Chicago Blackhawks", "Los Angeles BloodyArmy", null, null, false],
    [82, "09.04.2027", "Los Angeles BloodyArmy", "Colorado Avalanche", null, null, false],
    [83, "11.04.2027", "Los Angeles BloodyArmy", "St. Louis Blues", null, null, false],
];

export const teamGames: TeamGame[] = schedule.map(
    ([gameDay, date, home, away, homeScore, awayScore, overtime]) => ({
        gameDay,
        date,
        home,
        away,
        homeScore,
        awayScore,
        overtime,
    })
);
