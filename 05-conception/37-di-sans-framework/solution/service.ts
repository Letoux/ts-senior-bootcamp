// 37 — Code métier pur : solution type.

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

// Ports : ce dont le métier a besoin, exprimé dans SES termes.
export interface UserRepository {
  findByEmail(email: string): Promise<User | undefined>;
  insert(user: User): Promise<void>;
}
export interface Clock {
  now(): Date;
}
export interface IdGenerator {
  next(): string;
}
export interface Mailer {
  send(to: string, template: string): Promise<void>;
}
export interface Logger {
  warn(message: string, meta?: Record<string, unknown>): void;
}

export interface UserServiceDeps {
  users: UserRepository;
  clock: Clock;
  ids: IdGenerator;
  mailer: Mailer;
  logger: Logger;
}

export class EmailTakenError extends Error {
  override readonly name = "EmailTakenError";
  constructor(readonly email: string) {
    super(`Email déjà utilisé : ${email}`);
  }
}

export function createUserService({ users, clock, ids, mailer, logger }: UserServiceDeps) {
  return {
    async register(rawEmail: string, rawName: string): Promise<{ user: User; welcomeEmailSent: boolean }> {
      const email = rawEmail.trim().toLowerCase();
      if (await users.findByEmail(email)) throw new EmailTakenError(email);

      const user: User = { id: ids.next(), email, name: rawName.trim(), createdAt: clock.now() };
      await users.insert(user);

      // L'email de bienvenue est un effet secondaire non critique : son échec ne doit pas annuler l'inscription.
      try {
        await mailer.send(email, "welcome");
        return { user, welcomeEmailSent: true };
      } catch (error) {
        logger.warn("Échec de l'envoi de l'email de bienvenue", { userId: user.id, error });
        return { user, welcomeEmailSent: false };
      }
    },
  };
}
