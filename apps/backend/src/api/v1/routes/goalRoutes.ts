import { Router } from "express";
import * as goalController from "../controllers/goalController";
import { validate } from "../middleware/validate";

import {
  createGoalSchema,
  goalIdSchema
} from "../validations/goalValidation";

const router = Router();

/**
 * @swagger
 * /goals:
 *   get:
 *     summary: Get all goals
 *     tags: [Goals]
 *     responses:
 *       200:
 *         description: Goals retrieved
 *       500:
 *         description: Server error
 */
router.get("/", goalController.getAllGoals);

/**
 * @swagger
 * /goals:
 *   post:
 *     summary: Add a goal
 *     tags: [Goals]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [text]
 *             properties:
 *               text:
 *                 type: string
 *                 minLength: 5
 *                 pattern: '[a-zA-Z]'
 *                 example: Complete 5 workouts this week
 *     responses:
 *       201:
 *         description: Goal created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/", validate(createGoalSchema),
  goalController.createGoal);

/**
 * @swagger
 * /goals/{id}:
 *   delete:
 *     summary: Delete a goal
 *     tags: [Goals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *     responses:
 *       204:
 *         description: Goal deleted
 *       400:
 *         description: Invalid ID
 *       404:
 *         description: Goal not found
 *       500:
 *         description: Server error
 */
router.delete("/:id", validate(goalIdSchema, "params"),
  goalController.deleteGoal);

export default router;