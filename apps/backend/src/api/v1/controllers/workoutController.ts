import { Request, Response, NextFunction } from "express";
import * as workoutService from "../services/workoutService";

export const getAllWorkouts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const workouts = await workoutService.getAllWorkouts();
    res.status(200).json(workouts);
  } catch (error) {
    next(error);
  }
};

export const getWorkoutById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    const workout = await workoutService.getWorkoutById(id);

    if (!workout) {
      res.status(404).json({ message: "Workout not found" });
      return;
    }

    res.status(200).json(workout);
  } catch (error) {
    next(error);
  }
};

export const createWorkout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const workout = await workoutService.createWorkout(req.body);
    res.status(201).json(workout);
  } catch (error) {
    next(error);
  }
};

export const updateWorkout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    const workout = await workoutService.updateWorkout(id, req.body);
    res.status(200).json(workout);
  } catch (error) {
    next(error);
  }
};

export const deleteWorkout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    await workoutService.deleteWorkout(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};