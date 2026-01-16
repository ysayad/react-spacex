# 🚀 SpaceX Explorer

Une Single Page Application React permettant d'explorer les lancements SpaceX grâce à l'API publique SpaceX v4.

## Description

Cette application affiche les données des lancements SpaceX sous forme de liste interactive, avec une vue détaillée pour chaque lancement et plusieurs visualisations graphiques pour analyser les statistiques.

## Fonctionnalités

| Fonctionnalité | Description |
|----------------|-------------|
| Liste des lancements | Affichage de tous les lancements triés par date avec nom, date et statut |
| Vue détaillée | Informations complètes d'un lancement (description, liens, photos) |
| Histogramme | Nombre de lancements par année |
| Pie Chart | Répartition succès/échecs des lancements |
| Area Chart | Évolution cumulative des lancements dans le temps |

## Architecture

```
src/
├── components/
│   ├── LaunchList.jsx      # Liste des lancements
│   ├── LaunchDetail.jsx    # Vue détaillée d'un lancement
│   ├── LaunchCard.jsx      # Carte d'un lancement
│   ├── Dashboard.jsx       # Page des statistiques
│   └── charts/
│       ├── LaunchesPerYear.jsx    # Histogramme
│       ├── SuccessRatePie.jsx     # Camembert
│       └── LaunchesTrend.jsx      # Courbe d'évolution
├── services/
│   └── spacexApi.js        # Appels API centralisés
├── hooks/
│   └── useFetch.js         # Hook réutilisable pour les requêtes
├── test/
│   ├── setup.js            # Configuration des tests
│   ├── mocks/              # Données mockées
│   └── integration/        # Tests d'intégration
├── App.jsx                 # Composant principal avec routing
├── App.css                 # Styles de l'application
└── main.jsx               # Point d'entrée
```

### Stack technique

- **React 19** - Bibliothèque UI
- **Vite** - Build tool et dev server
- **React Router DOM** - Navigation SPA
- **Recharts** - Visualisations graphiques
- **Vitest + React Testing Library** - Tests

### Flux de données

```
API SpaceX v4 → spacexApi.js → useFetch hook → Composants React
```

Les composants utilisent le hook personnalisé `useFetch` qui gère automatiquement les états de chargement, erreur et succès.

## Démarrage

### Prérequis

- Node.js 18+ 
- npm ou yarn

### Installation

```bash
# Cloner le projet
git clone <url-du-repo>
cd react-spacex

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur `http://localhost:5173`

## Tests

L'application inclut 3 fichiers de tests d'intégration :

1. **LaunchList.test.jsx** - Teste le chargement et l'affichage de la liste des lancements
2. **LaunchDetail.test.jsx** - Teste l'affichage des détails d'un lancement spécifique  
3. **Charts.test.jsx** - Teste le rendu des visualisations graphiques

### Lancer les tests

```bash
npm run test
```

## Visualisations

### Histogramme - Lancements par année
Affiche le nombre de lancements effectués chaque année, permettant de visualiser l'évolution de l'activité de SpaceX.

### Pie Chart - Statuts des lancements
Montre la répartition entre les lancements réussis, échoués et en attente.

### Area Chart - Évolution cumulative
Représente le total cumulé des lancements au fil du temps, illustrant la croissance de SpaceX.

## Points de blocage rencontrés

1. **Gestion des données nulles** - L'API retourne parfois des champs null (images, descriptions), nécessitant des vérifications.

2. **Configuration de Vitest avec Recharts** - Recharts utilise ResizeObserver qui n'existe pas dans jsdom, nécessitant un mock dans les tests.

3. **Formatage des dates** - Les dates UTC de l'API ont dû être converties pour un affichage au format FR.

## Utilisation de l'IA

Les outils d'intelligence artificielle ont été utilisés dans ce projet pour :

- **Planification** : Structure du projet, choix de l'architecture et définition des composants à créer
- **Génération des tests** : Création des tests d'intégration et des données mockées
- **Rédaction du README**
- **Génération du CSS**

L'autocomplétion IA a aussi été utilisé

## 📡 API utilisée

L'application utilise l'[API SpaceX v4](https://github.com/r-spacex/SpaceX-API) :

- `GET /v4/launches` - Liste tous les lancements
- `GET /v4/launches/:id` - Récupère un lancement par son ID

