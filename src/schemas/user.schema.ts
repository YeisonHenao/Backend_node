import { z } from "zod";
import { userRoles } from "../types/user/roles.enum";

// Valores válidos del enum de roles
const validRoles = Object.values(userRoles) as [string, ...string[]];

export const createUserSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("El correo electrónico no es válido"),
  isActive: z.boolean().default(true),
  roles: z
    .array(z.enum(validRoles))
    .nonempty("Debe incluir al menos un rol")
    .default([userRoles.USER]),
});

export const updateUserSchema = z.object({
  name: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .optional(),
  email: z.string().email("El correo electrónico no es válido").optional(),
  isActive: z.boolean().optional(),
  roles: z
    .array(z.enum(validRoles))
    .nonempty("Debe incluir al menos un rol")
    .optional(),
});

export const userIdParamSchema = z.object({
  id: z.string().regex(/^\d+$/, "El ID debe ser un número válido"),
});

// Tipos inferidos de los esquemas
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type UserIdParam = z.infer<typeof userIdParamSchema>;
