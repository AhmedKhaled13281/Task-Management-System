import type { Types } from "mongoose";
import type { BoardBody, BoardUpdate } from "./board.interface.js";
import BoardModel from "./board.shcema.js";
import TaskModel from "../Task/task.schema.js";

const createBoard = async (boardData: BoardBody, userId: Types.ObjectId) => {
  const boardModel = await BoardModel.create({ ...boardData, owner: userId });
  return boardModel;
};

const updateBoard = async (boardId: string, boardData: BoardUpdate) => {
  const boardModel = await BoardModel.updateOne({ _id: boardId }, boardData);
  return boardModel;
};

const updateBoardTasks = async (
  boardId: string,
  tasks: Types.ObjectId | string
) => {
  const updatedBoard = await BoardModel.findByIdAndUpdate(
    boardId,
    { $push: { tasks: tasks } },
    { new: true }
  );
};

const deleteBoard = async (boardId: string) => {
  const deleteBoard = await BoardModel.findOneAndDelete({ _id: boardId });

  if (deleteBoard?.tasks) {
    await TaskModel.deleteMany({ _id: { $in: deleteBoard?.tasks } });
  }

  return deleteBoard
};

export const BoardService = {
  createBoard,
  updateBoard,
  updateBoardTasks,
  deleteBoard,
};
