import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./assets/globals.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Protected from "./components/Protected/Protected.jsx";
import Home from "./pages/Home/Home";
import FliesLayout from "./pages/Flies/FliesLayout.jsx";
import Flies from "./pages/Flies/Flies";
import Nymphs from "./pages/Flies/flies/Nymphs.jsx";
import Bass from "./pages/Flies/flies/Bass.jsx";
import Dry from "./pages/Flies/flies/Dry.jsx";
import Purchase from "./pages/Purchase/Purchase.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Cart from "./pages/Cart/Cart";
import Profile from "./pages/Profile/Profile";
import SignIn from "./pages/SignIn/SignIn.jsx";
import SignUp from "./pages/SignUp/SignUp.jsx";
import useAuthStore from "./store/authStore.js";
import useCartStore from "./cartStore/useCartStore.jsx";

function App() {
  const checkSession = useAuthStore((state) => state.checkSession);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const fetchCart = useCartStore((state) => state.fetchCart);

  // Restore the session from the cookie when the site first loads.
  useEffect(() => {
    checkSession();
  }, [checkSession]);

  // Load the cart whenever someone logs in, so the header count is right.
  useEffect(() => {
    if (isAuthenticated) fetchCart();
  }, [isAuthenticated, fetchCart]);

  return (
    <BrowserRouter>
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/Home" element={<Home />} />

          <Route path="/Flies" element={<FliesLayout />}>
            <Route index element={<Flies />} />
            <Route path="Nymphs" element={<Nymphs />} />
            <Route path="Bass" element={<Bass />} />
            <Route path="Dry" element={<Dry />} />
          </Route>

          <Route path="/Purchase" element={<Purchase />} />
          <Route path="/Contact" element={<Contact />} />
          <Route
            path="/Cart"
            element={
              <Protected>
                <Cart />
              </Protected>
            }
          />
          <Route
            path="/Profile"
            element={
              <Protected>
                <Profile />
              </Protected>
            }
          />
          <Route path="*" element={<Navigate to="/Home" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
