import type { RequestHandler } from "express";
import { Router } from "express";
import { isAuthorized } from "../Core/Controllers/user.controller.js";
import type { NextFunction, Request, Response } from "express";

//const router: Router = Router();

type Controller = RequestHandler;

interface IOptions {
  reqMethod: "get" | "post" | "put" | "patch" | "delete";
  endpoint: string;
  isAuthorized: boolean;
  middlewares?: RequestHandler[];
}

export const createRouter = (
  router: Router,
  controller: Controller,
  options: IOptions
): Router => {
  const middlwareQueue: RequestHandler[] = [];

  if (options?.isAuthorized) {
    middlwareQueue.push(isAuthorized);
  }

  if (options?.middlewares) {
    middlwareQueue.push(...options?.middlewares);
  }

  router[options.reqMethod](options.endpoint, ...middlwareQueue, controller);

  return router;
};

// export default router;
