
import "dotenv/config";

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

const allowedOrigins = [
  "http://localhost:5173",
  "https://amdox-erp-system-vert.vercel.app",
  ...(process.env.CORS_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  process.env.FRONTEND_URL?.trim().replace(/\/$/, ""),
].filter((origin): origin is string => Boolean(origin));

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.error(`CORS blocked origin: ${origin}`);
    return callback(new Error(`Origin ${origin} not allowed by CORS`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));

app.options(/.*/, cors(corsOptions));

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
