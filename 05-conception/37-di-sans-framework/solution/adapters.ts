// 37 — Adaptateurs concrets : solution type.
import { randomUUID } from "node:crypto";
import type { Clock, IdGenerator, Logger, Mailer, User, UserRepository } from "./service.js";

export class InMemoryUserRepository implements UserRepository {
  readonly #byId = new Map<string, User>();
  async findByEmail(email: string): Promise<User | undefined> {
    for (const u of this.#byId.values()) if (u.email === email) return u;
    return undefined;
  }
  async insert(user: User): Promise<void> {
    this.#byId.set(user.id, user);
  }
}

export const systemClock: Clock = { now: () => new Date() };

export const uuidGenerator: IdGenerator = { next: () => randomUUID() };

export const consoleLogger: Logger = {
  warn: (message, meta) => console.warn(message, meta ?? {}),
};

export class FakeMailer implements Mailer {
  readonly sent: { to: string; template: string }[] = [];
  constructor(private readonly failWith?: Error) {}
  async send(to: string, template: string): Promise<void> {
    if (this.failWith) throw this.failWith;
    this.sent.push({ to, template });
  }
}
