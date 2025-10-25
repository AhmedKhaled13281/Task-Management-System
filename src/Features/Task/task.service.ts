import type { Types } from "mongoose";
import TaskModel from "./task.schema.js";
import type { TaskBody  , ITaskDoc} from "./task.interface.js";
import { BoardService } from "../Board/board.service.js";
import BoardModel from "../Board/board.shcema.js";

const createTask = async (taskData: TaskBody, userId: Types.ObjectId) => {
  const task : ITaskDoc = await TaskModel.create({ ...taskData, owner: userId });
  return task;
};

const getTask = async (taskId: string) => {
  const task = await TaskModel.findOne({ _id: taskId }) as ITaskDoc;
  console.log(task)
  if (!task) {
    throw new Error(`There is no Document with this ID : ${taskId}`);
  }

  return task;
};

const deleteTask = async (taskId: string) => {
  const task = await TaskModel.findOneAndDelete({ _id: taskId });

  if (!task) {
    throw new Error(`There is no Document with this ID : ${taskId}`);
  }

  await BoardModel.updateMany({ tasks: taskId }, { $pull: { tasks: taskId } });

  return task;
};

export const TaskService = {
  createTask,
  getTask,
  deleteTask,
};
