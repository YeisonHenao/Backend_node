import { NextFunction, Request, Response } from "express";
import { z, ZodSchema } from "zod";

export const validateBody =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: "Error de validación en el cuerpo de la solicitud",
          errors: error.issues,
        });
      }
      next(error);
    }
  };

export const validateParams =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.params);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: "Error de validación en los parámetros de la solicitud",
          errors: error.issues,
        });
      }
      next(error);
    }
  };
