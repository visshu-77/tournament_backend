import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import carromRouter from "./carrom";
import chessRouter from "./chess";
import jengaRouter from "./jenga";
import olympicsRouter from "./olympics";
import rulebookRouter from "./rulebook";

const router: IRouter = Router();

router.use(healthRouter);
router.use(dashboardRouter);
router.use(carromRouter);
router.use(chessRouter);
router.use(jengaRouter);
router.use(olympicsRouter);
router.use(rulebookRouter);

export default router;
