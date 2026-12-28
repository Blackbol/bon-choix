# Le Bon Urinoir

Huit scènes de WC. Quatre options chacune, une seule bonne réponse, et une raison qui n'est pas
toujours évidente.

Le principe suit [Which urinal should you really pee in](https://www.buzzfeed.com/sydrobinson1/which-urinal-should-you-really-pee-in) :
une large illustration par question montrant la scène, et le choix d'un urinoir parmi plusieurs.
On clique l'urinoir dans l'image, pas une liste de boutons. Les illustrations et les textes sont
originaux : ni les visuels du site, ni ses libellés ne sont repris.

Le site est statique, sans compte ni backend. Un lien partagé porte les choix dans l'adresse
(`#r=31330330`) et rouvre directement le résultat, sans rejouer le parcours. Le score est recalculé
côté client depuis les vraies réponses : le lien ne transporte que des positions, jamais un score.

## Jouer

Sur [GitHub Pages](https://blackbol.github.io/bon-choix/) — ou ouvrez `dist/index.html` après un build.

## Développer

```bash
npm install
npm run dev             # serveur de dev
npm test                # 74 tests (données, zones, score, moteur, UI, rendu, lisibilité)
npm run render:art      # régénère les scènes PNG et les zones cliquables
npm run check:art       # vérifie au pixel que chaque zone contient un urinoir
npm run verify:journey  # rejoue le parcours sur le bundle construit (après build)
npm run build           # typecheck + build dans dist/
```

Le build exige que les scènes soient à jour : `npm run render:art` tourne avant `vite build`
en CI, et le script refuse toute question dont la scène n'est pas définie.

## Structure

```
src/data/quiz.ts        le contenu : scènes, options, bonne réponse, commentaire
src/data/hotspots.ts    zones cliquables, générées depuis les définitions d'illustration
src/data/validate.ts    validation du contenu (id dupliqué, scène absente, note hors plage)
src/game.ts             moteur : écran courant, score, garde anti-double-clic
src/scoring.ts          pourcentage, profil de résultat, lecture d'un hash partagé
src/ui/screens.ts       rendu des trois écrans, zones par-dessus l'image
scripts/                génération des scènes, vérifications des zones et du parcours
tests/                  vitest
```

Les options sont données dans l'ordre gauche → droite de la scène, donc l'option *i* correspond à la
*ième* zone. Les coordonnées sortent du même fichier que les dessins
(`scripts/illustrations/definitions.mjs`) : l'image et les zones ne peuvent pas dériver.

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

Chaque zone cliquable est un `<button>` positionné en pourcentages sur l'image : focus clavier visible,
`aria-label` avec le libellé et la position, marque ✓ ou ✕ après la réponse. Un `<map>`/`<area>` aurait
fait le même travail visuel sans focus clavier ni lecture par lecteur d'écran.

Le numéro de chaque urinoir est dessiné dans l'image, au-dessus de l'appareil. Le chiffre est un tracé
vectoriel, pas du texte : aucune police à embarquer, rendu identique partout. La légende sous l'image
relie alors le numéro au libellé. Les urinoirs font 50×84 dans un cadre de 400×200, soit 42 % de la
hauteur : la scène se lit d'un coup d'œil, sans avoir à la décrire.

## Tests

- `validate` : le contenu du quiz est vérifié, y compris les identifiants et les notes.
- `hotspots` : une zone par option, dans le cadre, sans chevauchement, aucune scène orpheline.
- `scoring` : bornes du pourcentage, profils, hash de partage malformé.
- `game` : un clic par question, score, navigation, reset, restauration d'un parcours partagé.
- `app` : parcours complet en jsdom, zones cliquables, légende, résultat, lien partagé, absence de
  cadre vide avant la réponse.
- `render` : le script refuse un SVG vide ou invalide.
- `legibility` : une pastille numérotée par option, alignée sur l'urinoir, un glyphe par chiffre,
  contraste porcelaine/contour, densité de formes par scène. Le test lit le SVG généré, pas des pixels :
  les définitions sont la source de vérité et le rendu est déterministe.