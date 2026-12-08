import { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";

const Contact2 = () => {
  const INITIAL_VALUES = {
    name: "",
    email: "",
    message: "",
  };

  const handleSubmit = (values) => {
    console.log("Form submitted:", values);
  };

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name must be less than 50 characters")
      .required("Name is required"),
    email: Yup.string().email("Invalid email address").required("Email is required"),
    message: Yup.string().required("Message is required"),
  });

  return (
    <div>
      <h2>Contact Us</h2>
      <p>Feel free to reach out to us with any questions or feedback!</p>

      <Formik initialValues={INITIAL_VALUES} onSubmit={handleSubmit} validate={validationSchema}>
        {({ isSubmitting, dirty, errors }) => {
          console.log("Form errors:", errors);
          console.log("Form dirty state:", dirty);
          console.log("Form submitting state:", isSubmitting);
          return (
            <Form>
              <div>
                <label htmlFor="name">Name:</label>
                <Field type="text" id="name" name="name" />
                <ErrorMessage name="name" component="div" className="error" />
              </div>

              <div>
                <label htmlFor="email">Email:</label>
                <Field type="email" id="email" name="email" />
                <ErrorMessage name="email" component="div" className="error" />
              </div>

              <div>
                <label htmlFor="message">Message:</label>
                <Field as="textarea" id="message" name="message" />
                <ErrorMessage name="message" component="div" className="error" />
              </div>
              <button type="submit" disabled={isSubmitting || !dirty}>
                Submit
              </button>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default Contact2;
