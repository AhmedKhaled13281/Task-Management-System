import { handleReqRes } from "../../Utilities/handleReqRes.js";
import { Router } from "express";
import { isAuthorized } from "../../Core/Controllers/user.controller.js";
import { TaskController } from "./task.controller.js";
import  { createRouter } from "../../Utilities/createRouter.js";

const taskRouter = Router()

createRouter(taskRouter , TaskController.createTask, {
  isAuthorized: true,
  reqMethod: "post",
  endpoint: "/",
});

createRouter(taskRouter , TaskController.getTask, {
  isAuthorized: true,
  reqMethod: "get",
  endpoint: "/:id",
});

createRouter(taskRouter , TaskController.deleteTask, {
  isAuthorized: true,
  reqMethod: "delete",
  endpoint: "/:id",
});

export default taskRouter;
