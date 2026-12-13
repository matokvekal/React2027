# React Workshop — Day 2 — Consolidation Plan

> Status: **APPROVED and IMPLEMENTED** (2026-12-08). The implementation notes below record how the result differs from the draft.
> The authoritative exercise index is `react-workshop-*/EXERCISES.md`. It is generated, so it is always in sync with the code.

## Implementation notes (changes after approval)

- **71 exercises instead of 70:** `EX-033 useReducer` (a task board) was added at the end of section 5. Every exercise after it moved up by one number. Final mapping of the originals: Blob→009, List→013, Counter→017, RandomNumber→018, Hide→019, LastClick→020, President→021, YayValidator→022, Filter→024, Tasks→025, Remover→026, SmartParagraph→032, **Timer→045, Users→049, Weather→050**.
- **The Core / Homework split was replaced by 🟢 Classroom / Homework.** There are 9 classroom exercises (about 90 minutes): EX-009, 013, 017, 024, 026, 027, 035, 049 and 057. The other 62 are homework. The green dot is shown in the nav and in each exercise header. A filter offers All / Classroom / Homework.
- **Decisions Q1–Q5, as approved:**
  - React 19 + Vite 8.
  - ESLint with the react-hooks plugin. `set-state-in-effect` is lowered to a warning, because it flags the fetch-effect pattern that the course teaches.
  - The browser test harness lives in `_authoring/e2e`, outside both projects.
  - English everywhere.
- **Both projects are generated from one annotated source** (`_authoring/template`) by `_authoring/build.mjs`, so the numbering, file names and UI are identical by construction. The build fails if solution code would leak into the developer version.
- **Verification:**
  - Both projects build.
  - The solutions pass 72 browser checks (every exercise, plus the shell), in dev mode and in a standalone production build, with 0 console errors.
  - In the developer version, all 71 cards load, the intentional bugs reproduce, and crashes stay inside their own card.
  - All 15 original exercises, their CSS, the images and the task texts were verified as migrated, before the old CRA projects were removed (they were deleted afterwards, as requested).

---

*Original draft below, kept for reference. Its numbers after EX-032 are one lower than the final ones.*

## 0. Target layout

```
תרגילים/
├── exercise-2/                      (original, untouched)
├── reactExercise1-main/             (original, untouched)
└── day2-exercises/                  (NEW)
    ├── PLAN.md                      (this file)
    ├── react-workshop-exercises/    developer version  (TODOs, no solutions)
    └── react-workshop-solutions/    instructor version (SOL blocks + INSTRUCTOR_GUIDE.md)
```

Each project can be installed and run on its own (`npm install`, `npm run dev`, `npm run build`).

---

## 1. Inventory of the existing exercises

### 1.1 What the analysis found

| | `reactExercise1-main/.../react-exercise-1` | `exercise-2` |
|---|---|---|
| Tooling | CRA (`react-scripts` 5), React **17** (`ReactDOM.render`) | Same |
| Exercises | 15 | The **same 15** |
| Differences | — | Only `Users.js` / `Weather.js` show a different API URL (`https://.s3-eu-west-1.amazonaws.com/...`). The bucket name is missing, so the URL is broken. `package.json` has a placeholder author. |

**Conclusion:** the two projects contain one set of 15 exercises. Exercise 2 has nothing that Exercise 1 lacks, so we merge them 1:1.

All 15 originals use the same style: a **static UI with the task written inside the component**, and the developer adds the logic. There are no intentional bugs in the originals.

### 1.2 The original exercises

