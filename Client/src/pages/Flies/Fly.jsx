import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./flies.css";
import useAuthStore from "../../store/authStore.js";
import useCartStore, { formatPrice } from "../../cartStore/useCartStore.jsx";
import { notify } from "../../utils/notify.js";

const Fly = ({ fly, handleClick }) => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const addToCart = useCartStore((state) => state.addToCart);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      notify("Please log in to add flies to your cart");
      navigate("/", { state: { from: "/Flies" } });
      return;
    }
    try {
      setAdding(true);
      await addToCart(fly);
      notify(`${fly.name} added to cart`);
    } catch (error) {
      notify(error.message);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="fly">
      <img src={fly.image} alt={fly.name} />
      <h3>{fly.name}</h3>
      <p>{fly.description}</p>
      <p className="fly-price">{formatPrice(fly.price)}</p>
      <div className="fly-buttons">
        <button className="fly-btn" onClick={handleClick}>
          Purchase
        </button>
        <button className="fly-btn" onClick={handleAddToCart} disabled={adding}>
          {adding ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default Fly;
