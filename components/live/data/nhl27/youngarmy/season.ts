/**
 * NHL 27 • Ontario YoungArmy
 * AHL Pacific Division
 *
 * Tabellenstand und Spielerstatistiken nach den Screenshots vom 19.10.2026.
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

/* ========================================================= */
/* AHL PACIFIC DIVISION – STAND 19.10.2026                    */
/* ========================================================= */

const standingsRows: DivisionStanding[] = [
    { rank: 1, team: "Grand Rapids Griffins", games: 8, points: 16, wins: 8, losses: 0, overtimeWins: 0, overtimeLosses: 0, regulationWins: 5, regulationAndOvertimeWins: 6, goalsFor: 26, goalsAgainst: 16 },
    { rank: 2, team: "Texas Stars", games: 7, points: 11, wins: 5, losses: 1, overtimeWins: 1, overtimeLosses: 1, regulationWins: 3, regulationAndOvertimeWins: 3, goalsFor: 19, goalsAgainst: 18 },
    { rank: 3, team: TEAM_NAME, games: 7, points: 10, wins: 5, losses: 2, overtimeWins: 0, overtimeLosses: 0, regulationWins: 5, regulationAndOvertimeWins: 5, goalsFor: 23, goalsAgainst: 17 },
    { rank: 4, team: "Rockford IceHogs", games: 7, points: 10, wins: 5, losses: 2, overtimeWins: 0, overtimeLosses: 0, regulationWins: 2, regulationAndOvertimeWins: 3, goalsFor: 23, goalsAgainst: 23 },
    { rank: 5, team: "Providence Bruins", games: 7, points: 9, wins: 4, losses: 2, overtimeWins: 1, overtimeLosses: 1, regulationWins: 3, regulationAndOvertimeWins: 4, goalsFor: 14, goalsAgainst: 11 },
    { rank: 6, team: "Toronto Marlies", games: 7, points: 6, wins: 3, losses: 4, overtimeWins: 0, overtimeLosses: 0, regulationWins: 3, regulationAndOvertimeWins: 3, goalsFor: 22, goalsAgainst: 23 },
    { rank: 7, team: "Hartford Wolf Pack", games: 7, points: 5, wins: 2, losses: 4, overtimeWins: 1, overtimeLosses: 1, regulationWins: 2, regulationAndOvertimeWins: 2, goalsFor: 19, goalsAgainst: 21 },
    { rank: 8, team: "Laval Rocket", games: 5, points: 2, wins: 1, losses: 4, overtimeWins: 0, overtimeLosses: 0, regulationWins: 1, regulationAndOvertimeWins: 1, goalsFor: 13, goalsAgainst: 26 },
];

export const divisionStandings: DivisionStanding[] = standingsRows;

/* ========================================================= */
/* 26 FELDSPIELER – STATISTIKEN STAND 19.10.2026             */
/* ========================================================= */

const roster: [string, number | null, PlayerPosition][] = [
    // Ergänzte Kaderspieler – in den aktuellen Screenshots gelistet,
    // aber in der vorherigen Datei versehentlich nicht enthalten.
    ["hitzi_canada57", 57, "RV"],
    ["Adripey169", 26, "LV"],
    ["Harry Gersack", 13, "RA"],
    ["Reiner G. Znich", 81, "RA"],
    ["BradyDerEchte", 12, "RV"],
    ["Don R. Wetter", 77, "RV"],
    ["Tonska98", 2, "LA"],
    ["Mausefinger", 70, "LA"],
    ["Lost_Edyvil", 11, "C"],
    ["Hanns Scheinwerfer", 40, "C"],
    ["katzenpfote_1", 25, "RA"],
    ["Thellmfurter", 91, "LA"],
    ["FlorianH1999", 65, "RA"],
    ["DaCosjiro", 98, "LA"],
    ["Kklopapierre_", 77, "C"],
    ["MisterPMF", 19, "LV"],
    ["Mister_Rioes", 66, "RV"],
    ["Sprayer", 34, "LV"],
    ["Vita", 46, "C"],
    ["WesternStyle", 22, "RA"],
    ["JaQueTraktiv", 62, "C"],
    ["adriangross0602", 9, "RV"],
    ["WandaLismus", 55, "LA"],
    ["Mayla the Bloodylinchen", 8, "C"],
    ["adlermannheimfan95", 95, "LV"],
    ["DonPaco", 7, "C"],
];

