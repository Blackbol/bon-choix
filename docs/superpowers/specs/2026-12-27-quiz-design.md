# Design — « Le Bon Choix », quiz de distribution

## Intent

Un quiz web public sur le même principe que celui de BuzzFeed « Which urinal should you really pee in » :
on présente une situation, quelques options illustrées, et on annonce laquelle est la bonne, avec une
petite justification. Le sujet retenu ici est la distribution : dans une file, à quelle caisse faut-il
 Aller, quel article prendre en rayon, quel ticket prendre au restaurant, etc.

Le ton reste comique et léger. Ce n'est pas un utilitaire, c'est un jeu qu'on partage.

## Goals

- Une page unique, jouable de bout en bout, sans compte ni backend.
- Un feedback immédiat après chaque réponse : la bonne option, pourquoi, une note.
- Un score final avec un profil, et un bouton de partage (lien avec le résultat dans l'URL).
- Responsive, accessible au clavier, lisible en sombre et en clair.
- Hébergé sur GitHub Pages, build reproductible depuis le dépôt.

## Non-goals

- Pas de backend, pas de base de données, pas de tracking analytics tiers.
- Pas de compte utilisateur, pas de classement en ligne.
- Pas d'i18n au-delà du français (les textes sont en dur dans les données).

## Constraints

- Statique pur : HTML/CSS/JS, aucun runtime serveur. Doit tourner en `file://` ou depuis Pages.
- Zéro dépendance runtime. Dév : TypeScript, Vite, Vitest.
- Images générées depuis le dépôt (SVG source + script de rendu), pas d'asset binaire saisi à la main.
- Repo GitHub `Blackbol/bon-choix`, pages publiées depuis `main`.

## Approaches considered

1. **SPA Vite + TypeScript, données en TS, images SVG rendues en PNG au build.**
   Build léger, types sur les données du quiz, tests unitaires sur la logique de score.
   Les images sont versionnées en SVG et régénérées par un script : pas de binaire à la main.
2. **Multi-pages HTML statiques, un fichier par question.**
   Zéro build, mais la logique de score serait dupliquée dans chaque page et les images passeraient
   par des `<img>` avec des chemins fragiles. Écarté : pas de test possible proprement.
3. **React/Next.**
   Surdimensionné pour 8 écrans d'un quiz. Écarté.

Retenu : approche 1.

## Architecture

- `src/data/quiz.ts` : le contenu. `QuizQuestion` avec options, bonne réponse, commentaire, profil.
- `src/scoring.ts` : calcul du score et du profil. Fonction pure, testée.
- `src/ui/*` : rendu des écrans (intro, question, résultat) et navigation.
- `assets/illustrations/*.svg` : sources vectorielles, une par option.
- `scripts/render-illustrations.mjs` : SVG → PNG via `sharp`, sortie `public/illustrations/`.
- Vite comme bundler et serveur de dev ; Vitest pour les tests.

## UX

- Écran d'intro : titre, promesse en une phrase, un bouton « Commencer ».
- Une question par écran : illustration en haut, options en cartes cliquables, compteur de progression.
- Après clic : l'option choisie est marquée juste/erreur, la bonne option est révélée, le commentaire
  s'affiche, puis « Question suivante ». Le clic est désactivé après réponse.
- Écran de résultat : score, profil, récapitulatif des erreurs, « Rejouer », « Partager » (URL hash).
- Progression visible, focus visible, `aria-live` sur le feedback, respect de `prefers-reduced-motion`.

## Left to the builder

Ordre des tâches, nommage interne, détail du style, choix des illustrations.