| Orig # | Component | Task (as written) | Main concepts |
|---|---|---|---|
| 1 | `Blob` | Add a `showLogo` prop that controls whether the logo is shown | Props, conditional rendering |
| 2 | `Hide` | Clicking the button hides the text forever | useState, events, conditional rendering |
| 3 | `List` | Render the `items` state as a bullet list | Array.map, keys |
| 4 | `Counter` | The button increases the value | useState, onClick |
| 5 | `RandomNumber` | The button shows a random number from 1 to 100 | useState, events |
| 6 | `YayValidator` | The input turns green when its value contains "yay" | Controlled input, conditional styling |
| 7 | `Tasks` | A todo list (add only) | Controlled input, immutable array add, map |
| 8 | `Users` | Fetch `users.json` and list the user names | useEffect, fetch |
| 9 | `LastClick` | The box shows the number of the last button clicked | useState, passing arguments to handlers |
| 10 | `Weather` | Fetch `weather.json` and show the hottest and coldest day | fetch, derived data (reduce) |
| 11 | `President` | Click a president's image to show their full name | State holding an object, map, events |
| 12 | `Remover` | Add a delete button for each student | Immutable removal (filter), keys |
| 13 | `Timer` | Play, Pause and Reset buttons for a seconds counter | useEffect + setInterval + cleanup, functional updates |
| 14 | `Filter` | Filter the list as you type | Controlled input, Array.filter, derived state |
| 15 | `SmartParagraph` | Toggle cuts the text to about 100 characters on a word boundary | useState toggle, string logic, derived value |

### 1.3 Defects in the originals that the migration must fix

1. **Missing data:** neither project ships `users.json` or `weather.json`, and the exercise-2 S3 URL is malformed. → Add local mock files under `public/api/` (no internet needed during the workshop).
2. **`President` uses `require('./images/' + x).default`.** This works only with webpack and fails under Vite. → Use static `import` of each image.
3. **CSS bug:** `RandomNumber.css` defines `.RandomNumber--explanation`, but the JSX uses `RandomNumber__explanation`. → Fix the selector.
4. **Typo** in `Timer`: "the timer freeze the timer". → Fix the text.
5. **Layout:** a fixed 1140px grid of 307px-high cards. → Replace with the required single long scrollable page.
6. Index-as-key is used in `Filter`, `Remover` and `President`. This is kept on purpose and used as a teaching point (EX-026, EX-038).

---

## 2. Duplicate and overlapping exercises

- **Exact duplicates:** all 15 exercises appear in both projects. Each one is kept **once**.
- **Overlapping concepts.** All are kept and placed next to each other so they build on one another:
  - *Click → setState → display:* Counter, RandomNumber, LastClick, Hide
  - *Conditional rendering:* Blob (via a prop), Hide (via state), YayValidator (via a class or style)
  - *Lists:* List (map) → Filter (filter) → Remover (immutable remove) → Tasks (immutable add)
  - *Fetching:* Users (basic fetch) → Weather (fetch + derived data)

---

## 3. Exercise index: order, numbering and mapping

Numbering runs continuously: `EX-001…EX-070`. The matching solution blocks are `SOL-001…SOL-070`.
Difficulty is rated 1–5 and maps to a level: **1–2 = BASIC, 3 = INTERMEDIATE, 4–5 = ADVANCED**.
`ORIG-n` marks an exercise migrated from the originals; everything else is new.
**Track** marks what fits in the workshop day (**Core**) and what is left as **Homework**. This is a suggestion you can change.

### Section 1 — Components and JSX
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-001 | Your first component | new | 1 | 5m | Core | Incomplete |
| EX-002 | JSX expressions, attributes and `className` | new | 1 | 10m | Core | Incomplete |
| EX-003 | Splitting a page into components and fragments | new | 1 | 10m | Core | Incomplete |

### Section 2 — CSS, CSS Modules and Flexbox
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-004 | Inline styles vs `className` | new | 1 | 10m | Core | Incomplete |
| EX-005 | CSS Modules: fix a global class name collision | new | 2 | 10m | Core | Bug |
| EX-006 | Conditional and combined classes | new | 2 | 10m | Core | Incomplete |
| EX-007 | Flexbox: navbar and centering | new | 2 | 15m | Core | Incomplete |
| EX-008 | Flexbox: responsive card row (`wrap` and `gap`) | new | 3 | 15m | Homework | Incomplete |

