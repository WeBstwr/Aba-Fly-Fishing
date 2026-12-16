import { create } from "zustand";
import { api } from "../utils/api.js";

const toCartItem = (fly, quantity) => ({
  itemId: fly.itemId ?? fly.id,
  name: fly.name,
  image: fly.image,
  description: fly.description ?? "",
  price: fly.price,
  quantity,
});

// The cart lives on the server; this store keeps a copy for the UI.
// Actions throw on failure so each page can show its own message.
const useCartStore = create((set) => ({
  cart: [],
  loading: false,
  error: null,

  fetchCart: async () => {
    set({ loading: true, error: null });
    try {
      set({ cart: await api.get("/api/cart"), loading: false });
    } catch (error) {
      set({ loading: false, error: error.message });
    }
  },

  addToCart: async (fly, quantity = 1) => {
    set({ cart: await api.post("/api/cart", toCartItem(fly, quantity)) });
  },

  updateQuantity: async (itemId, quantity) => {
    const path = `/api/cart/${encodeURIComponent(itemId)}`;
    set({ cart: await api.patch(path, { quantity }) });
  },

  removeFromCart: async (itemId) => {
    set({ cart: await api.delete(`/api/cart/${encodeURIComponent(itemId)}`) });
  },

  // Turns the whole cart into an order; the server empties the cart.
  checkout: async () => {
    const order = await api.post("/api/orders", {});
    set({ cart: [] });
    return order;
  },

  // Buys one fly straight away, without touching the cart.
  buyNow: (fly, quantity) =>
    api.post("/api/orders", { items: [toCartItem(fly, quantity)] }),

  reset: () => set({ cart: [], loading: false, error: null }),
}));

export const cartCount = (cart) =>
  cart.reduce((sum, item) => sum + item.quantity, 0);

export const cartTotal = (cart) =>
  cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const formatPrice = (value) => `$${Number(value).toFixed(2)}`;

export default useCartStore;
