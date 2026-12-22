# Notes — 10 Closures et this

## Pourquoi cette solution
- **once / memoize / createCounter** reposent tous sur la même idée : des variables locales (`done`, `cache`, `count`) survivent à l'appel qui les a créées parce qu'une fonction renvoyée y fait référence. C'est l'encapsulation « à la JS », sans classe.
- `memoize` teste `cache.has(key)` et non `cache.get(key) !== undefined` : sinon un résultat `undefined` ne serait jamais mis en cache. Le `as R` après `has()` est l'un des rares casts justifiés (TS ne relie pas `has` et `get`).
- `Object.assign(fn, { cache, clear })` : une fonction est un objet, on peut lui ajouter des propriétés ; le type de retour est l'intersection.
- **Ticker** : `tick = () => {...}` est un champ initialisé à la construction, la fléchée capture le `this` de l'instance. Coût : une fonction par instance (pas sur le prototype) et la méthode n'est plus redéfinissable proprement dans une sous-classe. Alternatives : `this.tick = this.tick.bind(this)` dans le constructeur, ou `scheduler(() => this.tick())` à l'appel (si on peut modifier l'appelant).

## Pièges
- `JSON.stringify` comme clé de cache : `{a:1,b:2}` et `{b:2,a:1}` donnent des clés différentes ; `undefined` et les fonctions disparaissent ; les `Map`/`Set` deviennent `{}`.
- Un cache sans limite est une **fuite mémoire** (voir LRU, exo 43).
- `var` est « function-scoped » : une seule variable `i` partagée par toutes les closures de la boucle.

## Questions d'entretien
- *« Comment `this` est-il déterminé ? »* — Par l'appel : `obj.f()` → obj ; `f()` → undefined (strict) ; `new F()` → nouvel objet ; `f.call(x)` → x ; fléchée → `this` lexical, figé.
- *« Fuite mémoire liée aux closures ? »* — Une closure garde vivantes toutes les variables qu'elle capture ; un listener jamais retiré qui capture un gros objet l'empêche d'être collecté.
