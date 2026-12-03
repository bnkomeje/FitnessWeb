
import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import workoutRoutes from "./api/v1/routes/workoutRoutes";
import { errorHandler } from "./api/v1/middleware/errorHandler";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger";

const app = express();

const allowedOrigin =
  process.env.FRONTEND_URL || "http://localhost:5173";

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === allowedOrigin) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);


app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("FitnessWeb Backend is running!");
});

app.use("/api/v1/workouts", workoutRoutes);

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// Error handling middleware
app.use(errorHandler);

export default app;
