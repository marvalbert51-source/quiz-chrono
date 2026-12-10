# Dev App
# Quiz Chrono

Quiz de culture générale en français : 10 questions, 15 secondes par
question, thème au choix et historique des parties. Application
React Native (Expo) réalisée pour le projet final de Développement Android.

## API utilisée
Quiz API v2 — Jonathan Moreschi (https://quizzapi.jomoreschi.fr/),
usage non commercial. Aucune clé d'API nécessaire.

## Installation et lancement
    git clone https://github.com/marvalbert51-source/quiz-chrono.git
    cd quiz-chrono
    npm install
    npx expo start

Scanner le QR code avec Expo Go (téléphone et ordinateur sur le même Wi-Fi).

## Captures d'écran
(3 à 5 images : accueil, jeu, modale de fin, historique, erreur)

## Éléments imposés
- useState : états du jeu (JeuScreen), navigation et historique (App)
- useEffect : appel API et chrono (JeuScreen)
- Style conditionnel : Reponse, ChronoBarre, thèmes
- Modal : ModalFin
- Pressable avec retour visuel : Bouton, Reponse
- FlatList : HistoriqueScreen
- API : Quiz API v2 avec chargement et gestion d'erreur

## Notions hors cours (et pourquoi)
- `setTimeout` / `clearTimeout` : pour le chrono de 15 s. Le nettoyage dans
  le `return` du `useEffect` suit le même principe que le cours.
- `Math.random()` et `.sort()` : pour mélanger l'ordre des réponses.
- `SafeAreaProvider` : nécessaire pour utiliser `useSafeAreaInsets` dans un
  projet Expo vierge (sans Expo Router).
- `controller.signal.aborted` : une ligne ajoutée au schéma `fetch` du cours
  pour ne pas afficher d'erreur quand l'appel est annulé volontairement.
- Navigation : un state `ecran` suffit pour 3 écrans, donc pas de bibliothèque.

## Utilisation de l'IA
J'ai demandé l'idée, la base et comment l'améliorer. Ensuite pour certaines fonctionnalités assez complexes comme le chrono, l'historique et le fait de faire une liaison entre les différents affichages de CSS pour la mise en place des flexbox et autres éléments.  
