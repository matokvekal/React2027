/*
 * Menu — React 19 + Vite + TypeScript (full demo)
 * ------------------------------------------------------------------
 * What we learn:
 *   1. Menu      : a simple component (hard-coded) + optional props with default values
 *   2. Menu2     : composition — a component that renders whatever we put inside it (`children`)
 *   3. MenuItem  : a reusable item that gets everything from props
 *   4. Counter   : useState with a type, and why `count++` does not work
 *
 * TypeScript in React:
 *   - Files are .tsx (TypeScript + JSX)
 *   - Props are described with a `type` (or `interface`). A wrong or missing prop is a red error in the editor,
 *     before the app even runs. Try it: write <MenuItem label={5} /> below.
 *   - `?` = optional prop. `ReactNode` = anything React can render (the type of `children`).
 */
import Menu from './Menu/Menu';
import Menu2 from './Menu2/Menu2';
import MenuItem from './Menu2/MenuItem/MenuItem';
import Counter from './Counter/Counter';

function App() {
  return (
    <div className="App">
      <h1 className="App__title">
        Menu <span>React + TypeScript</span>
      </h1>

      <section className="demo">
        <h2>1 · Menu — props with default values</h2>
        <Menu />
        <Menu colorAbout="#ef4444" colorContact="#22c55e" />
      </section>

      <section className="demo">
        <h2>2 · Menu2 + MenuItem — children</h2>
        <Menu2>
          <MenuItem label="Home" link="#home" color="#ef4444" />
          <MenuItem label="About" link="#about" color="#22c55e" />
          <MenuItem label="Services" link="#services" color="#a855f7" />
          <MenuItem label="Contact" link="#contact" />
        </Menu2>
      </section>

      <section className="demo">
        <h2>3 · Counter — typed state</h2>
        <Counter start={66} />
      </section>
    </div>
  );
}

export default App;
