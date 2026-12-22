# 50 — Implement Trie
Moyen · ⏱ ~25 min

## Énoncé
Écris un arbre de préfixes `Trie` :
- `insert(word)` : ajoute un mot ;
- `search(word)` : `true` si ce mot exact a été ajouté ;
- `startsWith(prefix)` : `true` si au moins un mot ajouté commence par `prefix`.

## Exemples
```ts
const trie = new Trie();
trie.insert("apple");
trie.search("apple");     // true
trie.search("app");       // false
trie.startsWith("app");   // true
```

## Syntaxe TS utile
```ts
class TrieNode {
  children = new Map<string, TrieNode>();   // un type peut se référencer lui-même
}
```

## Indices
<details><summary>Indice 1</summary>

Chaque nœud contient une `Map` lettre → nœud suivant.
</details>
<details><summary>Indice 2</summary>

Comment distinguer le mot `"app"` du simple préfixe de `"apple"` ? Marque les fins de mot.
</details>

## Vérifier
```bash
pnpm check 50
```
