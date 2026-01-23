import * as fs from "fs";
import * as path from "path";
import { UserInterface } from "../interfaces/user.interface";
import { User } from "../types/user.type";

const usersFilePath = path.join(__dirname, "../data/users.json");

export class UserRepository implements UserInterface {
  private users: User[] = JSON.parse(fs.readFileSync(usersFilePath, "utf-8"));

  async findAll(): Promise<User[]> {
    return this.users;
  }

  async findById(id: number): Promise<User | null> {
    const user = this.users.find((u) => u.id === id);
    return user || null;
  }

  async create(userData: Partial<User>): Promise<User> {
    const newUser: User = {
      id: this.users.length + 1,
      name: userData.name || "Unnamed",
      email: userData.email || "",
      createdAt: new Date(),
      isActive: userData.isActive || true,
      roles: userData.roles || [],
    };
    this.users.push(newUser);
    fs.writeFileSync(usersFilePath, JSON.stringify(this.users, null, 2));
    return newUser;
  }

  async updateById(id: number, userData: Partial<User>): Promise<User | null> {
    const userIndex = this.users.findIndex((u) => u.id === id);
    if (userIndex === -1) return null;

    const updatedUser = { ...this.users[userIndex], ...userData };
    this.users[userIndex] = updatedUser;
    fs.writeFileSync(usersFilePath, JSON.stringify(this.users, null, 2));
    return updatedUser;
  }

  async deleteById(id: number): Promise<boolean> {
    const userIndex = this.users.findIndex((u) => u.id === id);
    if (userIndex === -1) return false;

    this.users.splice(userIndex, 1);
    fs.writeFileSync(usersFilePath, JSON.stringify(this.users, null, 2));
    return true;
  }
}
