import { createBoard, updateBoard , deleteBoard} from "./board.controller.js";
import  { createRouter } from "../../Utilities/createRouter.js";
import { Router } from "express";

const boardRouter = Router()

createRouter(boardRouter , createBoard, {
  isAuthorized: true,
  reqMethod: "post",
  endpoint: "/",
});

createRouter(boardRouter , updateBoard, {
  isAuthorized: true,
  reqMethod: "patch",
  endpoint: "/:id",
});

createRouter(boardRouter , deleteBoard, {
  isAuthorized: true,
  reqMethod: "delete",
  endpoint: "/:id",
});

export default boardRouter;