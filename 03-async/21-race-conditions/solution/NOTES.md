# Notes — 21 Conditions de course

## Pourquoi cette solution
- **Mutex par chaînage** : chaque tâche s'accroche à la fin de la précédente (`tail.then(fn)`). La file d'attente est implicite dans la chaîne de promesses, l'ordre FIFO est garanti. La queue est « désamorcée » (`then(() => undefined, () => undefined)`) pour qu'un échec ne contamine pas les suivants.
- **KeyedMutex** : un mutex par clé, compteur de références et suppression à zéro. Sans ce nettoyage, une `Map` qui accumule un verrou par SKU, utilisateur ou commande est une fuite mémoire.
- **singleFlight** : la promesse en cours sert de cache le temps de son exécution. On ne supprime l'entrée que si c'est bien **notre** promesse (`inFlight.get(key) === p`). `Promise.resolve().then(() => fn(key))` transforme une exception synchrone en rejet.
- **SafeInventoryService** : la section critique englobe la lecture **et** l'écriture.

## Les limites (à dire en entretien !)
Un mutex en mémoire ne protège qu'**un** process. Avec plusieurs instances (cluster, pods Kubernetes, serverless), il faut que l'atomicité soit garantie par la source de vérité :
- mise à jour conditionnelle atomique : `UPDATE stock SET qty = qty - $1 WHERE sku = $2 AND qty >= $1` puis vérifier le nombre de lignes modifiées (la meilleure solution ici) ;
- verrouillage pessimiste : `SELECT ... FOR UPDATE` dans une transaction ;
- verrouillage optimiste : colonne `version`, `UPDATE ... WHERE version = $v`, retry en cas de conflit ;
- verrou distribué (Redis, etcd), avec ses propres pièges (expiration, horloges).

## Questions d'entretien
- *« Où se cachent les races en Node ? »* — Partout où un état partagé (variable de module, cache, base) est lu, puis modifié après un `await`.
- *« Cache stampede ? »* — À l'expiration d'une entrée chaude, des centaines de requêtes ratent le cache en même temps et martèlent la base. `singleFlight` les fusionne en une seule.
