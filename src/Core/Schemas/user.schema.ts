import { Mongoose  , Schema , model } from "mongoose";
import type { IUser } from "../Interfaces/user.interface.js";


const UserSchema = new Schema<IUser>({
    userName : String,
    email: { type: String, required: true },
    password: { type: String, required: true , select: false},
    role : {type : String , enum : ['admin' , 'user'] , default : 'user'},
})

const UserModel = model<IUser>('User' , UserSchema)

export default UserModel