import { logger } from "../lib/logger";
import { DashboardStats } from "../models/dashboard.model";
import { CarromGroup, CarromMatch, CarromBracket } from "../models/carrom.model";
import { ChessGroup, ChessMatch, ChessFinals } from "../models/chess.model";
import { JengaGroup, JengaMatch, JengaStandings } from "../models/jenga.model";
import { OlympicsGame } from "../models/olympics.model";
import { RulebookEntry } from "../models/rulebook.model";

export async function seedDatabase(): Promise<void> {
  await Promise.all([
    seedDashboard(),
    seedCarrom(),
    seedChess(),
    seedJenga(),
    seedOlympics(),
    seedRulebook(),
  ]);
  logger.info("Database seeding complete");
}

async function seedDashboard() {
  const count = await DashboardStats.countDocuments();
  if (count > 0) return;
  await DashboardStats.create({
    totalTeams: 30,
    totalPlayers: 42,
    liveMatches: 2,
    upcomingMatches: 8,
    completedMatches: 24,
    currentChampions: [
      { sport: "Carrom", name: "Team Alpha" },
      { sport: "Chess", name: "Vishal" },
      { sport: "Jenga", name: "Team A3" },
      { sport: "Office Olympics", name: "Thunder" },
    ],
  });
  logger.info("Seeded: DashboardStats");
}

async function seedCarrom() {
  const groupCount = await CarromGroup.countDocuments();
  if (groupCount === 0) {
    await CarromGroup.insertMany([
      { name: "Group A", teams: ["Team Alpha", "Team Bravo", "Team Charlie", "Team Delta", "Team Echo", "Team Falcon"] },
      { name: "Group B", teams: ["Team Gamma", "Team Hunter", "Team Inferno", "Team Jaguar", "Team Knight", "Team Legend"] },
    ]);
    logger.info("Seeded: CarromGroups");
  }

  const matchCount = await CarromMatch.countDocuments();
  if (matchCount === 0) {
    await CarromMatch.insertMany([
      { matchId: "ca1", group: "Group A", round: "Round 1", team1: "Team Alpha", team2: "Team Bravo", winner: "Team Alpha", timeTaken: 18, status: "completed" },
      { matchId: "ca2", group: "Group A", round: "Round 1", team1: "Team Charlie", team2: "Team Delta", winner: "Team Charlie", timeTaken: 25, status: "completed" },
      { matchId: "ca3", group: "Group A", round: "Round 1", team1: "Team Echo", team2: "Team Falcon", winner: "Team Falcon", timeTaken: 32, status: "completed" },
      { matchId: "ca4", group: "Group A", round: "Round 2", team1: "Team Alpha", team2: "Team Charlie", winner: "Team Alpha", timeTaken: 21, status: "completed" },
      { matchId: "ca5", group: "Group A", round: "Round 2", team1: "Team Bravo", team2: "Team Echo", winner: "Team Bravo", timeTaken: 27, status: "completed" },
      { matchId: "ca6", group: "Group A", round: "Round 2", team1: "Team Delta", team2: "Team Falcon", winner: "Team Falcon", timeTaken: 15, status: "completed" },
      { matchId: "cb1", group: "Group B", round: "Round 1", team1: "Team Gamma", team2: "Team Hunter", winner: "Team Gamma", timeTaken: 22, status: "completed" },
      { matchId: "cb2", group: "Group B", round: "Round 1", team1: "Team Inferno", team2: "Team Jaguar", winner: "Team Jaguar", timeTaken: 38, status: "completed" },
      { matchId: "cb3", group: "Group B", round: "Round 1", team1: "Team Knight", team2: "Team Legend", winner: "Team Knight", timeTaken: 29, status: "completed" },
      { matchId: "cb4", group: "Group B", round: "Round 2", team1: "Team Gamma", team2: "Team Jaguar", winner: "Team Jaguar", timeTaken: 34, status: "completed" },
      { matchId: "cb5", group: "Group B", round: "Round 2", team1: "Team Hunter", team2: "Team Knight", winner: "Team Knight", timeTaken: 19, status: "completed" },
      { matchId: "cb6", group: "Group B", round: "Round 2", team1: "Team Inferno", team2: "Team Legend", winner: "Team Inferno", timeTaken: 26, status: "completed" },
    ]);
    logger.info("Seeded: CarromMatches");
  }

  const bracketCount = await CarromBracket.countDocuments();
  if (bracketCount === 0) {
    await CarromBracket.create({
      semifinals: [
        { id: "sf1", stage: "Semifinal", team1: "Team Alpha", team2: "Team Falcon", winner: "Team Alpha", timeTaken: 23, status: "completed" },
        { id: "sf2", stage: "Semifinal", team1: "Team Gamma", team2: "Team Knight", winner: "Team Knight", timeTaken: 31, status: "completed" },
      ],
      final: { id: "f1", stage: "Final", team1: "Team Alpha", team2: "Team Knight", winner: "Team Alpha", timeTaken: 28, status: "completed" },
      champion: "Team Alpha",
    });
    logger.info("Seeded: CarromBracket");
  }
}

