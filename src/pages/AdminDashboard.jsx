import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function AdminDashboard() {
  return (
    <div className="container py-5">
      <h2>Admin Dashboard</h2>

      <Formik
        initialValues={{ turfName: "", location: "", price: "" }}
        validationSchema={Yup.object({
          turfName: Yup.string().required("Required"),
          location: Yup.string().required("Required"),
          price: Yup.number().required("Required"),
        })}
        onSubmit={(values, { resetForm }) => {
          console.log("New Turf:", values);
          alert("Turf added successfully!");
          resetForm();
        }}
      >
        <Form>
          <div className="mb-3">
            <label>Turf Name</label>
            <Field name="turfName" className="form-control" />
            <ErrorMessage name="turfName" component="div" className="text-danger" />
          </div>

          <div className="mb-3">
            <label>Location</label>
            <Field name="location" className="form-control" />
            <ErrorMessage name="location" component="div" className="text-danger" />
          </div>

          <div className="mb-3">
            <label>Price</label>
            <Field name="price" type="number" className="form-control" />
            <ErrorMessage name="price" component="div" className="text-danger" />
          </div>

          <button type="submit" className="btn btn-success">
            Add Turf
          </button>
        </Form>
      </Formik>
    </div>
  );
}
