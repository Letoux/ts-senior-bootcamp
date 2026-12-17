// 46 — Streams. Lance : npm run check -- 46
import type { Readable, Transform, Writable } from "node:stream";

export interface LogLine {
  ts: string;
  level: string;
  route: string;
  status: number;
  durationMs: number;
}

export interface LogStats {
  total: number;
  invalid: number;
  byLevel: Record<string, number>;
  errorRate: number;
  slowest: LogLine | null;
  routes: Record<string, { count: number; avgMs: number }>;
}

export function createLineSplitter(): Transform {
  throw new Error("TODO");
}

export async function analyzeLogs(input: Readable): Promise<LogStats> {
  throw new Error("TODO");
}

export async function filterErrors(input: Readable, output: Writable): Promise<number> {
  throw new Error("TODO");
}
