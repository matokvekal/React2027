/*
 * 02-JsxExpressions  ·  Show data inside JSX with { } expressions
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
      {/* TODO 02-JsxExpressions: replace the plain text below with JSX expressions and fix the attribute names */}
      <div class="JsxExpressions__card">
        <p>Name: user.firstName user.lastName</p>
        <p>Score: user.skills * 10</p>
        <p>Role: ???</p>
        <p>Languages (?): ???</p>
        <label for="ex002-nickname">Nickname</label> <input id="ex002-nickname" />
      </div>
    </div>
  );
}

export default JsxExpressions;
