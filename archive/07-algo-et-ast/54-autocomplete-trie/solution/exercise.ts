// 54 — Trie : solution type.

class TrieNode {
  readonly children = new Map<string, TrieNode>();
  weight = 0; // > 0 : un mot se termine ici
}

export class Trie {
  readonly #root = new TrieNode();
  #count = 0;
  #nodes = 1;

  get count(): number {
    return this.#count;
  }
  get nodeCount(): number {
    return this.#nodes;
  }

  insert(word: string, weight = 1): void {
    const w = word.toLowerCase();
    if (w.length === 0 || !(weight > 0)) return;
    let node = this.#root;
    for (const ch of w) {
      let next = node.children.get(ch);
      if (!next) {
        next = new TrieNode();
        node.children.set(ch, next);
        this.#nodes++;
      }
      node = next;
    }
    if (node.weight === 0) this.#count++;
    node.weight += weight;
  }

  #find(prefix: string): TrieNode | undefined {
    let node: TrieNode | undefined = this.#root;
    for (const ch of prefix.toLowerCase()) {
      node = node.children.get(ch);
      if (!node) return undefined;
    }
    return node;
  }

  has(word: string): boolean {
    return (this.#find(word)?.weight ?? 0) > 0;
  }

  suggest(prefix: string, k: number): string[] {
    const start = this.#find(prefix);
    if (!start || k <= 0) return [];
    const found: [string, number][] = [];
    const walk = (node: TrieNode, word: string) => {
      if (node.weight > 0) found.push([word, node.weight]);
      for (const [ch, child] of node.children) walk(child, word + ch);
    };
    walk(start, prefix.toLowerCase());
    return found
      .sort(([wa, a], [wb, b]) => b - a || (wa < wb ? -1 : wa > wb ? 1 : 0))
      .slice(0, k)
      .map(([w]) => w);
  }

  delete(word: string): boolean {
    const chars = [...word.toLowerCase()];
    // On garde le chemin pour pouvoir élaguer en remontant.
    const path: [TrieNode, string][] = [];
    let node = this.#root;
    for (const ch of chars) {
      const next = node.children.get(ch);
      if (!next) return false;
      path.push([node, ch]);
      node = next;
    }
    if (node.weight === 0) return false;
    node.weight = 0;
    this.#count--;
    for (let i = path.length - 1; i >= 0; i--) {
      const [parent, ch] = path[i] as [TrieNode, string];
      const child = parent.children.get(ch);
      if (!child || child.weight > 0 || child.children.size > 0) break;
      parent.children.delete(ch);
      this.#nodes--;
    }
    return true;
  }
}
