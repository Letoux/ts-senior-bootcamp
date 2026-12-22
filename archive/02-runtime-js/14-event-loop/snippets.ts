// Les 6 extraits du quiz (NE PAS MODIFIER).
// Chaque extrait écrit dans `log`. La moulinette l'exécute depuis un callback de setTimeout
// (comme s'il s'agissait du code d'un handler), puis attend que tout soit terminé.

export type Snippet = (log: string[]) => void;

export const snippets: Record<"s1" | "s2" | "s3" | "s4" | "s5" | "s6", Snippet> = {
  // Extrait 1 : synchrone, timer et promesse
  s1: (log) => {
    log.push("A");
    setTimeout(() => log.push("B"), 0);
    Promise.resolve().then(() => log.push("C"));
    log.push("D");
  },

  // Extrait 2 : async / await
  s2: (log) => {
    async function f() {
      log.push("f1");
      await null;
      log.push("f2");
    }
    log.push("start");
    void f();
    log.push("end");
  },

  // Extrait 3 : nextTick, promesse, queueMicrotask
  s3: (log) => {
    Promise.resolve().then(() => log.push("promise"));
    queueMicrotask(() => log.push("microtask"));
    process.nextTick(() => log.push("nextTick"));
    log.push("sync");
  },

  // Extrait 4 : setTimeout(0) vs setImmediate (depuis un callback de timer)
  s4: (log) => {
    setTimeout(() => log.push("timeout"), 0);
    setImmediate(() => log.push("immediate"));
  },

  // Extrait 5 : deux chaînes de promesses entrelacées
  s5: (log) => {
    Promise.resolve()
      .then(() => log.push("a1"))
      .then(() => log.push("a2"));
    Promise.resolve()
      .then(() => log.push("b1"))
      .then(() => log.push("b2"));
  },

  // Extrait 6 : un timer qui programme une microtâche, et inversement
  s6: (log) => {
    setTimeout(() => {
      log.push("t1");
      Promise.resolve().then(() => log.push("t1-micro"));
    }, 0);
    setTimeout(() => log.push("t2"), 0);
    Promise.resolve().then(() => {
      log.push("m1");
      setTimeout(() => log.push("m1-timer"), 0);
    });
  },
};
