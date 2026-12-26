
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to SyncDoc Backend API"
  });
});

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "SyncDoc server is running"
  });
});

app.listen(PORT, () => {
  console.log(`SyncDoc server running on port ${PORT}`);
});
