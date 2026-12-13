/*
 * 02-JsxExpressions  ·  Show data inside JSX with { } expressions   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Embed JavaScript values in JSX with '{}' and learn the JSX spelling of HTML attributes.
 * Concepts: JSX expressions, className, htmlFor, style
 *
 * Task:
 *   1. Show the full name with '{}' expressions, using 'user.firstName' and 'user.lastName'.
 *   2. Show the score as 'user.skills * 10'.
 *   3. Show the role: "Admin" if 'user.isAdmin' is true, otherwise "User". Use a ternary inside '{}'.
 *   4. Fix the attributes: 'class' → 'className', 'for' → 'htmlFor'. Check the console: React warns about both.
 *   5. Show how many languages there are ('user.languages.length') and list them joined with ", " ('Array.join').
 *
 * Expected result:
 *   - The card shows "Name: Dana Levi", "Score: 40", "Role: Admin" and "Languages (3): JavaScript, Python, SQL".
 *   - Clicking the "Nickname" label focuses the input.
 *   - There are no 'Invalid DOM property' warnings in the console.
 */
import './JsxExpressions.css';

const user = {
  firstName: 'Dana',
  lastName: 'Levi',
  skills: 4,
  isAdmin: true,
  languages: ['JavaScript', 'Python', 'SQL'],
};

function JsxExpressions() {
  return (
    <div className="JsxExpressions">
      <div className="JsxExpressions__card">
        <p>
          Name: {user.firstName} {user.lastName}
        </p>
        <p>Score: {user.skills * 10}</p>
        <p>Role: {user.isAdmin ? 'Admin' : 'User'}</p>
        <p>
          Languages ({user.languages.length}): {user.languages.join(', ')}
        </p>
        <label htmlFor="ex002-nickname">Nickname</label> <input id="ex002-nickname" />
      </div>
    </div>
  );
}

export default JsxExpressions;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The JSX shows the variable names as literal text. It also uses HTML attribute names (`class`, `for`) that React warns about.
 *
 * **Solution:** Wrap JavaScript in `{}`. Use `className` and `htmlFor`. Use a ternary for the role and `array.join(', ')` for the list.
 *
 * **React concepts:** JSX is JavaScript. `{}` holds an *expression* (not a statement, so no `if`). Attributes follow DOM property names (`className`, `htmlFor`, camelCase events).
 *
 * **Common mistakes:**
 * - Writing `if` inside `{}`: only expressions are allowed.
 * - Rendering an object directly (`{user}`) throws "Objects are not valid as a React child".
 * - Using quotes around expressions: `"{user.firstName}"` renders the literal text.
 *
 * **Alternatives:** A template literal `{`${user.firstName} ${user.lastName}`}`, or a computed `const fullName = …` before the `return`.
 */
