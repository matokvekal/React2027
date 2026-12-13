# React Workshop — Day 2 exercises

```
day2-exercises/
├── react-workshop-exercises/   DEVELOPER version: give this folder to participants
├── react-workshop-solutions/   INSTRUCTOR version: solutions, INSTRUCTOR_GUIDE.md
├── _authoring/                 single source of truth and the generator (instructors only)
│   ├── template/               annotated source of BOTH projects
│   ├── build.mjs               generator: template → the two projects
│   ├── README.exercises.md     README of the developer project
│   ├── README.solutions.md     README of the instructor project
│   └── e2e/                    browser tests (puppeteer-core + local Chrome)
└── PLAN.md                     the approved plan, with implementation notes
```

Both projects are **independent Vite apps** (React 19, plain JavaScript and JSX). Each one runs and builds on its own:

```bash
cd react-workshop-exercises   # or react-workshop-solutions
npm install
npm run dev
npm run build
```

- 71 exercises (EX-001 … EX-071) in 14 sections, ordered from beginner to advanced.
- 🟢 9 classroom exercises (about 90 minutes). The other 62 are homework.
- The 15 original exercises (from `reactExercise1` and `exercise-2`, which were identical) are all included. The mapping is in each project's `EXERCISES.md`.

> ⚠️ Share only `react-workshop-exercises` with participants. `_authoring/` contains the solutions.

## Changing an exercise

1. Edit the file under `_authoring/template/` (never the generated projects directly).
2. Mark the code with these markers, each alone on its own line:
   - `// @@TODO` … starter / buggy code (developer version only)
   - `// @@SOL` … solution (instructor version only, wrapped in `SOLUTION SOL-NNN START/END`)
   - `// @@END`
   - In JSX, use `{/* @@TODO */}`; in CSS, use `/* @@TODO */`.
   - Instructor notes go between `/* @@NOTES` and `@@NOTES_END */`.
3. Run `node _authoring/build.mjs`. It regenerates both projects (keeping their `node_modules`), writes `EXERCISES.md` and `INSTRUCTOR_GUIDE.md`, and **fails** if anything solution-related would leak into the developer version.
4. New exercise: create `template/src/exercises/<section>/exNNN-name/` with `meta.js` and the entry `.jsx`. The app picks it up automatically, and the numbering must stay continuous.

## Browser tests

```bash
cd _authoring/e2e && npm install
# in another terminal: cd react-workshop-solutions && npm run dev -- --port 5181
node test-solutions.mjs http://localhost:5181   # interacts with every solution (72 checks)
# in another terminal: cd react-workshop-exercises && npm run dev -- --port 5182
node test-exercises.mjs http://localhost:5182   # starters load, bugs reproduce, crashes stay isolated
```
