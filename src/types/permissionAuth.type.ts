import { accessAuth } from "./access.enum";

export interface permissionAuth {
  module: string;
  access: accessAuth[];
}
