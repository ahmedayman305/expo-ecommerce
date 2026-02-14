import express from "express";
import path from "path";
import swaggerUi from "swagger-ui-express";
import swaggerFile from "../swagger-output.json" with { type: "json" };
import { clerkMiddleware } from "@clerk/express";
import { serve } from "inngest/express";
import { functions, inngest } from "./config/inngest.js";

import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";

const __dirname = path.resolve();
const app = express();

app.use(express.json());
app.use(clerkMiddleware());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerFile));

app.use("/api/inngest", serve({ client: inngest, functions }));

if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../admin/dist")));
  app.get("/{*any}", (req, res) => {
    res.sendFile(path.join(__dirname, "../admin", "dist", "index.html"));
  });
}

const startServer = async () => {
  await connectDB();
  app.listen(ENV.PORT, () => {
    console.log(`✅ Server is Listening on port ${ENV.PORT}`);
  });
};

startServer();
