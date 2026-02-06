import jwt, { SignOptions } from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'fallback_secret_no_usar_en_produccion';

const EXPIRES_IN = (process.env.JWT_EXPIRES_IN || '4h') as jwt.SignOptions['expiresIn'];

interface UserPayload {
  userId: string;
  email: string;
}

export const signToken = (payload: UserPayload): string => {
  const options: SignOptions = {
    expiresIn: EXPIRES_IN,
  };

  return jwt.sign({ ...payload }, SECRET, options);
};

export const verifyToken = (token: string): UserPayload => {
  return jwt.verify(token, SECRET) as UserPayload;
};