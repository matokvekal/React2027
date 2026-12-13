/*
 * 31-ProfileForm  ·  Build a form with one state object   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Control several input types (text, email, select, checkbox) with one state object and one generic change handler.
 * Concepts: controlled inputs, object state, one generic change handler, checkbox and select
 *
 * Task:
 *   1. Store the whole form in one state object: '{ name: "", email: "", role: "developer", newsletter: false }'.
 *   2. Make every field controlled. Text and select use 'value'; the checkbox uses 'checked'.
 *   3. Write one 'handleChange(event)' that reads 'name', 'value', 'type' and 'checked' from 'event.target', and updates only that field. Copy the object with spread.
 *   4. The live preview below the form shows the state as JSON.
 *
 * Expected result:
 *   - Typing in any field updates the JSON preview immediately.
 *   - Toggling the checkbox switches 'newsletter' between true and false.
 *   - The other fields keep their values when one field changes.
 */
import { useState } from 'react';
import './ProfileForm.css';

const INITIAL_FORM = { name: '', email: '', role: 'developer', newsletter: false };

function ProfileForm() {
  const [form, setForm] = useState(INITIAL_FORM);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const newValue = type === 'checkbox' ? checked : value;
    setForm({ ...form, [name]: newValue });
  };

  return (
    <div className="ProfileForm">
      <form className="ProfileForm__form" onSubmit={(event) => event.preventDefault()}>
        <label>
          Name <input name="name" value={form.name} onChange={handleChange} />
        </label>
        <label>
          Email <input name="email" type="email" value={form.email} onChange={handleChange} />
        </label>
        <label>
          Role
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Manager</option>
          </select>
        </label>
        <label className="ProfileForm__check">
          <input name="newsletter" type="checkbox" checked={form.newsletter} onChange={handleChange} /> Subscribe to
          newsletter
        </label>
      </form>
      <pre className="ProfileForm__preview" data-testid="form-preview">
        {JSON.stringify(form, null, 2)}
      </pre>
    </div>
  );
}

export default ProfileForm;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The inputs are uncontrolled, so the preview never changes.
 *
 * **Solution:** One state object, and `const newValue = type === 'checkbox' ? checked : value;` then `setForm({ ...form, [name]: newValue })`. `[name]` uses the input's `name` attribute as the key.
 *
 * **React concepts:** Controlled components, computed property names `[name]`, and replacing an object immutably. Checkboxes use `checked`, not `value`.
 *
 * **Common mistakes:**
 * - `setForm({ [name]: value })`: this loses all the other fields (useState does **not** merge like the old class `setState`).
 * - Using `value` for checkboxes.
 * - Forgetting the `name` attribute on the inputs, which the generic handler needs.
 *
 * **Alternatives:** One `useState` per field (simple for small forms). `useReducer` for complex forms (45-TaskBoard). Uncontrolled inputs with `FormData` on submit.
 */
