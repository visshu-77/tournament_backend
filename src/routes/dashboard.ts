import { Router, type IRouter } from "express";
import { DashboardStats } from "../models/dashboard.model";

const router: IRouter = Router();

router.get("/dashboard/stats", async (req, res) => {
  try {
    const stats = await DashboardStats.findOne().lean();
    if (!stats) {
      res.status(404).json({ error: "No dashboard stats found" });
      return;
    }
    res.json({
      totalTeams: stats.totalTeams,
      totalPlayers: stats.totalPlayers,
      liveMatches: stats.liveMatches,
      upcomingMatches: stats.upcomingMatches,
      completedMatches: stats.completedMatches,
      currentChampions: stats.currentChampions,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch dashboard stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
