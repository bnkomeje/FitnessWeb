import Joi from "joi";

export const createFitnessTipSchema = Joi.object({
  text: Joi.string().trim().min(5).pattern(/[a-zA-Z]/).required()
}).required();

export const updateFitnessTipSchema = Joi.object({
  text: Joi.string().trim().min(5).pattern(/[a-zA-Z]/).required()
}).required();

export const fitnessTipIdSchema = Joi.object({
  id: Joi.number().integer().positive().required()
}).required();