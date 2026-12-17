// 53 — Tri topologique : solution type.

export type Graph = Record<string, readonly string[]>;

export class CycleError extends Error {
  override readonly name = "CycleError";
  constructor(readonly cycle: string[]) {
    super(`Dépendance circulaire : ${cycle.join(" -> ")}`);
  }
}

/** Dépendances internes uniquement (les paquets externes sont ignorés). */
const internalDeps = (graph: Graph, pkg: string): string[] => (graph[pkg] ?? []).filter((d) => Object.hasOwn(graph, d));

/** Graphe inversé : paquet → paquets qui en dépendent. */
function dependents(graph: Graph): Map<string, string[]> {
  const rev = new Map<string, string[]>(Object.keys(graph).map((p) => [p, []]));
  for (const pkg of Object.keys(graph)) for (const dep of internalDeps(graph, pkg)) rev.get(dep)?.push(pkg);
  return rev;
}

function findCycle(graph: Graph): string[] {
  const state = new Map<string, "visiting" | "done">();
  const stack: string[] = [];
  const visit = (pkg: string): string[] | undefined => {
    state.set(pkg, "visiting");
    stack.push(pkg);
    for (const dep of internalDeps(graph, pkg).toSorted()) {
      if (state.get(dep) === "visiting") return [...stack.slice(stack.indexOf(dep)), dep];
      if (!state.has(dep)) {
        const found = visit(dep);
        if (found) return found;
      }
    }
    stack.pop();
    state.set(pkg, "done");
    return undefined;
  };
  for (const pkg of Object.keys(graph).toSorted()) {
    if (!state.has(pkg)) {
      const found = visit(pkg);
      if (found) return found;
    }
  }
  return [];
}

export function buildLevels(graph: Graph): string[][] {
  const rev = dependents(graph);
  const inDegree = new Map(Object.keys(graph).map((p) => [p, internalDeps(graph, p).length]));
  let current = [...inDegree].filter(([, d]) => d === 0).map(([p]) => p);
  const levels: string[][] = [];
  let placed = 0;
  while (current.length > 0) {
    current.sort();
    levels.push(current);
    placed += current.length;
    const next: string[] = [];
    for (const pkg of current) {
      for (const user of rev.get(pkg) ?? []) {
        const d = (inDegree.get(user) ?? 0) - 1;
        inDegree.set(user, d);
        if (d === 0) next.push(user);
      }
    }
    current = next;
  }
  if (placed < inDegree.size) throw new CycleError(findCycle(graph));
  return levels;
}

export function buildOrder(graph: Graph): string[] {
  // Kahn avec un ensemble de « prêts » pris par ordre alphabétique (déterministe).
  const rev = dependents(graph);
  const inDegree = new Map(Object.keys(graph).map((p) => [p, internalDeps(graph, p).length]));
  const ready = [...inDegree].filter(([, d]) => d === 0).map(([p]) => p);
  const order: string[] = [];
  while (ready.length > 0) {
    ready.sort(); // pour de très grands graphes, un tas (file de priorité) serait préférable
    const pkg = ready.shift() as string;
    order.push(pkg);
    for (const user of rev.get(pkg) ?? []) {
      const d = (inDegree.get(user) ?? 0) - 1;
      inDegree.set(user, d);
      if (d === 0) ready.push(user);
    }
  }
  if (order.length < inDegree.size) throw new CycleError(findCycle(graph));
  return order;
}

export function affected(graph: Graph, changed: readonly string[]): string[] {
  const rev = dependents(graph);
  const hit = new Set<string>();
  const queue = changed.filter((p) => Object.hasOwn(graph, p));
  for (let p = queue.shift(); p !== undefined; p = queue.shift()) {
    if (hit.has(p)) continue;
    hit.add(p);
    queue.push(...(rev.get(p) ?? []));
  }
  return buildOrder(graph).filter((p) => hit.has(p));
}
