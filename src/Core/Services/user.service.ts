import type {
  IUser,
  UserSignIn,
  UserSignUp,
} from "../Interfaces/user.interface.js";
import UserModel from "../Schemas/user.schema.js";
import bcrypt from "bcrypt";
import jwt, { type JwtPayload } from "jsonwebtoken";
import type { ObjectId } from "mongoose";

const signupService = async (userData: UserSignUp) => {
  const isUserAlreadyExist = await UserModel.findOne({
    email: userData?.email,
  });

  if (isUserAlreadyExist) {
    throw new Error("User already exists");
  }

  const hashPassword = await bcrypt.hash(userData.password, 10);

  const user = await UserModel.create({
    email: userData.email,
    password: hashPassword,
    role: userData.role,
  });

  return user;
};

const signinService = async (userData: UserSignIn) => {
  const user = await UserModel.findOne({
    email: userData?.email,
  }).select("+password");

  const isPasswordCorrect = await bcrypt.compare(
    userData?.password,
    user?.password as string
  );

  return { user, isPasswordCorrect };
};

const isAuthorized = async (token: string) => {
  const isTokenVerified = jwt.verify(token, "rashad", {
    complete: true,
  });

  if (!isTokenVerified) {
    throw new Error("This token is Expired!, Please try to login again");
  }

  const data  = jwt.decode(token) as JwtPayload & { userEncryptedData?: {id : string , email : string} };

  const userData = data?.userEncryptedData

  const user = await UserModel.findOne({ _id: userData?.id });

  if (!user) {
    throw new Error("User not found!");
  }

  return user;
};

export const UserService = {
  signupService,
  signinService,
  isAuthorized,
};
