import { handleReqRes } from "../../Utilities/handleReqRes.js";
import { Router } from "express";
import { isAuthorized } from "../../Core/Controllers/user.controller.js";
import { createBoard, updateBoard } from "./board.controller.js";

const router : Router = Router()

router.post('/' , isAuthorized , handleReqRes(createBoard))

router.patch('/:id' , isAuthorized , handleReqRes(updateBoard))

export default router;