import http from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { createApp } from "./app.js";
import { InMemoryTaskRepository } from "./repo.js";
import { Router } from "./router.js";

let server: http.Server;
let base: string;
let repo: InMemoryTaskRepository;

beforeEach(async () => {
  repo = new InMemoryTaskRepository(() => new Date("2026-01-01T00:00:00Z"));
  server = http.createServer(createApp({ repo }));
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterEach(async () => {
  await new Promise((r) => server.close(r));
  vi.restoreAllMocks();
});

const json = (method: string, body: unknown) => ({
  method,
  headers: { "content-type": "application/json" },
  body: typeof body === "string" ? body : JSON.stringify(body),
});

describe("Router", () => {
  const r = new Router<null, string>()
    .add("GET", "/a/:x/b/:y", (_c, p) => `${p.x}-${p.y}`)
    .add("POST", "/a", () => "post");
  it("trouve et extrait les paramètres décodés", () => {
    const m = r.match("GET", "/a/1/b/hello%20world");
    expect(m.kind).toBe("found");
    if (m.kind === "found") expect(m.handler(null, m.params)).toBe("1-hello world");
  });
  it("ignore le slash final", () => expect(r.match("POST", "/a/").kind).toBe("found"));
  it("not-found et method-not-allowed", () => {
    expect(r.match("GET", "/nope")).toEqual({ kind: "not-found" });
    expect(r.match("GET", "/a/1/b")).toEqual({ kind: "not-found" });
    expect(r.match("DELETE", "/a")).toEqual({ kind: "method-not-allowed", allowed: ["POST"] });
  });
});

describe("POST /tasks", () => {
  it("crée une tâche (201 + Location)", async () => {
    const res = await fetch(`${base}/tasks`, json("POST", { title: "  Écrire les tests " }));
    expect(res.status).toBe(201);
    expect(res.headers.get("location")).toBe("/tasks/1");
    expect(res.headers.get("content-type")).toMatch(/application\/json/);
    expect(await res.json()).toEqual({ id: "1", title: "Écrire les tests", done: false, createdAt: "2026-01-01T00:00:00.000Z" });
  });
  it("400 validation avec détails", async () => {
    const res = await fetch(`${base}/tasks`, json("POST", { title: "", done: "oui" }));
    expect(res.status).toBe(400);
    const body = (await res.json()) as { error: string; details: unknown[] };
    expect(body.error).toBeTypeOf("string");
    expect(body.details.length).toBeGreaterThanOrEqual(2);
  });
  it("400 JSON invalide, 415 mauvais Content-Type", async () => {
    expect((await fetch(`${base}/tasks`, json("POST", "{oups"))).status).toBe(400);
    const res = await fetch(`${base}/tasks`, { method: "POST", body: "title=x", headers: { "content-type": "text/plain" } });
    expect(res.status).toBe(415);
  });
  it("409 titre déjà pris (insensible à la casse)", async () => {
    await fetch(`${base}/tasks`, json("POST", { title: "Doublon" }));
    expect((await fetch(`${base}/tasks`, json("POST", { title: "doublon" }))).status).toBe(409);
  });
  it("413 corps trop gros", async () => {
    const res = await fetch(`${base}/tasks`, json("POST", { title: "x".repeat(20_000) }));
    expect(res.status).toBe(413);
  });
});

describe("GET /tasks", () => {
  beforeEach(async () => {
    for (let i = 1; i <= 5; i++) await repo.create({ title: `t${i}`, done: i % 2 === 0 });
  });
  it("pagine avec des valeurs par défaut", async () => {
    const res = await fetch(`${base}/tasks`);
    expect(res.status).toBe(200);
    const body = (await res.json()) as { items: { id: string }[]; total: number; limit: number; offset: number };
    expect(body.total).toBe(5);
    expect(body.limit).toBe(20);
    expect(body.offset).toBe(0);
    expect(body.items).toHaveLength(5);
  });
  it("limit / offset / done", async () => {
    const body = (await (await fetch(`${base}/tasks?limit=1&offset=1&done=false`)).json()) as { items: { title: string }[]; total: number };
    expect(body.total).toBe(3);
    expect(body.items.map((t) => t.title)).toEqual(["t3"]);
  });
  it.each(["limit=0", "limit=101", "limit=abc", "offset=-1", "done=peut-etre"])("400 pour %s", async (q) => {
    expect((await fetch(`${base}/tasks?${q}`)).status).toBe(400);
  });
});

describe("GET / PATCH / DELETE /tasks/:id", () => {
  beforeEach(async () => {
    await repo.create({ title: "A", done: false });
  });
  it("GET 200 / 404", async () => {
    expect((await fetch(`${base}/tasks/1`)).status).toBe(200);
    const res = await fetch(`${base}/tasks/999`);
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: expect.any(String) });
  });
  it("PATCH met à jour partiellement", async () => {
    const res = await fetch(`${base}/tasks/1`, json("PATCH", { done: true }));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ id: "1", title: "A", done: true });
  });
  it("PATCH 400 / 404", async () => {
    expect((await fetch(`${base}/tasks/1`, json("PATCH", { done: "yes" }))).status).toBe(400);
    expect((await fetch(`${base}/tasks/9`, json("PATCH", { done: true }))).status).toBe(404);
  });
  it("DELETE 204 sans corps puis 404", async () => {
    const res = await fetch(`${base}/tasks/1`, { method: "DELETE" });
    expect(res.status).toBe(204);
    expect(await res.text()).toBe("");
    expect((await fetch(`${base}/tasks/1`, { method: "DELETE" })).status).toBe(404);
  });
});

describe("erreurs génériques", () => {
  it("404 route inconnue", async () => {
    const res = await fetch(`${base}/nope`);
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Route introuvable" });
  });
  it("405 avec Allow", async () => {
    const res = await fetch(`${base}/tasks`, { method: "PUT" });
    expect(res.status).toBe(405);
    expect(res.headers.get("allow")?.split(", ").sort()).toEqual(["GET", "POST"]);
  });
  it("500 sans fuite de détail", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(repo, "findById").mockRejectedValue(new Error("SELECT * FROM secret_table failed"));
    const res = await fetch(`${base}/tasks/1`);
    expect(res.status).toBe(500);
    const text = await res.text();
    expect(text).not.toContain("secret_table");
    expect(JSON.parse(text)).toEqual({ error: "Erreur interne" });
  });
});

describe("contraintes", () => {
  const app = source(import.meta.dirname, "app.ts");
  it("pas de triche de typage", () => {
    expectNoCheats(app);
    expectNoCheats(source(import.meta.dirname, "router.ts"));
  });
  it("pas de framework", () => expectNotUsed(app, /from "(express|fastify|hono|koa)/, "les frameworks HTTP"));
});
