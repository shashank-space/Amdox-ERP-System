import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectDatabase } from "./config/database";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`
====================================
🚀 Amdox ERP Backend Running
🌐 http://localhost:${PORT}
====================================
`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

startServer();