### Section 3 — Props and Events
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-009 | Blob: `showLogo` prop | **ORIG-1** | 1 | 5m | Core | Incomplete |
| EX-010 | Props, destructuring and default values (UserCard) | new | 1 | 10m | Core | Incomplete |
| EX-011 | Conditional rendering: `&&`, ternary, `return null` | new | 2 | 10m | Core | Incomplete |
| EX-012 | Event handling: `onClick={fn}` vs `onClick={fn()}`, `preventDefault` | new | 2 | 10m | Core | Bug |

### Section 4 — Lists, Map, Filter and Keys
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-013 | List: render items with `map` | **ORIG-3** | 1 | 5m | Core | Incomplete |
| EX-014 | Lists of objects and stable `key`s | new | 1 | 10m | Core | Bug (missing key) |
| EX-015 | Chaining `filter` and `sort` without mutating the data | new | 2 | 10m | Core | Incomplete |
| EX-016 | Nested lists (categories → products) | new | 2 | 10m | Homework | Incomplete |

### Section 5 — useState and State Management
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-017 | Counter | **ORIG-4** | 1 | 5m | Core | Incomplete |
| EX-018 | RandomNumber | **ORIG-5** | 1 | 5m | Core | Incomplete |
| EX-019 | Hide | **ORIG-2** | 1 | 5m | Core | Incomplete |
| EX-020 | LastClick | **ORIG-9** | 1 | 10m | Core | Incomplete |
| EX-021 | President: state holding an object | **ORIG-11** | 2 | 10m | Core | Incomplete |
| EX-022 | YayValidator: controlled input | **ORIG-6** | 2 | 10m | Core | Incomplete |
| EX-023 | A controlled form with one state object | new | 2 | 15m | Core | Incomplete |
| EX-024 | Filter as you type | **ORIG-14** | 2 | 10m | Core | Incomplete |
| EX-025 | Tasks: add only | **ORIG-7** | 2 | 15m | Core | Incomplete |
| EX-026 | Remover: immutable delete | **ORIG-12** | 2 | 10m | Core | Incomplete |
| EX-027 | Functional state updates (`+3` adds only 1) | new | 2 | 10m | Core | Bug |
| EX-028 | State batching: count the renders | new | 3 | 10m | Core | Investigate |
| EX-029 | Immutable array updates (push, splice and toggle bugs) | new | 3 | 15m | Core | Bug |
| EX-030 | Immutable updates of nested objects | new | 3 | 15m | Core | Bug |
| EX-031 | Derived state vs stored state (a cart total that goes out of sync) | new | 3 | 15m | Core | Bug |
| EX-032 | SmartParagraph | **ORIG-15** | 3 | 20m | Homework | Incomplete |

### Section 6 — Component Communication
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-033 | Child → parent through callback props | new | 2 | 10m | Core | Incomplete |
| EX-034 | Lifting state up (synced °C/°F inputs) | new | 3 | 15m | Core | Incomplete |
| EX-035 | Composition with `children` and slot props | new | 2 | 10m | Core | Incomplete |
| EX-036 | Splitting a todo list into Form, List and Item | new | 3 | 20m | Homework | Incomplete |

### Section 7 — Rendering and Component Lifecycle
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-037 | When does a component re-render? (console logs and DevTools) | new | 2 | 10m | Core | Investigate |
| EX-038 | Keys and reconciliation: the index-key input bug, and `key` to reset state | new | 3 | 15m | Core | Bug |
| EX-039 | Infinite render loop: `setState` during render, `onClick={set(x)}` | new | 2 | 10m | Core | Bug (behind a toggle) |
| EX-040 | Pure render and StrictMode double rendering | new | 3 | 10m | Core | Bug |

