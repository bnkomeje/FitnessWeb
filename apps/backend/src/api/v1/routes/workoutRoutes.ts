import { Router } from "express";
import * as workoutController from "../controllers/workoutController";
import { validate } from "../middleware/validate";

import {
  createWorkoutSchema,
  updateWorkoutSchema,
  workoutIdSchema
} from "../validations/workoutValidation";

const router = Router();

router.get(
  "/",
  workoutController.getAllWorkouts
);

router.get(
  "/:id",
  validate(workoutIdSchema, "params"),
  workoutController.getWorkoutById
);

router.post(
  "/",
  validate(createWorkoutSchema),
  workoutController.createWorkout
);

router.put(
  "/:id",
  validate(workoutIdSchema, "params"),
  validate(updateWorkoutSchema),
  workoutController.updateWorkout
);

router.delete(
  "/:id",
  validate(workoutIdSchema, "params"),
  workoutController.deleteWorkout
);

export default router;