# 46 — Streams Node : traiter de gros volumes sans tout charger
⏱ ~75 min · Niveau : avancé

## Objectif
Traiter un fichier de logs de plusieurs Go (ou une réponse HTTP, un export de base) **en flux** : mémoire constante, contre-pression respectée, découpage correct des lignes à cheval sur deux morceaux, gestion des caractères multi-octets coupés en deux.

## Le pont depuis Java
`InputStream` / `BufferedReader.readLine()` / `Files.lines()` côté Java. En Node : les **streams** (`Readable`, `Writable`, `Transform`), qui sont aussi des itérables asynchrones (`for await (const chunk of stream)`), et `pipeline()` qui relie des streams en propageant erreurs et contre-pression.

## Énoncé
Les logs sont en NDJSON (un objet JSON par ligne) : `{"ts":"…","level":"info","route":"/api/x","status":200,"durationMs":12}`.

Dans `exercise.ts` :
1. `createLineSplitter()` : un `Transform` qui reçoit des morceaux de **Buffer** arbitraires et émet des **lignes** (chaînes, sans `\n`, `\r\n` géré). Une ligne peut être coupée entre deux morceaux ; un caractère UTF-8 aussi. La dernière ligne sans `\n` final est émise à la fin. Les lignes vides sont ignorées.
2. `analyzeLogs(input: Readable)` → `Promise<LogStats>` :
   - `total` (lignes valides), `invalid` (JSON invalide ou champs manquants/mal typés), `byLevel` (compte par niveau), `errorRate` (part des `status >= 500` parmi les lignes valides, 0 si aucune), `slowest` (la ligne valide de plus grande `durationMs`, ou `null`), `routes` (pour chaque route : `{ count, avgMs }`, moyenne arrondie à l'entier).
   - En flux : mémoire proportionnelle au nombre de **routes**, pas au nombre de lignes.
3. `filterErrors(input, output)` : écrit dans `output` uniquement les lignes valides dont `status >= 500`, en NDJSON, avec `pipeline` (contre-pression et erreurs gérées). Renvoie le nombre de lignes écrites.

## Contraintes
- Interdit : `readFile`, `.toArray()`, accumuler toutes les lignes. Pas de `any`.

## Lancer la moulinette
```bash
npm run check -- 46
```

## Indices
<details><summary>Indice 1 — découpage</summary>

Garde un « reste » (la fin du morceau précédent sans `\n`). Pour l'UTF-8, `StringDecoder` de `node:string_decoder` garde les octets incomplets pour le morceau suivant (ou crée le Transform en mode objet et décode avec lui).
</details>
<details><summary>Indice 2 — Transform</summary>

```ts
new Transform({ readableObjectMode: true, transform(chunk, _enc, cb) { ...; this.push(line); cb(); }, flush(cb) { ...; cb(); } })
```
</details>
<details><summary>Indice 3 — pipeline</summary>

`await pipeline(input, createLineSplitter(), async function* (lines) { for await (const l of lines) if (...) yield l + "\n"; }, output)` : `pipeline` de `node:stream/promises` accepte des générateurs asynchrones comme étapes.
</details>

## Questions d'entretien liées
- Qu'est-ce que la contre-pression (*backpressure*) ? Que se passe-t-il si on l'ignore ?
- Pourquoi `pipeline` plutôt que `.pipe()` ?
- Comment lire un fichier de 10 Go en Node ?