async function seedChess() {
  const groupCount = await ChessGroup.countDocuments();
  if (groupCount === 0) {
    await ChessGroup.insertMany([
      { name: "Group A", players: ["Vishal", "Rahul", "Ankit", "Suresh"] },
      { name: "Group B", players: ["Aman", "Deepak", "Rohit", "Karan"] },
    ]);
    logger.info("Seeded: ChessGroups");
  }

  const matchCount = await ChessMatch.countDocuments();
  if (matchCount === 0) {
    await ChessMatch.insertMany([
      { matchId: "ch1", group: "Group A", round: 1, player1: "Vishal", player2: "Rahul", result: "1-0", winner: "Vishal", timeTaken: 42, status: "completed" },
      { matchId: "ch2", group: "Group A", round: 2, player1: "Vishal", player2: "Ankit", result: "0.5-0.5", winner: null, timeTaken: 58, status: "completed" },
      { matchId: "ch3", group: "Group A", round: 3, player1: "Vishal", player2: "Suresh", result: "1-0", winner: "Vishal", timeTaken: 35, status: "completed" },
      { matchId: "ch4", group: "Group A", round: 4, player1: "Rahul", player2: "Ankit", result: "0-1", winner: "Ankit", timeTaken: 47, status: "completed" },
      { matchId: "ch5", group: "Group A", round: 5, player1: "Rahul", player2: "Suresh", result: "0.5-0.5", winner: null, timeTaken: 63, status: "completed" },
      { matchId: "ch6", group: "Group A", round: 6, player1: "Ankit", player2: "Suresh", result: "1-0", winner: "Ankit", timeTaken: 39, status: "completed" },
      { matchId: "ch7", group: "Group B", round: 1, player1: "Aman", player2: "Deepak", result: "1-0", winner: "Aman", timeTaken: 45, status: "completed" },
      { matchId: "ch8", group: "Group B", round: 2, player1: "Aman", player2: "Rohit", result: "0.5-0.5", winner: null, timeTaken: 52, status: "completed" },
      { matchId: "ch9", group: "Group B", round: 3, player1: "Aman", player2: "Karan", result: "1-0", winner: "Aman", timeTaken: 38, status: "completed" },
      { matchId: "ch10", group: "Group B", round: 4, player1: "Deepak", player2: "Rohit", result: "0-1", winner: "Rohit", timeTaken: 61, status: "completed" },
      { matchId: "ch11", group: "Group B", round: 5, player1: "Deepak", player2: "Karan", result: "1-0", winner: "Deepak", timeTaken: 44, status: "completed" },
      { matchId: "ch12", group: "Group B", round: 6, player1: "Rohit", player2: "Karan", result: "0.5-0.5", winner: null, timeTaken: 56, status: "completed" },
    ]);
    logger.info("Seeded: ChessMatches");
  }

  const finalsCount = await ChessFinals.countDocuments();
  if (finalsCount === 0) {
    await ChessFinals.create({
      finalist1: "Vishal",
      finalist2: "Aman",
      champion: "Vishal",
      finalMatch: {
        id: "chf1",
        group: "Final",
        round: 1,
        player1: "Vishal",
        player2: "Aman",
        result: "1-0",
        winner: "Vishal",
        timeTaken: 76,
        status: "completed",
      },
    });
    logger.info("Seeded: ChessFinals");
  }
}