### Section 8 — useEffect and Cleanup
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-041 | useEffect basics: sync `document.title` | new | 2 | 10m | Core | Incomplete |
| EX-042 | Managing the dependency array (none / `[]` / `[x]`, a missing dependency) | new | 3 | 15m | Core | Bug |
| EX-043 | Infinite loops caused by useEffect (no deps, object deps) | new | 3 | 15m | Core | Bug (behind a toggle) |
| EX-044 | Timer: Play / Pause / Reset | **ORIG-13** | 3 | 20m | Core | Incomplete |
| EX-045 | Effect cleanup: event listeners on mount and unmount | new | 3 | 15m | Core | Bug |
| EX-046 | Stale closures in intervals and timeouts | new | 4 | 15m | Core | Bug |
| EX-047 | StrictMode: mount → unmount → mount in development | new | 3 | 10m | Homework | Investigate + fix |

### Section 9 — Fetch and REST API
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-048 | Users: fetch and list names | **ORIG-8** | 2 | 15m | Core | Incomplete |
| EX-049 | Weather: hottest and coldest day | **ORIG-10** | 3 | 15m | Core | Incomplete |
| EX-050 | Loading, Error, Empty and Success states | new | 3 | 20m | Core | Incomplete |
| EX-051 | Fetch with AbortController | new | 4 | 20m | Core | Incomplete |
| EX-052 | API race conditions (out-of-order responses) | new | 4 | 20m | Homework | Bug |

### Section 10 — useRef
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-053 | useRef for DOM access (focus, scroll) | new | 2 | 10m | Core | Incomplete |
| EX-054 | useRef for persistent values (render count, previous value, interval id) vs state | new | 3 | 15m | Core | Incomplete |

### Section 11 — Debounce and Throttle
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-055 | Debounce a search input with `setTimeout` (one "API call" per keystroke → one per pause) | new | 3 | 15m | Core | Incomplete |
| EX-056 | Debounce with useEffect and cleanup | new | 3 | 15m | Core | Incomplete |
| EX-057 | Throttle mousemove and scroll updates | new | 4 | 15m | Homework | Incomplete |

### Section 12 — Memoization and Performance
Every exercise here first **shows the problem** (render logs, `console.time`, render counters, the React DevTools "Highlight updates" option) and only then asks for the optimization.

| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-058 | Unnecessary child re-renders → `React.memo` | new | 3 | 15m | Core | Investigate + fix |
| EX-059 | `memo` broken by new function or object props → `useCallback` | new | 4 | 15m | Core | Bug |
| EX-060 | An expensive calculation on every keystroke → `useMemo` | new | 3 | 15m | Core | Investigate + fix |
| EX-061 | `useMemo` for referential equality (memo children, effect deps) | new | 4 | 15m | Homework | Bug |
| EX-062 | Side by side: with and without memoization (`<Profiler>` and render counters) | new | 4 | 20m | Homework | Investigate + fix |

### Section 13 — Custom Hooks
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-063 | Your first custom hook: `useToggle` / `useCounter` | new | 2 | 10m | Core | Incomplete |
| EX-064 | `useDebounce` | new | 3 | 15m | Core | Incomplete |
| EX-065 | `useLocalStorage` (lazy initializer, JSON errors) | new | 3 | 15m | Core | Incomplete |
| EX-066 | `useFetch` (data, loading and error, abort, refetch) | new | 4 | 20m | Homework | Incomplete |

### Section 14 — Advanced Combined Exercises
| # | Title | Origin | Diff | Time | Track | Format |
|---|---|---|---|---|---|---|
| EX-067 | Product search: debounce, fetch with abort, all 4 states, memo, CSS Modules | new | 5 | 40m | Homework | Incomplete |
| EX-068 | Persistent todo app: localStorage, immutable updates, lifted state, derived filters | new | 5 | 40m | Homework | Incomplete |
| EX-069 | Stopwatch with laps: refs, cleanup, functional updates, memoized stats | new | 4 | 30m | Homework | Incomplete |
| EX-070 | Users dashboard: master/detail, race-safe fetching, lifted selection | new | 5 | 40m | Homework | Incomplete |

