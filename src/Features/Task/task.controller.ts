import type { NextFunction, Request, Response } from "express";
import type { AuthRequest , IUserParams   , TypedRequest} from "../../Core/Interfaces/user.interface.js";
import type { TaskBody } from "./task.interface.js";
import { TaskService } from "./task.service.js";
import { BoardService } from "../Board/board.service.js";


const createTask = async (
  // req: AuthRequest,
  req : TypedRequest<TaskBody , IUserParams>,
  res: Response,
  next: NextFunction
) => {
  const taskBody: TaskBody = req.body;
  console.log(req.params.userId)
  if(!req.params.userId){
    res.status(404).json({message : 'No User Id'})
  }
  const taskService = await TaskService.createTask(taskBody, req?.params?.userId);

  const updateBoard = await BoardService.updateBoardTasks(
    taskBody.board,
    taskService._id
  );

  res.status(200).json({ message: "Task has been created Successfully!" });
};

const getTask = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Task ID is required" });
  }

  const taskService = await TaskService.getTask(id);

  res.status(200).json(taskService);
};

const deleteTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Task ID is required" });
  }

  const taskService = await TaskService.deleteTask(id);

  res.status(200).json({ message: "Task has been Deleted Successfully!" });
};

export const TaskController = { createTask, getTask, deleteTask };
