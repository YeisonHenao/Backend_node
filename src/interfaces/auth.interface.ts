import { UserAuth } from "../types/auth.type";

export interface AuthInterface {
  loginUser(email: string, password: string): Promise<UserAuth | null>;
}