**Totals:** 70 exercises (15 migrated, 55 new). Core track: 56 exercises, about 11 h. Homework: 14 exercises, about 5 h.
The Core track is still more than one day, so the instructor can trim it live. The numbering stays the same either way.

### 3.1 Mapping: original → new

| Original | New | Section |
|---|---|---|
| 1 Blob | EX-009 | 3 Props and Events |
| 2 Hide | EX-019 | 5 useState |
| 3 List | EX-013 | 4 Lists |
| 4 Counter | EX-017 | 5 useState |
| 5 RandomNumber | EX-018 | 5 useState |
| 6 YayValidator | EX-022 | 5 useState |
| 7 Tasks | EX-025 | 5 useState |
| 8 Users | EX-048 | 9 Fetch |
| 9 LastClick | EX-020 | 5 useState |
| 10 Weather | EX-049 | 9 Fetch |
| 11 President | EX-021 | 5 useState |
| 12 Remover | EX-026 | 5 useState |
| 13 Timer | EX-044 | 8 useEffect |
| 14 Filter | EX-024 | 5 useState |
| 15 SmartParagraph | EX-032 | 5 useState |

### 3.2 Prerequisite decisions (no concept is used before it is taught)

- **Blob** was #1 but needs props, so it moves to Section 3. Section 1 gets new, simpler component and JSX exercises.
- **Filter, Remover and Tasks** need state, so they move from "lists" to Section 5. Section 4 uses only static data, so `map`, `filter` and `key` can be learned without state.
- **Hide** needs `useState`, so it moves to Section 5.
- **Timer** needs `useEffect` and cleanup, so it moves to Section 8. It is solvable without `useRef` (an effect keyed on `isRunning`). EX-054 and EX-069 then show the ref-based alternative.
- **StrictMode:** EX-040 covers only double *rendering* (Section 7). Double *effects* wait for EX-047, after cleanup has been taught.
- **Debounce** (Section 11) comes after useEffect cleanup (8) and useRef (10). `useDebounce` (13) refactors EX-056.

### 3.3 Coverage of the required topics

| Topic | Exercises |
|---|---|
| Components | 001–003, 035 |
| Props | 009–011, 033 |
| Event handling | 012, 017–020 |
| Array.map / Array.filter | 013–016, 024 |
| Keys | 014, 026, 038 |
| useState | 017–032 |
| Immutable state | 025, 026, 029, 030 |
| Rendering and re-rendering | 037–040, 058 |
| useEffect | 041–047 |
| Effect cleanup | 044–047, 056 |
| Fetch API | 048–052 |
| AbortController | 051, 052, 066 |
| useRef | 053, 054, 055 |
| React.memo | 058, 059, 062 |
| useMemo | 060–062 |
| useCallback | 059, 062 |
| Custom hooks (useDebounce, useFetch, useLocalStorage) | 063–066 |
| CSS Modules | 005, 006, 067 |
| Flexbox | 007, 008 |
| Debounce / Throttle | 055–057, 064 |
| Stale closures, race conditions, batching, functional updates | 046, 052, 028, 027 |
| Derived vs stored state, lifting state, composition, controlled inputs | 031, 034, 035, 022/023 |

### 3.4 Further suggestions (NOT included unless you approve them)

These fit the Day 2 scope but are not in the brief:
- `useReducer` for a todo list with several actions
- `useId` for accessible form labels
- Error boundaries (concept only; we already use one internally)
- `useTransition` / `useDeferredValue` as the React-native alternative to debounce
- `useLayoutEffect` vs `useEffect` (measuring the DOM)
- POST, PUT and DELETE with optimistic UI (needs an in-memory fake API)
- `React.lazy` and `Suspense` for code splitting

Out of scope (reserved for Day 3): Context API, Zustand, React Router, TypeScript, and validation libraries.

---

## 4. CRA → Vite migration

