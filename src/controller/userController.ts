import { Request, Response } from "express";
import { UserRepository } from "../repository/userRepository";

const repository = new UserRepository();

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await repository.findAll();
    if (users.length === 0) {
      return res.status(404).json({ message: "No se encontraron usuarios" });
    } else {
      return res
        .status(200)
        .json({ message: "Lista de usuarios", data: users });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error al obtener usuarios", error });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  const id = req.params.id as string;
  const userFiltered = await repository.findById(parseInt(id));

  if (userFiltered) {
    res.status(200).json({ message: "Usuario encontrado", data: userFiltered });
  } else {
    res.status(404).json({ message: "Usuario no encontrado" });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const userData = req.body;
    const newUser = await repository.create(userData);
    console.log(newUser);
    return res
      .status(201)
      .json({ message: "Usuario creado exitosamente", data: newUser });
  } catch (error) {
    return res.status(500).json({ message: "Error al crear usuario", error });
  }
};

export const updateUserById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const userData = req.body;
    const updatedUser = await repository.updateById(id, userData);

    if (updatedUser) {
      return res.status(200).json({
        message: "Usuario actualizado exitosamente",
        data: updatedUser,
      });
    } else {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error al actualizar usuario", error });
  }
};
