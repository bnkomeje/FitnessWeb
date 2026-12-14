import { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import * as fitnessTipService from "../services/fitnessTipService";
import { getOrCreateUser } from "../services/userService";

/**
 * Retrieves fitness tips based on the user's login status.
 * Guests receive general tips while logged-in users
 * also receive their personal tips.
 */
export const getAllFitnessTips = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = getAuth(req);

    const user = userId
      ? await getOrCreateUser(userId)
      : null;

    const tips = await fitnessTipService.getAllFitnessTips(
      user?.id
    );

    res.set("Cache-Control", "private, no-store");
    res.status(200).json(tips);
  } catch (error) {
    next(error);
  }
};

/**
 * Creates a personal fitness tip for an authenticated user.
 * Returns 401 when the user is not logged in.
 */
export const createFitnessTip = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ message: "Login required" });
      return;
    }

    const user = await getOrCreateUser(userId);

    const tip = await fitnessTipService.createFitnessTip(
      req.body.text,
      user.id
    );

    res.status(201).json(tip);
  } catch (error) {
    next(error);
  }
};

/**
 * Updates a fitness tip owned by the authenticated user.
 * Prevents users from editing another user's tips.
 */
export const updateFitnessTip = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ message: "Login required" });
      return;
    }

    const user = await getOrCreateUser(userId);
    const id = Number(req.params.id);

    const tip = await fitnessTipService.updateFitnessTip(
      id,
      req.body.text,
      user.id
    );

    res.status(200).json(tip);
  } catch (error) {
    next(error);
  }
};

/**
 * Deletes a fitness tip owned by the authenticated user.
 * Returns 204 when deletion is successful.
 */
export const deleteFitnessTip = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ message: "Login required" });
      return;
    }

    const user = await getOrCreateUser(userId);
    const id = Number(req.params.id);

    await fitnessTipService.deleteFitnessTip(id, user.id);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};