| Item | CRA (now) | Vite (target) |
|---|---|---|
| Build tool | `react-scripts` | `vite` 8.x + `@vitejs/plugin-react` 6.x |
| React | 17.0.2 | 19.x (latest stable, now 19.3) |
| Entry | `src/index.js`, `ReactDOM.render` | `src/main.jsx`, `createRoot(...).render(<StrictMode>…)` |
| HTML | `public/index.html` with `%PUBLIC_URL%` | Root `index.html` with `<script type="module" src="/src/main.jsx">` |
| JSX files | `.js` | `.jsx` (Vite requires this for JSX) |
| Scripts | `start` / `build` / `test` / `eject` | `dev` / `build` / `preview` |
| Dynamic images | `require(...).default` | Static `import img from './images/x.jpeg'` |
| SVG | `import logo from './logo.svg'` (URL) | Same, works unchanged |
| CSS Modules | `*.module.css` | Same, supported natively |
| Env vars | `process.env.REACT_APP_*` (unused) | `import.meta.env.VITE_*` (documented only) |
| Static data | none (broken URLs) | `public/api/*.json`, fetched as `/api/users.json` |

**Removed:** `react-scripts`, `@testing-library/*`, `web-vitals`, `reportWebVitals.js`, `setupTests.js`, `eslintConfig`, `browserslist`, `manifest.json`, `logo192/512.png`. `favicon.ico` is kept.

**Environment checked:** Node 24.19 and npm 11.17 meet Vite's requirements.

---

## 5. Application design (identical in both projects)

### 5.1 The page
- **One long scrollable page.** There is a header with the title, a "Developer" or "Instructor" badge, and a **progress bar** ("23 / 70 completed, 33%").
- **Sticky side navigation** (it collapses to a top bar on narrow screens). It lists the 14 sections and every exercise, with a ✓ for each completed one. The current section is highlighted as you scroll.
- Each **exercise card** shows:
  - The number and title
  - The difficulty (1–5 dots plus BASIC, INTERMEDIATE or ADVANCED) and the estimated time
  - The source file path
  - The learning objective, the task instructions and the expected behavior
  - A live demo area, a **"Mark as completed"** checkbox and a **"Reset demo"** button (it remounts the demo)
- **Progress is saved in localStorage.** Each project uses its own key, so the two versions do not overwrite each other's progress on the same port.

### 5.2 Keeping exercises independent
- Each exercise component is loaded with `React.lazy`, inside its own `Suspense` and **ErrorBoundary**. A runtime crash, or even a syntax error, in one unfinished exercise shows an error box in that card only. The rest of the page keeps working.
  - The ErrorBoundary is the **one class component** in the app. React has no hook equivalent, and adding a dependency (`react-error-boundary`) is unnecessary. It lives in the app shell, not in the exercises.
- Exercises with dangerous bugs (infinite loops, EX-039 and EX-043) ship the bug **behind a "Run buggy version" toggle**, so the page loads normally.
- Every exercise owns its state, its data and its CSS. No exercise imports from another one. The only shared code is a tiny `src/api/fakeApi.js`: it fetches the local JSON and adds an optional delay, failure and `AbortSignal` support. This lets race conditions and the loading and error states be shown offline.

### 5.3 Folder structure (identical file names in both projects)

