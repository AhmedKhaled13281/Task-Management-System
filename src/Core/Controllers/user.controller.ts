import type { NextFunction, Request, Response } from "express";
import {UserService} from "../Services/user.service.js";
import type {
  AuthRequest,
  UserSignIn,
  UserSignUp,
} from "../Interfaces/user.interface.js";
import jwt from "jsonwebtoken";

const createToken = (
  res: Response,
  userEncryptedData: { id: unknown; email: string }
) => {
  const token = jwt.sign({ userEncryptedData }, "rashad", { expiresIn: "3d" });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: true,
    expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  });

  return token;
};

export const signupController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const userData: UserSignUp = req.body;

  if (!userData.email || !userData.password) {
    return res.status(404).json({ message: "Email , Password are required!" });
  }

  const user = await UserService.signupService(userData);

  createToken(res, { id: user?._id, email: user?.email });

  return res
    .status(200)
    .json({ message: "User Has Been Created Successfully!" });
};

export const singinController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const userData: UserSignIn = req.body;

  if (!userData.email || !userData.password) {
    return res.status(404).json({ message: "Email , Password are required!" });
  }

  const userObj = await UserService.signinService(userData);

  if (!userObj.isPasswordCorrect) {
    return res.status(404).json({ message: "Password is NOT Correct!" });
  }

  createToken(res, {
    id: userObj?.user?._id,
    email: userObj?.user?.email as string,
  });

  return res.status(200).json({ message: "User Has Logged In Successfully!" });
};

export const isAuthorized = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(" ")[1] as string;

  if (!token) {
    throw new Error(`Please Login to access this route ${req.url}`);
  }

  const user = await UserService.isAuthorized(token);

  req.user = user;

  next();
};
