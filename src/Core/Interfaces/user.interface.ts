import type { ObjectId, Types } from "mongoose";
import type { NextFunction, Request, Response } from "express";

export interface IUser {
    email : string,
    password : string,
    role : string,
    userName : string,
}

export interface IUserParams {
  userId : string
}

export interface MongoDBDoc {
    _id : Types.ObjectId,
    __v : number
}

export type UserSignUp = Pick<IUser , 'email' | 'password'> & Partial<Pick<IUser , 'role'>>

export type UserSignIn = Pick<IUser , 'email' | 'password'>

export interface AuthRequest extends Request {
  user?: IUser & MongoDBDoc;
}

export type TypedRequest<B = {}, P = {}> = Request<P, {}, B>;