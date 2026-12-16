import { Outlet, NavLink } from "react-router-dom";
import "./flies.css";

const FliesLayout = () => {
  return (
    <section className="flies">
      <div className="flies-category">
        <h3>Category</h3>
        <div className="flies-names">
          <NavLink to="/Flies/Nymphs">Nymphs</NavLink>
          <NavLink to="/Flies/Bass">Bass</NavLink>
          <NavLink to="/Flies/Dry">Dry</NavLink>
        </div>
      </div>
      <div className="flies-content">
        <Outlet />
      </div>
    </section>
  );
};

export default FliesLayout;
