# Trie (arbre de préfixes)

**À reconnaître :** des recherches par **préfixe**, de l'autocomplétion, ou beaucoup de mots à comparer lettre par lettre.

## L'idée
Les mots qui commencent pareil partagent le même chemin. Chercher un préfixe revient à suivre ses lettres, quel que soit le nombre de mots enregistrés.

## Exemple concret
Combien de contacts commencent par « ma » parmi Marc, Marie et Max ?

```
m(3) → a(3) ┬→ r(2) ┬→ c(1)
            │       └→ i(1) → e(1)
            └→ x(1)
```

```ts
class Contact {
  children = new Map<string, Contact>();
  count = 0; // noms qui passent par ici
}

class PhoneBook {
  private root = new Contact();

  add(name: string): void {
    let node = this.root;
    for (const c of name) {
      let child = node.children.get(c);
      if (!child) {
        child = new Contact();
        node.children.set(c, child);
      }
      child.count++;
      node = child;
    }
  }

  countPrefix(prefix: string): number {
    let node = this.root;
    for (const c of prefix) {
      const child = node.children.get(c);
      if (!child) return 0; // chemin inexistant
      node = child;
    }
    return node.count;
  }
}

const book = new PhoneBook();
for (const name of ["marc", "marie", "max"]) book.add(name);
book.countPrefix("ma"); // → 3
book.countPrefix("mar"); // → 2
book.countPrefix("z"); // → 0
```

Pour « mar » : on suit m, puis a, puis r, et on lit le compteur. Trois pas, même avec un million de contacts.

## Code type
Les deux méthodes ci-dessus sont le code type :
- **ajouter** : suivre les lettres en créant les nœuds manquants ;
- **chercher** : suivre les lettres et s'arrêter si l'une manque.

Seule change l'information stockée dans le nœud : un compteur, une marque de fin de mot, une liste de suggestions.

## Complexité
O(longueur du mot) par opération. La mémoire dépend du nombre total de lettres.

## Pièges
- Arriver au bout des lettres ne prouve pas que le **mot** existe : « mar » n'est qu'un préfixe.
- Pour chercher uniquement des mots exacts, un `Set` suffit.

## S'entraîner
50 Implement Trie
