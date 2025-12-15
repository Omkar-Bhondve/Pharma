import React from "react";
import { Link } from "react-router-dom";


function HeaderCatagory() {
  return (
    <>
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
                              <span className="float-right">&gt;&gt;&gt;</span>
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
    </>
  );
}

export default HeaderCatagory;
