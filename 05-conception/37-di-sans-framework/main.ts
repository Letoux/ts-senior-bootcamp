// 37 — Composition root.
import type { UserServiceDeps } from "./service.js";

export function createApp(overrides: Partial<UserServiceDeps> = {}): { userService: unknown; deps: UserServiceDeps } {
  throw new Error("TODO");
}
