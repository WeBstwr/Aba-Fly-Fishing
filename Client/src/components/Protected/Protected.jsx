import { Navigate, useLocation } from "react-router-dom";
import useAuthStore from "../../store/authStore.js";

// Shows its children only to a logged-in user; sends anyone else to log in,
// and brings them back here afterwards.
const Protected = ({ children }) => {
  const { isAuthenticated, checked } = useAuthStore();
  const location = useLocation();

  if (!checked) {
    return <p className="page-status">Loading...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  return children;
};

export default Protected;
