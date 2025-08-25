import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TurfApi } from "../services/ApiService";
import AdminNavbar from "../components/AdminNavbar";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const schema = Yup.object({
  title: Yup.string().required("Required"),
  location: Yup.string().required("Required"),
  price: Yup.number()
    .typeError("Must be a number")
    .positive("Price must be > 0")
    .required("Required"),
  description: Yup.string().required("Required"),
});

export default function EditTurf() {
  const { id } = useParams();
  const [turf, setTurf] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    TurfApi.get(id).then(setTurf);
  }, [id]);

  if (!turf) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div>
      <AdminNavbar />
      <div className="container container-narrow py-3">
        <div className="card p-3">
          <h5 className="mb-3">Edit Turf</h5>
          <Formik
            initialValues={turf}
            validationSchema={schema}
            onSubmit={async (values) => {
              await TurfApi.update(id, values);
              alert("Turf updated successfully!");
              nav("/admin?tab=turfs");
            }}
          >
            {({ isSubmitting }) => (
              <Form>
                <div className="mb-2">
                  <label>Title</label>
                  <Field name="title" className="form-control" />
                  <ErrorMessage name="title" component="div" className="form-error" />
                </div>

                <div className="mb-2">
                  <label>Location</label>
                  <Field name="location" className="form-control" />
                  <ErrorMessage
                    name="location"
                    component="div"
                    className="form-error"
                  />
                </div>

                <div className="mb-2">
                  <label>Price</label>
                  <Field name="price" className="form-control" />
                  <ErrorMessage
                    name="price"
                    component="div"
                    className="form-error"
                  />
                </div>

                <div className="mb-2">
                  <label>Description</label>
                  <Field as="textarea" name="description" className="form-control" />
                  <ErrorMessage
                    name="description"
                    component="div"
                    className="form-error"
                  />
                </div>

                <button className="btn btn-primary" disabled={isSubmitting} type="submit">
                  Save Changes
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary ms-2"
                  onClick={() => nav("/admin?tab=turfs")}
                >
                  Cancel
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
