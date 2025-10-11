import { handleReqRes } from "../../Utilities/handleReqRes.js";
import { Router } from "express";
import { isAuthorized } from "../../Core/Controllers/user.controller.js";
import { TaskController } from "./task.controller.js";

const router : Router = Router()

router.post('/' , isAuthorized , handleReqRes(TaskController.createTask))

export default router