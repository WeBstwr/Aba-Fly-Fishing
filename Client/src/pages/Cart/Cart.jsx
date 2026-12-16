import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./cart.css";
import Banner from "../../components/Banner/Banner";
import useCartStore, {
  cartTotal,
  formatPrice,
} from "../../cartStore/useCartStore.jsx";
import { imageFor } from "../../data/catalogue.js";
import { notify } from "../../utils/notify.js";

const Cart = () => {
  const navigate = useNavigate();
  const { cart, loading, error, updateQuantity, removeFromCart, checkout } =
    useCartStore();
  const [busy, setBusy] = useState(false);

  // Runs a cart action, keeping buttons disabled until it finishes.
  const run = async (action, successMessage) => {
    try {
      setBusy(true);
      const result = await action();
      if (successMessage) notify(successMessage);
      return result;
    } catch (e) {
      notify(e.message);
    } finally {
      setBusy(false);
    }
  };

  const handleCheckout = async () => {
    const order = await run(checkout, "Order placed. Thank you!");
    if (order) navigate("/Profile");
  };

  const handleBuyNow = (item) => {
    navigate("/Purchase", { state: { fly: item } });
  };

  let content;
  if (loading && cart.length === 0) {
    content = <p className="page-status">Loading your cart...</p>;
  } else if (error) {
    content = <p className="form-error">{error}</p>;
  } else if (cart.length === 0) {
    content = <h3>no items yet</h3>;
  } else {
    content = (
      <>
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.itemId}>
              <div className="cart-item-img">
                <img src={imageFor(item)} alt={item.name} />
                <div className="cart-item-text">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <p className="cart-item-price">
                    {formatPrice(item.price)} x {item.quantity} ={" "}
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
              <div className="cart-quantity">
                <button
                  onClick={() =>
                    run(() => updateQuantity(item.itemId, item.quantity - 1))
                  }
                  disabled={busy || item.quantity <= 1}
                  aria-label={`One less ${item.name}`}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() =>
                    run(() => updateQuantity(item.itemId, item.quantity + 1))
                  }
                  disabled={busy}
                  aria-label={`One more ${item.name}`}
                >
                  +
                </button>
              </div>
              <div className="cart-btns">
                <button onClick={() => handleBuyNow(item)} disabled={busy}>
                  buy now
                </button>
                <button
                  onClick={() =>
                    run(
                      () => removeFromCart(item.itemId),
                      `${item.name} removed from cart`,
                    )
                  }
                  disabled={busy}
                >
                  remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h4>Total: {formatPrice(cartTotal(cart))}</h4>
          <button onClick={handleCheckout} disabled={busy}>
            checkout
          </button>
        </div>
      </>
    );
  }

  return (
    <section className="cart">
      <div className="cart-bg">
        <h2>my cart</h2>
      </div>
      <Banner mainText="my-items" />
      {content}
      <div className="back-to-shopping">
        <button onClick={() => navigate("/Flies")}>continue shopping</button>
      </div>
    </section>
  );
};

export default Cart;
