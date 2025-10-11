import type { NextFunction, Request, Response } from "express";
import type { AuthRequest } from "../Core/Interfaces/user.interface.js";

export const handleReqRes = <T extends (req: Request, res: Response, next: NextFunction) => Promise<unknown>> (controller: T) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      await controller(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};
