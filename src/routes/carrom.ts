import { Router, type IRouter } from "express";
import { CarromGroup, CarromMatch, CarromBracket } from "../models/carrom.model";

const router: IRouter = Router();

router.get("/carrom/groups", async (req, res) => {
  try {
    const groups = await CarromGroup.find().lean();
    res.json(groups.map((g) => ({ name: g.name, teams: g.teams })));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch carrom groups");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/carrom/matches", async (req, res) => {
  try {
    const matches = await CarromMatch.find().lean();
    res.json(matches.map((m) => ({
      id: m.matchId,
      group: m.group,
      round: m.round,
      team1: m.team1,
      team2: m.team2,
      winner: m.winner ?? null,
      timeTaken: m.timeTaken ?? null,
      status: m.status,
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch carrom matches");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/carrom/standings", async (req, res) => {
  try {
    const [groups, matches] = await Promise.all([
      CarromGroup.find().lean(),
      CarromMatch.find({ status: "completed" }).lean(),
    ]);

    const allTeams = groups.flatMap((g) => g.teams.map((t) => ({ team: t, group: g.name })));
    type Stat = { team: string; group: string; matchesPlayed: number; wins: number; losses: number; totalTime: number };
    const stats: Record<string, Stat> = {};
    for (const { team, group } of allTeams) {
      stats[team] = { team, group, matchesPlayed: 0, wins: 0, losses: 0, totalTime: 0 };
    }

    for (const m of matches) {
      if (!m.winner) continue;
      const loser = m.winner === m.team1 ? m.team2 : m.team1;
      if (stats[m.winner]) { stats[m.winner].wins++; stats[m.winner].matchesPlayed++; stats[m.winner].totalTime += m.timeTaken ?? 0; }
      if (stats[loser]) { stats[loser].losses++; stats[loser].matchesPlayed++; stats[loser].totalTime += m.timeTaken ?? 0; }
    }

    const sorted = Object.values(stats).sort((a, b) => b.wins - a.wins || a.totalTime - b.totalTime);
    const standings = sorted.map((s, i) => ({ rank: i + 1, ...s, qualified: i < 4 }));
    const qualifiers = standings.filter((s) => s.qualified).map((s) => s.team);

    res.json({ standings, qualifiers });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch carrom standings");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/carrom/bracket", async (req, res) => {
  try {
    const bracket = await CarromBracket.findOne().lean();
    if (!bracket) {
      res.status(404).json({ error: "No bracket found" });
      return;
    }
    res.json({
      semifinals: bracket.semifinals,
      final: bracket.final,
      champion: bracket.champion ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch carrom bracket");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