const playerStatsByGamertag: Record<string, Omit<PlayerStat, "gamertag" | "jerseyNumber" | "position">> = {
    // Ergänzte Spielerwerte aus den Screenshots vom 19.10.2026.
    "hitzi_canada57": { games: 3, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 3, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Adripey169": { games: 1, goals: 0, assists: 0, points: 0, plusMinus: 1, penaltyMinutes: 0, shots: 0, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Harry Gersack": { games: 1, goals: 0, assists: 0, points: 0, plusMinus: 1, penaltyMinutes: 0, shots: 0, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Reiner G. Znich": { games: 1, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 0, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "BradyDerEchte": { games: 1, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 0, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Don R. Wetter": { games: 2, goals: 0, assists: 0, points: 0, plusMinus: 1, penaltyMinutes: 0, shots: 1, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Tonska98": { games: 7, goals: 3, assists: 3, points: 6, plusMinus: 4, penaltyMinutes: 0, shots: 10, shootingPercentage: 30.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Mausefinger": { games: 7, goals: 2, assists: 1, points: 3, plusMinus: 1, penaltyMinutes: 0, shots: 9, shootingPercentage: 22.2, hits: 1, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Lost_Edyvil": { games: 7, goals: 5, assists: 0, points: 5, plusMinus: 1, penaltyMinutes: 0, shots: 11, shootingPercentage: 45.5, hits: 2, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Hanns Scheinwerfer": { games: 7, goals: 1, assists: 3, points: 4, plusMinus: 4, penaltyMinutes: 0, shots: 12, shootingPercentage: 8.3, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "katzenpfote_1": { games: 7, goals: 1, assists: 3, points: 4, plusMinus: 2, penaltyMinutes: 0, shots: 7, shootingPercentage: 14.3, hits: 0, powerPlayGoals: 0, powerPlayPoints: 1 },
    "Thellmfurter": { games: 4, goals: 2, assists: 0, points: 2, plusMinus: 2, penaltyMinutes: 0, shots: 2, shootingPercentage: 100.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "FlorianH1999": { games: 7, goals: 2, assists: 1, points: 3, plusMinus: 3, penaltyMinutes: 0, shots: 11, shootingPercentage: 18.2, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "DaCosjiro": { games: 7, goals: 2, assists: 1, points: 3, plusMinus: -3, penaltyMinutes: 0, shots: 10, shootingPercentage: 20.0, hits: 1, powerPlayGoals: 1, powerPlayPoints: 1 },
    "Kklopapierre_": { games: 7, goals: 2, assists: 1, points: 3, plusMinus: -1, penaltyMinutes: 0, shots: 7, shootingPercentage: 28.6, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "MisterPMF": { games: 3, goals: 1, assists: 2, points: 3, plusMinus: 3, penaltyMinutes: 0, shots: 3, shootingPercentage: 33.3, hits: 1, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Mister_Rioes": { games: 7, goals: 1, assists: 2, points: 3, plusMinus: 2, penaltyMinutes: 0, shots: 2, shootingPercentage: 50.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Sprayer": { games: 7, goals: 0, assists: 3, points: 3, plusMinus: 3, penaltyMinutes: 0, shots: 1, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Vita": { games: 1, goals: 1, assists: 1, points: 2, plusMinus: -1, penaltyMinutes: 0, shots: 1, shootingPercentage: 100.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 1 },
    "WesternStyle": { games: 7, goals: 0, assists: 2, points: 2, plusMinus: -1, penaltyMinutes: 0, shots: 3, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "JaQueTraktiv": { games: 3, goals: 0, assists: 1, points: 1, plusMinus: 0, penaltyMinutes: 0, shots: 1, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "adriangross0602": { games: 3, goals: 0, assists: 1, points: 1, plusMinus: 2, penaltyMinutes: 0, shots: 1, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "WandaLismus": { games: 3, goals: 0, assists: 1, points: 1, plusMinus: 0, penaltyMinutes: 0, shots: 2, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "Mayla the Bloodylinchen": { games: 5, goals: 0, assists: 1, points: 1, plusMinus: 1, penaltyMinutes: 0, shots: 5, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "adlermannheimfan95": { games: 3, goals: 0, assists: 0, points: 0, plusMinus: 0, penaltyMinutes: 0, shots: 0, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
    "DonPaco": { games: 3, goals: 0, assists: 0, points: 0, plusMinus: 1, penaltyMinutes: 0, shots: 6, shootingPercentage: 0.0, hits: 0, powerPlayGoals: 0, powerPlayPoints: 0 },
};

export const teamScorers: PlayerStat[] = roster.map(([gamertag, jerseyNumber, position]) => ({
    gamertag,
    jerseyNumber,
    position,
    ...playerStatsByGamertag[gamertag],
}));

// Kontrollwert: 26 Feldspieler im Kader (Torhüter separat geführt).
export const skaterRosterCount = teamScorers.length;

/* ========================================================= */
/* GOALIES – STAND 19.10.2026                                 */
/* ========================================================= */

export const teamGoalies: GoalieStat[] = [
    {
        gamertag: "ArschanLadde", jerseyNumber: 99, position: "TW",
        games: 4, starts: 4, wins: 4, losses: 0, overtimeLosses: 0,
        shutouts: 1, saves: 55, shotsAgainst: 61, goalsAgainst: 6,
        savePercentage: 0.902, goalsAgainstAverage: 1.50,
    },
    {
        gamertag: "KleinerHans", jerseyNumber: 5, position: "TW",
        games: 3, starts: 3, wins: 1, losses: 2, overtimeLosses: 0,
        shutouts: 0, saves: 42, shotsAgainst: 53, goalsAgainst: 11,
        savePercentage: 0.792, goalsAgainstAverage: 3.67,
    },
];

/* ========================================================= */
/* SPIELPLAN 2026/27                                          */
/* Bestehende Termine und Ergebnisse unverändert übernommen. */
/* homeScore / awayScore = Heimteam : Auswärtsteam             */
/* ========================================================= */

const schedule: [string, string, string, number | null, number | null, boolean?][] = [
    // OKTOBER 2026
    ["02.10.2026", "Providence Bruins", TEAM_NAME, 3, 0, false],
    ["04.10.2026", "Hartford Wolf Pack", TEAM_NAME, 1, 3, false],
    ["08.10.2026", TEAM_NAME, "Belleville Senators", 4, 3, false],
    ["10.10.2026", TEAM_NAME, "Hershey Bears", 4, 6, false],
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
