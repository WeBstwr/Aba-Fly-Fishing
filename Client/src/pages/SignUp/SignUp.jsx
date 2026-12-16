import "./signUp.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import useAuthStore from "../../store/authStore.js";
import { notify } from "../../utils/notify.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,30}$/;

const FIELDS = [
  { name: "userName", label: "user name", type: "text", autoComplete: "username" },
  { name: "firstName", label: "first name", type: "text", autoComplete: "given-name" },
  { name: "lastName", label: "last name", type: "text", autoComplete: "family-name" },
  { name: "email", label: "email", type: "email", autoComplete: "email" },
  { name: "password", label: "password", type: "password", autoComplete: "new-password" },
];

const validate = (values) => {
  const errors = {};
  if (!values.userName.trim()) {
    errors.userName = "User Name is required";
  } else if (!USERNAME_PATTERN.test(values.userName.trim())) {
    errors.userName = "3-30 letters, numbers or underscores";
  }
  if (!values.firstName.trim()) errors.firstName = "First Name is required";
  if (!values.lastName.trim()) errors.lastName = "Last Name is required";
  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
  return errors;
};

const SignUp = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const register = useAuthStore((state) => state.register);

  const handleRegister = async (formValues) => {
    try {
      setLoading(true);
      setError("");
      await register(formValues);
      notify("Account created. Please log in.");
      navigate("/");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      userName: "",
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
    onSubmit: handleRegister,
    validate,
  });

  return (
    <>
      <div className="main-banner">
        <div className="sign-up-banner">
          <div className="sign-up-title">
            <h1>aba-fly-fishing</h1>
          </div>
        </div>
      </div>
      <div className="sign-up-section">
        <div className="main-sign-up-form">
          <div className="sign-up-form-title">
            <h1>Sign Up</h1>
          </div>
          <div className="sign-up-form">
            <form onSubmit={formik.handleSubmit} noValidate>
              {FIELDS.map(({ name, label, type, autoComplete }) => (
                <div key={name}>
                  <div className="errors">
                    {formik.touched[name] && formik.errors[name] && (
                      <p>{formik.errors[name]}</p>
                    )}
                  </div>
                  <div className="sign-up-form-name">
                    <label htmlFor={name}>{label}</label>
                    <input
                      type={type}
                      name={name}
                      id={name}
                      autoComplete={autoComplete}
                      value={formik.values[name]}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  </div>
                </div>
              ))}
              <div className="sign-up-submit">
                <button type="submit" disabled={loading}>
                  {loading ? "please wait..." : "register"}
                </button>
              </div>
            </form>
          </div>
          {error && <p className="error form-error">{error}</p>}
          <div className="sign-up-form-title">
            <h1>
              or <button onClick={() => navigate("/")}>log in</button>
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
