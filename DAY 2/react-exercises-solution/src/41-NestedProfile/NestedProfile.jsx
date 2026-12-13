/*
 * 41-NestedProfile  ·  Update a nested object without mutating   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Update a deeply nested property in object state by copying every level on the path to it.
 * Concepts: nested spread, updating deep properties, arrays inside objects
 *
 * Task:
 *   1. The profile state has nested objects: 'address.city', 'preferences.notifications.email', and a 'tags' array.
 *   2. Every handler mutates the existing object, so the JSON preview does not update. Fix them:
 *   3. 'changeCity': copy 'profile' and 'profile.address'.
 *   4. 'toggleEmail': copy 3 levels: 'profile', 'preferences' and 'notifications'.
 *   5. 'addTag': copy 'profile' and create a new 'tags' array.
 *
 * Expected result:
 *   - Typing a city updates 'address.city' immediately.
 *   - The checkbox flips 'preferences.notifications.email'.
 *   - "Add tag" appends '"tag-N"' to 'tags'. All the other fields stay unchanged.
 */
import { useState } from 'react';
import './NestedProfile.css';

const INITIAL_PROFILE = {
  name: 'Dana',
  address: { street: 'Herzl 1', city: 'Tel Aviv' },
  preferences: { theme: 'light', notifications: { email: true, sms: false } },
  tags: ['react'],
};

function NestedProfile() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);

  const changeCity = (city) => {
    setProfile((prev) => ({ ...prev, address: { ...prev.address, city } }));
  };

  const toggleEmail = () => {
    setProfile((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        notifications: {
          ...prev.preferences.notifications,
          email: !prev.preferences.notifications.email,
        },
      },
    }));
  };

  const addTag = () => {
    setProfile((prev) => ({ ...prev, tags: [...prev.tags, `tag-${prev.tags.length + 1}`] }));
  };

  return (
    <div className="NestedProfile">
      <div className="NestedProfile__controls">
        <label>
          City <input value={profile.address.city} onChange={(event) => changeCity(event.target.value)} />
        </label>
        <label>
          <input type="checkbox" checked={profile.preferences.notifications.email} onChange={toggleEmail} /> Email
          notifications
        </label>
        <button type="button" onClick={addTag}>
          Add tag
        </button>
      </div>
      <pre data-testid="profile-json">{JSON.stringify(profile, null, 2)}</pre>
    </div>
  );
}

export default NestedProfile;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Assigning to a nested property mutates the object that React already holds, and `setProfile(profile)` passes the same reference, so nothing renders.
 *
 * **Solution:** Copy every level on the path:
 * `setProfile((p) => ({ ...p, address: { ...p.address, city } }))`
 * `setProfile((p) => ({ ...p, preferences: { ...p.preferences, notifications: { ...p.preferences.notifications, email: !p.preferences.notifications.email } } }))`
 * `setProfile((p) => ({ ...p, tags: [...p.tags, tag] }))`
 *
 * **React concepts:** Spread is a **shallow** copy. Untouched branches keep their references, which is cheap and lets memoized children skip renders.
 *
 * **Common mistakes:**
 * - `{ ...profile, city }` puts `city` at the top level instead of inside `address`.
 * - Copying only the top level and mutating the nested object.
 * - Deep-cloning everything with `JSON.parse(JSON.stringify())` on every keystroke: slow, and it loses Dates and functions.
 *
 * **Alternatives:** `structuredClone(profile)` and then mutate the clone (fine for small data). Immer's `produce`. Flatten the state shape. `useReducer`.
 */
