import { Link, useNavigate } from "react-router-dom";
import "./header.css";
import useAuthStore from "../../store/authStore.js";
import useCartStore, { cartCount } from "../../cartStore/useCartStore.jsx";
import { notify } from "../../utils/notify.js";

const HeaderBottom = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuthStore();
  const itemsInCart = useCartStore((state) => cartCount(state.cart));

  const handleLogout = async () => {
    await logout();
    notify("You have logged out");
    navigate("/");
  };

  return (
    <div className="header-btm">
      <nav className="header-nav">
        <ol className="header-nav-list">
          <li className="header-nav-item">
            <Link to="/Home">home</Link>
          </li>
          <li className="header-nav-item">
            <Link to="/Flies">flies</Link>
          </li>
          <li className="header-nav-item">
            <Link to="/Contact">contact</Link>
          </li>
          <li className="header-nav-item">
            <Link to="/Cart">
              cart{isAuthenticated && itemsInCart > 0 ? ` (${itemsInCart})` : ""}
            </Link>
          </li>
          {isAuthenticated ? (
            <>
              <li className="header-nav-item">
                <Link to="/Profile">profile</Link>
              </li>
              <li className="header-nav-item">
                <button type="button" onClick={handleLogout}>
                  log out
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="header-nav-item">
                <Link to="/">log in</Link>
              </li>
              <li className="header-nav-item">
                <Link to="/SignUp">sign up</Link>
              </li>
            </>
          )}
        </ol>
      </nav>
    </div>
  );
};

export default HeaderBottom;
