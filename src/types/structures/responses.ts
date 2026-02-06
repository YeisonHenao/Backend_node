export interface ResponseStructure<T = any> {
  status: '1' | '0';
  message: string;
  data?: T;
  error?: any
}