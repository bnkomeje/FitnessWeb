import { Request, Response, NextFunction } from "express";
import { ObjectSchema } from "joi";

export const validate = (
  schema: ObjectSchema,
  source: "body" | "params" = "body"
) => {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false
    });

    if (error) {
      res.status(400).json({
        message: "Validation failed",
        errors: error.details.map((detail) => detail.message)
      });
      return;
    }

    if (source === "body") {
      req.body = value;
    }

    next();
  };
};