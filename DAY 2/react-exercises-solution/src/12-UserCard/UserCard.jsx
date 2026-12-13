/*
 * 12-UserCard  ·  Read props and give them default values   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Build one reusable component that renders differently depending on its props, with sensible default values.
 * Concepts: props, destructuring, default parameter values, reusable components
 *
 * Task:
 *   1. 'UserCard' currently ignores its props. Destructure 'name', 'role' and 'avatarColor' in the parameter list.
 *   2. Show the 'name', the 'role' and the first letter of the name inside the avatar circle.
 *   3. Defaults: 'name = "Anonymous"', 'role = "Guest"', 'avatarColor = "#9e9e9e"'. The third card passes no props at all.
 *   4. Use 'avatarColor' as the avatar's 'backgroundColor' (inline style).
 *
 * Expected result:
 *   - Three different cards: "Dana Levi · Developer" (blue), "Avi Cohen · Designer" (default gray), "Anonymous · Guest" (gray).
 *   - Each avatar shows the first letter of the name: D, A, A.
 */
import './UserCard.css';

function UserCard({ name = 'Anonymous', role = 'Guest', avatarColor = '#9e9e9e' }) {
  return (
    <div className="UserCard">
      <div className="UserCard__avatar" style={{ backgroundColor: avatarColor }}>
        {name[0]}
      </div>
      <div>
        <div className="UserCard__name">{name}</div>
        <div className="UserCard__role">{role}</div>
      </div>
    </div>
  );
}
function UserCardExercise() {
  return (
    <div className="UserCard__list">
      <UserCard name="Dana Levi" role="Developer" avatarColor="#2f6fde" />
      <UserCard name="Avi Cohen" role="Designer" />
      <UserCard />
    </div>
  );
}

export default UserCardExercise;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The card ignores its props and shows hard-coded text.
 *
 * **Solution:** `function UserCard({ name = 'Anonymous', role = 'Guest', avatarColor = '#9e9e9e' })`, then use `{name}`, `{role}`, `{name[0]}` and `style={{ backgroundColor: avatarColor }}`.
 *
 * **React concepts:** Props make components reusable. Default parameter values replace the old `defaultProps`, which React 19 removed for function components.
 *
 * **Common mistakes:**
 * - `UserCard.defaultProps = …`: removed for function components in React 19.
 * - Defaults are used only for `undefined`, not for `null` or `''`.
 * - Mutating props (`props.name = …`): props are read-only.
 *
 * **Alternatives:** `function UserCard(props)` and `props.name ?? 'Anonymous'`. A `user` object prop: `<UserCard user={user} />`.
 */
