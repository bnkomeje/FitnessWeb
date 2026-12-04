import { Request, Response, NextFunction } from "express";
import * as goalService from "../services/goalService";

export const getAllGoals = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const goals = await goalService.getAllGoals();
    res.status(200).json(goals);
  } catch (error) {
    next(error);
  }
};

export const createGoal = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const goal = await goalService.createGoal(req.body);
    res.status(201).json(goal);
  } catch (error) {
    next(error);
  }
};

export const deleteGoal = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    await goalService.deleteGoal(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};