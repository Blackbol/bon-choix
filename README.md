# Le Bon Choix

Un quiz en huit situations du quotidien. Quatre options illustrées, une seule bonne réponse, et une
raison qui n'est pas toujours évidente.

Sur le même principe que [Which urinal should you really pee in](https://www.buzzfeed.com/sydrobinson1/which-urinal-should-you-really-pee-in),
mais appliqué à la distribution : caisse de supermarché, file, ascenseur, comptoir café, parking.

Le site est statique, sans compte ni backend, et se partage par simple lien.

## Jouer

Sur [GitHub Pages](https://blackbol.github.io/bon-choix/) — ou ouvrez `dist/index.html` après un build.

## Développer

```bash
npm install
npm run dev          # serveur de dev
npm test             # 44 tests (données, score, moteur, UI, rendu)
npm run render:art   # régénère les illustrations PNG depuis les SVG
npm run build        # typecheck + build dans dist/
```

Le build exige que les illustrations soient à jour : `npm run render:art` tourne avant `vite build`
en CI, et le script refuse tout id d'option sans illustration.

## Structure

```
src/data/quiz.ts        le contenu : questions, options, bonne réponse, commentaire
src/data/validate.ts    validation du contenu (id dupliqué, note hors plage, réponse absente)
src/game.ts             moteur : écran courant, score, garde anti-double-clic
src/scoring.ts          pourcentage, profil de résultat, lecture d'un hash partagé
src/ui/screens.ts       rendu des trois écrans
scripts/                génération des illustrations (SVG -> PNG via sharp)
tests/                  vitest
```

## Déploiement

Le site est servi depuis la branche `gh-pages`, qui contient le build. Le déploiement se fait à la main :

```bash
npm run build
# puis publier dist/ sur la branche gh-pages
```

`.github/workflows/deploy.yml` automatiserait cette étape, mais il n'est pas versionné : le token utilisé
ici n'a pas le scope `workflow`, que GitHub exige pour tout commit touchant un fichier de workflow.
Une fois ce scope obtenu, il suffit de commiter et pousser le fichier.

## Illustrations

Chaque option a un PNG généré par `scripts/render-illustrations.mjs`. Les dessins viennent de
primitives SVG réutilisées (`scripts/illustrations/kit.mjs`) : pas de police embarquée, pas de binaire
à éditer à la main. Les noms de fichiers sont en ASCII pour éviter les surprises d'encodage entre
serveurs.

## Tests

- `validate` : le contenu du quiz est vérifié, y compris les identifiants et les notes.
- `scoring` : bornes du pourcentage, profils, hash de partage malformé.
- `game` : un clic par question, score, navigation, reset.
- `app` : parcours complet en jsdom, du bouton « Commencer » au résultat.
- `render` : le script refuse un SVG vide ou invalide.