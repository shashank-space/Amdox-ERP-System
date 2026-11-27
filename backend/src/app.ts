import express from "express";
import cors from "cors";

import routes from "./routes";
import errorHandler from "./middleware/errorHandler.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Amdox ERP API Running"
  });
});

app.use(errorHandler);

export default app;