import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CartIcon from "../Cart";
import CartMenue from "../cart/CartMenue";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../../redux/slices/cartSlice";
import { logout } from "../../redux/slices/authSlice";
import { toast } from "react-toastify";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartMenuOpen, setCartMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get cart and wishlist counts from Redux
  const cartItemsCount = useSelector((state) => state.cart.totalQuantity);
  const cartItems = useSelector((state) => state.cart.items);
  const cartTotal = useSelector((state) => state.cart.totalAmount);
  const wishlistItemsCount = useSelector(
    (state) => state.wishlist.items.length
  );

  // Get auth state
  const { token, user } = useSelector((state) => state.auth);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleCartMenu = () => {
    setCartMenuOpen(!cartMenuOpen);
  };

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setCartMenuOpen(false);
  };

  const handleRemoveFromCart = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully!");
    navigate("/login");
    closeMenus();
  };

  return (
    <>
      <header className="ltn__header-area ltn__header-3">
        {/* ltn__header-top-area start */}
        <div className="ltn__header-top-area border-bottom">
          <div className="container">
            <div className="row">
              <div className="col-md-7">
                <div className="ltn__top-bar-menu">
                  <ul>
                    <li>
                      <Link to="/locations">
                        <i className="icon-placeholder"></i> Hadapsar, Pune
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-md-5">
                <div className="top-bar-right text-right text-end">
                  <div className="ltn__top-bar-menu">
                    <ul>
                      <li>
                        {/* ltn__social-media */}
                        <div className="ltn__social-media">
                          <ul>
                            <li>
                              <Link to="#" title="Facebook">
                                <i className="fab fa-facebook-f"></i>
                              </Link>
                            </li>
                            <li>
                              <Link to="#" title="Twitter">
                                <i className="fab fa-twitter"></i>
                              </Link>
                            </li>

                            <li>
                              <Link to="#" title="Instagram">
                                <i className="fab fa-instagram"></i>
                              </Link>
                            </li>
                            <li>
                              <Link to="#" title="Dribbble">
                                <i className="fab fa-dribbble"></i>
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ltn__header-middle-area start */}
        <div className="ltn__header-middle-area">
          <div className="container">
            <div className="row">
              <div className="col">
                <div className="site-logo">
                  <Link to="/">
                    <img
                      className="h-25 w-50 img-fluid"
                      src="/img/TrueCart_Logo.png"
                      alt="Logo"
                    />{" "}
                  </Link>
                </div>
              </div>
              <div className="col header-contact-serarch-column d-none d-lg-block">
                <div className="header-contact-search">
                  {/* header-feature-item */}
                  <div className="header-feature-item">
                    <div className="header-feature-icon">
                      <i className="icon-call"></i>
                    </div>
                    <div className="header-feature-info">
                      {/* <h6>Phone</h6> */}
                      <p>
                        <a href="tel:0123456789">+0123-456-789</a>
                      </p>
                    </div>
                  </div>
                  {/* header-search-2 */}
                  <div className="header-search-2">
                    <form id="#123" method="get" action="#">
                      <input
                        type="text"
                        name="search"
                        defaultValue=""
                        placeholder="Search for Medicines and Health Products"
                      />
                      <button type="submit">
                        <span>
                          <i className="icon-search"></i>
                        </span>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
              <div className="col">
                {/* header-options */}
                <div className="ltn__header-options">
                  <ul>
                    <li className="d-lg-none">
                      {/* header-search-1 */}
                      <div className="header-search-wrap">
                        <div className="header-search-1">
                          <div className="search-icon">
                            <i className="icon-search  for-search-show"></i>
                            <i className="icon-cancel  for-search-close"></i>
                          </div>
                        </div>
                        <div className="header-search-1-form">
                          <form id="#" method="get" action="#">
                            <input
                              type="text"
                              name="search"
                              defaultValue=""
                              placeholder="Search here..."
                            />
                            <button type="submit">
                              <span>
                                <i className="icon-search"></i>
                              </span>
                            </button>
                          </form>
                        </div>
                      </div>
                    </li>
                    <li className="d-none---">
                      {/* user-menu */}
                      <div className="ltn__drop-menu user-menu">
                        <ul>
                          <li>
                            <Link to="#">
                              <i className="icon-user"></i>
                            </Link>
                            <ul>
                              {token ? (
                                <>
                                  <li>
                                    <Link to="/account">
                                      Hi, {user?.name || "Vishal"}
                                    </Link>
                                  </li>
                                  <hr className="my-2" />
                                  <li>
                                    <Link to="/account">My Account</Link>
                                  </li>
                                  <li>
                                    <Link to="/wishlist">Wishlist</Link>
                                  </li>
                                  <li>
                                    <button
                                      onClick={handleLogout}
                                      style={{
                                        background: "none",
                                        border: "none",
                                        padding: 0,
                                        cursor: "pointer",
                                        color: "inherit",
                                        font: "inherit",
                                        textAlign: "left",
                                        width: "100%",
                                      }}
                                    >
                                      Logout
                                    </button>
                                  </li>
                                </>
                              ) : (
                                <>
                                  <li>
                                    <Link to="/login">Hi there, Login</Link>
                                  </li>
                                  <hr className="my-2" />
                                  <li>
                                    <Link to="/login">Login</Link>
                                  </li>
                                  <li>
                                    <Link to="/register">Register</Link>
                                  </li>
                                </>
                              )}
                            </ul>
                          </li>
                        </ul>
                      </div>
                    </li>
                    <li>
                      {/* mini-cart 2 */}
                      <CartIcon
                        cartItemsCount={cartItemsCount}
                        toggleCartMenu={toggleCartMenu}
                      />
                    </li>
                    {/* <li>Login</li> */}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="header-bottom-area ltn__border-top ltn__header-sticky  ltn__sticky-bg-white--- ltn__sticky-bg-secondary ltn__secondary-bg section-bg-1 menu-color-white d-none d-lg-block">
          <div className="container">
            <div className="row">
              <div className="col header-menu-column justify-content-center">
                <div className="sticky-logo">
                  <div className="site-logo">
                    <Link to="/">
                      <img
                        className="h-50 w-50 img-fluid"
                        src="/img/TrueCartLogo-2.png"
                        alt="Logo"
                      />
                    </Link>
                  </div>
                </div>
                <div className="header-menu header-menu-2">
                  <nav>
                    <div className="ltn__main-menu">
                      <ul>
                        <li className="menu-icon">
                          <Link to="#">Fitness & Health</Link>
                          <ul>
                            <li>
                              <Link to="/shop">Shop</Link>
                            </li>
                            <li>
                              <Link to="/shop-grid">Shop Grid</Link>
                            </li>
                            <li>
                              <Link to="/shop-left-sidebar">
                                Shop Left sidebar
                              </Link>
                            </li>
                            <li>
                              <Link to="/shop-right-sidebar">
                                Shop right sidebar
                              </Link>
                            </li>
                            <li>
                              <Link to="/product-details/1">Shop details </Link>
                            </li>
                            <li>
                              <Link to="#">
                                Other Pages{" "}
                                <span className="float-right">
                                  &gt;&gt;&gt;
                                </span>
                              </Link>
                              <ul>
                                <li>
                                  <Link to="/cart">Cart</Link>
                                </li>
                                <li>
                                  <Link to="/wishlist">Wishlist</Link>
                                </li>
                                <li>
                                  <Link to="/checkout">Checkout</Link>
                                </li>
                                <li>
                                  <Link to="/order-tracking">
                                    Order Tracking
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/account">My Account</Link>
                                </li>
                                <li>
                                  <Link to="/login">Sign in</Link>
                                </li>
                                <li>
                                  <Link to="/register">Register</Link>
                                </li>
                              </ul>
                            </li>
                          </ul>
                        </li>
                        <li className="menu-icon">
                          <Link to="#">Sexual Wellness</Link>
                          <ul>
                            <li>
                              <Link to="/blog">News</Link>
                            </li>
                            <li>
                              <Link to="/blog-grid">News Grid</Link>
                            </li>
                            <li>
                              <Link to="/blog-left-sidebar">
                                News Left sidebar
                              </Link>
                            </li>
                            <li>
                              <Link to="/blog-right-sidebar">
                                News Right sidebar
                              </Link>
                            </li>
                            <li>
                              <Link to="/blog-details">News details</Link>
                            </li>
                          </ul>
                        </li>
                        <li className="menu-icon">
                          <Link to="#">Vitamines & Nutritions</Link>
                          <ul className="mega-menu">
                            <li>
                              <Link to="#">Inner Pages</Link>
                              <ul>
                                <li>
                                  <Link to="/portfolio">Gallery</Link>
                                </li>
                                <li>
                                  <Link to="/portfolio-2">Gallery - 02</Link>
                                </li>
                                <li>
                                  <Link to="/portfolio-details">
                                    Gallery Details
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/team">Team</Link>
                                </li>
                                <li>
                                  <Link to="/team-details">Team Details</Link>
                                </li>
                                <li>
                                  <Link to="/faq">FAQ</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <Link to="#">Inner Pages</Link>
                              <ul>
                                <li>
                                  <Link to="/history">History</Link>
                                </li>
                                <li>
                                  <Link to="/contact">Appointment</Link>
                                </li>
                                <li>
                                  <Link to="/locations">
                                    Google Map Locations
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/404">404</Link>
                                </li>
                                <li>
                                  <Link to="/contact">Contact</Link>
                                </li>
                                <li>
                                  <Link to="/coming-soon">Coming Soon</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <Link to="#">Shop Pages</Link>
                              <ul>
                                <li>
                                  <Link to="/shop">Shop</Link>
                                </li>
                                <li>
                                  <Link to="/shop-left-sidebar">
                                    Shop Left sidebar
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/shop-right-sidebar">
                                    Shop right sidebar
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/shop-grid">Shop Grid</Link>
                                </li>
                                <li>
                                  <Link to="/product-details/1">
                                    Shop details{" "}
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/cart">Cart</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <Link to="/shop">
                                <img
                                  src="/img/banner/menu-banner-1.png"
                                  alt="#"
                                />
                              </Link>
                            </li>
                          </ul>
                        </li>
                        <li className="menu-icon">
                          <Link to="#">Support & Braces</Link>
                          <ul className="mega-menu">
                            <li>
                              <Link to="#">Inner Pages</Link>
                              <ul>
                                <li>
                                  <Link to="/portfolio">Gallery</Link>
                                </li>
                                <li>
                                  <Link to="/portfolio-2">Gallery - 02</Link>
                                </li>
                                <li>
                                  <Link to="/portfolio-details">
                                    Gallery Details
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/team">Team</Link>
                                </li>
                                <li>
                                  <Link to="/team-details">Team Details</Link>
                                </li>
                                <li>
                                  <Link to="/faq">FAQ</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <Link to="#">Inner Pages</Link>
                              <ul>
                                <li>
                                  <Link to="/history">History</Link>
                                </li>
                                <li>
                                  <Link to="/contact">Appointment</Link>
                                </li>
                                <li>
                                  <Link to="/locations">
                                    Google Map Locations
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/404">404</Link>
                                </li>
                                <li>
                                  <Link to="/contact">Contact</Link>
                                </li>
                                <li>
                                  <Link to="/coming-soon">Coming Soon</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <Link to="#">Shop Pages</Link>
                              <ul>
                                <li>
                                  <Link to="/shop">Shop</Link>
                                </li>
                                <li>
                                  <Link to="/shop-left-sidebar">
                                    Shop Left sidebar
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/shop-right-sidebar">
                                    Shop right sidebar
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/shop-grid">Shop Grid</Link>
                                </li>
                                <li>
                                  <Link to="/product-details/1">
                                    Shop details{" "}
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/cart">Cart</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <Link to="/shop">
                                <img
                                  src="/img/banner/menu-banner-1.png"
                                  alt="#"
                                />
                              </Link>
                            </li>
                          </ul>
                        </li>
                        <li className="menu-icon">
                          <Link to="#">Immunity & Boosters</Link>
                          <ul className="mega-menu">
                            <li>
                              <Link to="#">Inner Pages</Link>
                              <ul>
                                <li>
                                  <Link to="/portfolio">Gallery</Link>
                                </li>
                                <li>
                                  <Link to="/portfolio-2">Gallery - 02</Link>
                                </li>
                                <li>
                                  <Link to="/portfolio-details">
                                    Gallery Details
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/team">Team</Link>
                                </li>
                                <li>
                                  <Link to="/team-details">Team Details</Link>
                                </li>
                                <li>
                                  <Link to="/faq">FAQ</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <Link to="#">Inner Pages</Link>
                              <ul>
                                <li>
                                  <Link to="/history">History</Link>
                                </li>
                                <li>
                                  <Link to="/contact">Appointment</Link>
                                </li>
                                <li>
                                  <Link to="/locations">
                                    Google Map Locations
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/404">404</Link>
                                </li>
                                <li>
                                  <Link to="/contact">Contact</Link>
                                </li>
                                <li>
                                  <Link to="/coming-soon">Coming Soon</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <Link to="#">Shop Pages</Link>
                              <ul>
                                <li>
                                  <Link to="/shop">Shop</Link>
                                </li>
                                <li>
                                  <Link to="/shop-left-sidebar">
                                    Shop Left sidebar
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/shop-right-sidebar">
                                    Shop right sidebar
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/shop-grid">Shop Grid</Link>
                                </li>
                                <li>
                                  <Link to="/product-details/1">
                                    Shop details{" "}
                                  </Link>
                                </li>
                                <li>
                                  <Link to="/cart">Cart</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <Link to="/shop">
                                <img
                                  src="/img/banner/menu-banner-1.png"
                                  alt="#"
                                />
                              </Link>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </div>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* header-bottom-area end */}
      </header>

      {/* MOBILE MENU START */}
      <div className="mobile-header-menu-fullwidth mb-30 d-block d-lg-none">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              {/* Mobile Menu Button */}
              <div className="mobile-menu-toggle d-lg-none">
                <span>MENU</span>
                <Link
                  to="#ltn__utilize-mobile-menu"
                  className="ltn__utilize-toggle"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMobileMenu();
                  }}
                >
                  <svg viewBox="0 0 800 600">
                    <path
                      d="M300,220 C300,220 520,220 540,220 C740,220 640,540 520,420 C440,340 300,200 300,200"
                      id="top"
                    ></path>
                    <path d="M300,320 L540,320" id="middle"></path>
                    <path
                      d="M300,210 C300,210 520,210 540,210 C740,210 640,530 520,410 C440,330 300,190 300,190"
                      id="bottom"
                      transform="translate(480, 320) scale(1, -1) translate(-480, -318) "
                    ></path>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* MOBILE MENU END */}

      {/* Utilize Cart Menu Start */}
      <CartMenue
        cartMenuOpen={cartMenuOpen}
        closeMenus={closeMenus}
        handleRemoveFromCart={handleRemoveFromCart}
        cartItems={cartItems}
        cartTotal={cartTotal}
      />
      {/* Utilize Cart Menu End */}

      {/* Utilize Mobile Menu Start */}
      <div
        id="ltn__utilize-mobile-menu"
        className={`ltn__utilize ltn__utilize-mobile-menu ${mobileMenuOpen ? "ltn__utilize-open" : ""}`}
      >
        <div className="ltn__utilize-menu-inner ltn__scrollbar">
          <div className="ltn__utilize-menu-head">
            <div className="site-logo">
              <Link to="/">
                <img src="/img/logo.png" alt="Logo" />
              </Link>
            </div>
            <button className="ltn__utilize-close" onClick={closeMenus}>
              ×
            </button>
          </div>
          <div className="ltn__utilize-menu-search-form">
            <form action="#">
              <input type="text" placeholder="Search..." />
              <button>
                <i className="fas fa-search"></i>
              </button>
            </form>
          </div>
          <div className="ltn__utilize-menu">
            <ul>
              <li>
                <Link to="#">Home</Link>
                <ul className="sub-menu">
                  <li>
                    <Link to="/">Home Style 01</Link>
                  </li>
                  <li>
                    <Link to="/index-2">Home Style 02</Link>
                  </li>
                  <li>
                    <Link to="/index-3">Home Style 03</Link>
                  </li>
                </ul>
              </li>
              <li>
                <Link to="#">About</Link>
                <ul className="sub-menu">
                  <li>
                    <Link to="/about">About</Link>
                  </li>
                  <li>
                    <Link to="/service">Services</Link>
                  </li>
                  <li>
                    <Link to="/service-details">Service Details</Link>
                  </li>
                  <li>
                    <Link to="/portfolio">Portfolio</Link>
                  </li>
                  <li>
                    <Link to="/portfolio-2">Portfolio - 02</Link>
                  </li>
                  <li>
                    <Link to="/portfolio-details">Portfolio Details</Link>
                  </li>
                  <li>
                    <Link to="/team">Team</Link>
                  </li>
                  <li>
                    <Link to="/team-details">Team Details</Link>
                  </li>
                  <li>
                    <Link to="/faq">FAQ</Link>
                  </li>
                  <li>
                    <Link to="/locations">Google Map Locations</Link>
                  </li>
                </ul>
              </li>
              <li>
                <Link to="#">Shop</Link>
                <ul className="sub-menu">
                  <li>
                    <Link to="/shop">Shop</Link>
                  </li>
                  <li>
                    <Link to="/shop-grid">Shop Grid</Link>
                  </li>
                  <li>
                    <Link to="/shop-left-sidebar">Shop Left sidebar</Link>
                  </li>
                  <li>
                    <Link to="/shop-right-sidebar">Shop right sidebar</Link>
                  </li>
                  <li>
                    <Link to="/product-details">Shop details </Link>
                  </li>
                  <li>
                    <Link to="/cart">Cart</Link>
                  </li>
                  <li>
                    <Link to="/wishlist">Wishlist</Link>
                  </li>
                  <li>
                    <Link to="/checkout">Checkout</Link>
                  </li>
                  <li>
                    <Link to="/order-tracking">Order Tracking</Link>
                  </li>
                  <li>
                    <Link to="/account">My Account</Link>
                  </li>
                  <li>
                    <Link to="/login">Sign in</Link>
                  </li>
                  <li>
                    <Link to="/register">Register</Link>
                  </li>
                </ul>
              </li>
              <li>
                <Link to="#">News</Link>
                <ul className="sub-menu">
                  <li>
                    <Link to="/blog">News</Link>
                  </li>
                  <li>
                    <Link to="/blog-grid">News Grid</Link>
                  </li>
                  <li>
                    <Link to="/blog-left-sidebar">News Left sidebar</Link>
                  </li>
                  <li>
                    <Link to="/blog-right-sidebar">News Right sidebar</Link>
                  </li>
                  <li>
                    <Link to="/blog-details">News details</Link>
                  </li>
                </ul>
              </li>
              <li>
                <Link to="#">Pages</Link>
                <ul className="sub-menu">
                  <li>
                    <Link to="/about">About</Link>
                  </li>
                  <li>
                    <Link to="/service">Services</Link>
                  </li>
                  <li>
                    <Link to="/service-details">Service Details</Link>
                  </li>
                  <li>
                    <Link to="/portfolio">Portfolio</Link>
                  </li>
                  <li>
                    <Link to="/portfolio-2">Portfolio - 02</Link>
                  </li>
                  <li>
                    <Link to="/portfolio-details">Portfolio Details</Link>
                  </li>
                  <li>
                    <Link to="/team">Team</Link>
                  </li>
                  <li>
                    <Link to="/team-details">Team Details</Link>
                  </li>
                  <li>
                    <Link to="/faq">FAQ</Link>
                  </li>
                  <li>
                    <Link to="/history">History</Link>
                  </li>
                  <li>
                    <Link to="/add-listing">Add Listing</Link>
                  </li>
                  <li>
                    <Link to="/locations">Google Map Locations</Link>
                  </li>
                  <li>
                    <Link to="/404">404</Link>
                  </li>
                  <li>
                    <Link to="/contact">Contact</Link>
                  </li>
                  <li>
                    <Link to="/coming-soon">Coming Soon</Link>
                  </li>
                </ul>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div className="ltn__utilize-buttons ltn__utilize-buttons-2">
            <ul>
              <li>
                <Link to="/account" title="My Account">
                  <span className="utilize-btn-icon">
                    <i className="far fa-user"></i>
                  </span>
                  My Account
                </Link>
              </li>
              <li>
                <Link to="/wishlist" title="Wishlist">
                  <span className="utilize-btn-icon">
                    <i className="far fa-heart"></i>
                    <sup>3</sup>
                  </span>
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" title="Shoping Cart">
                  <span className="utilize-btn-icon">
                    <i className="fas fa-shopping-cart"></i>
                    <sup>5</sup>
                  </span>
                  Shoping Cart
                </Link>
              </li>
            </ul>
          </div>
          <div className="ltn__social-media-2">
            <ul>
              <li>
                <Link to="#" title="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </Link>
              </li>
              <li>
                <Link to="#" title="Twitter">
                  <i className="fab fa-twitter"></i>
                </Link>
              </li>
              <li>
                <Link to="#" title="Linkedin">
                  <i className="fab fa-linkedin"></i>
                </Link>
              </li>
              <li>
                <Link to="#" title="Instagram">
                  <i className="fab fa-instagram"></i>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* Utilize Mobile Menu End */}

      <div
        className="ltn__utilize-overlay"
        style={{ display: mobileMenuOpen || cartMenuOpen ? "block" : "none" }}
        onClick={closeMenus}
      ></div>
    </>
  );
}

export default Header;
