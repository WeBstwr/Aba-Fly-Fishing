import { create } from "zustand";
import { api } from "../utils/api.js";
import useCartStore from "../cartStore/useCartStore.jsx";

// `checked` turns true once we know whether the session cookie is valid, so
// protected pages don't bounce to the log in page while that is loading.
const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  checked: false,

  checkSession: async () => {
    try {
      const user = await api.get("/api/users/me");
      set({ user, isAuthenticated: Boolean(user), checked: true });
    } catch {
      set({ user: null, isAuthenticated: false, checked: true });
    }
  },

  login: async (credentials) => {
    const user = await api.post("/api/users/login", credentials);
    set({ user, isAuthenticated: true, checked: true });
    return user;
  },

  register: (details) => api.post("/api/users/register", details),

  logout: async () => {
    try {
      await api.post("/api/users/logout");
    } finally {
      useCartStore.getState().reset();
      set({ user: null, isAuthenticated: false, checked: true });
    }
  },
}));

export default useAuthStore;