async function seedJenga() {
  const groupCount = await JengaGroup.countDocuments();
  if (groupCount === 0) {
    await JengaGroup.insertMany([
      { name: "Group A", teams: ["Team A1", "Team A2", "Team A3", "Team A4", "Team A5", "Team A6"] },
      { name: "Group B", teams: ["Team B1", "Team B2", "Team B3", "Team B4", "Team B5", "Team B6"] },
    ]);
    logger.info("Seeded: JengaGroups");
  }

  const matchCount = await JengaMatch.countDocuments();
  if (matchCount === 0) {
    await JengaMatch.insertMany([
      { matchId: "jga1", type: "Group A", team1: "Team A1", team2: "Team A2", winner: "Team A1", rounds: 7, status: "completed" },
      { matchId: "jga2", type: "Group A", team1: "Team A3", team2: "Team A4", winner: "Team A3", rounds: 5, status: "completed" },
      { matchId: "jga3", type: "Group A", team1: "Team A5", team2: "Team A6", winner: "Team A5", rounds: 9, status: "completed" },
      { matchId: "jga4", type: "Group A", team1: "Team A1", team2: "Team A3", winner: "Team A3", rounds: 6, status: "completed" },
      { matchId: "jga5", type: "Group A", team1: "Team A2", team2: "Team A5", winner: "Team A2", rounds: 8, status: "completed" },
      { matchId: "jga6", type: "Group A", team1: "Team A4", team2: "Team A6", winner: "Team A4", rounds: 4, status: "completed" },
      { matchId: "jgb1", type: "Group B", team1: "Team B1", team2: "Team B2", winner: "Team B2", rounds: 6, status: "completed" },
      { matchId: "jgb2", type: "Group B", team1: "Team B3", team2: "Team B4", winner: "Team B3", rounds: 10, status: "completed" },
      { matchId: "jgb3", type: "Group B", team1: "Team B5", team2: "Team B6", winner: "Team B6", rounds: 7, status: "completed" },
      { matchId: "jgb4", type: "Group B", team1: "Team B2", team2: "Team B3", winner: "Team B3", rounds: 5, status: "completed" },
      { matchId: "jgb5", type: "Group B", team1: "Team B1", team2: "Team B6", winner: "Team B6", rounds: 8, status: "completed" },
      { matchId: "jgb6", type: "Group B", team1: "Team B4", team2: "Team B5", winner: "Team B4", rounds: 3, status: "completed" },
      { matchId: "jco1", type: "Crossover", team1: "Team A1", team2: "Team B2", winner: "Team A1", rounds: 9, status: "completed" },
      { matchId: "jco2", type: "Crossover", team1: "Team A3", team2: "Team B3", winner: "Team A3", rounds: 7, status: "completed" },
      { matchId: "jco3", type: "Crossover", team1: "Team A5", team2: "Team B6", winner: "Team B6", rounds: 6, status: "completed" },
      { matchId: "jco4", type: "Crossover", team1: "Team A2", team2: "Team B4", winner: "Team A2", rounds: 8, status: "completed" },
      { matchId: "jco5", type: "Crossover", team1: "Team A4", team2: "Team B1", winner: "Team A4", rounds: 5, status: "completed" },
      { matchId: "jco6", type: "Crossover", team1: "Team A6", team2: "Team B5", winner: "Team B5", rounds: 11, status: "completed" },
      { matchId: "jgc1", type: "Group C", team1: "Team A1", team2: "Team A3", winner: "Team A3", rounds: 8, status: "completed" },
      { matchId: "jgc2", type: "Group C", team1: "Team A3", team2: "Team A2", winner: "Team A3", rounds: 6, status: "completed" },
      { matchId: "jgc3", type: "Group C", team1: "Team A2", team2: "Team A1", winner: "Team A2", rounds: 7, status: "completed" },
      { matchId: "jgd1", type: "Group D", team1: "Team B6", team2: "Team A4", winner: "Team A4", rounds: 5, status: "completed" },
      { matchId: "jgd2", type: "Group D", team1: "Team A4", team2: "Team B5", winner: "Team A4", rounds: 9, status: "completed" },
      { matchId: "jgd3", type: "Group D", team1: "Team B5", team2: "Team B6", winner: "Team B5", rounds: 6, status: "completed" },
      { matchId: "jsf1", type: "Semifinal", team1: "Team A3", team2: "Team A4", winner: "Team A3", rounds: 10, status: "completed" },
      { matchId: "jsf2", type: "Semifinal", team1: "Team A2", team2: "Team B5", winner: "Team A3", rounds: 8, status: "completed" },
      { matchId: "jf1", type: "Final", team1: "Team A3", team2: "Team A4", winner: "Team A3", rounds: 12, status: "completed" },
    ]);
    logger.info("Seeded: JengaMatches");
  }

  const standingsCount = await JengaStandings.countDocuments();
  if (standingsCount === 0) {
    await JengaStandings.create({
      groupCWinners: ["Team A3", "Team A2"],
      champion: "Team A3",
    });
    logger.info("Seeded: JengaStandings");
  }
}

