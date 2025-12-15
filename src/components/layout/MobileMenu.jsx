import React from "react";
import { Link } from "react-router-dom";

function MobileMenu({ mobileMenuOpen, toggleMobileMenu, closeMenus }) {
  return (
    <>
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
    </>
  );
}

export default MobileMenu;
