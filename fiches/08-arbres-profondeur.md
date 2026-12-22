# Arbres : parcours en profondeur

**À reconnaître :** un `TreeNode`, et une réponse qui se calcule à partir des réponses des deux sous-arbres.

## L'idée
Fais **confiance à la récursion** : suppose que ta fonction marche déjà sur les enfants. Il ne reste que deux questions : que renvoyer pour un arbre vide, et comment combiner gauche et droite ?

## Exemple concret
Chaque nœud est un dossier avec la taille de ses propres fichiers. Quelle est la taille totale ?

```
      10
     /  \
    5    20
   / \
  1   2
```

```ts
class TreeNode {
  constructor(
    public val: number,
    public left: TreeNode | null = null,
    public right: TreeNode | null = null,
  ) {}
}

function totalSize(node: TreeNode | null): number {
  if (node === null) return 0; // dossier absent
  return node.val + totalSize(node.left) + totalSize(node.right);
}

const root = new TreeNode(10, new TreeNode(5, new TreeNode(1), new TreeNode(2)), new TreeNode(20));
totalSize(root); // → 38
```

Les réponses remontent depuis les feuilles :

| Nœud | Calcul | Renvoie |
|---|---|---|
| 1 | 1 + 0 + 0 | 1 |
| 2 | 2 + 0 + 0 | 2 |
| 5 | 5 + 1 + 2 | 8 |
| 20 | 20 + 0 + 0 | 20 |
| 10 | 10 + 8 + 20 | **38** |

## Code type
```ts
// Information qui DESCEND : existe-t-il un chemin racine → feuille de somme target ?
function hasPathSum(node: TreeNode | null, target: number): boolean {
  if (node === null) return false;
  const rest = target - node.val; // ce que les enfants doivent encore trouver
  if (node.left === null && node.right === null) return rest === 0;
  return hasPathSum(node.left, rest) || hasPathSum(node.right, rest);
}

// Arbre de RECHERCHE : gauche, nœud, droite donne les valeurs triées
function inorder(node: TreeNode | null, out: number[] = []): number[] {
  if (node === null) return out;
  inorder(node.left, out);
  out.push(node.val);
  inorder(node.right, out);
  return out;
}
```
Une information remonte par la **valeur renvoyée**, et descend par les **paramètres**.

## Complexité
O(n) en temps. O(h) en mémoire, avec h la hauteur : log n si l'arbre est équilibré, n s'il est tout en longueur.

## Pièges
- Oublier le cas `null`, ou lire `node.left.val` sans vérifier que `node.left` existe.
- Dans un arbre de recherche, comparer un nœud à ses seuls enfants directs ne suffit pas.

## S'entraîner
29 Maximum Depth · 30 Invert Tree · 31 Same Tree · 33 Validate BST · 34 Lowest Common Ancestor · 35 Kth Smallest
