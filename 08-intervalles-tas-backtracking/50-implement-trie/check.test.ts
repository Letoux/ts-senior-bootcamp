import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { Trie } from "./exercise.js";

describe("Implement Trie", () => {
  it("distingue un mot d'un préfixe", () => {
    const trie = new Trie();
    trie.insert("apple");
    expect(trie.search("apple")).toBe(true);
    expect(trie.search("app")).toBe(false);
    expect(trie.startsWith("app")).toBe(true);
    trie.insert("app");
    expect(trie.search("app")).toBe(true);
    expect(trie.search("apple")).toBe(true);
  });
  it("ne trouve ni mot absent ni suite trop longue", () => {
    const trie = new Trie();
    trie.insert("car");
    expect(trie.search("cat")).toBe(false);
    expect(trie.startsWith("cars")).toBe(false);
    expect(trie.startsWith("b")).toBe(false);
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
