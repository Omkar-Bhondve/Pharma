

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import CartIcon from "../Cart";
import CartMenue from "../cart/CartMenue";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../../redux/slices/cartSlice";
import { logout } from "../../redux/slices/authSlice";
import { fetchUserProfile } from "../../redux/slices/accountSlice";
import { toast } from "react-toastify";
import SearchBar from "../ui/SearchBar";
import HeaderCatagory from "../ui/HeaderCatagory";
import MobileMenu from "./MobileMenu";
import UserAuth from "../ui/UserAuth";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartMenuOpen, setCartMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get cart and wishlist counts from Redux
  const cartItemsCount = useSelector((state) => state.cart.totalQuantity);
  const cartItems = useSelector((state) => state.cart.items);
  const cartTotal = useSelector((state) => state.cart.totalAmount);

  // Get auth token from auth slice
  const { token } = useSelector((state) => state.auth);

  // Get user profile from account slice
  const { profile } = useSelector((state) => state.account);

  // Fetch user profile if logged in but user data not loaded
  useEffect(() => {
    if (token && !profile) {
      dispatch(fetchUserProfile());
    }
  }, [token, profile, dispatch]);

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
                      <p>+0123-456-789</p>
                    </div>
                  </div>
                  {/* header-search-2 */}
                  <SearchBar />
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
                      <UserAuth
                        handleLogout={handleLogout}
                        profile={profile}
                        token={token}
                      />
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

        <HeaderCatagory />

        {/* header-bottom-area end */}
      </header>

      {/* Utilize Cart Menu Start */}
      <CartMenue
        cartMenuOpen={cartMenuOpen}
        closeMenus={closeMenus}
        handleRemoveFromCart={handleRemoveFromCart}
        cartItems={cartItems}
        cartTotal={cartTotal}
      />
      {/* Utilize Cart Menu End */}

      {/* Mobile Menu Component */}
      <MobileMenu
        mobileMenuOpen={mobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
        closeMenus={closeMenus}
      />

      <div
        className="ltn__utilize-overlay"
        style={{ display: mobileMenuOpen || cartMenuOpen ? "block" : "none" }}
        onClick={closeMenus}
      ></div>
    </>
  );
}

export default Header;
