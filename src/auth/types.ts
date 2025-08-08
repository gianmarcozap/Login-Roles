export type Role = 'admin' | 'user';

export interface Session {
  email: string;
  role: Role;
  token: string; // simulado
}
