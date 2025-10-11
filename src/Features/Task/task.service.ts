import type { Types } from "mongoose"
import TaskModel from "./task.schema.js"
import type { TaskBody } from "./task.interface.js"
import { BoardService } from "../Board/board.service.js"


const createTask = async (taskData : TaskBody , userId : Types.ObjectId) => {
    const task = await TaskModel.create({...taskData , owner : userId})
    return task
    console.log(task)
}

export const TaskService = {
createTask
}