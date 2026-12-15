
import { Router } from "express";
import * as workoutController from "../controllers/workoutController";
import { validate } from "../middleware/validate";

import {
  createWorkoutSchema,
  updateWorkoutSchema,
  workoutIdSchema
} from "../validations/workoutValidation";

const router = Router();
router.use(workoutController.identifyViewer);

/**
 * @swagger
 * tags:
 *   - name: Workouts
 *     description: API for managing workouts
 */

/**
 * @swagger
 * /workouts:
 *   get:
 *     summary: Get all workouts
 *     description: Retrieves all workouts from the database.
 *     tags: [Workouts]
 *     responses:
 *       200:
 *         description: Workouts retrieved successfully
 *       500:
 *         description: Internal server error
 */
router.get(
  "/",
  workoutController.getAllWorkouts
);

/**
 * @swagger
 * /workouts/{id}:
 *   get:
 *     summary: Get a workout by ID
 *     tags: [Workouts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Unique workout ID
 *     responses:
 *       200:
 *         description: Workout retrieved successfully
 *       400:
 *         description: Invalid workout ID
 *       404:
 *         description: Workout not found
 *       500:
 *         description: Internal server error
 */
router.get(
  "/:id",
  validate(workoutIdSchema, "params"),
  workoutController.getWorkoutById
);

/**
 * @swagger
 * /workouts:
 *   post:
 *     summary: Create a new workout
 *     description: Adds a new workout to the database.
 *     tags: [Workouts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 4
 *                 example: Push-ups
 *               videoUrl:
 *                 type: string
 *                 description: HTTP or HTTPS video URL, or an empty string
 *                 example: ""
 *     responses:
 *       201:
 *         description: Workout created successfully
 *       400:
 *         description: Validation failed
 *       500:
 *         description: Internal server error
 */
router.post(
  "/",
  validate(createWorkoutSchema),
  workoutController.createWorkout
);

/**
 * @swagger
 * /workouts/{id}:
 *   put:
 *     summary: Update a workout
 *     description: Updates an existing workout in the database.
 *     tags: [Workouts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Unique workout ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 4
 *                 example: Squats
 *               videoUrl:
 *                 type: string
 *                 description: HTTP or HTTPS video URL, or an empty string
 *                 example: ""
 *     responses:
 *       200:
 *         description: Workout updated successfully
 *       400:
 *         description: Validation failed
 *       404:
 *         description: Workout not found
 *       500:
 *         description: Internal server error
 */
router.put(
  "/:id",
  validate(workoutIdSchema, "params"),
  validate(updateWorkoutSchema),
  workoutController.updateWorkout
);

/**
 * @swagger
 * /workouts/{id}:
 *   delete:
 *     summary: Delete a workout
 *     description: Removes a workout from the database.
 *     tags: [Workouts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Unique workout ID
 *     responses:
 *       204:
 *         description: Workout deleted successfully
 *       400:
 *         description: Invalid workout ID
 *       404:
 *         description: Workout not found
 *       500:
 *         description: Internal server error
 */
router.delete(
  "/:id",
  validate(workoutIdSchema, "params"),
  workoutController.deleteWorkout
);

export default router;
