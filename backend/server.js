import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import analysisRoutes from "./routes/analysisRoutes.js";

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL?.replace(/\/$/, ""),
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS: " + origin));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Smart Resume Analyzer API is Running!");
});

app.use("/api/analyses", analysisRoutes);

// General error handler
app.use((error, req, res, next) => {
  console.error(error);

  res.status(400).json({
    message: error.message || "Something went wrong",
  });
});

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();