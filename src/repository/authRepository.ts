import * as fs from "fs";
import * as path from "path";
import { AuthInterface } from "../interfaces/auth.interface";
import { UserAuth } from "../types/auth/auth.type";
import { encryptedInfo, compareEncryptedValues } from "../utils/bcrypt";
import { prisma } from "../lib/prisma";
import { signToken } from "../lib/jwt";
import { User } from "@prisma/client";

const usersFilePath = path.join(__dirname, "../data/auth.json");

export class AuthRepository implements AuthInterface {
  private users: UserAuth[] = JSON.parse(
    fs.readFileSync(usersFilePath, "utf-8"),
  );

  async loginUser(email: string, password: string): Promise<User | null> {
    try {
      const user = await prisma.user.findUnique({
        where: { email: email },
      });

      if (!user) {
        return null;
      }

      if (!await compareEncryptedValues(password, user.password)) {
        return null;
      }

      const token = signToken({ userId: String(user.id), email: user.email });
      (user as any).token = token;

      return user;
    } catch (error) {
      return null;
    }
  }

  async createUser(
    entityUser: Omit<UserAuth, "id" | "createdAt" | "isActive">,
  ): Promise<UserAuth> {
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
