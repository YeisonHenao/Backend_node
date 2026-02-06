import { User } from "@prisma/client";
import { UserAuth } from "../types/auth/auth.type";

export interface AuthInterface {
  loginUser(email: string, password: string): Promise<User | null>;
}
