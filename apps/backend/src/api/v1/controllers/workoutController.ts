import { getAuth } from "@clerk/express";
import type { RequestHandler } from "express";

import { getOrCreateUser } from "../services/userService";
import * as workouts from "../services/workoutService";

/**
 * Identifies the current user through Clerk.
 * Guests can only retrieve shared workouts.
 */
export const identifyViewer: RequestHandler = async (
  req,
  res,
  next
) => {
  try {
    res.set("Cache-Control", "private, no-store");

    const { userId } = getAuth(req);

    if (
      !userId &&
      (
        req.headers.authorization ||
        !["GET", "HEAD"].includes(req.method)
      )
    ) {
      res.status(401).json({
        message: "Sign in to manage workouts."
      });

      return;
    }

    res.locals.viewerId = userId
      ? (await getOrCreateUser(userId)).id
      : null;

    next();

  } catch (error) {
    next(error);
  }
};

const missing = {
  message: "Workout not found"
};

/**
 * Retrieves available workouts.
 */
export const getAllWorkouts: RequestHandler = async (
  _req,
  res,
  next
) => {
  try {
    const data = await workouts.getAllWorkouts(
      res.locals.viewerId
    );

    res.status(200).json(data);

  } catch (error) {
    next(error);
  }
};

/**
 * Retrieves a single accessible workout.
 */
export const getWorkoutById: RequestHandler = async (
  req,
  res,
  next
) => {
  try {
    const id = Number(req.params.id);

    const workout = await workouts.getWorkoutById(
      id,
      res.locals.viewerId
    );

    if (!workout) {
      res.status(404).json(missing);
      return;
    }

    res.status(200).json(workout);

  } catch (error) {
    next(error);
  }
};

/**
 * Creates a personal workout.
 */
export const createWorkout: RequestHandler = async (
  req,
  res,
  next
) => {
  try {
    const workout = await workouts.createWorkout(
      res.locals.viewerId,
      req.body
    );

    res.status(201).json(workout);

  } catch (error) {
    next(error);
  }
};

/**
 * Updates a personal workout.
 */
export const updateWorkout: RequestHandler = async (
  req,
  res,
  next
) => {
  try {
    const id = Number(req.params.id);

    const workout = await workouts.updateWorkout(
      id,
      res.locals.viewerId,
      req.body
    );

    if (!workout) {
      res.status(404).json(missing);
      return;
    }

    res.status(200).json(workout);

  } catch (error) {
    next(error);
  }
};

/**
 * Deletes a personal workout.
 */
export const deleteWorkout: RequestHandler = async (
  req,
  res,
  next
) => {
  try {
    const id = Number(req.params.id);

    const removed = await workouts.deleteWorkout(
      id,
      res.locals.viewerId
    );

    if (!removed) {
      res.status(404).json(missing);
      return;
    }

    res.status(204).send();

  } catch (error) {
    next(error);
  }
};