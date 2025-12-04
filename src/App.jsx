import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./styles/App.css";
import useTemplateScripts from "./hooks/useTemplateScripts";

import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Account from "./pages/Account";
import Blog from "./pages/Blog";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import Faq from "./pages/Faq";
import Home from "./pages/Home";
import Locations from "./pages/Locations";
import Login from "./pages/Login";
import ProductDetails from "./pages/ProductDetails";
import Shop from "./pages/Shop";
import TeamDetails from "./pages/TeamDetails";

import Layout from "./components/layout/Layout";

// Component to handle script reinitialization on route change
function AppContent() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);

    // Reinitialize scripts after route change
    setTimeout(() => {
      const event = new Event("page-loaded");
      window.dispatchEvent(event);
    }, 100);
  }, [location]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/account" element={<Account />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/product-details/:id" element={<ProductDetails />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/team-details" element={<TeamDetails />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  useTemplateScripts();

  return (
    <BrowserRouter>
      <AppContent />
      <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  );
}

export default App;
