import { Router, type IRouter } from "express";
import { JengaGroup, JengaMatch, JengaStandings } from "../models/jenga.model";

const router: IRouter = Router();

router.get("/jenga/groups", async (req, res) => {
  try {
    const groups = await JengaGroup.find().lean();
    res.json(groups.map((g) => ({ name: g.name, teams: g.teams })));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch jenga groups");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/jenga/matches", async (req, res) => {
  try {
    const matches = await JengaMatch.find().lean();
    res.json(matches.map((m) => ({
      id: m.matchId,
      type: m.type,
      team1: m.team1,
      team2: m.team2,
      winner: m.winner ?? null,
      rounds: m.rounds ?? null,
      status: m.status,
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch jenga matches");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/jenga/standings", async (req, res) => {
  try {
    const [groups, matches, standingsDoc] = await Promise.all([
      JengaGroup.find().lean(),
      JengaMatch.find({ status: "completed" }).lean(),
      JengaStandings.findOne().lean(),
    ]);

    const allTeams = groups.flatMap((g) => g.teams.map((t) => ({ team: t, group: g.name })));
    type Stat = { team: string; group: string; matchesPlayed: number; wins: number; losses: number; points: number };
    const stats: Record<string, Stat> = {};
    for (const { team, group } of allTeams) {
      stats[team] = { team, group, matchesPlayed: 0, wins: 0, losses: 0, points: 0 };
    }

    for (const m of matches) {
      if (!m.winner) continue;
      if (!stats[m.team1] || !stats[m.team2]) continue;
      const loser = m.winner === m.team1 ? m.team2 : m.team1;
      stats[m.winner].wins++; stats[m.winner].matchesPlayed++; stats[m.winner].points += 3;
      stats[loser].losses++; stats[loser].matchesPlayed++;
    }

    const pointsTable = Object.values(stats)
      .sort((a, b) => b.points - a.points || b.wins - a.wins)
      .map((s, i) => ({ rank: i + 1, ...s }));

    res.json({
      pointsTable,
      groupCWinners: standingsDoc?.groupCWinners ?? [],
      champion: standingsDoc?.champion ?? "",
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch jenga standings");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
