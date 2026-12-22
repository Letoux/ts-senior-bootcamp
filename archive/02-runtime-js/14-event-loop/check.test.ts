import { describe, expect, it } from "vitest";
import { answers } from "./answers.js";
import { processInChunks, yieldToEventLoop } from "./exercise.js";
import { snippets } from "./snippets.js";

/** Exécute un extrait depuis un callback de timer, puis attend que tout soit terminé. */
function runSnippet(snippet: (log: string[]) => void): Promise<string[]> {
  return new Promise((resolve) => {
    const log: string[] = [];
    setTimeout(() => {
      snippet(log);
      setTimeout(() => resolve(log), 30);
    }, 0);
  });
}

describe("prédictions (answers.ts)", () => {
  for (const id of Object.keys(snippets) as (keyof typeof snippets)[]) {
    it(`extrait ${id}`, async () => {
      expect(answers[id], `${id} : pas encore répondu`).not.toHaveLength(0);
      const actual = await runSnippet(snippets[id]);
      expect(answers[id], `ordre réel : ${JSON.stringify(actual)}`).toEqual(actual);
    });
  }
});

describe("yieldToEventLoop", () => {
  it("laisse passer un timer programmé avant", async () => {
    const log: string[] = [];
    setTimeout(() => log.push("timer"), 0);
    await yieldToEventLoop();
    log.push("après");
    expect(log).toEqual(["timer", "après"]);
  });
  it("n'est pas une simple microtâche", async () => {
    const log: string[] = [];
    setTimeout(() => log.push("timer"), 0);
    await Promise.resolve();
    log.push("microtâche");
    await yieldToEventLoop();
    expect(log).toEqual(["microtâche", "timer"]);
  });
});

describe("processInChunks", () => {
  it("applique fn dans l'ordre", async () => {
    expect(await processInChunks([1, 2, 3, 4, 5], (x) => x * 10, 2)).toEqual([10, 20, 30, 40, 50]);
  });
  it("rend la main entre deux paquets (un timer passe au milieu)", async () => {
    const log: string[] = [];
    setTimeout(() => log.push("timer"), 0);
    await processInChunks([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], (i) => log.push(`item${i}`), 5);
    const t = log.indexOf("timer");
    expect(t).toBeGreaterThan(log.indexOf("item4"));
    expect(t).toBeLessThan(log.indexOf("item5"));
  });
  it("ne rend pas la main inutilement avant le premier paquet", async () => {
    const log: string[] = [];
    setTimeout(() => log.push("timer"), 0);
    const p = processInChunks([1, 2], (i) => log.push(`item${i}`), 5);
    expect(log).toEqual(["item1", "item2"]);
    await p;
  });
  it("entrée vide et chunkSize invalide", async () => {
    expect(await processInChunks([], (x) => x)).toEqual([]);
    await expect(processInChunks([1], (x) => x, 0)).rejects.toThrow(RangeError);
  });
});
