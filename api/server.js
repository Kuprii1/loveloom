import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import { createServer } from "http";
import { existsSync } from "fs";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import matchRoutes from "./routes/matchRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { connectDB } from "./config/db.js";
import { initializeSocket } from "./socket/socket.server.js";

dotenv.config();

const app = express();
const httpServer = createServer(app);
const PORT = process.env.PORT || 5500;

const __dirname = path.resolve();
initializeSocket(httpServer);

app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));

app.use(cookieParser());

// CORS налаштування для production на Render
const allowedOrigins = process.env.NODE_ENV === "production"
  ? [
      "https://loveloom.onrender.com",
      process.env.CLIENT_URL,
    ].filter(Boolean)
  : process.env.CLIENT_URL;

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/admin/dashboard/", adminRoutes);

if (process.env.NODE_ENV === "production") {
  const staticPath = path.join(__dirname, "/client/dist");
  const indexPath = path.resolve(__dirname, "client", "dist", "index.html");

  if (existsSync(staticPath)) {
    console.log("Serving static files from:", staticPath);
    app.use(express.static(staticPath));

    app.get("*", (req, res) => {
      if (existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).json({ message: "Frontend build not found" });
      }
    });
  } else {
    console.warn("Static files directory not found:", staticPath);
    console.warn("Make sure to run 'npm run build' before deploying");
  }
}

httpServer.listen(PORT, "0.0.0.0", () => {
  console.log(`Server started on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  connectDB();
});
