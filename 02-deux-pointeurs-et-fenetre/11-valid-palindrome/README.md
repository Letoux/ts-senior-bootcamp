# 11 — Valid Palindrome
Facile · ⏱ ~10 min

## Énoncé
Renvoie `true` si `s` se lit pareil dans les deux sens, en ignorant la casse et tout ce qui n'est pas une lettre (a-z) ou un chiffre.

## Exemples
```ts
isPalindrome("A man, a plan, a canal: Panama");   // true
isPalindrome("race a car");   // false
```

## Syntaxe TS utile
```ts
s.toLowerCase();
s.replace(/[^a-z0-9]/g, "");   // ne garder que lettres minuscules et chiffres
```

## Indices
<details><summary>Indice 1</summary>

Nettoie d'abord la chaîne.
</details>
<details><summary>Indice 2</summary>

Un pointeur au début, un à la fin, et ils avancent l'un vers l'autre.
</details>

## Vérifier
```bash
pnpm check 11
```
