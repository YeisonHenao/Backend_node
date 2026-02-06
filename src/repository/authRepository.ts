import * as fs from "fs";
import * as path from "path";
import { AuthInterface } from "../interfaces/auth.interface";
import { UserAuth } from "../types/auth/auth.type";
import { encryptedInfo, compareEncryptedValues } from "../utils/bcrypt";

const usersFilePath = path.join(__dirname, "../data/auth.json");

// Ensure the data directory and auth.json file exist
export class AuthRepository implements AuthInterface {
  private users: UserAuth[] = JSON.parse(
    fs.readFileSync(usersFilePath, "utf-8"),
  );

  // Method to login a user
  async loginUser(email: string, password: string): Promise<UserAuth | null> {
    let passwordMatch
    const user = this.users.find(
      (u) => u.email === email && (passwordMatch = compareEncryptedValues(password, u.password)),
    );
    return user || null;
  }

  // Method to create a new user
  async createUser(entityUser: Omit<UserAuth, "id" | "createdAt" | "isActive">): Promise<UserAuth> {
    const newUser: UserAuth = {
      id: this.users.length + 1,
      name: entityUser.name,
      email: entityUser.email,
      password: await encryptedInfo(entityUser.password),
      createdAt: new Date(),
      isActive: true,
      roles: entityUser.roles,
    };
    this.users.push(newUser);
    fs.writeFileSync(usersFilePath, JSON.stringify(this.users, null, 2));
    return newUser;
  }

}
