import { PassThrough, Readable, Writable } from "node:stream";
import { describe, expect, it } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { analyzeLogs, createLineSplitter, filterErrors } from "./exercise.js";

const line = (o: Record<string, unknown>) => JSON.stringify({ ts: "2026-01-01T00:00:00Z", level: "info", route: "/a", status: 200, durationMs: 10, ...o });

/** Découpe un texte en morceaux de taille fixe (en octets), quitte à couper les lignes et les caractères. */
function chunked(text: string, size: number): Readable {
  const buf = Buffer.from(text, "utf8");
  const parts: Buffer[] = [];
  for (let i = 0; i < buf.length; i += size) parts.push(buf.subarray(i, i + size));
  return Readable.from(parts, { objectMode: false });
}

async function collect(stream: Readable): Promise<string[]> {
  const out: string[] = [];
  for await (const x of stream) out.push(String(x));
  return out;
}

describe("createLineSplitter", () => {
  it("découpe correctement des lignes coupées entre morceaux", async () => {
    const lines = await collect(chunked("alpha\nbeta\ngamma\n", 3).pipe(createLineSplitter()));
    expect(lines).toEqual(["alpha", "beta", "gamma"]);
  });
  it("gère \\r\\n, lignes vides et absence de \\n final", async () => {
    expect(await collect(chunked("a\r\n\r\nb\n\nc", 2).pipe(createLineSplitter()))).toEqual(["a", "b", "c"]);
  });
  it("ne casse pas les caractères multi-octets coupés en deux", async () => {
    const text = "élève 🚀\nnaïve café\n";
    for (const size of [1, 2, 3, 5]) {
      expect(await collect(chunked(text, size).pipe(createLineSplitter()))).toEqual(["élève 🚀", "naïve café"]);
    }
  });
});

describe("analyzeLogs", () => {
  it("calcule les statistiques", async () => {
    const text = [
      line({ level: "info", route: "/a", status: 200, durationMs: 10 }),
      line({ level: "error", route: "/a", status: 500, durationMs: 31 }),
      "pas du json",
      JSON.stringify({ level: "info" }),
      line({ level: "warn", route: "/b", status: 404, durationMs: 300 }),
      line({ level: "info", route: "/a", status: 201, durationMs: 20 }),
      "",
    ].join("\n");
    const stats = await analyzeLogs(chunked(text, 7));
    expect(stats).toEqual({
      total: 4,
      invalid: 2,
      byLevel: { info: 2, error: 1, warn: 1 },
      errorRate: 0.25,
      slowest: JSON.parse(line({ level: "warn", route: "/b", status: 404, durationMs: 300 })),
      routes: { "/a": { count: 3, avgMs: 20 }, "/b": { count: 1, avgMs: 300 } },
    });
  });
  it("flux vide", async () => {
    expect(await analyzeLogs(Readable.from([]))).toEqual({ total: 0, invalid: 0, byLevel: {}, errorRate: 0, slowest: null, routes: {} });
  });
  it("traite 200 000 lignes générées à la volée", async () => {
    async function* generate() {
      for (let i = 0; i < 200_000; i++) yield Buffer.from(`${line({ route: `/r${i % 10}`, status: i % 100 === 0 ? 503 : 200, durationMs: i % 50 })}\n`);
    }
    const stats = await analyzeLogs(Readable.from(generate()));
    expect(stats.total).toBe(200_000);
    expect(stats.errorRate).toBeCloseTo(0.01);
    expect(Object.keys(stats.routes)).toHaveLength(10);
  }, 20_000);
});

describe("filterErrors", () => {
  it("n'écrit que les lignes en erreur", async () => {
    const text = [line({ status: 200 }), line({ status: 502, route: "/x" }), "cassé", line({ status: 503 })].join("\n");
    const out: string[] = [];
    const sink = new Writable({
      write(chunk, _e, cb) {
        out.push(String(chunk));
        cb();
      },
    });
    const n = await filterErrors(chunked(text, 5), sink);
    expect(n).toBe(2);
    expect(out.join("").trim().split("\n").map((l) => JSON.parse(l).status)).toEqual([502, 503]);
  });
  it("respecte la contre-pression d'une sortie lente", async () => {
    async function* many() {
      for (let i = 0; i < 2000; i++) yield Buffer.from(`${line({ status: 500 })}\n`);
    }
    let written = 0;
    const slow = new Writable({
      highWaterMark: 16,
      write(_c, _e, cb) {
        written++;
        setImmediate(cb);
      },
    });
    expect(await filterErrors(Readable.from(many()), slow)).toBe(2000);
    expect(written).toBe(2000);
  });
  it("propage une erreur de la source", async () => {
    const input = new PassThrough();
    const p = filterErrors(input, new Writable({ write: (_c, _e, cb) => cb() }));
    input.destroy(new Error("disque débranché"));
    await expect(p).rejects.toThrow("disque débranché");
  });
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de lecture complète en mémoire", () => expectNotUsed(src, /readFile|\.toArray\(/, "readFile / toArray"));
});
