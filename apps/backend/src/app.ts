import "dotenv/config";
import { clerkMiddleware } from "@clerk/express";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import workoutRoutes from "./api/v1/routes/workoutRoutes";
import fitnessTipRoutes from "./api/v1/routes/fitnessTipRoutes";
import goalRoutes from "./api/v1/routes/goalRoutes";
import { errorHandler } from "./api/v1/middleware/errorHandler";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger";

const app = express();

const allowedOrigin =
  process.env.FRONTEND_URL || "http://localhost:5173";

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

app.use(express.json());
/**
 * Logs request methods, status codes and response times
 * without exposing authentication tokens in URLs.
 */
app.use(morgan(":method :status :response-time ms"));
/**
 * Checks incoming requests for Clerk session tokens.
 * Makes authentication information available to controllers.
 * Individual endpoints decide whether login is required.
 */
app.use(clerkMiddleware());

app.use("/api/v1/workouts", workoutRoutes);
app.use("/api/v1/fitness-tips", fitnessTipRoutes);
app.use("/api/v1/goals", goalRoutes);

app.get("/", (req, res) => {
  res.send("FitnessWeb Backend is running!");
});

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.use(errorHandler);

export default app;