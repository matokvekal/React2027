/*
 * 33-FormikForm  ·  Build a validated form with Formik + Yup
 * ------------------------------------------------------------------
 * What we learn: Build a validated form with the Formik library and a Yup schema, instead of writing state and validation by hand.
 * Concepts: formik, yup validation schema, form libraries
 *
 * Task:
 *   1. Import 'Formik, Form, Field, ErrorMessage' from 'formik' and '* as Yup' from 'yup' (already installed).
 *   2. Create a Yup schema: email is a valid email and required; password has at least 6 characters and is required.
 *   3. Wrap the form in '<Formik initialValues validationSchema onSubmit>', use '<Field>' for the inputs and '<ErrorMessage>' under each one.
 *   4. On submit, call 'setSent(values.email)' and reset the form.
 *
 * Expected result:
 *   - Submitting an empty form shows "Required". A valid form shows "✔ Sent for …" and clears the inputs.
 */
// TODO 33-FormikForm: import { Formik, Form, Field, ErrorMessage } from 'formik' and * as Yup from 'yup'
import { useState } from 'react';
import './FormikForm.css';

function FormikForm() {
  const [sent, setSent] = useState(null);

  return (
    <div className="FormikForm">
      {/* TODO 33-FormikForm: replace this plain form with <Formik> + <Form> + <Field> + <ErrorMessage>, validated by a Yup schema */}
      <form onSubmit={(e) => e.preventDefault()}>
        <label>
          Email
          <input name="email" type="email" />
        </label>
        <label>
          Password
          <input name="password" type="password" />
        </label>
        <button type="submit">Submit</button>
      </form>
      {sent && <p className="FormikForm__ok">✔ Sent for {sent}</p>}
    </div>
  );
}

export default FormikForm;
