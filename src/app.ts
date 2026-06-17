import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import { connectMongo } from "./lib/mongodb";
import { seedDatabase } from "./data/seeder";

const app: Express = express();

connectMongo()
  .then(() => seedDatabase())
  .catch((err) => {
    logger.error({ err }, "Startup DB error");
  });

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return { id: req.id, method: req.method, url: req.url?.split("?")[0] };
      },
      res(res) {
        return { statusCode: res.statusCode };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use("/api", router);

export default app;
