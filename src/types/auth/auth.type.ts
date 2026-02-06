import { permissionAuth } from "./permissionAuth.type";

export interface UserAuth {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  isActive: boolean;
  roles: permissionAuth[];
}
