# Application de recensement des arbres et parcs

Application web développée avec **React** permettant de consulter

## Fonctionnalités

- **Affichage dynamique** : Liste des parcs présentée sous forme de cartes détaillées.
- **Recherche en temps réel** : Filtrage instantané des résultats par nom de ville  ou de parc via la barre de recherche.
- ** Formatage des données** : Transformation et nettoyage des données brutes avant affichage.

## Installation et lancement

1. **Cloner le dépôt**
    ```bash
    git clone <url-de-votre-depot>
    cd <nom-du-dossier>
    ```
2. **Installer les dépendances**
    ```bash
    npm install
    ```

3. **Lancer le serveur de développement**
    ```bash
    npm run dev
    ```

## Technologies utilisées

- [React](https://react.dev)
- JavaScript 
- CSS

## Avancement du projet

### Terminé

- Mise en place de l'architecture React
- Création de l'en-tête (`Entete.jsx`).
- Mise en place de la barre de recherche controlée avec `useState` (`DonneesTrie`).


### En cours
- Affichage dynamique de la liste des cartes filtrées via `.map()` dans `App.jsx`.
- Vérification de la correspondance exacte des proprriétés des données(`nombreArbres` vs `annee_plantation`).
-Ajout d'un bouton d'action dans le composant `Carte.jsx` (gestion de l'événement `onClick` à définir).

### A faire
- [ ] **Exo 1** : Tester le `console.log` au clic sur chaque carte pour vérifier les props.
- [ ] **Exo 2** : Ajouter un état local `ouvert` (`useState`) dans `Carte.jsx` et afficher 1 à 2 champs supplémentaires (ex. via `src/utils.js`).
- [ ] **Exo 3** : Rendre le texte du bouton dynamique selon l'état (`Voir plus` / `Masquer`) et tester l'accessibilité clavier (`Tab` + `Entrée`).
- [ ] **Exo 4** : Passer à 6 enregistrements dans `src/donnees.js` et vérifier l'attribut `htmlFor` sur le `<label>`.
- [ ] **Exo 5** : Rendre la recherche insensible à la casse (`.toLowerCase()`), afficher le compteur de résultats et un message si aucun résultat ne correspond.
- [ ] **Exo 6** : Vérifier le comportement de `key={parc.id}` lors du filtrage avec une carte ouverte.
- [ ] **Fin de journée** : Nettoyer les `console.log`, commiter et pousser sur GitHub.