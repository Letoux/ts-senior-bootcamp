# 28 — LRU Cache
★ Prioritaire · Moyen · ⏱ ~35 min

## Énoncé
Écris un cache de taille limitée qui, quand il est plein, oublie la clé **utilisée le moins récemment** :
- `new LRUCache(capacity)` : `capacity` ≥ 1 ;
- `get(key)` : renvoie la valeur, ou `-1` si la clé est absente ;
- `put(key, value)` : ajoute ou met à jour la clé. Si la capacité est dépassée, retire la clé la moins récemment utilisée.

`get` et `put` comptent tous les deux comme une utilisation, et doivent être en O(1).

## Exemples
```ts
const cache = new LRUCache(2);
cache.put(1, 10);
cache.put(2, 20);
cache.get(1);       // 10, et 1 devient la clé la plus récente
cache.put(3, 30);   // plein : retire 2
cache.get(2);       // -1
```

## Syntaxe TS utile
```ts
map.keys().next().value;   // première clé insérée (ou undefined)
map.delete(key);
class Exemple {
  constructor(private capacity: number) {}   // déclare et remplit this.capacity
}
```

## Indices
<details><summary>Indice 1</summary>

Une `Map` garde l'ordre d'insertion : la première clé est la plus ancienne.
</details>
<details><summary>Indice 2</summary>

Pour rendre une clé « récente », supprime-la puis réinsère-la.
</details>

## Vérifier
```bash
pnpm check 28
```
