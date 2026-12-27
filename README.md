# Le Bon Urinoir

Huit scènes de WC. Quatre options chacune, une seule bonne réponse, et une raison qui n'est pas
toujours évidente.

Le principe suit [Which urinal should you really pee in](https://www.buzzfeed.com/sydrobinson1/which-urinal-should-you-really-pee-in) :
une large illustration par question montrant la scène, et le choix d'un urinoir parmi plusieurs.
Les illustrations et les textes sont originaux : ni les visuels du site, ni ses libellés ne sont repris.

Le site est statique, sans compte ni backend, et se partage par simple lien.

## Jouer

Sur [GitHub Pages](https://blackbol.github.io/bon-choix/) — ou ouvrez `dist/index.html` après un build.

## Développer

```bash
npm install
npm run dev          # serveur de dev
npm test             # 49 tests (données, score, moteur, UI, rendu)
npm run render:art   # régénère les scènes PNG depuis les SVG
npm run build        # typecheck + build dans dist/
```

Le build exige que les scènes soient à jour : `npm run render:art` tourne avant `vite build`
en CI, et le script refuse toute question dont la scène n'est pas définie.

## Structure

```
src/data/quiz.ts        le contenu : scènes, options, bonne réponse, commentaire
src/data/validate.ts    validation du contenu (id dupliqué, scène absente, note hors plage)
src/game.ts             moteur : écran courant, score, garde anti-double-clic
src/scoring.ts          pourcentage, profil de résultat, lecture d'un hash partagé
src/ui/screens.ts       rendu des trois écrans
scripts/                génération des scènes (SVG -> PNG via sharp)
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

Une scène par question, rendue en PNG 1200×600 (ratio 2:1) par `scripts/render-illustrations.mjs`.
Les dessins viennent de primitives SVG réutilisées (`scripts/illustrations/kit.mjs`) : urinoirs, cloisons,
cabines, personnages. Pas de police embarquée, pas de binaire à éditer à la main. Les noms de fichiers
sont en ASCII pour éviter les surprises d'encodage entre serveurs.

## Tests

- `validate` : le contenu du quiz est vérifié, y compris les identifiants et les notes.
- `scoring` : bornes du pourcentage, profils, hash de partage malformé.
- `game` : un clic par question, score, navigation, reset.
- `app` : parcours complet en jsdom, du bouton « Commencer » au résultat.
- `render` : le script refuse un SVG vide ou invalide.