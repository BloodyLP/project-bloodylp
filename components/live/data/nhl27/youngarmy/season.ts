/**
 * NHL 27 • Ontario YoungArmy
 * AHL Pacific Division
 *
 * Tabellenstand und Spielerstatistiken nach den Screenshots vom 10.10.2026.
 * Spielplan und bereits eingetragene Ergebnisse bleiben erhalten.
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
    regulationWins: number;
    regulationAndOvertimeWins: number;
    goalsFor: number;
    goalsAgainst: number;
}

export type PlayerPosition = "LA" | "C" | "RA" | "LV" | "RV";

export interface PlayerStat {
    gamertag: string;
    jerseyNumber: number | null;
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
    time?: string;
    home: string;
    away: string;
    homeScore: number | null;
    awayScore: number | null;
    overtime?: boolean;
}

const TEAM_NAME = "Ontario YoungArmy";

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

/* ========================================================= */
/* AHL PACIFIC DIVISION – STAND 10.10.2026                   */
/* Werte aus der aktuellen Ingame-Tabelle                    */
/* ========================================================= */

const standingsRows: DivisionStanding[] = [
    { rank: 1, team: "Grand Rapids Griffins", games: 4, points: 8, wins: 4, losses: 0, overtimeWins: 0, overtimeLosses: 0, regulationWins: 3, regulationAndOvertimeWins: 4, goalsFor: 16, goalsAgainst: 10 },
    { rank: 2, team: "Providence Bruins", games: 3, points: 6, wins: 3, losses: 0, overtimeWins: 0, overtimeLosses: 0, regulationWins: 2, regulationAndOvertimeWins: 3, goalsFor: 8, goalsAgainst: 3 },
    { rank: 3, team: "Texas Stars", games: 3, points: 6, wins: 3, losses: 0, overtimeWins: 0, overtimeLosses: 0, regulationWins: 2, regulationAndOvertimeWins: 2, goalsFor: 9, goalsAgainst: 4 },
    { rank: 4, team: TEAM_NAME, games: 3, points: 4, wins: 2, losses: 1, overtimeWins: 0, overtimeLosses: 0, regulationWins: 2, regulationAndOvertimeWins: 2, goalsFor: 7, goalsAgainst: 7 },
    { rank: 5, team: "Toronto Marlies", games: 4, points: 4, wins: 2, losses: 2, overtimeWins: 0, overtimeLosses: 0, regulationWins: 2, regulationAndOvertimeWins: 2, goalsFor: 11, goalsAgainst: 11 },
    { rank: 6, team: "Rockford IceHogs", games: 4, points: 4, wins: 2, losses: 2, overtimeWins: 0, overtimeLosses: 0, regulationWins: 0, regulationAndOvertimeWins: 1, goalsFor: 11, goalsAgainst: 13 },
    { rank: 7, team: "Laval Rocket", games: 1, points: 0, wins: 0, losses: 1, overtimeWins: 0, overtimeLosses: 0, regulationWins: 0, regulationAndOvertimeWins: 0, goalsFor: 2, goalsAgainst: 3 },
    { rank: 8, team: "Hartford Wolf Pack", games: 3, points: 0, wins: 0, losses: 3, overtimeWins: 0, overtimeLosses: 0, regulationWins: 0, regulationAndOvertimeWins: 0, goalsFor: 4, goalsAgainst: 13 },
];

export const divisionStandings: DivisionStanding[] = standingsRows;

/* ========================================================= */
/* FELDSPIELER – AKTUELLE KADER- UND SPIELERWERTE             */
/* Werte aus den Spielerstatistik-Screenshots                */
/* ========================================================= */

