/*
 * 31-ProfileForm  ·  Build a form with one state object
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
  // TODO 31-ProfileForm: one state object for the whole form + one generic handleChange
  const form = INITIAL_FORM;

  return (
    <div className="ProfileForm">
      {/* TODO 31-ProfileForm: make every field controlled (value / checked + onChange) */}
      <form className="ProfileForm__form" onSubmit={(event) => event.preventDefault()}>
        <label>
          Name <input name="name" />
        </label>
        <label>
          Email <input name="email" type="email" />
        </label>
        <label>
          Role
          <select name="role">
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Manager</option>
          </select>
        </label>
        <label className="ProfileForm__check">
          <input name="newsletter" type="checkbox" /> Subscribe to newsletter
        </label>
      </form>
      <pre className="ProfileForm__preview" data-testid="form-preview">
        {JSON.stringify(form, null, 2)}
      </pre>
    </div>
  );
}

export default ProfileForm;
