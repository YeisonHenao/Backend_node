import * as fs from "fs";
import * as path from "path";
import { AuthInterface } from "../interfaces/auth.interface";
import { UserAuth } from "../types/auth.type";
import { encryptedInfo , compareEncryptedValues } from "../utils/bcrypt";

const usersFilePath = path.join(__dirname, "../data/auth.json");

export class AuthRepository implements AuthInterface {
  private users: UserAuth[] = JSON.parse(
    fs.readFileSync(usersFilePath, "utf-8"),
  );

  async loginUser(email: string, password: string): Promise<UserAuth | null> {
    const user = this.users.find(
      (u) => u.email === email && u.password === password,
    );
    return user || null;
  }
}
