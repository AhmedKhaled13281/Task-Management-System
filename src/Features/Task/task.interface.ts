import type { ObjectId } from "mongoose";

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

export type TaskBody = Omit<ITask , 'owner'>