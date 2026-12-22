# 10 — Closures et `this`
★ Prioritaire · ⏱ ~45 min · Niveau : intermédiaire

## Objectif
Utiliser les closures pour encapsuler de l'état et écrire des fonctions d'ordre supérieur, et ne plus jamais perdre `this` dans un callback.

## Le pont depuis Java
- Une **closure** est une fonction qui capture les variables de son contexte. En Java, les lambdas ne capturent que des variables *effectively final* ; en JS, elles capturent la **variable elle-même** (modifiable), pas sa valeur.
- `this` en Java est toujours l'instance. En JS, `this` dépend de **comment la fonction est appelée** : `obj.method()` → `obj` ; `const f = obj.method; f()` → `undefined`. Les fonctions fléchées, elles, capturent le `this` de leur contexte de définition.

## Énoncé
Dans `exercise.ts` :
1. `once(fn)` : renvoie une fonction qui appelle `fn` au premier appel seulement et renvoie ensuite toujours le premier résultat. Si le premier appel lève une exception, l'appel suivant **réessaie**. Typage : mêmes paramètres et même retour que `fn`.
2. `memoize(fn, keyFn?)` : met en cache par clé (défaut : `JSON.stringify(args)`). La fonction renvoyée expose `cache` (la `Map`) et `clear()`. Typage précis (paramètres et retour conservés).
3. `createCounter(start = 0)` : objet `{ increment, decrement, reset, value }` dont l'état est **privé** (pas de propriété `count` visible). `increment` et `decrement` renvoient la nouvelle valeur ; `reset` revient à `start`. Les méthodes doivent fonctionner même détachées (`const { increment } = counter`).
4. `createHandlers(n)` : renvoie `n` fonctions, la i-ème renvoyant `i`.
5. Corrige la classe `Ticker` : `start()` passe `this.tick` en callback à `scheduler` et le compteur ne s'incrémente pas. Corrige-la **sans modifier `start()`** (indice : la façon de déclarer `tick`).

## Contraintes
- Pas de `any`. Pas de `var`.

## Exemples
```ts
const init = once(() => { console.log("init"); return 42; });
init(); init();                // affiche "init" une seule fois, renvoie 42 deux fois
const slowSquare = memoize((n: number) => n * n);
slowSquare(4); slowSquare.cache.size;  // 1
```

## Lancer la moulinette
```bash
npm run check -- 10
```

## Indices
<details><summary>Indice 1 — once</summary>

`function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R`. Garde un drapeau `done` et le résultat dans la closure. Pour « réessayer si exception », ne passe `done` à `true` qu'après un appel réussi.
</details>
<details><summary>Indice 2 — memoize</summary>

Le type de retour : `((...args: A) => R) & { cache: Map<string, R>; clear(): void }`. Crée la fonction, puis `Object.assign(fn, { cache, clear })`.
</details>
<details><summary>Indice 3 — Ticker</summary>

Un champ initialisé avec une fonction fléchée : `tick = () => { this.count++; };`. Pourquoi ça marche ? Et quel est le coût (une fonction par instance au lieu d'une sur le prototype) ?
</details>

## Questions d'entretien liées
- Qu'est-ce qu'une closure ? Donne un cas d'usage réel.
- Quelle est la valeur de `this` dans une fonction fléchée ? dans un callback ?
- Pourquoi `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i))` affiche-t-il 3, 3, 3 ?
