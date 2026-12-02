import { Router } from "express";
import * as fitnessTipController from "../controllers/fitnessTipController";
import { validate } from "../middleware/validate";

import {
  createFitnessTipSchema,
  updateFitnessTipSchema,
  fitnessTipIdSchema
} from "../validations/fitnessTipValidation";

const router = Router();

router.get(
  "/",
  fitnessTipController.getAllFitnessTips
);

router.post(
  "/",
  validate(createFitnessTipSchema),
  fitnessTipController.createFitnessTip
);

router.put(
  "/:id",
  validate(fitnessTipIdSchema, "params"),
  validate(updateFitnessTipSchema),
  fitnessTipController.updateFitnessTip
);

router.delete(
  "/:id",
  validate(fitnessTipIdSchema, "params"),
  fitnessTipController.deleteFitnessTip
);

export default router;