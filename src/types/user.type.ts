import {userRoles} from './roles.enum';

export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
  isActive: boolean;
  roles: userRoles[];
}