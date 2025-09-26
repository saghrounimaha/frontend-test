# Architecture du Projet - Test Candidat

## 🏗️ Structure Professionnelle

Ce projet a été réorganisé avec une architecture professionnelle et maintenable, séparant clairement les responsabilités.

## 📁 Structure des Dossiers

```
src/
├── components/           # Composants React réutilisables
│   ├── BarChart.tsx     # Graphique en barres avec Chart.js
│   ├── DataFilters.tsx  # Filtres pour les données (année/mois)
│   ├── ErrorMessage.tsx # Composant d'affichage des erreurs
│   ├── LoadingSpinner.tsx # Composant de chargement
│   ├── StatisticsCards.tsx # Cartes de statistiques
│   └── CandidateTestDashboard.tsx # Dashboard principal
├── hooks/               # Hooks personnalisés
│   └── useCandidateTestData.ts # Hook pour gérer les données
├── services/            # Services métier
│   ├── apiService.ts    # Service pour les appels API
│   └── statisticsService.ts # Service pour les calculs statistiques
├── store/               # Gestion d'état Redux
│   ├── apiSlice.ts      # Slice RTK Query pour l'API
│   └── store.ts         # Configuration du store
├── types/               # Types TypeScript
│   └── api.ts           # Types pour les données API
├── utils/               # Utilitaires
│   └── dataTransform.ts # Transformation des données
├── App.tsx              # Composant racine
├── main.tsx             # Point d'entrée
└── App.css              # Styles globaux
```

## 🔧 Architecture des Services

### ApiService
- **Responsabilité** : Gestion des appels API
- **Pattern** : Singleton
- **Fonctionnalités** :
  - Récupération des données depuis l'API
  - Gestion des erreurs HTTP
  - Configuration centralisée des endpoints

### StatisticsService
- **Responsabilité** : Calculs statistiques
- **Pattern** : Singleton
- **Fonctionnalités** :
  - Calcul des statistiques (moyenne, min, max, total)
  - Filtrage des données par date
  - Extraction des métadonnées (années, mois)

## 🎣 Hooks Personnalisés

### useCandidateTestData
- **Responsabilité** : Gestion de l'état des données
- **Fonctionnalités** :
  - Récupération automatique des données
  - Gestion des états de chargement et d'erreur
  - Filtrage des données
  - Statistiques en temps réel

## 🧩 Composants

### CandidateTestDashboard
- **Rôle** : Composant principal orchestrant l'ensemble
- **Responsabilités** :
  - Coordination des autres composants
  - Gestion de l'état global de l'interface
  - Layout et structure de la page

### BarChart
- **Rôle** : Visualisation des données
- **Fonctionnalités** :
  - Graphique en barres interactif
  - Tooltips personnalisés
  - Gestion des états de chargement/erreur
  - Design responsive

### DataFilters
- **Rôle** : Interface de filtrage
- **Fonctionnalités** :
  - Sélection d'année et de mois
  - Mise à jour en temps réel
  - Affichage du nombre de points filtrés

### StatisticsCards
- **Rôle** : Affichage des métriques
- **Fonctionnalités** :
  - Cartes animées avec hover effects
  - Statistiques en temps réel
  - Design moderne avec icônes

### LoadingSpinner & ErrorMessage
- **Rôle** : États de l'interface
- **Fonctionnalités** :
  - Feedback visuel pour l'utilisateur
  - Gestion des erreurs avec retry
  - Animations fluides

## 🔄 Flux de Données

1. **Initialisation** : `useCandidateTestData` récupère les données via `ApiService`
2. **Traitement** : `StatisticsService` calcule les statistiques
3. **Affichage** : Les composants reçoivent les données via les props
4. **Filtrage** : L'utilisateur peut filtrer via `DataFilters`
5. **Mise à jour** : Les statistiques et le graphique se mettent à jour automatiquement

## 🎨 Design System

### Couleurs
- **Primaire** : #4a6fc0 (bleu)
- **Secondaire** : #3a5ca9 (bleu foncé)
- **Succès** : #28a745 (vert)
- **Erreur** : #c62828 (rouge)
- **Avertissement** : #ffc107 (jaune)

### Typographie
- **Police** : System fonts (Segoe UI, Roboto, etc.)
- **Tailles** : Échelle modulaire (0.9rem à 2.5rem)
- **Poids** : normal, 500, 600, 700

### Espacement
- **Grille** : 8px de base
- **Marges** : 10px, 15px, 20px, 25px, 30px
- **Padding** : 12px, 18px, 20px, 30px

## 📱 Responsive Design

- **Desktop** : Layout en grille avec sidebar
- **Tablet** : Adaptation des colonnes
- **Mobile** : Stack vertical avec optimisations tactiles

## 🚀 Performance

### Optimisations
- **Lazy Loading** : Composants chargés à la demande
- **Memoization** : useCallback et useMemo pour éviter les re-renders
- **Code Splitting** : Séparation des bundles
- **Tree Shaking** : Élimination du code mort

### Bundle Size
- **Total** : ~428KB (gzippé : ~142KB)
- **CSS** : ~3KB (gzippé : ~1.2KB)

## 🧪 Testabilité

### Structure
- **Services** : Facilement mockables
- **Hooks** : Testables avec React Testing Library
- **Composants** : Props claires et prévisibles

### Patterns
- **Dependency Injection** : Services injectés via hooks
- **Pure Functions** : Utilitaires sans effets de bord
- **Separation of Concerns** : Chaque module a une responsabilité claire

## 🔧 Maintenance

### Ajout de Fonctionnalités
1. **Nouveau service** : Créer dans `services/`
2. **Nouveau composant** : Créer dans `components/`
3. **Nouveau hook** : Créer dans `hooks/`
4. **Nouveaux types** : Ajouter dans `types/`

### Bonnes Pratiques
- **Types stricts** : TypeScript pour la sécurité
- **Documentation** : Commentaires JSDoc
- **Naming** : Conventions cohérentes
- **Structure** : Respect de l'architecture établie

## 🎯 Avantages de cette Architecture

1. **Maintenabilité** : Code organisé et modulaire
2. **Réutilisabilité** : Composants et services réutilisables
3. **Testabilité** : Structure facilitant les tests
4. **Évolutivité** : Facile d'ajouter de nouvelles fonctionnalités
5. **Performance** : Optimisations intégrées
6. **UX** : Interface moderne et responsive
