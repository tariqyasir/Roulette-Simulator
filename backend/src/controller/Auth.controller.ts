import { RequestHandler, Request, Response } from "express";
import UserSchema from "../db/User.model";

const authSignIn: RequestHandler = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const userData = await UserSchema.findOne({
      where: { userEmail: email }
    });
    console.log(userData);
  } catch {
    res.status(500).json({ message: 'Internal server error.'});
  }
};
