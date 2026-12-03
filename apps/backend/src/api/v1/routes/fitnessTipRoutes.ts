
import { Router } from "express";
import * as fitnessTipController from "../controllers/fitnessTipController";
import { validate } from "../middleware/validate";

import {
  createFitnessTipSchema,
  updateFitnessTipSchema,
  fitnessTipIdSchema
} from "../validations/fitnessTipValidation";

const router = Router();

/**
 * @swagger
 * /fitness-tips:
 *   get:
 *     summary: Get all fitness tips
 *     tags: [Fitness Tips]
 *     responses:
 *       200:
 *         description: Fitness tips retrieved
 *       500:
 *         description: Server error
 */
router.get("/", fitnessTipController.getAllFitnessTips);

/**
 * @swagger
 * /fitness-tips:
 *   post:
 *     summary: Add a fitness tip
 *     tags: [Fitness Tips]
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
 *                 example: Stay hydrated
 *     responses:
 *       201:
 *         description: Tip created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/", validate(createFitnessTipSchema),
  fitnessTipController.createFitnessTip);

/**
 * @swagger
 * /fitness-tips/{id}:
 *   put:
 *     summary: Update a fitness tip
 *     tags: [Fitness Tips]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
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
 *                 example: Stretch before workouts
 *     responses:
 *       200:
 *         description: Tip updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Tip not found
 *       500:
 *         description: Server error
 */
router.put("/:id", validate(fitnessTipIdSchema, "params"),
  validate(updateFitnessTipSchema), fitnessTipController.updateFitnessTip);

/**
 * @swagger
 * /fitness-tips/{id}:
 *   delete:
 *     summary: Delete a fitness tip
 *     tags: [Fitness Tips]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *     responses:
 *       204:
 *         description: Tip deleted
 *       400:
 *         description: Invalid ID
 *       404:
 *         description: Tip not found
 *       500:
 *         description: Server error
 */
router.delete("/:id", validate(fitnessTipIdSchema, "params"),
  fitnessTipController.deleteFitnessTip);

export default router;