```
react-workshop-exercises/            (react-workshop-solutions/ is identical)
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js                 (see question Q2)
├── README.md
├── EXERCISES.md                     index: number, title, section, difficulty, time, track, file, original mapping
├── INSTRUCTOR_GUIDE.md              solutions project ONLY
├── public/
│   ├── favicon.ico
│   └── api/  users.json  weather.json  products.json  user-details/1..10.json  empty.json
└── src/
    ├── main.jsx
    ├── App.jsx  App.css  index.css
    ├── config.js                    VARIANT = 'exercises' | 'solutions' (the only file that differs in the shell)
    ├── shell/                       page infrastructure, not an exercise
    │   ├── ExerciseCard.jsx/.css
    │   ├── SideNav.jsx/.css
    │   ├── ProgressBar.jsx/.css
    │   ├── ErrorBoundary.jsx
    │   └── useProgress.js
    ├── api/fakeApi.js
    └── exercises/
        ├── registry.js              ordered list of { id, section, lazy import, meta }
        ├── 01-components-jsx/
        │   ├── ex001-first-component/
        │   │   ├── meta.js          title, difficulty, time, objective, instructions, expected, file path
        │   │   ├── FirstComponent.jsx
        │   │   └── FirstComponent.css
        │   └── ...
        ├── 03-props-events/ex009-blob/  Blob.jsx  Blob.css  logo.svg  meta.js
        ├── 05-use-state/ex021-president/  President.jsx  President.css  images/  meta.js
        └── ... (14 section folders)
```

`meta.js` holds the **instructions only**. It is identical in both projects and never contains solutions.

### 5.4 Developer version rules
- The original UI and BEM CSS are kept for the 15 migrated exercises.
- Each exercise is in one of four formats: **Incomplete** (static UI and TODOs), **Bug** (code that runs but is wrong), **Investigate** (observe logs or DevTools, then answer and fix), or a combination.
- `// TODO EX-0NN:` comments sit exactly where the work goes. They describe *what* to do and *which API* to look at, never the code.
- Every starter file compiles and renders.
- No solution files, no hidden or commented-out answers, and no instructor notes.

### 5.5 Instructor version rules
- The same files, numbering and UI as the developer version, with every exercise solved.
- Each solution is wrapped in `// ===== SOLUTION SOL-0NN START =====` … `// ===== SOLUTION SOL-0NN END =====`. In JSX, `{/* ===== SOLUTION SOL-0NN START ===== */}` is used.
- A header comment in each solved file has: **Problem**, **Solution**, **React concepts**, **Common mistakes** and **Alternatives**.
- `INSTRUCTOR_GUIDE.md` collects all 70 solutions: the file path, the code, the explanations, the common mistakes, the alternatives and teaching tips.

---

## 6. Implementation and verification steps (after approval)

1. Scaffold `react-workshop-solutions` (shell, fake API, data, registry).
2. Write all 70 exercises **in their solved form** first, with SOL markers.
3. Create `react-workshop-exercises` by copying the solutions project and replacing each SOL block with the starter or buggy code and its TODOs. A script then checks that no `SOLUTION` marker remains in the developer project.
4. Write README.md, EXERCISES.md and INSTRUCTOR_GUIDE.md.
5. **Verification:**
   - Run `npm install` and `npm run build` in both projects.
   - Open the instructor app in a headless browser. Check that all 70 cards render without an error-boundary error. Run a scripted interaction check on each solution (click, type, wait for fetch). Check that no "missing key" or "Too many re-renders" errors are logged.
   - Open the developer app. Check that all 70 cards render, that buggy demos are behind their toggles, and that nothing crashes the page.
   - Check that the progress checkbox survives a reload.
   - The verification scripts stay in a temporary folder, so the projects keep minimal dependencies (see Q3).

---

## 7. Questions for approval

- **Q1. React version:** use React 19 (latest stable)? *Recommended.* React 17 cannot use `createRoot` or automatic batching, which EX-028 needs.
- **Q2. ESLint:** include the standard Vite ESLint setup with `eslint-plugin-react-hooks` (5 dev dependencies)? *Recommended:* the `exhaustive-deps` warning is itself a teaching tool for EX-042 and EX-046. Otherwise there is no lint at all.
- **Q3. Tests:** keep the verification harness outside the deliverables (*recommended*, fewer dependencies), or ship an `npm test` (Vitest + Testing Library) in the instructor project?
- **Q4. Scope:** is 70 exercises with the Core and Homework split acceptable? Should any of the suggestions in 3.4 be added?
- **Q5. Language:** all UI text and comments in English, like the originals?
