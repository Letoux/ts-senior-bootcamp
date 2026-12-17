// 45 — Application HTTP.
import type { IncomingMessage, ServerResponse } from "node:http";
import type { InMemoryTaskRepository } from "./repo.js";

export function createApp(deps: { repo: InMemoryTaskRepository }): (req: IncomingMessage, res: ServerResponse) => void {
  throw new Error("TODO");
}
