# GameShelf

GameShelf est une application mobile personnelle de gestion d’une collection de
jeux vidéo. Le projet est conçu pour un exercice React Native / Expo couvrant les
modules M01 à M08 : composants fonctionnels, hooks, formulaires, validation,
listes, état local et navigation simple.

## Fonctionnalités

- Collection de quatre jeux d’exemple chargée au démarrage.
- Recherche locale par titre ou par genre.
- Affichage des notes sur 20, du genre, du statut et des notes personnelles.
- Création, modification et suppression de jeux.
- Formulaire unique Formik avec validation Yup en français.
- Sélecteur de genre modal : le choix n’est appliqué qu’après confirmation.
- Restauration des jeux d’exemple lorsque la collection est vide.
- Interface adaptative avec zones tactiles accessibles et respect du scaling
  système des polices.

Les données sont conservées uniquement en mémoire pendant l’exécution. Aucune
API, base de données, navigation externe, bibliothèque UI, Redux ou Zustand
n’est utilisé.

## Prérequis

- Node.js LTS et npm.
- Expo Go sur un téléphone, ou un simulateur Android/iOS configuré.

## Initialisation et installation

Pour créer un nouveau projet Expo TypeScript avec les mêmes dépendances :

```bash
npx create-expo-app@latest GameShelf --template blank-typescript
cd GameShelf
npx expo install react-native-safe-area-context
npm install formik yup
```

Le dossier de ce dépôt est déjà fourni avec ses fichiers de configuration et
son code source. Pour l’installer directement depuis `gameshelf-mobile/` :

```bash
cd gameshelf-mobile
npm install
npx expo install react-native-safe-area-context
```

La commande `expo install` sélectionne la version compatible avec le SDK Expo
installé.

## Lancement

```bash
npm start
```

Scannez le QR code avec Expo Go ou choisissez une cible :

```bash
npm run android
npm run ios
npm run web
```

Vérification TypeScript :

```bash
npm run typecheck
```

## Architecture

```text
gameshelf-mobile/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── components/
    │   ├── AppButton.tsx
    │   ├── AppText.tsx
    │   ├── AppTextInput.tsx
    │   ├── CategoryPickerModal.tsx
    │   ├── EmptyState.tsx
    │   ├── ErrorMessage.tsx
    │   ├── GameCard.tsx
    │   └── Screen.tsx
    ├── data/
    │   └── sampleGames.ts
    ├── screens/
    │   ├── CollectionScreen.tsx
    │   ├── DetailScreen.tsx
    │   └── GameFormScreen.tsx
    ├── theme/
    │   └── theme.ts
    └── types/
        └── game.ts
```

- `App.tsx` centralise les données, les opérations CRUD et la navigation par
  l’état local (`collection`, `detail`, `form`).
- `src/types/game.ts` définit les genres, le modèle de jeu et les valeurs du
  formulaire.
- `src/data/sampleGames.ts` fournit les genres autorisés et les quatre exemples.
- `src/theme/theme.ts` rassemble les couleurs, espacements et arrondis.
- `src/components/` regroupe les éléments d’interface réutilisables.
- `src/screens/` contient les écrans de collection, de détail et de formulaire.
