/*
 * 32-RegexValidator  ·  Validate email, phone and password with regex   ✅ SOLUTION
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
  const [errors, setErrors] = useState(EMPTY);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const validate = () => {
    const next = {};
    for (const field of Object.keys(RULES)) {
      next[field] = RULES[field].regex.test(values[field]) ? '' : RULES[field].message;
    }
    setErrors(next);
  };

  const clear = () => {
    setValues(EMPTY);
    setErrors(EMPTY);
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
          {errors[field] && <small className="RegexValidator__error">{errors[field]}</small>}
        </label>
      ))}
      <button onClick={validate}>Validate</button>
      <button onClick={clear}>Clear</button>
    </div>
  );
}

const RULES = {
  email: { regex: /^[\w.-]+@[\w-]+(\.[\w-]+)+$/, message: 'Invalid email' },
  phone: { regex: /^05\d-?\d{7}$/, message: 'Phone must look like 050-1234567' },
  password: {
    regex: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/,
    message: 'At least 8 characters, with a digit, a lowercase and an uppercase letter',
  },
};

export default RegexValidator;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** three regexes, `regex.test(value)`, and ONE `errors` state object that is filled when "Validate" is clicked.
 *
 * **Regex cheat sheet:** `^` start · `$` end · `\d` digit · `[a-z]` a set · `{8,}` 8 or more · `+` one or more · `(?=.*\d)` "somewhere there is a digit" (lookahead).
 *
 * **Common mistakes:**
 * - Forgetting `^` and `$`: `/\d{10}/` also matches "abc1234567890xyz".
 * - Keeping 3 separate error states: one object is simpler to clear.
 */
