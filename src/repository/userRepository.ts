import * as fs from "fs";
import * as path from "path";
import { UserInterface } from "../interfaces/user.interface";
import { User } from "../types/user/user.type";

const usersFilePath = path.join(__dirname, "../data/users.json");

export class UserRepository implements UserInterface {
  
  // Lee el JSON directamente cada vez
  private readFile(): User[] {
    const raw = fs.readFileSync(usersFilePath, "utf-8");
    return JSON.parse(raw) as User[];
  }

  // Escribe el archivo reescribiendo todo
  private writeFile(users: User[]) {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), "utf-8");
  }

  async findAll(): Promise<User[]> {
    return this.readFile();
  }

  async findById(id: number): Promise<User | null> {
    const users = this.readFile();
    const user = users.find((u) => u.id === id);
    return user || null;
  }

  async create(userData: Partial<User>): Promise<User> {
    const users = this.readFile();

    const newUser: User = {
      id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
      name: userData.name || "Unnamed",
      email: userData.email || "",
      createdAt: new Date(),
      isActive: userData.isActive ?? true,
      roles: userData.roles || [],
    };

    users.push(newUser);
    this.writeFile(users);

    return newUser;
  }

  async updateById(id: number, userData: Partial<User>): Promise<User | null> {
    const users = this.readFile();

    const userIndex = users.findIndex((u) => u.id === id);

    if (userIndex === -1) return null;

    // Fusiona el objeto existente con los nuevos datos
    const existingUser = users[userIndex];
    const updatedUser: User = {
      ...existingUser,
      ...userData,
      id: existingUser.id,
    };

    users[userIndex] = updatedUser;

    this.writeFile(users);

    return updatedUser;
  }

  async deleteById(id: number): Promise<boolean> {
    const users = this.readFile();

    const userIndex = users.findIndex((u) => u.id === id);
    if (userIndex === -1) return false;

    users.splice(userIndex, 1);
    this.writeFile(users);
    return true;
  }
}
