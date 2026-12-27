# « Le Bon Choix » — Plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un quiz statique, une page, jouable de bout en bout, hébergé sur GitHub Pages.

**Architecture:** SPA Vite + TypeScript. Le contenu vit dans `src/data/quiz.ts`. La logique de score est une fonction pure dans `src/scoring.ts`. Les illustrations sont des SVG sources rendus en PNG par un script.

**Tech Stack:** TypeScript 5, Vite 7, Vitest 3, sharp (dev only, génération d'images).

**Spec:** `docs/superpowers/specs/2026-12-27-quiz-design.md`

## Global Constraints

- Zéro dépendance runtime. `sharp`, `vite`, `vitest`, `typescript` sont des devDependencies.
- Le site doit fonctionner sans serveur (build statique servi par GitHub Pages).
- Textes du quiz en français, ton comique.
- Repo : `Blackbol/bon-choix`, branche `main`, Pages depuis la racine de `main`.
- Node >= 20.

## Review Focus

- URL de partage malformée ou hash inconnu : le site doit tomber sur l'écran d'intro, jamais sur une erreur. → test dans Task 3.
- Score hors plage (0 à nombre de questions) : `scoreLabel` ne doit jamais produire un pourcentage > 100 ou < 0. → test dans Task 3.
- Clic double sur une option déjà répondue : le score ne doit pas être incémenté deux fois. → test dans Task 5.
- Question sans bonne réponse dans les données : le contenu doit être validé au build, pas à l'exécution. → test dans Task 2.
- Image manquante au rendu : le script doit échouer bruyamment plutôt que produire un PNG vide. → test dans Task 4.

---

### Task 1: Scaffold du projet

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/main.ts`, `.gitignore`

**Interfaces:**
- Produces: script npm `dev`, `build`, `test`, `render:art`. `npm run build` écrit dans `dist/`.

- [ ] Step 1: `npm init` + devDependencies (typescript, vite, vitest, sharp).
- [ ] Step 2: `tsconfig.json` strict, `vite.config.ts` `base: './'`.
- [ ] Step 3: `index.html` minimal + `src/main.ts` qui monte un `<h1>`.
- [ ] Step 4: `npm run build` → exit 0, `dist/index.html` existe.
- [ ] Step 5: Commit `chore: scaffold vite + typescript project`.

### Task 2: Contenu du quiz et validation

**Files:**
- Create: `src/data/quiz.ts`, `src/data/validate.ts`
- Test: `tests/validate.test.ts`

**Interfaces:**
- Produces: `type QuizOption { id: string; label: string; art: string; note: number }`, `type QuizQuestion { id: string; prompt: string; scene: string; options: QuizOption[]; answerId: string; reveal: string }`, `const quiz: QuizQuestion[]`, `function validateQuiz(q: QuizQuestion[]): string[]` (liste d'erreurs, vide si OK).

- [ ] Step 1: Test `validateQuiz` échoue sur réponse absente des options, id dupliqué, note hors 0..3.
- [ ] Step 2: `npm test` → FAIL.
- [ ] Step 3: Implémenter `validateQuiz`.
- [ ] Step 4: `npm test` → PASS.
- [ ] Step 5: Écrire les 8 questions du quiz dans `src/data/quiz.ts`.
- [ ] Step 6: Test « le contenu réel passe la validation ».
- [ ] Step 7: Commit `feat: quiz content + validation`.

### Task 3: Scoring et profil

**Files:**
- Create: `src/scoring.ts`
- Test: `tests/scoring.test.ts`

**Interfaces:**
- Produces: `function buildProfile(score: number, total: number): { title: string; blurb: string }`, `function scorePercent(score: number, total: number): number`, `function parseSharedState(hash: string): string[] | null`.

- [ ] Step 1..4: TDD sur les 3 fonctions (bornes, hash cassé, total=0).
- [ ] Step 5: Commit `feat: scoring and profile`.

### Task 4: Génération des illustrations

**Files:**
- Create: `assets/illustrations/*.svg`, `scripts/render-illustrations.mjs`
- Test: `tests/render.test.ts`

**Interfaces:**
- Produces: `public/illustrations/<id>.png`, 2x par SVG source.

- [ ] Step 1: Test que le script rejette un SVG introuvable.
- [ ] Step 2: FAIL.
- [ ] Step 3: Script sharp SVG → PNG à 2x.
- [ ] Step 4: PASS + exécution réelle, un PNG par option.
- [ ] Step 5: Commit `feat: generated illustrations`.

### Task 5: UI et navigation

**Files:**
- Create: `src/ui/app.ts`, `src/ui/screens.ts`, `src/styles.css`
- Test: `tests/app.test.ts`

**Interfaces:**
- Produces: `function mount(root: HTMLElement): void`, `function answer(question, optionId, state): State`.

- [ ] Step 1: Test `answer` n'incrémente pas deux fois.
- [ ] Step 2: FAIL.
- [ ] Step 3: Implémenter l'état + rendu des 3 écrans.
- [ ] Step 4: PASS.
- [ ] Step 5: Styles, focus visible, `aria-live`, `prefers-reduced-motion`.
- [ ] Step 6: Commit `feat: quiz UI`.

### Task 6: Déploiement GitHub Pages

**Files:**
- Create: `.github/workflows/deploy.yml`, `README.md`

- [ ] Step 1: Workflow build + upload artifact + deploy Pages.
- [ ] Step 2: README avec capture, principe, commande de dev.
- [ ] Step 3: Commit + push + création du repo + Pages.
- [ ] Step 4: Vérifier l'URL publique en HTTP 200.