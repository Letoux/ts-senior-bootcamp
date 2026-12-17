// 37 — Code métier pur. Lance : npm run check -- 37
// Interdits ici : new Date(, Date.now, Math.random, fetch, crypto, console, process.env

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

// TODO : ports UserRepository, Clock, IdGenerator, Mailer, Logger
export interface UserServiceDeps {}

export class EmailTakenError extends Error {}

export function createUserService(deps: UserServiceDeps): {
  register(email: string, name: string): Promise<{ user: User; welcomeEmailSent: boolean }>;
} {
  throw new Error("TODO");
}
