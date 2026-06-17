import { Router, type IRouter } from "express";
import { RulebookEntry } from "../models/rulebook.model";

const router: IRouter = Router();

router.get("/rulebook", async (req, res) => {
  try {
    const entries = await RulebookEntry.find().lean();
    res.json(entries.map((e) => ({
      sport: e.sport,
      icon: e.icon,
      rules: e.rules,
      pdfUrl: e.pdfUrl,
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch rulebook");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
