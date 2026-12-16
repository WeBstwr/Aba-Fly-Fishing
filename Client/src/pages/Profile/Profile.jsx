import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./profile.css";
import useAuthStore from "../../store/authStore.js";
import { formatPrice } from "../../cartStore/useCartStore.jsx";
import { imageFor } from "../../data/catalogue.js";
import { api } from "../../utils/api.js";

const formatDate = (iso) =>
  new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });

const Profile = () => {
  const user = useAuthStore((state) => state.user);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get("/api/orders")
      .then((data) => active && setOrders(data))
      .catch((e) => active && setError(e.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  let ordersContent;
  if (loading) {
    ordersContent = <p className="page-status">Loading your orders...</p>;
  } else if (error) {
    ordersContent = <p className="form-error">{error}</p>;
  } else if (orders.length === 0) {
    ordersContent = (
      <p className="profile-empty">
        No orders yet. <Link to="/Flies">Browse our flies</Link>
      </p>
    );
  } else {
    ordersContent = (
      <div className="profile-orders">
        {orders.map((order) => (
          <article className="profile-order" key={order.id}>
            <header className="profile-order-head">
              <span>{formatDate(order.createdAt)}</span>
              <span className="profile-order-status">{order.status}</span>
              <strong>{formatPrice(order.total)}</strong>
            </header>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  <img src={imageFor(item)} alt={item.name} />
                  <span>{item.name}</span>
                  <span>
                    {item.quantity} x {formatPrice(item.price)}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    );
  }

  return (
    <section className="profile">
      <div className="profile-banner">
        <h2>welcome {user?.firstName}</h2>
      </div>
      <div className="profile-details">
        <h3>my details</h3>
        <p>
          <span>User name:</span> {user?.userName}
        </p>
        <p>
          <span>Name:</span> {user?.firstName} {user?.lastName}
        </p>
        <p>
          <span>Email:</span> {user?.email}
        </p>
      </div>
      <div className="profile-section">
        <h3>my orders</h3>
        {ordersContent}
      </div>
    </section>
  );
};

export default Profile;
