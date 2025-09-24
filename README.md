Débogage React – Application Exemple

Problème identifié
Le composant `Header` affiche une erreur : `title is not defined`.

Analyse
- Dans React DevTools, `Header` ne reçoit aucune prop.
- Le paramètre `title` est manquant dans la déclaration du composant.

Solution
Ajout de `{ title }` dans la fonction `Header`.

Résultat
Le titre s’affiche correctement. Le bug est résolu.
