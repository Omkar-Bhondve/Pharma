import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Shop() {
  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);
  }, []);

  return (
    <>
      <div className="body-wrapper">
        <div className="ltn__product-area ltn__product-gutter mt-40 mb-120">
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="ltn__shop-options">
                  <ul>
                    <li>
                      <div className="ltn__grid-list-tab-menu ">
                        <div className="nav">
                          <Link
                            className="active show"
                            data-bs-toggle="tab"
                            to="#liton_product_grid"
                          >
                            <i className="fas fa-th-large"></i>
                          </Link>
                          <Link data-bs-toggle="tab" to="#liton_product_list">
                            <i className="fas fa-list"></i>
                          </Link>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="showing-product-number text-right">
                        <span>Showing 1–12 of 18 results</span>
                      </div>
                    </li>
                    <li>
                      <div className="short-by text-center">
                        <select className="nice-select">
                          <option>Default Sorting</option>
                          <option>Sort by popularity</option>
                          <option>Sort by new arrivals</option>
                          <option>Sort by price: low to high</option>
                          <option>Sort by price: high to low</option>
                        </select>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="tab-content">
                  <div
                    className="tab-pane fade active show"
                    id="liton_product_grid"
                  >
                    <div className="ltn__product-tab-content-inner ltn__product-grid-view">
                      <div className="row">
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/1.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Digital Stethoscope
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$149.00</span>
                                <del>$162.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/2.png" alt="#" />
                              </Link>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$62.00</span>
                                <del>$85.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/3.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">Hot</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Cosmetic Containers
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$75.00</span>
                                <del>$92.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/4.png" alt="#" />
                              </Link>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Cosmetic Containers
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$78.00</span>
                                <del>$85.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/5.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">Sell -25%</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Blue Hand Gloves
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$150.00</span>
                                <del>$180.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/6.png" alt="#" />
                              </Link>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$152.00</span>
                                <del>$158.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/7.png" alt="#" />
                              </Link>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Digital Stethoscope
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$149.00</span>
                                <del>$162.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/8.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$62.00</span>
                                <del>$85.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/9.png" alt="#" />
                              </Link>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Cosmetic Containers
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$75.00</span>
                                <del>$92.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/10.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">Sell</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Cosmetic Containers
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$78.00</span>
                                <del>$85.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/11.png" alt="#" />
                              </Link>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Blue Hand Gloves
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$150.00</span>
                                <del>$180.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/12.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$165.00</span>
                                <del>$1720.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/1.png" alt="#" />
                              </Link>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Digital Stethoscope
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$149.00</span>
                                <del>$162.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/2.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$62.00</span>
                                <del>$85.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/3.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Cosmetic Containers
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$75.00</span>
                                <del>$92.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/4.png" alt="#" />
                              </Link>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Cosmetic Containers
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$78.00</span>
                                <del>$85.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/5.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Blue Hand Gloves
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$150.00</span>
                                <del>$180.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/7.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$165.00</span>
                                <del>$1720.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/12.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$165.00</span>
                                <del>$1720.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/1.png" alt="#" />
                              </Link>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Digital Stethoscope
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$149.00</span>
                                <del>$162.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-xl-4 col-sm-6 col-6">
                          <div className="ltn__product-item ltn__product-item-3 text-center">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/2.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-price">
                                <span>$62.00</span>
                                <del>$85.00</del>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/*  */}
                      </div>
                    </div>
                  </div>
                  <div className="tab-pane fade" id="liton_product_list">
                    <div className="ltn__product-tab-content-inner ltn__product-list-view">
                      <div className="row">
                        {/* ltn__product-item */}
                        <div className="col-lg-12">
                          <div className="ltn__product-item ltn__product-item-3">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/1.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <div className="product-price">
                                <span>$165.00</span>
                                <del>$1720.00</del>
                              </div>
                              <div className="product-brief">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipisicing elit. Recusandae asperiores sit
                                  odit nesciunt, aliquid, deleniti non et ut
                                  dolorem!
                                </p>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-12">
                          <div className="ltn__product-item ltn__product-item-3">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/2.png" alt="#" />
                              </Link>
                            </div>
                            <div className="product-info">
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Cosmetic Containers
                                </Link>
                              </h2>
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <div className="product-price">
                                <span>$165.00</span>
                                <del>$1720.00</del>
                              </div>
                              <div className="product-brief">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipisicing elit. Recusandae asperiores sit
                                  odit nesciunt, aliquid, deleniti non et ut
                                  dolorem!
                                </p>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-12">
                          <div className="ltn__product-item ltn__product-item-3">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/3.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <div className="product-price">
                                <span>$165.00</span>
                                <del>$1720.00</del>
                              </div>
                              <div className="product-brief">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipisicing elit. Recusandae asperiores sit
                                  odit nesciunt, aliquid, deleniti non et ut
                                  dolorem!
                                </p>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-12">
                          <div className="ltn__product-item ltn__product-item-3">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/4.png" alt="#" />
                              </Link>
                            </div>
                            <div className="product-info">
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Digital Stethoscope
                                </Link>
                              </h2>
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <div className="product-price">
                                <span>$165.00</span>
                                <del>$1720.00</del>
                              </div>
                              <div className="product-brief">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipisicing elit. Recusandae asperiores sit
                                  odit nesciunt, aliquid, deleniti non et ut
                                  dolorem!
                                </p>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-12">
                          <div className="ltn__product-item ltn__product-item-3">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/5.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">Hot</li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <div className="product-price">
                                <span>$165.00</span>
                                <del>$1720.00</del>
                              </div>
                              <div className="product-brief">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipisicing elit. Recusandae asperiores sit
                                  odit nesciunt, aliquid, deleniti non et ut
                                  dolorem!
                                </p>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-12">
                          <div className="ltn__product-item ltn__product-item-3">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/6.png" alt="#" />
                              </Link>
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badge">New</li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info">
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Thermometer Gun
                                </Link>
                              </h2>
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <div className="product-price">
                                <span>$165.00</span>
                                <del>$1720.00</del>
                              </div>
                              <div className="product-brief">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipisicing elit. Recusandae asperiores sit
                                  odit nesciunt, aliquid, deleniti non et ut
                                  dolorem!
                                </p>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-12">
                          <div className="ltn__product-item ltn__product-item-3">
                            <div className="product-img">
                              <Link to="/product-details">
                                <img src="/img/product/4.png" alt="#" />
                              </Link>
                            </div>
                            <div className="product-info">
                              <h2 className="product-title">
                                <Link to="/product-details">
                                  Digital Stethoscope
                                </Link>
                              </h2>
                              <div className="product-ratting">
                                <ul>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="fas fa-star-half-alt"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="#">
                                      <i className="far fa-star"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <div className="product-price">
                                <span>$165.00</span>
                                <del>$1720.00</del>
                              </div>
                              <div className="product-brief">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipisicing elit. Recusandae asperiores sit
                                  odit nesciunt, aliquid, deleniti non et ut
                                  dolorem!
                                </p>
                              </div>
                              <div className="product-hover-action">
                                <ul>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Quick View"
                                      data-bs-toggle="modal"
                                      data-bs-target="#quick_view_modal"
                                    >
                                      <i className="far fa-eye"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Add to Cart"
                                      data-bs-toggle="modal"
                                      data-bs-target="#add_to_cart_modal"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      title="Wishlist"
                                      data-bs-toggle="modal"
                                      data-bs-target="#liton_wishlist_modal"
                                    >
                                      <i className="far fa-heart"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/*  */}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ltn__pagination-area text-center">
                  <div className="ltn__pagination">
                    <ul>
                      <li>
                        <Link to="#">
                          <i className="fas fa-angle-double-left"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="#">1</Link>
                      </li>
                      <li className="active">
                        <Link to="#">2</Link>
                      </li>
                      <li>
                        <Link to="#">3</Link>
                      </li>
                      <li>
                        <Link to="#">...</Link>
                      </li>
                      <li>
                        <Link to="#">10</Link>
                      </li>
                      <li>
                        <Link to="#">
                          <i className="fas fa-angle-double-right"></i>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <aside className="sidebar ltn__shop-sidebar ltn__right-sidebar">
                  {/* Category Widget */}
                  <div className="widget ltn__menu-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border">
                      Product categories
                    </h4>
                    <ul>
                      <li>
                        <Link to="/portfolio-details">
                          Hand Sanitizer{" "}
                          <span>
                            <i className="fas fa-long-arrow-alt-right"></i>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/portfolio-details">
                          Lab N95 Face Mask{" "}
                          <span>
                            <i className="fas fa-long-arrow-alt-right"></i>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/portfolio-details">
                          Hand Gloves{" "}
                          <span>
                            <i className="fas fa-long-arrow-alt-right"></i>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/portfolio-details">
                          Medical Equipment{" "}
                          <span>
                            <i className="fas fa-long-arrow-alt-right"></i>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/portfolio-details">
                          New Arrival Product{" "}
                          <span>
                            <i className="fas fa-long-arrow-alt-right"></i>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/portfolio-details">
                          Uncategorized{" "}
                          <span>
                            <i className="fas fa-long-arrow-alt-right"></i>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/portfolio-details">
                          Special Offers{" "}
                          <span>
                            <i className="fas fa-long-arrow-alt-right"></i>
                          </span>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  {/* Price Filter Widget */}
                  <div className="widget ltn__price-filter-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border">
                      Filter by price
                    </h4>
                    <div className="price_filter">
                      <div className="price_slider_amount">
                        <input type="submit" defaultValue="Your range:" />
                        <input
                          type="text"
                          className="amount"
                          name="price"
                          placeholder="Add Your Price"
                        />
                      </div>
                      <div className="slider-range"></div>
                    </div>
                  </div>
                  {/* Top Rated Product Widget */}
                  <div className="widget ltn__top-rated-product-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border">
                      Top Rated Product
                    </h4>
                    <ul>
                      <li>
                        <div className="top-rated-product-item clearfix">
                          <div className="top-rated-product-img">
                            <Link to="/product-details">
                              <img src="/img/product/1.png" alt="#" />
                            </Link>
                          </div>
                          <div className="top-rated-product-info">
                            <div className="product-ratting">
                              <ul>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <h6>
                              <Link to="/product-details">
                                Mixel Solid Seat Cover
                              </Link>
                            </h6>
                            <div className="product-price">
                              <span>$49.00</span>
                              <del>$65.00</del>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="top-rated-product-item clearfix">
                          <div className="top-rated-product-img">
                            <Link to="/product-details">
                              <img src="/img/product/2.png" alt="#" />
                            </Link>
                          </div>
                          <div className="top-rated-product-info">
                            <div className="product-ratting">
                              <ul>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <h6>
                              <Link to="/product-details">Thermometer Gun</Link>
                            </h6>
                            <div className="product-price">
                              <span>$49.00</span>
                              <del>$65.00</del>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="top-rated-product-item clearfix">
                          <div className="top-rated-product-img">
                            <Link to="/product-details">
                              <img src="/img/product/3.png" alt="#" />
                            </Link>
                          </div>
                          <div className="top-rated-product-info">
                            <div className="product-ratting">
                              <ul>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star-half-alt"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="far fa-star"></i>
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <h6>
                              <Link to="/product-details">
                                Coil Spring Conversion
                              </Link>
                            </h6>
                            <div className="product-price">
                              <span>$49.00</span>
                              <del>$65.00</del>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  {/* Search Widget */}
                  <div className="widget ltn__search-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border">
                      Search Objects
                    </h4>
                    <form action="#">
                      <input
                        type="text"
                        name="search"
                        placeholder="Search your keyword..."
                      />
                      <button type="submit">
                        <i className="fas fa-search"></i>
                      </button>
                    </form>
                  </div>
                  {/* Tagcloud Widget */}
                  <div className="widget ltn__tagcloud-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border">
                      Popular Tags
                    </h4>
                    <ul>
                      <li>
                        <Link to="#">Body</Link>
                      </li>
                      <li>
                        <Link to="#">Doctor</Link>
                      </li>
                      <li>
                        <Link to="#">Drugs</Link>
                      </li>
                      <li>
                        <Link to="#">Eye</Link>
                      </li>
                      <li>
                        <Link to="#">Face</Link>
                      </li>
                      <li>
                        <Link to="#">Hand</Link>
                      </li>
                      <li>
                        <Link to="#">Mask</Link>
                      </li>
                      <li>
                        <Link to="#">Medicine</Link>
                      </li>
                      <li>
                        <Link to="#">Price</Link>
                      </li>
                      <li>
                        <Link to="#">Sanitizer</Link>
                      </li>
                      <li>
                        <Link to="#">Virus</Link>
                      </li>
                    </ul>
                  </div>
                  {/* Size Widget */}
                  <div className="widget ltn__tagcloud-widget ltn__size-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border">
                      Product Size
                    </h4>
                    <ul>
                      <li>
                        <Link to="#">S</Link>
                      </li>
                      <li>
                        <Link to="#">M</Link>
                      </li>
                      <li>
                        <Link to="#">L</Link>
                      </li>
                      <li>
                        <Link to="#">XL</Link>
                      </li>
                      <li>
                        <Link to="#">XXL</Link>
                      </li>
                    </ul>
                  </div>
                  {/* Color Widget */}
                  <div className="widget ltn__color-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border">
                      Product Color
                    </h4>
                    <ul>
                      <li className="black">
                        <Link to="#"></Link>
                      </li>
                      <li className="white">
                        <Link to="#"></Link>
                      </li>
                      <li className="red">
                        <Link to="#"></Link>
                      </li>
                      <li className="silver">
                        <Link to="#"></Link>
                      </li>
                      <li className="gray">
                        <Link to="#"></Link>
                      </li>
                      <li className="maroon">
                        <Link to="#"></Link>
                      </li>
                      <li className="yellow">
                        <Link to="#"></Link>
                      </li>
                      <li className="olive">
                        <Link to="#"></Link>
                      </li>
                      <li className="lime">
                        <Link to="#"></Link>
                      </li>
                      <li className="green">
                        <Link to="#"></Link>
                      </li>
                      <li className="aqua">
                        <Link to="#"></Link>
                      </li>
                      <li className="teal">
                        <Link to="#"></Link>
                      </li>
                      <li className="blue">
                        <Link to="#"></Link>
                      </li>
                      <li className="navy">
                        <Link to="#"></Link>
                      </li>
                      <li className="fuchsia">
                        <Link to="#"></Link>
                      </li>
                      <li className="purple">
                        <Link to="#"></Link>
                      </li>
                      <li className="pink">
                        <Link to="#"></Link>
                      </li>
                      <li className="nude">
                        <Link to="#"></Link>
                      </li>
                      <li className="orange">
                        <Link to="#"></Link>
                      </li>

                      <li>
                        <Link to="#" className="orange"></Link>
                      </li>
                      <li>
                        <Link to="#" className="orange"></Link>
                      </li>
                    </ul>
                  </div>
                  {/* Banner Widget */}
                  <div className="widget ltn__banner-widget">
                    <Link to="/shop">
                      <img src="/img/banner/banner-2.jpg" alt="#" />
                    </Link>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
        {/* PRODUCT DETAILS AREA END */}

        {/* CALL TO ACTION START (call-to-action-6) */}
        <div
          className="ltn__call-to-action-area call-to-action-6 before-bg-bottom"
          data-bs-bg="img/1.jpg--"
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="call-to-action-inner call-to-action-inner-6 ltn__secondary-bg position-relative text-center---">
                  <div className="coll-to-info text-color-white">
                    <h1>
                      Buy medical disposable face mask <br /> to protect your
                      loved ones
                    </h1>
                  </div>
                  <div className="btn-wrapper">
                    <Link className="btn btn-effect-3 btn-white" to="/shop">
                      Explore Products <i className="icon-next"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* CALL TO ACTION END */}

        {/* FOOTER AREA START */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal" tabIndex="-1">
            <div className="modal-dialog modal-lg" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <button
                    type="button"
                    className="close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  >
                    <span aria-hidden="true">&times;</span>
                    {/* <i className="fas fa-times"></i> */}
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img src="/img/product/4.png" alt="#" />
                          </div>
                        </div>
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            <div className="product-ratting">
                              <ul>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star-half-alt"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="far fa-star"></i>
                                  </Link>
                                </li>
                                <li className="review-total">
                                  {" "}
                                  <Link to="#"> ( 95 Reviews )</Link>
                                </li>
                              </ul>
                            </div>
                            <h3>Digital Stethoscope</h3>
                            <div className="product-price">
                              <span>$149.00</span>
                              <del>$165.00</del>
                            </div>
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <Link to="#">Parts</Link>
                                    <Link to="#">Car</Link>
                                    <Link to="#">Seat</Link>
                                    <Link to="#">Cover</Link>
                                  </span>
                                </li>
                              </ul>
                            </div>
                            <div className="ltn__product-details-menu-2">
                              <ul>
                                <li>
                                  <div className="cart-plus-minus">
                                    <input
                                      type="text"
                                      defaultValue="02"
                                      name="qtybutton"
                                      className="cart-plus-minus-box"
                                    />
                                  </div>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="theme-btn-1 btn btn-effect-1"
                                    title="Add to Cart"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_to_cart_modal"
                                  >
                                    <i className="fas fa-shopping-cart"></i>
                                    <span>ADD TO CART</span>
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="ltn__product-details-menu-3">
                              <ul>
                                <li>
                                  <Link
                                    to="#"
                                    className=""
                                    title="Wishlist"
                                    data-bs-toggle="modal"
                                    data-bs-target="#liton_wishlist_modal"
                                  >
                                    <i className="far fa-heart"></i>
                                    <span>Add to Wishlist</span>
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className=""
                                    title="Compare"
                                    data-bs-toggle="modal"
                                    data-bs-target="#quick_view_modal"
                                  >
                                    <i className="fas fa-exchange-alt"></i>
                                    <span>Compare</span>
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <hr />
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>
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
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Add To Cart Modal) */}
        <div className="ltn__modal-area ltn__add-to-cart-modal-area">
          <div className="modal fade" id="add_to_cart_modal" tabIndex="-1">
            <div className="modal-dialog modal-md" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <button
                    type="button"
                    className="close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  >
                    <span aria-hidden="true">&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        <div className="col-12">
                          <div className="modal-product-img">
                            <img src="/img/product/1.png" alt="#" />
                          </div>
                          <div className="modal-product-info">
                            <h5>
                              <Link to="/product-details">
                                Digital Stethoscope
                              </Link>
                            </h5>
                            <p className="added-cart">
                              <i className="fa fa-check-circle"></i>{" "}
                              Successfully added to your Cart
                            </p>
                            <div className="btn-wrapper">
                              <Link
                                to="/cart"
                                className="theme-btn-1 btn btn-effect-1"
                              >
                                View Cart
                              </Link>
                              <Link
                                to="/checkout"
                                className="theme-btn-2 btn btn-effect-2"
                              >
                                Checkout
                              </Link>
                            </div>
                          </div>
                          {/* additional-info */}
                          <div className="additional-info d-none">
                            <p>
                              We want to give you <b>10% discount</b> for your
                              first order, <br /> Use discount code at checkout
                            </p>
                            <div className="payment-method">
                              <img src="/img/icons/payment.png" alt="#" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Wishlist Modal) */}
        <div className="ltn__modal-area ltn__add-to-cart-modal-area">
          <div className="modal fade" id="liton_wishlist_modal" tabIndex="-1">
            <div className="modal-dialog modal-md" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <button
                    type="button"
                    className="close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  >
                    <span aria-hidden="true">&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        <div className="col-12">
                          <div className="modal-product-img">
                            <img src="/img/product/7.png" alt="#" />
                          </div>
                          <div className="modal-product-info">
                            <h5>
                              <Link to="/product-details">
                                Digital Stethoscope
                              </Link>
                            </h5>
                            <p className="added-cart">
                              <i className="fa fa-check-circle"></i>{" "}
                              Successfully added to your Wishlist
                            </p>
                            <div className="btn-wrapper">
                              <Link
                                to="/wishlist"
                                className="theme-btn-1 btn btn-effect-1"
                              >
                                View Wishlist
                              </Link>
                            </div>
                          </div>
                          {/* additional-info */}
                          <div className="additional-info d-none">
                            <p>
                              We want to give you <b>10% discount</b> for your
                              first order, <br /> Use discount code at checkout
                            </p>
                            <div className="payment-method">
                              <img src="/img/icons/payment.png" alt="#" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}
      </div>
      {/* Body main wrapper end */}

      {/* All JS Plugins */}

      {/* Main JS */}
    </>
  );
}