async function seedOlympics() {
  const count = await OlympicsGame.countDocuments();
  if (count > 0) return;
  await OlympicsGame.insertMany([
    {
      name: "Balloon Race",
      description: "Teams race to pop balloons while completing obstacle course laps",
      results: [
        { team: "Thunder", position: 1, points: 10 },
        { team: "Warriors", position: 2, points: 8 },
        { team: "Titans", position: 3, points: 6 },
        { team: "Rangers", position: 4, points: 4 },
        { team: "Vikings", position: 5, points: 3 },
        { team: "Spartans", position: 6, points: 2 },
        { team: "Mavericks", position: 7, points: 1 },
        { team: "Champions", position: 8, points: 0 },
      ],
    },
    {
      name: "Cup Stack Challenge",
      description: "Speed stacking showdown — stack and unstack 10 cups in record time",
      results: [
        { team: "Mavericks", position: 1, points: 10 },
        { team: "Thunder", position: 2, points: 8 },
        { team: "Champions", position: 3, points: 6 },
        { team: "Spartans", position: 4, points: 4 },
        { team: "Titans", position: 5, points: 3 },
        { team: "Warriors", position: 6, points: 2 },
        { team: "Rangers", position: 7, points: 1 },
        { team: "Vikings", position: 8, points: 0 },
      ],
    },
    {
      name: "Memory Challenge",
      description: "Remember and recall a sequence of 20 random office items",
      results: [
        { team: "Titans", position: 1, points: 10 },
        { team: "Spartans", position: 2, points: 8 },
        { team: "Thunder", position: 3, points: 6 },
        { team: "Champions", position: 4, points: 4 },
        { team: "Mavericks", position: 5, points: 3 },
        { team: "Vikings", position: 6, points: 2 },
        { team: "Warriors", position: 7, points: 1 },
        { team: "Rangers", position: 8, points: 0 },
      ],
    },
    {
      name: "Speed Quiz",
      description: "10 rapid-fire general knowledge questions — fastest correct answer wins each point",
      results: [
        { team: "Vikings", position: 1, points: 10 },
        { team: "Rangers", position: 2, points: 8 },
        { team: "Thunder", position: 3, points: 6 },
        { team: "Titans", position: 4, points: 4 },
        { team: "Champions", position: 5, points: 3 },
        { team: "Warriors", position: 6, points: 2 },
        { team: "Spartans", position: 7, points: 1 },
        { team: "Mavericks", position: 8, points: 0 },
      ],
    },
    {
      name: "Relay Challenge",
      description: "4-member relay passing a baton through desk obstacle course",
      results: [
        { team: "Thunder", position: 1, points: 10 },
        { team: "Titans", position: 2, points: 8 },
        { team: "Rangers", position: 3, points: 6 },
        { team: "Spartans", position: 4, points: 4 },
        { team: "Warriors", position: 5, points: 3 },
        { team: "Mavericks", position: 6, points: 2 },
        { team: "Champions", position: 7, points: 1 },
        { team: "Vikings", position: 8, points: 0 },
      ],
    },
  ]);
  logger.info("Seeded: OlympicsGames");
}

