import { Router, type IRouter } from "express";
import { OlympicsGame } from "../models/olympics.model";

const router: IRouter = Router();

function buildRankings(games: Array<{ name: string; results: Array<{ team: string; points: number }> }>) {
  const totals: Record<string, { totalPoints: number; gamePoints: Record<string, number> }> = {};
  for (const g of games) {
    for (const r of g.results) {
      if (!totals[r.team]) totals[r.team] = { totalPoints: 0, gamePoints: {} };
      totals[r.team].totalPoints += r.points;
      totals[r.team].gamePoints[g.name] = r.points;
    }
  }
  return Object.entries(totals)
    .sort(([, a], [, b]) => b.totalPoints - a.totalPoints)
    .map(([name, data], i) => ({ name, rank: i + 1, ...data }));
}

router.get("/olympics/teams", async (req, res) => {
  try {
    const games = await OlympicsGame.find().lean();
    res.json(buildRankings(games));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch olympics teams");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/olympics/games", async (req, res) => {
  try {
    const games = await OlympicsGame.find().lean();
    res.json(games.map((g) => ({ name: g.name, description: g.description, results: g.results })));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch olympics games");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/olympics/standings", async (req, res) => {
  try {
    const games = await OlympicsGame.find().lean();
    const rankings = buildRankings(games);
    res.json({ rankings, champion: rankings[0]?.name ?? "" });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch olympics standings");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
