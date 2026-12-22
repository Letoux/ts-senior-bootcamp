# Démarrage — remise à niveau TS (avec pnpm)

Tout est déjà installé et fonctionne **hors ligne**. Aucune commande ci-dessous n'a besoin d'internet.

## 1. Lancer

```bash
cd ~/code/ts-senior-bootcamp
code .                      # ouvre VS Code (sinon : ouvrir le dossier depuis l'app)
```

Dans VS Code, ouvre un `.ts`, puis `Cmd+Shift+P` → **TypeScript: Select TypeScript Version** → **Use Workspace Version**.

> `code` n'est pas encore dans le PATH : dans VS Code, `Cmd+Shift+P` → **Shell Command: Install 'code' command in PATH**.

Si `node_modules` a disparu, réinstalle sans réseau :

```bash
pnpm install --offline --frozen-lockfile
```

## 2. Faire un exercice

1. Lis la consigne : `NN-nom/README.md` (et `PARCOURS.md` pour savoir quel exo faire ce jour-là).
2. Code dans `exercise.ts` (ou les fichiers indiqués par la consigne).
3. **Ne lis pas `check.test.ts`** : ce sont les tests de correction, ils donnent les réponses.
4. Une fois validé : lis `solution/NOTES.md`.

## 3. Tester

| Commande | Quand |
|---|---|
| `pnpm check 02` | La moulinette complète de l'exo 02 : compilation, tests, types, lint. C'est **la** commande de validation. |
| `pnpm vitest 02-unions` | Mode watch : relance les tests à chaque sauvegarde. Pratique pendant qu'on code (tests runtime seulement, pas de lint). `q` pour quitter. |
| `pnpm check 02 --solution` | Lance la moulinette sur la solution type (ne touche pas à tes fichiers). |

On peut donner le numéro (`02`) ou un bout du nom (`unions`).

Résultat attendu :

```
── 02 — Unions discriminées et exhaustivité ──
  ✅ Compilation
  ✅ Tests
  ✅ Lint
Bravo, exercice validé !
```

Les noms des tests en échec sont écrits comme des retours de correcteur : lis-les.

## 4. Vérifier sa progression

| Commande | Effet |
|---|---|
| `pnpm progress` | Tableau de tous les exercices (prend quelques minutes). |
| `pnpm verify-solutions` | Contrôle que l'outillage marche : chaque squelette échoue, chaque solution passe. `pnpm verify-solutions --only 12,13` pour cibler. Ne mesure pas *ta* progression. |

## 5. Recommencer un exercice (git)

```bash
git diff                           # ce que j'ai modifié
git checkout -- 01-fondamentaux/02-unions-discriminees   # repartir de zéro
```

Astuce : `git commit` après chaque exo validé, pour pouvoir le refaire de zéro plus tard et comparer.

## Règles (rappel du README)

- **Sans assistant IA** : c'est ce que les entretiens testent.
- Bloqué ? Indices du README un par un. Toujours bloqué après 2 indices et 20 min → solution, puis **refaire de zéro le lendemain**.
- Chaque jour : 15 min de lecture (`ENTRETIEN.md` ou `JAVA-VERS-TS.md`).

## Note : passage de npm à pnpm

Les messages des scripts affichent encore `npm run check -- 23` : l'équivalent pnpm est `pnpm check 23`.
`package-lock.json` a été remplacé par `pnpm-lock.yaml`. `pnpm-workspace.yaml` autorise le script d'installation d'esbuild (requis par `tsx`).
