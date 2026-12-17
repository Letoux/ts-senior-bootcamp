// 37 — Composition root : solution type.
// Le SEUL endroit qui connaît les implémentations concrètes.
import { consoleLogger, FakeMailer, InMemoryUserRepository, systemClock, uuidGenerator } from "./adapters.js";
import { createUserService, type UserServiceDeps } from "./service.js";

export function createApp(overrides: Partial<UserServiceDeps> = {}) {
  const deps: UserServiceDeps = {
    users: new InMemoryUserRepository(),
    clock: systemClock,
    ids: uuidGenerator,
    mailer: new FakeMailer(), // en production : un adaptateur SMTP / API d'emailing
    logger: consoleLogger,
    ...overrides,
  };
  return { userService: createUserService(deps), deps };
}
