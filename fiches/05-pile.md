# Pile et pile monotone

**À reconnaître :** des éléments imbriqués, « annuler le dernier », ou « le **prochain** élément plus grand / plus petit ».

## L'idée
Le dernier arrivé est le premier traité, comme une pile d'assiettes. En TS, un simple tableau suffit : `push` et `pop`.

## Exemple concret
Tu tapes du texte, et `#` est la touche « effacer ». Que reste-t-il de `"ab#cd##e"` ?

```ts
function typeText(keys: string): string {
  const stack: string[] = [];
  for (const key of keys) {
    if (key === "#") stack.pop();
    else stack.push(key);
  }
  return stack.join("");
}

typeText("ab#cd##e"); // → "ae"
```

| Touche | a | b | # | c | d | # | # | e |
|---|---|---|---|---|---|---|---|---|
| Pile | a | ab | a | ac | acd | ac | a | **ae** |

## Code type : pile monotone
Elle contient les éléments **qui attendent une réponse**. Un nouvel élément répond à tous ceux qu'il dépasse.

```ts
// Pour chaque nombre, le prochain nombre plus grand à sa droite (-1 sinon)
function nextGreater(nums: number[]): number[] {
  const out = new Array<number>(nums.length).fill(-1);
  const waiting: number[] = []; // indices sans réponse
  for (let i = 0; i < nums.length; i++) {
    while (waiting.length > 0 && nums[waiting[waiting.length - 1]] < nums[i]) {
      out[waiting.pop()!] = nums[i];
    }
    waiting.push(i);
  }
  return out;
}

nextGreater([2, 1, 5, 3]); // → [5, 5, -1, -1]
```

Le 2 puis le 1 attendent. Le 5 arrive : il répond au 1, puis au 2. Ensuite 5 et 3 attendent sans jamais trouver de réponse.

## Complexité
O(n) en temps et en mémoire : chaque élément entre une fois et sort au plus une fois.

## Pièges
- Vérifie que la pile n'est pas vide avant de lire son sommet.
- À la fin, demande-toi ce que signifie une pile **non vide**.
- Empile les indices plutôt que les valeurs si tu as besoin d'une distance.

## S'entraîner
18 Valid Parentheses · 19 Min Stack · 20 Daily Temperatures · 21 Evaluate RPN
