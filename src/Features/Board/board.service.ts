import type { Types } from "mongoose"
import type { BoardBody, BoardUpdate } from "./board.interface.js"
import BoardModel from "./board.shcema.js"

const createBoard = async (boardData :BoardBody , userId : Types.ObjectId) => {
    const boardModel = await BoardModel.create({...boardData , owner : userId})
    return boardModel
}

const updateBoard = async (boardId : string , boardData : BoardUpdate) => {
    const boardModel = await BoardModel.updateOne({_id : boardId} , boardData)
    return boardModel


}

const updateBoardTasks = async (boardId : string , tasks : Types.ObjectId |string) => {
    const updatedBoard = await BoardModel.findByIdAndUpdate(
    boardId,
    { $push: { tasks: tasks } }, 
    { new: true } 
  );
}

export const BoardService = {
    createBoard,
    updateBoard,
    updateBoardTasks
}