import { Document, Types } from "mongoose";

export interface IBoard {
  name: string;
  description: string;
  owner: Types.ObjectId;
  tasks : [string] //[Types.ObjectId];
  createdAt: Date;
  updatedAt: Date;
}

export type BoardBody = Pick<IBoard , 'name' | 'description'>

export type BoardUpdate = Partial<IBoard>