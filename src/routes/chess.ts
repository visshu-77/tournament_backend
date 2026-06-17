import { Router, type IRouter } from "express";
import { ChessGroup, ChessMatch, ChessFinals } from "../models/chess.model";

const router: IRouter = Router();

router.get("/chess/groups", async (req, res) => {
  try {
    const groups = await ChessGroup.find().lean();
    res.json(groups.map((g) => ({ name: g.name, players: g.players })));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch chess groups");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/chess/fixtures", async (req, res) => {
  try {
    const matches = await ChessMatch.find().lean();
    res.json(matches.map((m) => ({
      id: m.matchId,
      group: m.group,
      round: m.round,
      player1: m.player1,
      player2: m.player2,
      result: m.result ?? null,
      winner: m.winner ?? null,
      timeTaken: m.timeTaken ?? null,
      status: m.status,
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch chess fixtures");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/chess/standings", async (req, res) => {
  try {
    const [groups, matches] = await Promise.all([
      ChessGroup.find().lean(),
      ChessMatch.find({ status: "completed" }).lean(),
    ]);

    type Stat = { rank: number; player: string; group: string; matchesPlayed: number; wins: number; draws: number; losses: number; points: number; totalTime: number };

    function buildGroup(players: string[], groupName: string): Stat[] {
      const stats: Record<string, Omit<Stat, "rank">> = {};
      for (const p of players) stats[p] = { player: p, group: groupName, matchesPlayed: 0, wins: 0, draws: 0, losses: 0, points: 0, totalTime: 0 };
      for (const m of matches.filter((x) => x.group === groupName)) {
        if (!stats[m.player1] || !stats[m.player2]) continue;
        stats[m.player1].matchesPlayed++;
        stats[m.player2].matchesPlayed++;
        stats[m.player1].totalTime += m.timeTaken ?? 0;
        stats[m.player2].totalTime += m.timeTaken ?? 0;
        if (m.result === "0.5-0.5") {
          stats[m.player1].draws++; stats[m.player1].points += 0.5;
          stats[m.player2].draws++; stats[m.player2].points += 0.5;
        } else if (m.winner) {
          const loser = m.winner === m.player1 ? m.player2 : m.player1;
          stats[m.winner].wins++; stats[m.winner].points += 1;
          stats[loser].losses++;
        }
      }
      return Object.values(stats)
        .sort((a, b) => b.points - a.points || a.totalTime - b.totalTime)
        .map((s, i) => ({ rank: i + 1, ...s }));
    }

    const groupA = groups.find((g) => g.name === "Group A");
    const groupB = groups.find((g) => g.name === "Group B");

    res.json({
      groupA: buildGroup(groupA?.players ?? [], "Group A"),
      groupB: buildGroup(groupB?.players ?? [], "Group B"),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch chess standings");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/chess/finals", async (req, res) => {
  try {
    const finals = await ChessFinals.findOne().lean();
    if (!finals) {
      res.status(404).json({ error: "No finals data found" });
      return;
    }
    res.json({
      finalist1: finals.finalist1,
      finalist2: finals.finalist2,
      champion: finals.champion,
      finalMatch: {
        id: finals.finalMatch.id,
        group: finals.finalMatch.group,
        round: finals.finalMatch.round,
        player1: finals.finalMatch.player1,
        player2: finals.finalMatch.player2,
        result: finals.finalMatch.result ?? null,
        winner: finals.finalMatch.winner ?? null,
        timeTaken: finals.finalMatch.timeTaken ?? null,
        status: finals.finalMatch.status,
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch chess finals");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
