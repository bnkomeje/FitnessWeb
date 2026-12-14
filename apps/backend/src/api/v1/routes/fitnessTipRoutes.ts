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
 * components:
 *   securitySchemes:
 *     FitnessWebSession:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *       description: Clerk session token for the signed-in user.
 *   schemas:
 *     FitnessTip:
 *       type: object
 *       required:
 *       - id
 *       - text
 *       - userId
 *       properties:
 *         id:
 *           type: integer
 *           example: 12
 *         text:
 *           type: string
 *           example: Take a walk after lunch
 *         userId:
 *           type: integer
 *           nullable: true
 *           description: Database owner ID. General tips have a null owner.
 *     FitnessTipInput:
 *       type: object
 *       additionalProperties: false
 *       required:
 *       - text
 *       properties:
 *         text:
 *           type: string
 *           minLength: 5
 *           pattern: '[a-zA-Z]'
 *           example: Take a walk after lunch
 *           description: At least five characters after trimming, including a letter.
 */

/**
 * @swagger
 * /fitness-tips:
 *   get:
 *     tags:
 *     - Fitness Tips
 *     summary: List general tips and any tips owned by the current user
 *     security:
 *     - FitnessWebSession: []
 *     - {}
 *     description: "Guests receive general tips only. A valid session also includes the current user\u2019s personal tips."
 *     responses:
 *       '200':
 *         description: Visible tips
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/FitnessTip'
 *       '500':
 *         description: Internal server error
 */
router.get(
  "/",
  fitnessTipController.getAllFitnessTips
);

/**
 * @swagger
 * /fitness-tips:
 *   post:
 *     tags:
 *     - Fitness Tips
 *     summary: Save a personal fitness tip
 *     security:
 *     - FitnessWebSession: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FitnessTipInput'
 *     responses:
 *       '201':
 *         description: Tip created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FitnessTip'
 *       '400':
 *         description: Invalid input or ID
 *       '401':
 *         description: Login required
 *       '500':
 *         description: Internal server error
 */
router.post(
  "/",
  validate(createFitnessTipSchema),
  fitnessTipController.createFitnessTip
);

/**
 * @swagger
 * /fitness-tips/{id}:
 *   put:
 *     tags:
 *     - Fitness Tips
 *     summary: Edit your own fitness tip
 *     security:
 *     - FitnessWebSession: []
 *     parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: integer
 *         minimum: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FitnessTipInput'
 *     responses:
 *       '200':
 *         description: Tip updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FitnessTip'
 *       '400':
 *         description: Invalid input or ID
 *       '401':
 *         description: Login required
 *       '404':
 *         description: Tip does not exist or is not owned by this user
 *       '500':
 *         description: Internal server error
 */
router.put(
  "/:id",
  validate(fitnessTipIdSchema, "params"),
  validate(updateFitnessTipSchema),
  fitnessTipController.updateFitnessTip
);

/**
 * @swagger
 * /fitness-tips/{id}:
 *   delete:
 *     tags:
 *     - Fitness Tips
 *     summary: Remove your own fitness tip
 *     security:
 *     - FitnessWebSession: []
 *     parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: integer
 *         minimum: 1
 *     responses:
 *       '204':
 *         description: Tip removed
 *       '400':
 *         description: Invalid input or ID
 *       '401':
 *         description: Login required
 *       '404':
 *         description: Tip does not exist or is not owned by this user
 *       '500':
 *         description: Internal server error
 */
router.delete(
  "/:id",
  validate(fitnessTipIdSchema, "params"),
  fitnessTipController.deleteFitnessTip
);

export default router;
