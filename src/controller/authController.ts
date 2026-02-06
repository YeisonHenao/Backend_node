import { Request, response, Response } from "express";
import { AuthRepository } from "../repository/authRepository";
import { ResponseStructure } from "../types/structures/responses";

const authRepository = new AuthRepository();

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const user = await authRepository.loginUser(email, password);

    const response: ResponseStructure = {
      status: user ? "1" : "0",
      message: user ? "Inicio de sesión exitoso" : "Correo electrónico o contraseña inválidos",
      data: user || null,
      error: user ? null : ["Credenciales inválidas"],
    }

    if (user) {
      res.status(200).json(response);
    } else {
      res.status(401).json(response);
    }
  } catch (error) {
    const detailedResponse: ResponseStructure = {
      status: "0",
      message: "Error interno del servidor",
      data: null,
      error: [String(error)],
    }
    res.status(500).json(detailedResponse);
  }
};

export const registerUser = async (req: Request, res: Response) => {
  const { name, email, password, roles } = req.body;

  try {
    const newUser = await authRepository.createUser({ name, email, password, roles });
    res.status(201).json({ message: "Usuario registrado exitosamente", user: newUser });
  } catch (error) {
    res.status(500).json({ message: "Error interno del servidor", error });
  }
}
