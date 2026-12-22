// 46 — Streams : solution type.
import { type Readable, Transform, type Writable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { StringDecoder } from "node:string_decoder";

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
  const decoder = new StringDecoder("utf8"); // garde les octets d'un caractère coupé en deux
  let rest = "";
  const emit = (stream: Transform, text: string) => {
    const lines = text.split("\n");
    rest = lines.pop() ?? ""; // la dernière portion est peut-être incomplète
    for (const line of lines) {
      const clean = line.endsWith("\r") ? line.slice(0, -1) : line;
      if (clean.length > 0) stream.push(clean);
    }
  };
  return new Transform({
    readableObjectMode: true,
    transform(chunk: Buffer, _encoding, callback) {
      emit(this, rest + decoder.write(chunk));
      callback();
    },
    flush(callback) {
      emit(this, `${rest}${decoder.end()}\n`); // force l'émission de la dernière ligne
      callback();
    },
  });
}

function parseLine(raw: string): LogLine | null {
  let v: unknown;
  try {
    v = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof v !== "object" || v === null) return null;
  const o = v as Record<string, unknown>;
  if (
    typeof o.ts !== "string" ||
    typeof o.level !== "string" ||
    typeof o.route !== "string" ||
    typeof o.status !== "number" ||
    typeof o.durationMs !== "number"
  ) {
    return null;
  }
  return { ts: o.ts, level: o.level, route: o.route, status: o.status, durationMs: o.durationMs };
}

export async function analyzeLogs(input: Readable): Promise<LogStats> {
  let total = 0;
  let invalid = 0;
  let errors = 0;
  let slowest: LogLine | null = null;
  const byLevel: Record<string, number> = {};
  const routes = new Map<string, { count: number; sumMs: number }>();

  // input.pipe(splitter) : pour une simple consommation, for await gère la contre-pression.
  for await (const raw of input.pipe(createLineSplitter())) {
    const line = parseLine(String(raw));
    if (!line) {
      invalid++;
      continue;
    }
    total++;
    byLevel[line.level] = (byLevel[line.level] ?? 0) + 1;
    if (line.status >= 500) errors++;
    if (!slowest || line.durationMs > slowest.durationMs) slowest = line;
    const r = routes.get(line.route) ?? { count: 0, sumMs: 0 };
    r.count++;
    r.sumMs += line.durationMs;
    routes.set(line.route, r);
  }

  return {
    total,
    invalid,
    byLevel,
    errorRate: total === 0 ? 0 : errors / total,
    slowest,
    routes: Object.fromEntries([...routes].map(([route, r]) => [route, { count: r.count, avgMs: Math.round(r.sumMs / r.count) }])),
  };
}

export async function filterErrors(input: Readable, output: Writable): Promise<number> {
  let written = 0;
  await pipeline(
    input,
    createLineSplitter(),
    async function* (lines: AsyncIterable<string>) {
      for await (const raw of lines) {
        const line = parseLine(raw);
        if (line && line.status >= 500) {
          written++;
          yield `${JSON.stringify(line)}\n`;
        }
      }
    },
    output,
  );
  return written;
}
