import "./signIn.css";
import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import logo from "../../assets/logo.png";
import useAuthStore from "../../store/authStore.js";
import { notify } from "../../utils/notify.js";

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_]+$/;

const SignIn = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, checked } = useAuthStore();
  const redirectTo = location.state?.from || "/Home";

  const handleLogin = async (formValues) => {
    try {
      setLoading(true);
      setError("");
      const user = await login(formValues);
      notify(`Welcome back, ${user.firstName}`);
      navigate(redirectTo, { replace: true });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      userNameOrEmail: "",
      password: "",
    },
    onSubmit: handleLogin,
    validate: (formValues) => {
      const errors = {};
      const value = formValues.userNameOrEmail.trim();
      if (value === "") {
        errors.userNameOrEmail = "User Name or Email is required";
      } else if (!EMAIL_PATTERN.test(value) && !USERNAME_PATTERN.test(value)) {
        errors.userNameOrEmail = "Invalid User name or Email";
      }
      if (formValues.password === "") {
        errors.password = "Password is required";
      }
      return errors;
    },
  });

  // Someone already logged in has no reason to see this page.
  if (checked && isAuthenticated && !loading) {
    return <Navigate to={redirectTo} replace />;
  }

  return (
    <>
      <div className="log-in-logo">
        <img src={logo} alt="logo" />
      </div>
      <div className="log-in-section">
        <div className="log-in-form-title">
          <h1>log in</h1>
        </div>
        <div className="log-in-form">
          <form onSubmit={formik.handleSubmit} noValidate>
            <div className="errors">
              {formik.touched.userNameOrEmail &&
                formik.errors.userNameOrEmail && (
                  <p>{formik.errors.userNameOrEmail}</p>
                )}
            </div>
            <div className="log-in-form-name">
              <label htmlFor="userNameOrEmail">user name/email</label>
              <input
                type="text"
                name="userNameOrEmail"
                id="userNameOrEmail"
                autoComplete="username"
                value={formik.values.userNameOrEmail}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>

            <div className="errors">
              {formik.touched.password && formik.errors.password && (
                <p>{formik.errors.password}</p>
              )}
            </div>
            <div className="log-in-form-name">
              <label htmlFor="password">password</label>
              <input
                type="password"
                name="password"
                id="password"
                autoComplete="current-password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            <div className="log-in-submit">
              <button type="submit" disabled={loading}>
                {loading ? "please wait..." : "log in"}
              </button>
            </div>
            {error && <p className="error form-error">{error}</p>}
          </form>
          <div className="got-to-sign-up">
            <p>don&apos;t have an account?</p>
            <Link to="/SignUp" className="sign-up-link">
              sign up
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
