// 45 — Application HTTP : solution type.
import type { IncomingMessage, ServerResponse } from "node:http";
import { z } from "zod";
import type { InMemoryTaskRepository } from "./repo.js";
import { Router } from "./router.js";

const MAX_BODY_BYTES = 10 * 1024;

export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
  }
}

interface Ctx {
  req: IncomingMessage;
  url: URL;
}

interface Reply {
  status: number;
  body?: unknown;
  headers?: Record<string, string>;
}

// --- Schémas de validation (frontière HTTP) ---
const Title = z.string().trim().min(1).max(200);
const CreateTask = z.object({ title: Title, done: z.boolean().default(false) });
const PatchTask = z.object({ title: Title.optional(), done: z.boolean().optional() });
const ListQuery = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
  done: z.enum(["true", "false"]).transform((v) => v === "true").optional(),
});

async function readBody(req: IncomingMessage): Promise<string> {
  let size = 0;
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
    size += buf.length;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, "Corps trop volumineux");
    chunks.push(buf);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function readJson<T>(req: IncomingMessage, schema: z.ZodType<T>): Promise<T> {
  if (!(req.headers["content-type"] ?? "").startsWith("application/json")) {
    throw new HttpError(415, "Content-Type application/json attendu");
  }
  const raw = await readBody(req);
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new HttpError(400, "JSON invalide");
  }
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    throw new HttpError(400, "Données invalides", parsed.error.issues.map((i) => ({ path: i.path, message: i.message })));
  }
  return parsed.data;
}

export function createApp({ repo }: { repo: InMemoryTaskRepository }) {
  const router = new Router<Ctx, Promise<Reply>>()
    .add("GET", "/tasks", async ({ url }) => {
      const q = ListQuery.safeParse(Object.fromEntries(url.searchParams));
      if (!q.success) throw new HttpError(400, "Paramètres invalides", q.error.issues.map((i) => i.path.join(".")));
      const { limit, offset, done } = q.data;
      const { items, total } = await repo.list(done === undefined ? {} : { done }, limit, offset);
      return { status: 200, body: { items, total, limit, offset } };
    })
    .add("POST", "/tasks", async ({ req }) => {
      const data = await readJson(req, CreateTask);
      if (await repo.findByTitle(data.title)) throw new HttpError(409, "Titre déjà utilisé");
      const task = await repo.create(data);
      return { status: 201, body: task, headers: { location: `/tasks/${task.id}` } };
    })
    .add("GET", "/tasks/:id", async (_ctx, { id }) => {
      const task = await repo.findById(id);
      if (!task) throw new HttpError(404, "Tâche introuvable");
      return { status: 200, body: task };
    })
    .add("PATCH", "/tasks/:id", async ({ req }, { id }) => {
      if (!(await repo.findById(id))) throw new HttpError(404, "Tâche introuvable");
      const patch = await readJson(req, PatchTask);
      const clean = Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== undefined));
      const task = await repo.update(id, clean);
      return { status: 200, body: task };
    })
    .add("DELETE", "/tasks/:id", async (_ctx, { id }) => {
      if (!(await repo.delete(id))) throw new HttpError(404, "Tâche introuvable");
      return { status: 204 };
    });

  const send = (res: ServerResponse, { status, body, headers = {} }: Reply): void => {
    res.writeHead(status, body === undefined ? headers : { ...headers, "content-type": "application/json; charset=utf-8" });
    res.end(body === undefined ? undefined : JSON.stringify(body));
  };

  const handle = async (req: IncomingMessage): Promise<Reply> => {
    const url = new URL(req.url ?? "/", "http://localhost");
    const match = router.match(req.method ?? "GET", url.pathname);
    switch (match.kind) {
      case "not-found":
        return { status: 404, body: { error: "Route introuvable" } };
      case "method-not-allowed":
        return { status: 405, body: { error: "Méthode non autorisée" }, headers: { allow: match.allowed.join(", ") } };
      case "found":
        return match.handler({ req, url }, match.params);
    }
  };

  return (req: IncomingMessage, res: ServerResponse): void => {
    handle(req)
      .catch((error: unknown): Reply => {
        if (error instanceof HttpError) {
          return { status: error.status, body: error.details === undefined ? { error: error.message } : { error: error.message, details: error.details } };
        }
        console.error("Erreur inattendue", error); // côté serveur uniquement
        return { status: 500, body: { error: "Erreur interne" } };
      })
      .then((reply) => {
        if (reply.status === 413) res.setHeader("connection", "close"); // on n'a pas lu tout le corps
        send(res, reply);
      });
  };
}
