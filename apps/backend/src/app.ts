import workoutRoutes from "./api/v1/routes/workoutRoutes";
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

app.use("/api/v1/workouts", workoutRoutes);
app.use(errorHandler);
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("FitnessWeb Backend is running!");
});

export default app;