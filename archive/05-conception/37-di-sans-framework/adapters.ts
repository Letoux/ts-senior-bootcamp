// 37 — Adaptateurs concrets.
import type { User } from "./service.js";

export class InMemoryUserRepository {
  async findByEmail(email: string): Promise<User | undefined> {
    throw new Error("TODO");
  }
  async insert(user: User): Promise<void> {
    throw new Error("TODO");
  }
}

export const systemClock = {
  now(): Date {
    throw new Error("TODO");
  },
};

export const uuidGenerator = {
  next(): string {
    throw new Error("TODO");
  },
};

export const consoleLogger = {
  warn(message: string, meta?: Record<string, unknown>): void {
    throw new Error("TODO");
  },
};

export class FakeMailer {
  readonly sent: { to: string; template: string }[] = [];
  constructor(private readonly failWith?: Error) {}
  async send(to: string, template: string): Promise<void> {
    throw new Error("TODO");
  }
}
