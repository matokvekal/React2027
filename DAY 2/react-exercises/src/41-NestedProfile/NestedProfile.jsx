/*
 * 41-NestedProfile  ·  Update a nested object without mutating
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

  // TODO 41-NestedProfile: these handlers mutate nested objects — copy every level on the path instead
  const changeCity = (city) => {
    profile.address.city = city;
    setProfile(profile);
  };

  const toggleEmail = () => {
    profile.preferences.notifications.email = !profile.preferences.notifications.email;
    setProfile(profile);
  };

  const addTag = () => {
    profile.tags.push(`tag-${profile.tags.length + 1}`);
    setProfile(profile);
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
