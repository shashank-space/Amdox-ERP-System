import express from "express";
import cors from "cors";

import routes from "./routes";

import errorHandler from "./middleware/errorHandler.middleware";

import "./events/authEvents";
import "./events/hrEvents";
import "./events/financeEvents";
import "./events/supplyChainEvents";
import "./events/notificationEvents";
import "./events/auditEvents";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
  })
);

app.use(express.json());

app.use("/api", routes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Amdox ERP API Running",
  });
});

app.use(errorHandler);

export default app;