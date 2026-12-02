import workoutRoutes from "./api/v1/routes/workoutRoutes";
import fitnessTipRoutes from "./api/v1/routes/fitnessTipRoutes";
import { errorHandler } from "./api/v1/middleware/errorHandler";
import cors from "cors";
import express from "express";
import morgan from "morgan";

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/v1/workouts", workoutRoutes);
app.use("/api/v1/fitness-tips", fitnessTipRoutes);

app.get("/", (req, res) => {
  res.send("FitnessWeb Backend is running!");
});

app.use(errorHandler);

export default app;