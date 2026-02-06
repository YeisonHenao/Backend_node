import { Request, Response } from "express";
import { AuthRepository } from "../repository/authRepository";

const authRepository = new AuthRepository();

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const user = await authRepository.loginUser(email, password);
    if (user) {
      res.status(200).json({ message: "Login successful", user });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error });
  }
};

export const registerUser = async (req: Request, res: Response) => {
  const { name, email, password, roles } = req.body;

  try {
    const newUser = await authRepository.createUser({ name, email, password, roles });
    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error });
  }
}
