/*
 * 01-FirstComponent  ·  Create your first component and use it twice   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Understand that a React component is a function that returns JSX, and that it can be reused like an HTML tag.
 * Concepts: function components, JSX, composition
 *
 * Task:
 *   1. Open 'FirstComponent.jsx'. Above 'FirstComponent', create a function component named 'Greeting'.
 *   2. 'Greeting' should return an '<h4 className="FirstComponent__greeting">' with the text "Hello, React!".
 *   3. Replace the placeholder paragraph inside the box with '<Greeting />' rendered twice.
 *
 * Expected result:
 *   - The box shows "Hello, React!" two times.
 *   - The component name starts with a capital letter. Lowercase names are treated as HTML tags.
 */
import './FirstComponent.css';

function Greeting() {
  return <h4 className="FirstComponent__greeting">Hello, React!</h4>;
}

function FirstComponent() {
  return (
    <div className="FirstComponent">
      <div className="FirstComponent__box">
        <Greeting />
        <Greeting />
      </div>
    </div>
  );
}

export default FirstComponent;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The box shows a placeholder. There is no `Greeting` component yet.
 *
 * **Solution:** Declare `function Greeting() { return <h4>…</h4>; }` and use it as `<Greeting />`.
 *
 * **React concepts:** A component is a plain function that returns JSX. Components compose like HTML tags. Capitalised names are components; lowercase names are DOM elements.
 *
 * **Common mistakes:**
 * - Naming the component `greeting`: React then renders an unknown `<greeting>` HTML tag.
 * - Calling it as a function, `{Greeting()}`. It works here, but it bypasses React (no own state or hooks identity).
 * - Forgetting `return`, or returning two sibling elements without a wrapper.
 *
 * **Alternatives:** An arrow function component: `const Greeting = () => <h4>Hello, React!</h4>;`
 */
