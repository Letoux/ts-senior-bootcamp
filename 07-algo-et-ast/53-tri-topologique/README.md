# 53 — Tri topologique : ordre de build d'un monorepo
★ Prioritaire · ⏱ ~50 min · Niveau : intermédiaire

## Objectif
Calculer l'ordre dans lequel construire des paquets qui dépendent les uns des autres, détecter les cycles en donnant le **chemin** fautif, et regrouper les paquets en **niveaux** qui peuvent être construits en parallèle. Un classique d'entretien, et un vrai problème de tech lead (monorepo, migrations de base, démarrage de services).

## Le pont depuis Java
Maven et Gradle font exactement ça pour les modules d'un multi-projet (« reactor build order »). Ici, tu écris l'algorithme.

## Énoncé
Le graphe est un `Record<string, string[]>` : `{ api: ["core", "db"], db: ["core"], core: [] }` signifie « api dépend de core et db ». Une dépendance citée mais absente des clés est un paquet **externe** : on l'ignore.

Dans `exercise.ts` :
1. `buildOrder(graph)` → tableau des paquets, chaque paquet **après** ses dépendances. Pour un résultat déterministe : à chaque étape, parmi les paquets prêts, prends-les par ordre alphabétique.
2. `CycleError` avec `cycle: string[]` ; le message montre le chemin `a -> b -> c -> a`. `buildOrder` la lève s'il y a un cycle.
3. `buildLevels(graph)` → `string[][]` : niveau 0 = paquets sans dépendance interne, niveau n = paquets dont toutes les dépendances sont dans des niveaux < n. Chaque niveau trié alphabétiquement.
4. `affected(graph, changed)` → tous les paquets à reconstruire si `changed` (un tableau de paquets) change : eux-mêmes et tous ceux qui en dépendent directement ou indirectement, dans l'ordre de build.

## Contraintes
- Complexité O(V + E). Pas de `any`.

## Exemples
```ts
buildOrder({ web: ["api", "ui"], api: ["core"], ui: ["core"], core: [] });   // ["core", "api", "ui", "web"]
buildLevels(...)                                                              // [["core"], ["api", "ui"], ["web"]]
affected(..., ["ui"])                                                         // ["ui", "web"]
```

## Lancer la moulinette
```bash
npm run check -- 53
```

## Indices
<details><summary>Indice 1 — algorithme de Kahn</summary>

Compte le nombre de dépendances internes (degré entrant) de chaque paquet. File = paquets à 0. Retire-en un, ajoute-le au résultat, décrémente le degré de ceux qui en dépendent (graphe inversé). S'il reste des paquets à la fin : cycle.
</details>
<details><summary>Indice 2 — trouver le chemin du cycle</summary>

Parcours en profondeur avec trois couleurs (blanc / gris = sur la pile / noir). Rencontrer un nœud gris = cycle ; le chemin est la portion de la pile depuis ce nœud.
</details>

## Questions d'entretien liées
- Kahn ou DFS : avantages de chacun ?
- Comment Turborepo / Nx décident-ils quoi reconstruire et quoi paralléliser ?
