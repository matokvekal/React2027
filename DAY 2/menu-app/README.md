# Menu — React 19 + Vite + TypeScript

A full demo (nothing to solve): read the code and the comments, starting with `src/App.tsx`.

```bash
npm install
npm run dev      # development
npm run build    # type-check (tsc) + production build
```

| File | What we learn |
|---|---|
| `src/Menu/Menu.tsx` | a props type, optional props (`?`) with default values |
| `src/Menu2/Menu2.tsx` | composition with `children: ReactNode` |
| `src/Menu2/MenuItem/MenuItem.tsx` | required vs optional props |
| `src/Counter/Counter.tsx` | `useState<number>`, updater function, why `count++` doesn't work |

Try it: in `App.tsx` write `<MenuItem label={5} />` — TypeScript shows an error before the app runs.
