/*
 * 01-FirstComponent  ·  Create your first component and use it twice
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

// TODO 01-FirstComponent:
// 1. Create a function component called `Greeting` here.
// 2. It returns <h4 className="FirstComponent__greeting">Hello, React!</h4>

function FirstComponent() {
  return (
    <div className="FirstComponent">
      <div className="FirstComponent__box">
        {/* TODO 01-FirstComponent: render <Greeting /> twice instead of this paragraph */}
        <p className="FirstComponent__placeholder">Render &lt;Greeting /&gt; here (twice)</p>
      </div>
    </div>
  );
}

export default FirstComponent;
