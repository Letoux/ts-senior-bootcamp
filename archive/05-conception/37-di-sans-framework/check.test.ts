import { describe, expect, it, vi } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { FakeMailer, InMemoryUserRepository, systemClock, uuidGenerator } from "./adapters.js";
import { createApp } from "./main.js";
import { createUserService, EmailTakenError, type UserServiceDeps } from "./service.js";

const FIXED = new Date("2026-03-01T10:00:00Z");

function makeDeps(over: Partial<UserServiceDeps> = {}) {
  let n = 0;
  const deps: UserServiceDeps = {
    users: new InMemoryUserRepository(),
    clock: { now: () => FIXED },
    ids: { next: () => `id-${++n}` },
    mailer: new FakeMailer(),
    logger: { warn: vi.fn() },
    ...over,
  };
  return deps;
}

describe("createUserService", () => {
  it("inscrit un utilisateur de façon déterministe", async () => {
    const deps = makeDeps();
    const svc = createUserService(deps);
    const r = await svc.register("  Ada@Example.com ", "  Ada  ");
    expect(r).toEqual({
      user: { id: "id-1", email: "ada@example.com", name: "Ada", createdAt: FIXED },
      welcomeEmailSent: true,
    });
    expect(await deps.users.findByEmail("ada@example.com")).toEqual(r.user);
  });
  it("envoie l'email de bienvenue", async () => {
    const mailer = new FakeMailer();
    await createUserService(makeDeps({ mailer })).register("a@b.c", "A");
    expect(mailer.sent).toEqual([{ to: "a@b.c", template: "welcome" }]);
  });
  it("refuse un email déjà pris (insensible à la casse)", async () => {
    const svc = createUserService(makeDeps());
    await svc.register("a@b.c", "A");
    await expect(svc.register("A@B.C", "Autre")).rejects.toBeInstanceOf(EmailTakenError);
    await expect(svc.register("a@b.c", "x")).rejects.toMatchObject({ name: "EmailTakenError" });
  });
  it("un échec d'email ne bloque pas l'inscription mais est loggé", async () => {
    const deps = makeDeps({ mailer: new FakeMailer(new Error("SMTP down")) });
    const r = await createUserService(deps).register("a@b.c", "A");
    expect(r.welcomeEmailSent).toBe(false);
    expect(await deps.users.findByEmail("a@b.c")).toBeDefined();
    expect(deps.logger.warn).toHaveBeenCalledTimes(1);
  });
  it("n'envoie pas d'email si l'inscription échoue", async () => {
    const mailer = new FakeMailer();
    const users = new InMemoryUserRepository();
    await users.insert({ id: "x", email: "a@b.c", name: "A", createdAt: FIXED });
    await expect(createUserService(makeDeps({ mailer, users })).register("a@b.c", "A")).rejects.toThrow();
    expect(mailer.sent).toEqual([]);
  });
});

describe("adaptateurs", () => {
  it("systemClock et uuidGenerator", () => {
    expect(systemClock.now()).toBeInstanceOf(Date);
    const a = uuidGenerator.next();
    expect(a).toMatch(/^[0-9a-f-]{36}$/);
    expect(uuidGenerator.next()).not.toBe(a);
  });
  it("InMemoryUserRepository", async () => {
    const repo = new InMemoryUserRepository();
    expect(await repo.findByEmail("x")).toBeUndefined();
    await repo.insert({ id: "1", email: "x", name: "X", createdAt: FIXED });
    expect((await repo.findByEmail("x"))?.id).toBe("1");
  });
});

describe("composition root", () => {
  it("assemble un service fonctionnel et accepte des remplacements", async () => {
    const { userService, deps } = createApp({ clock: { now: () => FIXED }, logger: { warn: () => {} } });
    const r = await userService.register("z@z.z", "Z");
    expect(r.user.createdAt).toBe(FIXED);
    expect(deps.mailer).toBeInstanceOf(FakeMailer);
  });
});

describe("contraintes", () => {
  const svc = source(import.meta.dirname, "service.ts");
  it("pas de triche de typage", () => {
    expectNoCheats(svc);
    expectNoCheats(source(import.meta.dirname, "adapters.ts"));
    expectNoCheats(source(import.meta.dirname, "main.ts"));
  });
  it("service.ts n'accède à aucune dépendance globale", () => {
    expectNotUsed(svc, /new Date\(|Date\.now|Math\.random|\bfetch\(|crypto|console\.|process\.env/, "les accès globaux (date, hasard, réseau, console, env)");
  });
});