const roster: [string, number | null, PlayerPosition][] = [
    ["Tonska98", 2, "LA"],
    ["Lost_Edyvil", 11, "C"],
    ["FlorianH1999", 65, "RA"],
    ["Mister_Rioes", 66, "RV"],
    ["Hanns Scheinwerfer", 40, "C"],
    ["Thellmfurter", 91, "LA"],
    ["katzenpfote_1", 25, "RA"],
    ["JaQueTraktiv", 62, "C"],
    ["Mayla the Bloodylinchen", 8, "C"],
    ["Harry Gersack", 13, "RA"],
    ["Reiner G. Znich", 81, "RA"],
    ["adriangross0602", 9, "RV"],
    ["WandaLismus", 55, "LA"],
    ["Don R. Wetter", 77, "RV"],
    ["adlermannheimfan95", 95, "LV"],
    ["hitzi_canada57", 57, "RV"],
    ["DaCosjiro", null, "LA"],
    ["Kklopapierre_", 77, "C"],
    ["WesternStyle", 22, "RA"],
];

const playerStatsByGamertag: Record<string, Omit<PlayerStat, "gamertag" | "jerseyNumber" | "position">> = {
    "Tonska98": { games: 3, goals: 2, assists: 1, points: 3, plusMinus: 2, penaltyMinutes: 0, shots: 5, shootingPercentage: 40.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Lost_Edyvil": { games: 3, goals: 2, assists: 0, points: 2, plusMinus: -2, penaltyMinutes: 0, shots: 4, shootingPercentage: 50.0, hits: 2, powerPlayGoals: 0, powerPlayPoints: 0 },
    "FlorianH1999": { games: 3, goals: 1, assists: 1, points: 2, plusMinus: 1, penaltyMinutes: 0, shots: 4, shootingPercentage: 25.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Mister_Rioes": { games: 3, goals: 1, assists: 1, points: 2, plusMinus: -1, penaltyMinutes: 0, shots: 1, shootingPercentage: 100.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Hanns Scheinwerfer": { games: 3, goals: 0, assists: 2, points: 2, plusMinus: 2, penaltyMinutes: 0, shots: 5, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Thellmfurter": { games: 2, goals: 1, assists: 0, points: 1, plusMinus: 0, penaltyMinutes: 0, shots: 1, shootingPercentage: 100.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "katzenpfote_1": { games: 3, goals: 0, assists: 1, points: 1, plusMinus: -1, penaltyMinutes: 0, shots: 4, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "JaQueTraktiv": { games: 3, goals: 0, assists: 1, points: 1, plusMinus: 0, penaltyMinutes: 0, shots: 1, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Mayla the Bloodylinchen": { games: 1, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 4, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Harry Gersack": { games: 1, goals: 0, assists: 0, points: 0, plusMinus: 1, penaltyMinutes: 0, shots: 0, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Reiner G. Znich": { games: 1, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 0, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "adriangross0602": { games: 1, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 0, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "WandaLismus": { games: 1, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 1, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Don R. Wetter": { games: 2, goals: 0, assists: 0, points: 0, plusMinus: 1, penaltyMinutes: 0, shots: 1, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "adlermannheimfan95": { games: 3, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 0, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "hitzi_canada57": { games: 3, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 3, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "DaCosjiro": { games: 3, goals: 0, assists: 0, points: 0, plusMinus: -1, penaltyMinutes: 0, shots: 3, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Kklopapierre_": { games: 3, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 1, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "WesternStyle": { games: 3, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 2, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
};

export const teamScorers: PlayerStat[] = roster.map(
    ([gamertag, jerseyNumber, position]) => ({
        gamertag,
        jerseyNumber,
        position,
        ...playerStatsByGamertag[gamertag],
    })
);

/* ========================================================= */
/* GOALIES – STAND 10.10.2026                                 */
/* ========================================================= */

export const teamGoalies: GoalieStat[] = [
    {
        gamertag: "KleinerHans",
        jerseyNumber: 5,
        position: "TW",
        games: 1,
        starts: 1,
        wins: 0,
        losses: 1,
        overtimeLosses: 0,
        shutouts: 0,
        saves: 7,
        shotsAgainst: 10,
        goalsAgainst: 3,
        savePercentage: 0.700,
        goalsAgainstAverage: 3.00,
    },
    {
        gamertag: "ArschanLadde",
        jerseyNumber: 99,
        position: "TW",
        games: 2,
        starts: 2,
        wins: 2,
        losses: 0,
        overtimeLosses: 0,
        shutouts: 0,
        saves: 32,
        shotsAgainst: 36,
        goalsAgainst: 4,
        savePercentage: 0.889,
        goalsAgainstAverage: 2.00,
    },
];

/* ========================================================= */
/* SPIELPLAN 2026/27                                          */
/* Nach den Franchise-Modus-Kalender-Screenshots aktualisiert */
/* Ergebnisse aus Sicht von Ontario YoungArmy eingetragen.    */
/* homeScore / awayScore bleiben immer Heimteam : Auswärtsteam */
/* ========================================================= */

const schedule: [
    string,
    string,
    string,
    number | null,
    number | null,
    boolean?
][] = [
    // OKTOBER 2026
    // [Datum, Heimteam, Auswärtsteam, Heimtore, Auswärtstore, Overtime]
    ["02.10.2026", "Providence Bruins", TEAM_NAME, 3, 0, false],
    ["04.10.2026", "Hartford Wolf Pack", TEAM_NAME, 1, 3, false],
    ["08.10.2026", TEAM_NAME, "Belleville Senators", 4, 3, false],
    ["10.10.2026", TEAM_NAME, "Hershey Bears", null, null, false],
    ["26.10.2026", TEAM_NAME, "Henderson Silver Knights", null, null, false],
    ["27.10.2026", TEAM_NAME, "Providence Bruins", null, null, false],

    // NOVEMBER 2026
    ["01.11.2026", "Providence Bruins", TEAM_NAME, null, null, false],
    ["03.11.2026", "Grand Rapids Griffins", TEAM_NAME, null, null, false],
    ["06.11.2026", TEAM_NAME, "Henderson Silver Knights", null, null, false],
    ["07.11.2026", TEAM_NAME, "Colorado Eagles", null, null, false],
    ["11.11.2026", "Belleville Senators", TEAM_NAME, null, null, false],
    ["13.11.2026", "Hershey Bears", TEAM_NAME, null, null, false],
    ["17.11.2026", TEAM_NAME, "Syracuse Crunch", null, null, false],
    ["19.11.2026", TEAM_NAME, "Iowa Wild", null, null, false],
    ["20.11.2026", "Utica Comets", TEAM_NAME, null, null, false],
    ["23.11.2026", TEAM_NAME, "Milwaukee Admirals", null, null, false],
    ["27.11.2026", "Springfield Thunderbirds", TEAM_NAME, null, null, false],
    ["29.11.2026", "Calgary Wranglers", TEAM_NAME, null, null, false],

    // DEZEMBER 2026
    ["01.12.2026", TEAM_NAME, "Grand Rapids Griffins", null, null, false],
    ["03.12.2026", TEAM_NAME, "San Jose Barracuda", null, null, false],
    ["05.12.2026", TEAM_NAME, "Toronto Marlies", null, null, false],
    ["07.12.2026", "Wilkes-Barre/Scranton Penguins", TEAM_NAME, null, null, false],
    ["09.12.2026", "Toronto Marlies", TEAM_NAME, null, null, false],
    ["11.12.2026", TEAM_NAME, "Calgary Wranglers", null, null, false],
    ["13.12.2026", TEAM_NAME, "Toronto Marlies", null, null, false],
    ["14.12.2026", TEAM_NAME, "Cleveland Monsters", null, null, false],
    ["17.12.2026", "Toronto Marlies", TEAM_NAME, null, null, false],
    ["19.12.2026", "Charlotte Checkers", TEAM_NAME, null, null, false],
    ["23.12.2026", TEAM_NAME, "Tucson Roadrunners", null, null, false],
    ["27.12.2026", TEAM_NAME, "Coachella Valley Firebirds", null, null, false],
    ["30.12.2026", "Henderson Silver Knights", TEAM_NAME, null, null, false],

    // JANUAR 2027
    ["02.01.2027", "Texas Stars", TEAM_NAME, null, null, false],
    ["06.01.2027", TEAM_NAME, "Abbotsford Canucks", null, null, false],
    ["10.01.2027", "Chicago Wolves", TEAM_NAME, null, null, false],
    ["12.01.2027", "Grand Rapids Griffins", TEAM_NAME, null, null, false],
    ["16.01.2027", TEAM_NAME, "Rockford IceHogs", null, null, false],
    ["18.01.2027", TEAM_NAME, "Chicago Wolves", null, null, false],
    ["20.01.2027", "Hamilton Hammers", TEAM_NAME, null, null, false],
    ["26.01.2027", TEAM_NAME, "Bakersfield Condors", null, null, false],
    ["28.01.2027", TEAM_NAME, "Rockford IceHogs", null, null, false],

    // FEBRUAR 2027
    ["03.02.2027", TEAM_NAME, "Springfield Thunderbirds", null, null, false],
    ["06.02.2027", "Milwaukee Admirals", TEAM_NAME, null, null, false],
    ["08.02.2027", "Rockford IceHogs", TEAM_NAME, null, null, false],
    ["11.02.2027", TEAM_NAME, "Grand Rapids Griffins", null, null, false],
    ["13.02.2027", TEAM_NAME, "Charlotte Checkers", null, null, false],
    ["15.02.2027", "Hartford Wolf Pack", TEAM_NAME, null, null, false],
    ["17.02.2027", "Abbotsford Canucks", TEAM_NAME, null, null, false],
    ["20.02.2027", TEAM_NAME, "San Diego Gulls", null, null, false],
    ["25.02.2027", "San Diego Gulls", TEAM_NAME, null, null, false],
    ["27.02.2027", "Manitoba Moose", TEAM_NAME, null, null, false],

    // MÄRZ 2027
    ["02.03.2027", TEAM_NAME, "Texas Stars", null, null, false],
    ["04.03.2027", TEAM_NAME, "Bakersfield Condors", null, null, false],
    ["08.03.2027", "Iowa Wild", TEAM_NAME, null, null, false],
    ["10.03.2027", "Colorado Eagles", TEAM_NAME, null, null, false],
    ["12.03.2027", TEAM_NAME, "Laval Rocket", null, null, false],
    ["13.03.2027", TEAM_NAME, "Utica Comets", null, null, false],
    ["20.03.2027", TEAM_NAME, "Texas Stars", null, null, false],
    ["21.03.2027", TEAM_NAME, "Manitoba Moose", null, null, false],
    ["23.03.2027", "San Jose Barracuda", TEAM_NAME, null, null, false],
    ["26.03.2027", "Tucson Roadrunners", TEAM_NAME, null, null, false],
    ["27.03.2027", TEAM_NAME, "Laval Rocket", null, null, false],
    ["29.03.2027", TEAM_NAME, "Hamilton Hammers", null, null, false],
    ["30.03.2027", TEAM_NAME, "Rockford IceHogs", null, null, false],

    // APRIL 2027
    ["01.04.2027", "Cleveland Monsters", TEAM_NAME, null, null, false],
    ["05.04.2027", "Hartford Wolf Pack", TEAM_NAME, null, null, false],
    ["10.04.2027", TEAM_NAME, "Wilkes-Barre/Scranton Penguins", null, null, false],
];

export const teamGames: TeamGame[] = schedule.map(
    ([date, home, away, homeScore, awayScore, overtime], index) => ({
        gameDay: index + 1,
        date,
        home,
        away,
        homeScore,
        awayScore,
        overtime,
    })
);
