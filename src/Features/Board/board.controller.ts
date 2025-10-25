import type { NextFunction, Request, Response } from "express";
import type { AuthRequest } from "../../Core/Interfaces/user.interface.js";
import type { BoardBody } from "./board.interface.js";
import { BoardService } from "./board.service.js";

export const createBoard = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const boardData: BoardBody = req.body;

  if (!boardData.name || !boardData.description) {
    throw new Error("Please send Name and Description!");
  }

  const boardService = await BoardService.createBoard(boardData, req.user!._id);

  return res
    .status(200)
    .json({ message: "Board Has been Created Successfully!" });
};

export const updateBoard = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;

  if (!id) {
    return res.status(404).json({ message: "Board ID  is not Existed" });
  }

  const boardData: BoardBody = req.body;
  const boardService = await BoardService.updateBoard(id, boardData);

  return res
    .status(200)
    .json({ message: "Board Has been Updated Successfully!" });
};

export const deleteBoard = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;

  if (!id) {
    return res.status(404).json({ message: "Board ID  is not Existed" });
  }

  const boardService = await BoardService.deleteBoard(id);

  return res
    .status(200)
    .json({ message: "Board Has been Deleted Successfully!" });
};
