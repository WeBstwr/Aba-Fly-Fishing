import toast from "react-simple-toasts";
import "react-simple-toasts/dist/theme/dark.css";

// One place for pop-up messages, so they all look the same.
export const notify = (message) => toast(message, { theme: "dark" });
