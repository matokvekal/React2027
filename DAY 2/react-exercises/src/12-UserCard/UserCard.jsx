/*
 * 12-UserCard  ·  Read props and give them default values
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

// TODO 12-UserCard: destructure { name, role, avatarColor } with default values and use them below.
function UserCard() {
  return (
    <div className="UserCard">
      <div className="UserCard__avatar">?</div>
      <div>
        <div className="UserCard__name">Name</div>
        <div className="UserCard__role">Role</div>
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
