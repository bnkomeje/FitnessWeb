import { Request, Response, NextFunction } from "express";
import * as fitnessTipService from "../services/fitnessTipService";

export const getAllFitnessTips = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const tips = await fitnessTipService.getAllFitnessTips();
    res.status(200).json(tips);
  } catch (error) {
    next(error);
  }
};

export const createFitnessTip = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const tip = await fitnessTipService.createFitnessTip(req.body);
    res.status(201).json(tip);
  } catch (error) {
    next(error);
  }
};

export const updateFitnessTip = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    const tip = await fitnessTipService.updateFitnessTip(id, req.body);
    res.status(200).json(tip);
  } catch (error) {
    next(error);
  }
};

export const deleteFitnessTip = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    await fitnessTipService.deleteFitnessTip(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};