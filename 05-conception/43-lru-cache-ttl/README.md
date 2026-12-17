# 43 — Cache LRU avec expiration
★ Prioritaire · ⏱ ~50 min · Niveau : intermédiaire

## Objectif
Implémenter un cache **LRU** (Least Recently Used) en O(1), avec expiration (TTL), callback d'éviction et statistiques. C'est l'un des sujets de live coding les plus fréquents, et un vrai besoin en back (cache de sessions, de configurations, de résultats d'API).

## Le pont depuis Java
En Java, on étend `LinkedHashMap` avec `accessOrder = true` et on surcharge `removeEldestEntry`. En JS, une `Map` **conserve l'ordre d'insertion** : supprimer puis réinsérer une clé la place en dernier. Le premier élément de `map.keys()` est donc le moins récemment utilisé. Pas besoin de liste doublement chaînée (mais sache l'expliquer : c'est ce qu'on attend si l'interviewer interdit `Map`).

## Énoncé
Dans `exercise.ts`, la classe `LRUCache<K, V>` :
1. `constructor({ maxSize, ttlMs?, now?, onEvict? })` : `maxSize` entier ≥ 1 (sinon `RangeError`) ; `ttlMs` facultatif (pas d'expiration par défaut) ; `now` horloge injectable (défaut `Date.now`) ; `onEvict(key, value, reason)` avec `reason` = `"capacity" | "expired" | "deleted"`.
2. `get(key)` : renvoie la valeur et la marque comme **récemment utilisée** ; si expirée, la supprime (`onEvict` avec `"expired"`) et renvoie `undefined`.
3. `set(key, value)` : insère ou met à jour (la clé devient la plus récente, le TTL repart de zéro). Si la taille dépasse `maxSize`, évince la moins récemment utilisée (`"capacity"`).
4. `has(key)` : comme `get` côté expiration, mais **ne change pas** l'ordre d'utilisation.
5. `delete(key)` (renvoie un booléen, `onEvict` avec `"deleted"`), `clear()` (sans callback), `size` (entrées, y compris expirées non encore purgées).
6. `stats()` → `{ hits, misses, evictions }` (les évictions comptent capacité et expiration).
7. Toutes les opérations en **O(1)** (hors `onEvict` et `clear`).

## Contraintes
- Pas de `any`. Pas de bibliothèque (`lru-cache`…).

## Exemples
```ts
const cache = new LRUCache<string, number>({ maxSize: 2 });
cache.set("a", 1); cache.set("b", 2);
cache.get("a");        // 1 → "a" devient le plus récent
cache.set("c", 3);     // évince "b"
```

## Lancer la moulinette
```bash
npm run check -- 43
```

## Indices
<details><summary>Indice 1</summary>

Stocke `{ value, expiresAt }` dans une `Map<K, Entry<V>>`. « Toucher » une clé = `map.delete(key); map.set(key, entry);`.
</details>
<details><summary>Indice 2</summary>

La plus ancienne : `map.keys().next()` (attention : `.value` peut être `undefined` si la map est vide ; utilise `.done`).
</details>

## Questions d'entretien liées
- Comment implémenter un LRU sans `Map` ordonnée ? (table de hachage + liste doublement chaînée)
- LRU vs LFU vs TTL seul : quand choisir quoi ?
- Cache en mémoire vs Redis dans une application à plusieurs instances ?
