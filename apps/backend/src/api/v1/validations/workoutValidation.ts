import Joi from "joi";

export const createWorkoutSchema = Joi.object({
  name: Joi.string().trim().min(4).required(),
  videoUrl: Joi.string().uri({
    scheme: ["http", "https"]
  }).allow("").optional()
});

export const updateWorkoutSchema = Joi.object({
  name: Joi.string().trim().min(4),
  videoUrl: Joi.string().uri({
    scheme: ["http", "https"]
  }).allow("")
}).min(1);

export const workoutIdSchema = Joi.object({
  id: Joi.number().integer().positive().required()
});