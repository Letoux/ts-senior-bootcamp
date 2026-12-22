# 06 — Top K Frequent Elements
★ Prioritaire · Moyen · ⏱ ~20 min

## Énoncé
Renvoie les `k` valeurs les plus fréquentes de `nums`, dans n'importe quel ordre. La réponse est toujours unique.

## Exemples
```ts
topKFrequent([1, 1, 1, 2, 2, 3], 2);   // [1, 2]
topKFrequent([1], 1);   // [1]
```

## Syntaxe TS utile
```ts
[...map.entries()];                    // [cle, valeur][]
paires.sort((a, b) => b[1] - a[1]);    // tri décroissant sur la valeur
paires.slice(0, k);                    // k premiers
paires.map(([cle]) => cle);            // garder la clé
```

## Indices
<details><summary>Indice 1</summary>

Étape 1 : compter. Étape 2 : trier les paires (valeur, compte).
</details>

## Vérifier
```bash
pnpm check 06
```
