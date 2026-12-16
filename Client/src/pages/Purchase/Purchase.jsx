import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./purchase.css";
import useAuthStore from "../../store/authStore.js";
import useCartStore, { formatPrice } from "../../cartStore/useCartStore.jsx";
import { flyById } from "../../data/catalogue.js";
import { notify } from "../../utils/notify.js";

const MAX_QUANTITY = 99;

const Purchase = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { addToCart, buyNow } = useCartStore();

  // A fly can arrive from the catalogue (has `id`) or from the cart (`itemId`).
  const passed = location.state?.fly;
  const fly = passed && (flyById[passed.id ?? passed.itemId] ?? passed);

  const [quantity, setQuantity] = useState(passed?.quantity ?? 1);
  const [busy, setBusy] = useState(false);

  if (!fly) {
    return (
      <section className="purchase">
        <p className="page-status">
          No fly selected. <Link to="/Flies">Browse our flies</Link>
        </p>
      </section>
    );
  }

  const requireLogin = () => {
    if (isAuthenticated) return true;
    notify("Please log in first");
    navigate("/", { state: { from: "/Flies" } });
    return false;
  };

  const handleAddToCart = async () => {
    if (!requireLogin()) return;
    try {
      setBusy(true);
      await addToCart(fly, quantity);
      notify(`${quantity} x ${fly.name} added to cart`);
    } catch (error) {
      notify(error.message);
    } finally {
      setBusy(false);
    }
  };

  const handleBuy = async () => {
    if (!requireLogin()) return;
    try {
      setBusy(true);
      await buyNow(fly, quantity);
      notify("Order placed. Thank you!");
      navigate("/Profile");
    } catch (error) {
      notify(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="purchase">
      <div className="purchase-fly-container">
        <div className="purchase-fly-image">
          <img src={fly.image} alt={fly.name} />
        </div>
        <div className="purchase-fly-text-box">
          <h3>Name: {fly.name}</h3>
          <p>Description: {fly.description}</p>
          <p>Unit price: {formatPrice(fly.price)}</p>
          <h4>Total: {formatPrice(fly.price * quantity)}</h4>
          <div className="add-quantity">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
              disabled={quantity >= MAX_QUANTITY}
            >
              +
            </button>
          </div>
          <div className="purchase-buttons">
            <button onClick={handleBuy} disabled={busy}>
              Buy
            </button>
            <button onClick={handleAddToCart} disabled={busy}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Purchase;
