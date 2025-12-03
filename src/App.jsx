import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./styles/App.css";
import useTemplateScripts from "./hooks/useTemplateScripts";

import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Account from "./pages/Account";
import AddListing from "./pages/AddListing";
import Appointment from "./pages/Appointment";
import BlogDetails from "./pages/BlogDetails";
import BlogGrid from "./pages/BlogGrid";
import Blog from "./pages/Blog";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import ComingSoon from "./pages/ComingSoon";
import Contact from "./pages/Contact";
import Faq from "./pages/Faq";
import History from "./pages/History";
import Home from "./pages/Home";
import Locations from "./pages/Locations";
import Login from "./pages/Login";
import OrderTracking from "./pages/OrderTracking";
import PortfolioDetails from "./pages/PortfolioDetails";
import ProductDetails from "./pages/ProductDetails";
import ServiceDetails from "./pages/ServiceDetails";
import Service from "./pages/Service";
import ShopGrid from "./pages/ShopGrid";
import Shop from "./pages/Shop";
import TeamDetails from "./pages/TeamDetails";
import Team from "./pages/Team";
import Wishlist from "./pages/Wishlist";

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
        <Route path="/404" element={<NotFound />} />
        <Route path="/about" element={<About />} />
        <Route path="/account" element={<Account />} />
        <Route path="/add-listing" element={<AddListing />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/blog-details" element={<BlogDetails />} />
        <Route path="/blog-grid" element={<BlogGrid />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/history" element={<History />} />
        <Route path="/" element={<Home />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/order-tracking" element={<OrderTracking />} />
        <Route path="/portfolio-details" element={<PortfolioDetails />} />
        <Route path="/product-details" element={<ProductDetails />} />
        <Route path="/service-details" element={<ServiceDetails />} />
        <Route path="/service" element={<Service />} />
        <Route path="/shop-grid" element={<ShopGrid />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/team-details" element={<TeamDetails />} />
        <Route path="/team" element={<Team />} />
        <Route path="/wishlist" element={<Wishlist />} />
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
