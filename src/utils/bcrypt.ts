import bcrypt from 'bcrypt';

// Función para encriptar información en la aplicación
export const encryptedInfo = (value: string) => {
  return bcrypt.hash(value, 12);
}

export const desencryptedInfo = (value: string) => {
  //TODO
  return "Pendiente";
}

export const compareEncryptedValues = (value1: string , value2: string) => {
  return bcrypt.compare(value1, value2);
}