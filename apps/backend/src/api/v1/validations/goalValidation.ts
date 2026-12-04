import Joi from "joi";

export const createGoalSchema = Joi.object({
  text: Joi.string().trim().min(5).pattern(/[a-zA-Z]/).required()
}).required();

export const goalIdSchema = Joi.object({
  id: Joi.number().integer().positive().required()
}).required();