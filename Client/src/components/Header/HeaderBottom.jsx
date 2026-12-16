import { NavLink, useNavigate } from "react-router-dom";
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
            <NavLink to="/Home">home</NavLink>
          </li>
          <li className="header-nav-item">
            <NavLink to="/Flies">flies</NavLink>
          </li>
          <li className="header-nav-item">
            <NavLink to="/Contact">contact</NavLink>
          </li>
          <li className="header-nav-item">
            <NavLink to="/Cart">
              cart{isAuthenticated && itemsInCart > 0 ? ` (${itemsInCart})` : ""}
            </NavLink>
          </li>
          {isAuthenticated ? (
            <>
              <li className="header-nav-item">
                <NavLink to="/Profile">profile</NavLink>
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
                <NavLink to="/" end>log in</NavLink>
              </li>
              <li className="header-nav-item">
                <NavLink to="/SignUp">sign up</NavLink>
              </li>
            </>
          )}
        </ol>
      </nav>
    </div>
  );
};

export default HeaderBottom;
