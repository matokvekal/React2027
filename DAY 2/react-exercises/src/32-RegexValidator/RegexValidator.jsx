/*
 * 32-RegexValidator  ·  Validate email, phone and password with regex
 * ------------------------------------------------------------------
 * What we learn: Validate form fields with regular expressions and show an error message under every invalid field.
 * Concepts: regular expressions, regex.test(), one state object for errors
 *
 * Task:
 *   1. Create an 'errors' state object with one message per field.
 *   2. In 'validate', test each field with a regex: email ('name@site.com'), Israeli phone ('050-1234567'), password (8+ chars, a digit, a lowercase and an uppercase letter).
 *   3. Show the error under each invalid field. "Clear" empties the fields and the errors.
 *   4. Regex reminders: '^' start, '$' end, '\d' digit, '{8,}' 8 or more, '(?=.*\d)' contains a digit.
 *
 * Expected result:
 *   - "abc" in email shows "Invalid email"; "a@b.com" is valid. "Abcdefg1" is a valid password, "abcdefgh" is not.
 */
import { useState } from 'react';
import './RegexValidator.css';

const EMPTY = { email: '', phone: '', password: '' };

function RegexValidator() {
  const [values, setValues] = useState(EMPTY);
  // TODO 32-RegexValidator: create an `errors` state object: { email: '', phone: '', password: '' }

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const validate = () => {
    // TODO 32-RegexValidator: test every field with a regex, and save an error message for every invalid field
  };

  const clear = () => {
    setValues(EMPTY);
  };

  return (
    <div className="RegexValidator">
      {['email', 'phone', 'password'].map((field) => (
        <label key={field} className="RegexValidator__row">
          <span>{field}</span>
          <input
            name={field}
            type={field === 'password' ? 'password' : 'text'}
            value={values[field]}
            onChange={handleChange}
          />
          {/* TODO 32-RegexValidator: show the error of this field (if there is one) */}
        </label>
      ))}
      <button onClick={validate}>Validate</button>
      <button onClick={clear}>Clear</button>
    </div>
  );
}

export default RegexValidator;
