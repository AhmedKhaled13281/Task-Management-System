import { Mongoose, Schema, model } from "mongoose";
import type { ITask } from "./task.interface.js";

const TaskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true },
    status: {
      type: String,
      enum: ["todo", "in-progress", "done"],
      default: "todo",
    },
    priority: { type: String, enum: ["low", "medium", "high"], default: "low" },
    board: { ref: "Boards", type: String  , required : true},
    assignee: { ref: "User", type: [Schema.Types.ObjectId] , required : true},
    owner : { ref : 'User' , type : Schema.Types.ObjectId},
    taskDeadline: { type: Date, default: Date.now() },
  },
  { timestamps: true }
);

const TaskModel = model<ITask>('Task' , TaskSchema)

export default TaskModel