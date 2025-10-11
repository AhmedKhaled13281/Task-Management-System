import { Mongoose  , Schema , model } from "mongoose";
import type { IBoard } from "./board.interface.js";

const BoardSchema = new Schema<IBoard>({
    name : {type :String , required : true},
    description : {type : String},
    owner : { ref : 'User' , type : Schema.Types.ObjectId},
    tasks : {ref : 'Task' , type : [String]} //[Schema.Types.ObjectId]
} , {timestamps : true})

const BoardModel = model<IBoard>('Boards' , BoardSchema)

export default BoardModel