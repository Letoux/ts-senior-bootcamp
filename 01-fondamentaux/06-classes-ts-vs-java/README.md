# 06 — Classes : ce qui change par rapport à Java
⏱ ~50 min · Niveau : fondamental

## Objectif
Écrire des classes TS idiomatiques (vraie encapsulation, parameter properties, classes abstraites, factory) et savoir quand préférer la composition.

## Le pont depuis Java
| Java | TS |
|---|---|
| `private int x;` | `private x` (**compilation seulement**) ou `#x` (vraiment privé au runtime) |
| constructeur qui recopie ses paramètres dans des champs | *parameter properties* : `constructor(private readonly repo: Repo) {}` |
| `abstract class`, `@Override` | `abstract class`, `override` (exigé par `noImplicitOverride`) |
| surcharge de constructeurs | un seul constructeur ; on utilise des **factories statiques** |
| `implements` obligatoire | `implements` facultatif (typage structurel) mais documente et vérifie |
| `class MyException extends Exception` | `class MyError extends Error` + `this.name = "MyError"` |

## Énoncé
Dans `exercise.ts` :
1. `InsufficientFundsError extends Error` avec `name === "InsufficientFundsError"` et les propriétés `readonly requested` et `readonly available`.
2. `BaseAccount` (abstraite, `implements Account`) :
   - solde dans un champ **`#balance`** (invisible de l'extérieur, même au runtime) ;
   - `id` et `clock` en *parameter properties* (`clock` par défaut : `() => new Date()`) ;
   - `deposit(amount)` / `withdraw(amount)` : `RangeError` si `amount` n'est pas un nombre fini > 0 ;
   - `withdraw` prélève `amount + fee(amount)` ; si le solde passerait sous `-overdraftLimit()`, lève `InsufficientFundsError` (sans rien modifier) ;
   - `history()` renvoie une **copie** des transactions (`deposit`, `withdraw`, `fee`, chacune avec `amount` positif et `at`). Une transaction `fee` est enregistrée seulement si les frais sont > 0 ;
   - méthodes abstraites `protected fee(amount)` et `protected overdraftLimit()`.
3. `CheckingAccount` : découvert autorisé configurable (constructeur), pas de frais.
4. `SavingsAccount` : pas de découvert, frais de retrait de 1 % avec un minimum de 1.
5. `openAccount(kind, id, options?)` : factory qui renvoie un `Account`.
6. **Composition** : `AuditedAccount implements Account` enveloppe n'importe quel `Account` et ajoute dans `log` une ligne par opération réussie ou échouée : `"deposit 100 ok"`, `"withdraw 500 KO InsufficientFundsError"`. Pas d'héritage.

## Contraintes
- Pas de `any`. Le solde doit être en `#private`.

## Exemples
```ts
const acc = new SavingsAccount("S1");
acc.deposit(1000);
acc.withdraw(200);       // frais = max(1, 2) = 2
acc.balance();           // 798
JSON.stringify(acc);     // ne contient pas le solde
```

## Lancer la moulinette
```bash
npm run check -- 06
```

## Indices
<details><summary>Indice 1</summary>

`class CheckingAccount extends BaseAccount { constructor(id: string, private readonly limit = 0, clock?: () => Date) { super(id, clock); } ... }`
</details>
<details><summary>Indice 2</summary>

Pour `AuditedAccount`, chaque méthode fait `try { this.inner.withdraw(x); this.log.push(...ok) } catch (e) { this.log.push(...KO); throw e; }`. Le nom de l'erreur : `e instanceof Error ? e.name : "Unknown"`.
</details>

## Questions d'entretien liées
- `private` vs `#private` ?
- Pourquoi préférer la composition à l'héritage ? Donne un exemple.
- Pourquoi faut-il parfois `Object.setPrototypeOf(this, MyError.prototype)` dans une sous-classe d'`Error` ? (Réponse : seulement quand on compile vers ES5.)
