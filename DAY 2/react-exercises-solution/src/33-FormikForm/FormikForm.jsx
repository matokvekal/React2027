/*
 * 33-FormikForm  ·  Build a validated form with Formik + Yup   ✅ SOLUTION   🔴 DEPRECATED, don't teach (see TEACHER NOTES at the bottom)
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
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useState } from 'react';
import './FormikForm.css';
function FormikForm() {
  const [sent, setSent] = useState(null);

  return (
    <div className="FormikForm">
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={schema}
        onSubmit={(values, { resetForm }) => {
          setSent(values.email);
          resetForm();
        }}
      >
        <Form>
          <label>
            Email
            <Field name="email" type="email" />
            <ErrorMessage name="email" component="small" className="FormikForm__error" />
          </label>
          <label>
            Password
            <Field name="password" type="password" />
            <ErrorMessage name="password" component="small" className="FormikForm__error" />
          </label>
          <button type="submit">Submit</button>
        </Form>
      </Formik>
      {sent && <p className="FormikForm__ok">✔ Sent for {sent}</p>}
    </div>
  );
}

const schema = Yup.object({
  email: Yup.string().email('Invalid email address').required('Required'),
  password: Yup.string().min(6, 'At least 6 characters').required('Required'),
});


export default FormikForm;

/*
 * ===== TEACHER NOTES =====
 * 🔴 DEPRECATED: Formik is no longer actively maintained (no real releases since 2024), so new projects
 *    should not start with it. Skip this exercise. For forms, teach controlled inputs (31-ProfileForm,
 *    32-RegexValidator). If a library is needed: React Hook Form (+ Zod or Yup for the schema).
 *
 * **Solution:** `<Formik initialValues validationSchema onSubmit>` wraps a `<Form>`. Every `<Field name>` is connected automatically:
 * no `useState` and no `onChange` per input. `<ErrorMessage name>` shows the Yup message after the field was touched.
 *
 * **Compare with 32-RegexValidator:** there we wrote state, onChange and validation by hand. A form library does that for us.
 *
 * **Common mistakes:** a `name` on `<Field>` that doesn't match a key in `initialValues`; using `<form>` instead of Formik's `<Form>`.
 */
