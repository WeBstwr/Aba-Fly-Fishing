// Base URL of the Express API. Set VITE_API_URL_BASE in Client/.env.
export const apiBase = (
  import.meta.env.VITE_API_URL_BASE || "http://localhost:8080"
).replace(/\/$/, "");
