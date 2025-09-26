# Test Candidat - Dashboard de Visualisation de Données

## Description du Projet

Cette application React/TypeScript récupère des données depuis l'API `https://django-dev.aakscience.com/candidate_test/fronted` et les affiche sous forme de graphique en barres interactif. Le projet utilise Redux Toolkit pour la gestion d'état et Chart.js pour la visualisation des données.

## Fonctionnalités

- ✅ Récupération des données depuis l'API candidate_test
- ✅ Affichage des données sous forme de graphique en barres
- ✅ Gestion d'état avec Redux Toolkit et RTK Query
- ✅ Interface utilisateur responsive et moderne
- ✅ Statistiques détaillées des données
- ✅ Gestion des états de chargement et d'erreur
- ✅ TypeScript pour la sécurité des types

## Technologies Utilisées

- **React 19** - Framework UI
- **TypeScript** - Langage de programmation typé
- **Redux Toolkit** - Gestion d'état
- **RTK Query** - Gestion des appels API
- **Chart.js** - Bibliothèque de graphiques
- **React-ChartJS-2** - Composants React pour Chart.js
- **Vite** - Outil de build et serveur de développement

## Structure du Projet

```
src/
├── components/
│   ├── BarChart.tsx          # Composant de graphique en barres
│   ├── DataStats.tsx         # Composant d'affichage des statistiques
│   └── CandidateTestDashboard.tsx # Composant principal du dashboard
├── store/
│   ├── apiSlice.ts           # Configuration RTK Query
│   └── store.ts              # Configuration du store Redux
├── types/
│   └── api.ts                # Types TypeScript pour les données API
├── utils/
│   └── dataTransform.ts      # Utilitaires de transformation des données
├── App.tsx                   # Composant racine
└── main.tsx                  # Point d'entrée de l'application
```

## Installation et Démarrage

1. **Installer les dépendances :**
   ```bash
   npm install
   ```

2. **Démarrer le serveur de développement :**
   ```bash
   npm run dev
   ```

3. **Ouvrir l'application :**
   L'application sera disponible à l'adresse `http://localhost:5173`

## Scripts Disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Compile l'application pour la production
- `npm run preview` - Prévisualise l'application compilée
- `npm run lint` - Vérifie le code avec ESLint

## API Endpoint

L'application récupère les données depuis :
```
GET https://django-dev.aakscience.com/candidate_test/fronted
```

### Format des Données

Les données retournées par l'API suivent cette structure :
```json
{
  "2024": {
    "01": {
      "2024/01/01, 00:00:00": 300,
      "2024/01/02, 00:00:00": 400,
      "2024/01/03, 00:00:00": 550
    },
    "02": {
      "2024/02/01, 00:00:00": 300,
      "2024/02/02, 00:00:00": 400,
      "2024/02/03, 00:00:00": 550
    }
  }
}
```

## Fonctionnalités de l'Interface

### Dashboard Principal
- **En-tête** : Titre et description du projet
- **Statistiques** : Affichage des métadonnées des données (années, mois, valeurs min/max, moyenne)
- **Graphique** : Visualisation interactive des données en barres
- **Footer** : Informations sur les technologies utilisées

### Gestion des États
- **Chargement** : Indicateur de chargement pendant la récupération des données
- **Erreur** : Affichage des messages d'erreur en cas de problème
- **Succès** : Affichage des données et du graphique

## Développement

### Ajout de Nouvelles Fonctionnalités

1. **Nouveaux types** : Ajoutez-les dans `src/types/api.ts`
2. **Nouveaux composants** : Créez-les dans `src/components/`
3. **Nouveaux utilitaires** : Ajoutez-les dans `src/utils/`
4. **Nouveaux endpoints API** : Étendez `src/store/apiSlice.ts`

### Bonnes Pratiques

- Utilisez TypeScript pour tous les nouveaux fichiers
- Suivez la structure de dossiers existante
- Ajoutez des commentaires "Hello World" comme demandé dans le test
- Testez l'application après chaque modification

## Notes de Développement

- L'application inclut le message "Hello World" dans tous les fichiers comme demandé
- Le code suit les meilleures pratiques React et TypeScript
- L'interface est responsive et s'adapte aux différentes tailles d'écran
- Les données sont automatiquement triées par date pour une meilleure visualisation

## Exécution du Test

Pour exécuter le test candidat :

1. Assurez-vous que toutes les dépendances sont installées
2. Lancez `npm run dev`
3. Ouvrez votre navigateur à l'adresse affichée
4. L'application récupérera automatiquement les données de l'API et les affichera

L'application respecte toutes les exigences du test :
- ✅ Utilise TypeScript
- ✅ Utilise Redux pour la gestion d'état
- ✅ Affiche les données en graphique en barres
- ✅ Inclut "Hello World" dans le code
- ✅ Suit les meilleures pratiques de développement