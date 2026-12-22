# 19 — Min Stack
Moyen · ⏱ ~20 min

## Énoncé
Écris une pile `MinStack` avec :
- `push(val)` : ajoute une valeur ;
- `pop()` : retire la dernière valeur ;
- `top()` : renvoie la dernière valeur sans la retirer ;
- `getMin()` : renvoie la plus petite valeur de la pile.

Les quatre opérations doivent être en O(1). `pop`, `top` et `getMin` ne sont jamais appelées sur une pile vide.

## Exemples
```ts
const stack = new MinStack();
stack.push(-2);
stack.push(0);
stack.push(-3);
stack.getMin();   // -3
stack.pop();
stack.top();      // 0
stack.getMin();   // -2
```

## Syntaxe TS utile
```ts
class Exemple {
  private items: number[] = [];
}
this.items.at(-1)!;   // le « ! » dit à TS : ce n'est pas undefined
```

## Indices
<details><summary>Indice 1</summary>

Quand tu retires le minimum, il faut retrouver le précédent. Où le garder ?
</details>
<details><summary>Indice 2</summary>

Stocke avec chaque valeur le minimum de la pile à ce moment-là.
</details>

## Vérifier
```bash
pnpm check 19
```
