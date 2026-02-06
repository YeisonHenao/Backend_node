import { User } from "../types/user/user.type";

export interface UserInterface {
  findAll(): Promise<User[]>;
  findById(id: number): Promise<User | null>;
  create(userData: Partial<User>): Promise<User>;
  updateById(id: number, userData: Partial<User>): Promise<User | null>;
  deleteById(id: number): Promise<boolean>;
}
