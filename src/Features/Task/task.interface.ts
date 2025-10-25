import type { ObjectId , Document} from "mongoose";

export interface ITask {
    title : string;
    description : string;
    status : 'todo' | 'in-progress' | 'done';
    priority: 'low' | 'medium' | 'high';
    assignee: ObjectId[];
    board: string;
    owner: ObjectId;
    taskDeadline ?: Date
}

export interface ITaskDoc extends ITask {
  createdAt?: Date;
  updatedAt?: Date;
  _id?: any
}

export type TaskBody = Omit<ITask , 'owner'>

// export type TaskResponse = ITask & IMongoDBDOc