async function seedRulebook() {
  const count = await RulebookEntry.countDocuments();
  if (count > 0) return;
  await RulebookEntry.insertMany([
    {
      sport: "Chess",
      icon: "chess",
      pdfUrl: "/api/rulebook/chess.pdf",
      rules: [
        { title: "Objective", content: ["Checkmate the opponent's king to win the game.", "The game ends immediately when checkmate is delivered."] },
        { title: "Tournament Format", content: ["Round-robin format within each group.", "Win = 1 point, Draw = 0.5 points, Loss = 0 points.", "Top player from each group advances to the final.", "Tiebreaker: total time taken (less time wins)."] },
        { title: "Piece Movement", content: ["King: one square in any direction.", "Queen: any number of squares in any direction.", "Rook: any number of squares horizontally or vertically.", "Bishop: any number of squares diagonally.", "Knight: L-shaped move (2+1 squares).", "Pawn: forward one square, captures diagonally."] },
        { title: "Special Moves", content: ["Castling: king moves two squares toward a rook; rook moves to opposite side.", "En passant: pawn captures a pawn that just moved two squares.", "Promotion: pawn reaching the last rank becomes any piece (usually queen)."] },
        { title: "Time Control", content: ["Each player has 15 minutes on the clock.", "Running out of time is an automatic loss unless the opponent cannot checkmate.", "Clock is started by the game referee."] },
      ],
    },
    {
      sport: "Carrom",
      icon: "carrom",
      pdfUrl: "/api/rulebook/carrom.pdf",
      rules: [
        { title: "Objective", content: ["Pocket all your pieces (white or black) before your opponent.", "Pocket the queen to earn bonus points."] },
        { title: "Tournament Format", content: ["Group stage: each team plays 2 matches.", "Top 4 qualifiers advance based on wins, then least time taken.", "Semifinals: 1st vs 4th, 2nd vs 3rd.", "Final: winners of both semifinals."] },
        { title: "Basic Rules", content: ["Use the striker to flick and pocket carrom pieces.", "Striker must be placed within the baseline and touch both lines.", "Pocketing the striker results in a penalty — opponent gains a piece.", "The queen must be covered immediately after being pocketed."] },
        { title: "Scoring", content: ["Each white piece is worth 1 point.", "Each black piece is worth 1 point.", "Queen is worth 3 bonus points when covered.", "Board win: first to pocket all pieces + queen."] },
        { title: "Match Time", content: ["Each match is timed from first strike to final pocket.", "Fastest winning time counts toward standings.", "Maximum match time: 40 minutes."] },
      ],
    },
    {
      sport: "Jenga",
      icon: "jenga",
      pdfUrl: "/api/rulebook/jenga.pdf",
      rules: [
        { title: "Objective", content: ["Remove blocks from the tower and stack them on top without toppling the tower.", "The player/team that causes the tower to fall loses."] },
        { title: "Tournament Format", content: ["Group A and B league matches (3 matches each).", "6 crossover matches between groups.", "Group C and D formed from crossover results.", "Semifinals and Final from Group C/D winners."] },
        { title: "Basic Rules", content: ["Only one hand may be used at any time to touch the tower.", "A block may be tapped to find a loose one but must be replaced if it destabilizes the tower.", "A turn ends when the next player touches the tower or 10 seconds pass.", "The tower must stand for 10 seconds to count as a successful move."] },
        { title: "Scoring", content: ["Win = 3 points, Loss = 0 points in group stages.", "Track number of rounds survived for tiebreakers.", "Team with most blocks removed without falling wins."] },
        { title: "Match Setup", content: ["Standard 54-block Jenga tower.", "Stacking alternates direction between rows.", "Teams alternate turns within a match.", "Referee confirms tower collapse."] },
      ],
    },
    {
      sport: "Office Olympics",
      icon: "olympics",
      pdfUrl: "/api/rulebook/olympics.pdf",
      rules: [
        { title: "Overview", content: ["5-event championship across 8 office teams.", "Points awarded per event: 1st=10, 2nd=8, 3rd=6, 4th=4, 5th=3, 6th=2, 7th=1, 8th=0.", "Cumulative points determine overall ranking.", "Team with most total points is the Office Olympics Champion."] },
        { title: "Balloon Race", content: ["Teams of 4 complete an obstacle course while keeping a balloon airborne.", "If the balloon touches the ground, the team restarts that leg.", "Fastest completion time wins.", "Course must be completed in correct order."] },
        { title: "Cup Stack Challenge", content: ["One representative per team stacks 10 cups in a pyramid and then unstacks.", "Timer starts when first cup is touched.", "Cups must be fully stacked and then returned to single stack.", "Fastest legal completion wins."] },
        { title: "Memory Challenge", content: ["20 office items displayed for 60 seconds, then covered.", "Teams write as many items as they can remember in 2 minutes.", "Most correct items wins; ties broken by fastest submission."] },
        { title: "Speed Quiz", content: ["10 rapid-fire general knowledge questions.", "First team to buzz in with correct answer earns the point.", "Incorrect answer = 30-second penalty.", "Highest score after 10 questions wins."] },
        { title: "Relay Challenge", content: ["4-member relay passing a baton through a desk obstacle course.", "Each member completes one leg before passing.", "Dropped baton must be picked up before continuing.", "Fastest full relay wins."] },
      ],
    },
  ]);
  logger.info("Seeded: RulebookEntries");
}
