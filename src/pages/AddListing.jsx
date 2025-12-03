import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function AddListing() {
  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);
  }, []);

  return (
    <>
      <div className="body-wrapper">
        {/* BREADCRUMB AREA START */}
        <div
          className="ltn__breadcrumb-area ltn__breadcrumb-area-2 ltn__breadcrumb-color-white bg-overlay-theme-black-90 bg-image"
          data-bs-bg="https://tunatheme.com/wp-content/uploads/2025/08/9-1-1.jpg"
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__breadcrumb-inner ltn__breadcrumb-inner-2 justify-content-between">
                  <div className="section-title-area ltn__section-title-2">
                    <h6 className="section-subtitle ltn__secondary-color">
                      404 Page Not Found
                    </h6>
                    <h1 className="section-title white-color">
                      404 Page Not Found
                    </h1>
                  </div>
                  <div className="ltn__breadcrumb-list">
                    <ul>
                      <li className="breadcrumb-item">
                        <a href="https://tunatheme.com/">Home</a>
                      </li>
                      <li className="breadcrumb-item">404 - Not Found</li>{" "}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* BREADCRUMB AREA END */}

        <div className="ltn__404-area ltn__404-area-1 mb-120">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="error-404-inner text-center">
                  <h1 className="error-404-title">404 </h1>
                  <h2>Page Not Found! Page Not Found! </h2>
                  {/* <h3>Oops! Looks like something going rong</h3> */}
                  <p>
                    The page you are looking for was moved, removed, renamed or
                    never existed.{" "}
                  </p>
                  <div className="btn-wrapper">
                    <a
                      href="https://tunatheme.com/"
                      className="btn btn-transparent"
                    >
                      <i className="fas fa-long-arrow-alt-left"></i>
                      Back to Home Page{" "}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="clearfix"></div>

        {/* FOOTER AREA START (ltn__footer-2 ltn__footer-color-1) */}

        {/* Scroll to Top Button */}

        {/*End Page Wrapper*/}

        <link
          rel="stylesheet"
          id="wc-blocks-style-css"
          href="https://tunatheme.com/wp-content/plugins/woocommerce/assets/client/blocks/wc-blocks.css?ver=wc-10.3.5"
          type="text/css"
          media="all"
        />

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal608" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              fetchpriority="high"
                              width="1000"
                              height="1000"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/12-min-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/12-min-1.png 1000w, https://tunatheme.com/wp-content/uploads/2025/08/12-min-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/12-min-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/12-min-1-768x768.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/12-min-1-600x600.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/12-min-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/12-min-1-100x100.png 100w"
                              sizes="(max-width: 1000px) 100vw, 1000px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Throttle Body Spacer</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    145.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/body-parts/"
                                      rel="tag"
                                    >
                                      Body Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/wheels-tires/"
                                      rel="tag"
                                    >
                                      Wheels &amp; Tires
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="608"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal607" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              width="1000"
                              height="1000"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/11-min-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/11-min-1.png 1000w, https://tunatheme.com/wp-content/uploads/2025/08/11-min-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/11-min-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/11-min-1-768x768.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/11-min-1-600x600.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/11-min-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/11-min-1-100x100.png 100w"
                              sizes="(max-width: 1000px) 100vw, 1000px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Heater Core Hose</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    135.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/body-parts/"
                                      rel="tag"
                                    >
                                      Body Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/wheels-tires/"
                                      rel="tag"
                                    >
                                      Wheels &amp; Tires
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="607"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal606" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              width="1053"
                              height="1000"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/10-min-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/10-min-1.png 1053w, https://tunatheme.com/wp-content/uploads/2025/08/10-min-1-300x285.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/10-min-1-1024x972.png 1024w, https://tunatheme.com/wp-content/uploads/2025/08/10-min-1-768x729.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/10-min-1-600x570.png 600w"
                              sizes="(max-width: 1053px) 100vw, 1053px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Headlight Switch Knob</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    125.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/accessories/"
                                      rel="tag"
                                    >
                                      Accessories
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/brake-parts/"
                                      rel="tag"
                                    >
                                      Brake Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="606"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal605" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="1000"
                              height="1000"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/08-min-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/08-min-1.png 1000w, https://tunatheme.com/wp-content/uploads/2025/08/08-min-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/08-min-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/08-min-1-768x768.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/08-min-1-600x600.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/08-min-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/08-min-1-100x100.png 100w"
                              sizes="(max-width: 1000px) 100vw, 1000px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Ignition Coil Pack</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    115.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/wheels-tires/"
                                      rel="tag"
                                    >
                                      Wheels &amp; Tires
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="605"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal604" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="1000"
                              height="1000"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/07-min-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/07-min-1.png 1000w, https://tunatheme.com/wp-content/uploads/2025/08/07-min-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/07-min-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/07-min-1-768x768.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/07-min-1-600x600.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/07-min-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/07-min-1-100x100.png 100w"
                              sizes="(max-width: 1000px) 100vw, 1000px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Camshaft Position Sensor</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    95.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/accessories/"
                                      rel="tag"
                                    >
                                      Accessories
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/engine-parts/"
                                      rel="tag"
                                    >
                                      Engine Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="604"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal603" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="1000"
                              height="1000"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/06-min-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/06-min-1.png 1000w, https://tunatheme.com/wp-content/uploads/2025/08/06-min-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/06-min-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/06-min-1-768x768.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/06-min-1-600x600.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/06-min-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/06-min-1-100x100.png 100w"
                              sizes="(max-width: 1000px) 100vw, 1000px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Water Pump Pulley</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    85.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/engine-parts/"
                                      rel="tag"
                                    >
                                      Engine Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/perfomance-filters/"
                                      rel="tag"
                                    >
                                      Perfomance Filters
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="603"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal602" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="1000"
                              height="1000"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/04-min-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/04-min-1.png 1000w, https://tunatheme.com/wp-content/uploads/2025/08/04-min-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/04-min-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/04-min-1-768x768.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/04-min-1-600x600.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/04-min-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/04-min-1-100x100.png 100w"
                              sizes="(max-width: 1000px) 100vw, 1000px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Parking Brake Cable</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    75.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/brake-parts/"
                                      rel="tag"
                                    >
                                      Brake Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="602"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal601" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="1000"
                              height="1000"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/03-min-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/03-min-1.png 1000w, https://tunatheme.com/wp-content/uploads/2025/08/03-min-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/03-min-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/03-min-1-768x768.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/03-min-1-600x600.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/03-min-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/03-min-1-100x100.png 100w"
                              sizes="(max-width: 1000px) 100vw, 1000px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Oil Pan Gasket</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    65.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/engine-parts/"
                                      rel="tag"
                                    >
                                      Engine Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="601"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal600" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="1000"
                              height="1000"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/02-min-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/02-min-1.png 1000w, https://tunatheme.com/wp-content/uploads/2025/08/02-min-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/02-min-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/02-min-1-768x768.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/02-min-1-600x600.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/02-min-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/02-min-1-100x100.png 100w"
                              sizes="(max-width: 1000px) 100vw, 1000px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Drive Shaft Support</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    35.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/accessories/"
                                      rel="tag"
                                    >
                                      Accessories
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="600"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal589" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="1000"
                              height="1000"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/01-min-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/01-min-1.png 1000w, https://tunatheme.com/wp-content/uploads/2025/08/01-min-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/01-min-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/01-min-1-768x768.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/01-min-1-600x600.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/01-min-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/01-min-1-100x100.png 100w"
                              sizes="(max-width: 1000px) 100vw, 1000px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Clutch Release Bearing</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    45.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/engine-parts/"
                                      rel="tag"
                                    >
                                      Engine Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="589"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal588" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/19-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/19-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/19-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/19-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/19-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/19-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Starter Motor Relay</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    55.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/engine-parts/"
                                      rel="tag"
                                    >
                                      Engine Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/perfomance-filters/"
                                      rel="tag"
                                    >
                                      Perfomance Filters
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="588"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal587" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/18-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/18-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/18-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/18-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/18-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/18-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Valve Cover Gasket</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    20.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/brake-parts/"
                                      rel="tag"
                                    >
                                      Brake Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/engine-parts/"
                                      rel="tag"
                                    >
                                      Engine Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/perfomance-filters/"
                                      rel="tag"
                                    >
                                      Perfomance Filters
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="587"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal586" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/17-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/17-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/17-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/17-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/17-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/17-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Oxygen Sensor Socket</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    30.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/brake-parts/"
                                      rel="tag"
                                    >
                                      Brake Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/engine-parts/"
                                      rel="tag"
                                    >
                                      Engine Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="586"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal585" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/16-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/16-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/16-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/16-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/16-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/16-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Air Intake Hose</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    40.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/accessories/"
                                      rel="tag"
                                    >
                                      Accessories
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/wheels-tires/"
                                      rel="tag"
                                    >
                                      Wheels &amp; Tires
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="585"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal584" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/15-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/15-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/15-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/15-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/15-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/15-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Exhaust Manifold Gasket</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    50.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/engine-parts/"
                                      rel="tag"
                                    >
                                      Engine Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/perfomance-filters/"
                                      rel="tag"
                                    >
                                      Perfomance Filters
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="584"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal583" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/14-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/14-1-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/14-1-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/14-1-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/14-1-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/14-1-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Radiator Fan Shroud</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    60.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/accessories/"
                                      rel="tag"
                                    >
                                      Accessories
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/body-parts/"
                                      rel="tag"
                                    >
                                      Body Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="583"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal582" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/13-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/13-1-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/13-1-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/13-1-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/13-1-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/13-1-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Control Arm Bushing</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    70.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/accessories/"
                                      rel="tag"
                                    >
                                      Accessories
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/body-parts/"
                                      rel="tag"
                                    >
                                      Body Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="582"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal581" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/12-3-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/12-3-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/12-3-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/12-3-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/12-3-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/12-3-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Fuel Pump Assembly</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    80.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/engine-parts/"
                                      rel="tag"
                                    >
                                      Engine Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/perfomance-filters/"
                                      rel="tag"
                                    >
                                      Perfomance Filters
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="581"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal580" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/11-3-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/11-3-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/11-3-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/11-3-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/11-3-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/11-3-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Timing Chain Kit</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    90.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/body-parts/"
                                      rel="tag"
                                    >
                                      Body Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/wheels-tires/"
                                      rel="tag"
                                    >
                                      Wheels &amp; Tires
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="580"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal579" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/10-3-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/10-3-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/10-3-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/10-3-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/10-3-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/10-3-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Engine Mount Bracket</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    110.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/accessories/"
                                      rel="tag"
                                    >
                                      Accessories
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/body-parts/"
                                      rel="tag"
                                    >
                                      Body Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="579"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal578" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/9-3-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/9-3-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/9-3-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/9-3-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/9-3-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/9-3-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Steering Column Shaft</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    120.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/brake-parts/"
                                      rel="tag"
                                    >
                                      Brake Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/engine-parts/"
                                      rel="tag"
                                    >
                                      Engine Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="578"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal577" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/8-3-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/8-3-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/8-3-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/8-3-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/8-3-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/8-3-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Rear Brake Caliper</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    130.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/wheels-tires/"
                                      rel="tag"
                                    >
                                      Wheels &amp; Tires
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="577"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal576" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/7-4-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/7-4-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/7-4-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/7-4-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/7-4-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/7-4-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Front Bumper Cover</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    140.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/accessories/"
                                      rel="tag"
                                    >
                                      Accessories
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="576"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal575" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/6-3-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/6-3-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/6-3-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/6-3-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/6-3-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/6-3-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>OE Replica Wheels</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    160.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/wheels-tires/"
                                      rel="tag"
                                    >
                                      Wheels &amp; Tires
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="575"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal574" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/5-4-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/5-4-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/5-4-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/5-4-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/5-4-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/5-4-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Coil Spring Conversion Kit</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    170.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/accessories/"
                                      rel="tag"
                                    >
                                      Accessories
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="574"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal573" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/4-4-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/4-4-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/4-4-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/4-4-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/4-4-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/4-4-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Tail Light Lens</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    180.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/perfomance-filters/"
                                      rel="tag"
                                    >
                                      Perfomance Filters
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="573"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal572" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/3-4-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/3-4-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/3-4-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/3-4-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/3-4-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/3-4-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Shock Mount Insulator</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    150.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/wheels-tires/"
                                      rel="tag"
                                    >
                                      Wheels &amp; Tires
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="572"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal571" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/2-4-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/2-4-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/2-4-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/2-4-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/2-4-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/2-4-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star-half-alt"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Brake Conversion Kit</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    100.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/brake-parts/"
                                      rel="tag"
                                    >
                                      Brake Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="571"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal551" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="600"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/1-5-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/1-5-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/1-5-1-300x300.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/1-5-1-150x150.png 150w, https://tunatheme.com/wp-content/uploads/2025/08/1-5-1-90x90.png 90w, https://tunatheme.com/wp-content/uploads/2025/08/1-5-1-100x100.png 100w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting">
                              <div className="star">
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                                <i className="fas fa-star"></i>
                              </div>
                            </div>

                            {/* Product Title */}
                            <h3>Wheel Bearing Retainer</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    190.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/"
                                      rel="tag"
                                    >
                                      Car Parts
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/car-parts/wheels-tires/"
                                      rel="tag"
                                    >
                                      Wheels &amp; Tires
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="551"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal415" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="798"
                              height="466"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/12-2-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/12-2-1.png 798w, https://tunatheme.com/wp-content/uploads/2025/08/12-2-1-300x175.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/12-2-1-768x448.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/12-2-1-600x350.png 600w"
                              sizes="(max-width: 798px) 100vw, 798px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Lexus RX</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    190.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/luxuries-cars/"
                                      rel="tag"
                                    >
                                      Luxuries Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="415"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal414" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="798"
                              height="466"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/11-2-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/11-2-1.png 798w, https://tunatheme.com/wp-content/uploads/2025/08/11-2-1-300x175.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/11-2-1-768x448.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/11-2-1-600x350.png 600w"
                              sizes="(max-width: 798px) 100vw, 798px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Toyota Prius</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    170.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/trip-cars/"
                                      rel="tag"
                                    >
                                      Trip Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="414"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal413" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="798"
                              height="466"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/10-2-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/10-2-1.png 798w, https://tunatheme.com/wp-content/uploads/2025/08/10-2-1-300x175.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/10-2-1-768x448.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/10-2-1-600x350.png 600w"
                              sizes="(max-width: 798px) 100vw, 798px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Honda Accord</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    130.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/fancy-cars/"
                                      rel="tag"
                                    >
                                      Fancy Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="413"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal412" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="798"
                              height="466"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/9-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/9-1-1.png 798w, https://tunatheme.com/wp-content/uploads/2025/08/9-1-1-300x175.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/9-1-1-768x448.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/9-1-1-600x350.png 600w"
                              sizes="(max-width: 798px) 100vw, 798px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Kia Stinger</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    70.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/fancy-cars/"
                                      rel="tag"
                                    >
                                      Fancy Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="412"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal411" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="798"
                              height="466"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/8-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/8-1-1.png 798w, https://tunatheme.com/wp-content/uploads/2025/08/8-1-1-300x175.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/8-1-1-768x448.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/8-1-1-600x350.png 600w"
                              sizes="(max-width: 798px) 100vw, 798px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Hyundai Ioniq</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    180.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/fancy-cars/"
                                      rel="tag"
                                    >
                                      Fancy Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="411"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal410" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="798"
                              height="466"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/7-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/7-1-1.png 798w, https://tunatheme.com/wp-content/uploads/2025/08/7-1-1-300x175.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/7-1-1-768x448.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/7-1-1-600x350.png 600w"
                              sizes="(max-width: 798px) 100vw, 798px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Ford Focus</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    150.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/trip-cars/"
                                      rel="tag"
                                    >
                                      Trip Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="410"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal409" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="796"
                              height="567"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/6-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/6-1-1.png 796w, https://tunatheme.com/wp-content/uploads/2025/08/6-1-1-300x214.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/6-1-1-768x547.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/6-1-1-600x427.png 600w"
                              sizes="(max-width: 796px) 100vw, 796px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Chevrolet Malibu</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    120.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/racing-cars/"
                                      rel="tag"
                                    >
                                      Racing Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="409"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal408" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="798"
                              height="466"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/5-2-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/5-2-1.png 798w, https://tunatheme.com/wp-content/uploads/2025/08/5-2-1-300x175.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/5-2-1-768x448.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/5-2-1-600x350.png 600w"
                              sizes="(max-width: 798px) 100vw, 798px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Dodge Challenger</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    250.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/fancy-cars/"
                                      rel="tag"
                                    >
                                      Fancy Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="408"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal407" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="796"
                              height="502"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/4-2-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/4-2-1.png 796w, https://tunatheme.com/wp-content/uploads/2025/08/4-2-1-300x189.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/4-2-1-768x484.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/4-2-1-600x378.png 600w"
                              sizes="(max-width: 796px) 100vw, 796px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Nissan Leaf</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    180.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/luxuries-cars/"
                                      rel="tag"
                                    >
                                      Luxuries Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="407"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal406" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="798"
                              height="466"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/3-2-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/3-2-1.png 798w, https://tunatheme.com/wp-content/uploads/2025/08/3-2-1-300x175.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/3-2-1-768x448.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/3-2-1-600x350.png 600w"
                              sizes="(max-width: 798px) 100vw, 798px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Infiniti QX60</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    150.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/trip-cars/"
                                      rel="tag"
                                    >
                                      Trip Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="406"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal405" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="798"
                              height="466"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/2-2-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/2-2-1.png 798w, https://tunatheme.com/wp-content/uploads/2025/08/2-2-1-300x175.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/2-2-1-768x448.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/2-2-1-600x350.png 600w"
                              sizes="(max-width: 798px) 100vw, 798px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Porsche Panamera</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    120.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/racing-cars/"
                                      rel="tag"
                                    >
                                      Racing Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="405"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal392" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="798"
                              height="466"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/1-3-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/1-3-1.png 798w, https://tunatheme.com/wp-content/uploads/2025/08/1-3-1-300x175.png 300w, https://tunatheme.com/wp-content/uploads/2025/08/1-3-1-768x448.png 768w, https://tunatheme.com/wp-content/uploads/2025/08/1-3-1-600x350.png 600w"
                              sizes="(max-width: 798px) 100vw, 798px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Volvo XC90</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    70.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/luxuries-cars/"
                                      rel="tag"
                                    >
                                      Luxuries Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="392"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal391" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/14-2.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/14-2.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/14-2-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Ford Mustang</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    120.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/racing-cars/"
                                      rel="tag"
                                    >
                                      Racing Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="391"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal390" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/13-2.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/13-2.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/13-2-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Hyundai Elantra</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    90.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/trip-cars/"
                                      rel="tag"
                                    >
                                      Trip Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="390"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal389" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/12-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/12-1-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/12-1-1-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Toyota Supra</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    190.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/luxuries-cars/"
                                      rel="tag"
                                    >
                                      Luxuries Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="389"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal388" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/11-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/11-1-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/11-1-1-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Honda Civic</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    170.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/trip-cars/"
                                      rel="tag"
                                    >
                                      Trip Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="388"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal387" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/10-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/10-1-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/10-1-1-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Porsche 911</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    130.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/racing-cars/"
                                      rel="tag"
                                    >
                                      Racing Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="387"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal386" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/9-4.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/9-4.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/9-4-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Volvo S60</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    70.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/luxuries-cars/"
                                      rel="tag"
                                    >
                                      Luxuries Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="386"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal385" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/8-4.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/8-4.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/8-4-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Jaguar XE</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    180.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/racing-cars/"
                                      rel="tag"
                                    >
                                      Racing Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="385"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal384" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/7-5.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/7-5.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/7-5-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Lexus IS</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    150.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/trip-cars/"
                                      rel="tag"
                                    >
                                      Trip Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="384"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal383" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/6-4.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/6-4.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/6-4-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Audi A4</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    120.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/racing-cars/"
                                      rel="tag"
                                    >
                                      Racing Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="383"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal382" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/5-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/5-1-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/5-1-1-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Jaguar F-type</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    250.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/fancy-cars/"
                                      rel="tag"
                                    >
                                      Fancy Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="382"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal381" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/4-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/4-1-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/4-1-1-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Toyota Corolla</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    180.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/luxuries-cars/"
                                      rel="tag"
                                    >
                                      Luxuries Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="381"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal380" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/3-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/3-1-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/3-1-1-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Tesla Model S</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    150.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/trip-cars/"
                                      rel="tag"
                                    >
                                      Trip Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="380"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal379" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/2-1-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/2-1-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/2-1-1-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>BMW 4 Series</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    120.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/racing-cars/"
                                      rel="tag"
                                    >
                                      Racing Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="379"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}

        {/* MODAL AREA START (Quick View Modal) */}
        <div className="ltn__modal-area ltn__quick-view-modal-area">
          <div className="modal fade" id="quick_view_modal363" tabIndex="-1">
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
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        {/* Product Image */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-img">
                            <img
                              loading="lazy"
                              width="600"
                              height="500"
                              src="https://tunatheme.com/wp-content/uploads/2025/08/1-2-1.png"
                              className="attachment-full size-full wp-post-image"
                              alt=""
                              decoding="async"
                              srcset="https://tunatheme.com/wp-content/uploads/2025/08/1-2-1.png 600w, https://tunatheme.com/wp-content/uploads/2025/08/1-2-1-300x250.png 300w"
                              sizes="(max-width: 600px) 100vw, 600px"
                            />{" "}
                          </div>
                        </div>
                        {/* Product Info */}
                        <div className="col-lg-6 col-12">
                          <div className="modal-product-info">
                            {/* Ratings (static or dynamic) */}
                            <div className="product-ratting"></div>

                            {/* Product Title */}
                            <h3>Mercedes A-Class</h3>

                            {/* Product Price */}
                            <div className="product-price">
                              <span>
                                <span className="woocommerce-Price-amount amount">
                                  <bdi>
                                    <span className="woocommerce-Price-currencySymbol">
                                      &#36;
                                    </span>
                                    70.00
                                  </bdi>
                                </span>
                              </span>
                            </div>

                            {/* Categories */}
                            <div className="modal-product-meta ltn__product-details-menu-1">
                              <ul>
                                <li>
                                  <strong>Categories:</strong>
                                  <span>
                                    <a
                                      href="https://tunatheme.com/product-category/cars/"
                                      rel="tag"
                                    >
                                      Cars
                                    </a>{" "}
                                    <a
                                      href="https://tunatheme.com/product-category/cars/luxuries-cars/"
                                      rel="tag"
                                    >
                                      Luxuries Cars
                                    </a>
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="ltn__product-details-menu-2">
                              <form
                                method="post"
                                action="https://tunatheme.com/cart/"
                              >
                                <ul>
                                  <li>
                                    <div className="cart-plus-minus">
                                      <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="1"
                                        min="1"
                                        className="cart-plus-minus-box"
                                      />
                                    </div>
                                  </li>
                                  <li>
                                    <input
                                      type="hidden"
                                      name="add-to-cart"
                                      defaultValue="363"
                                    />
                                    <button
                                      type="submit"
                                      className="theme-btn-1 btn btn-effect-1"
                                    >
                                      <i className="fas fa-shopping-cart"></i>
                                      <span>ADD TO CART</span>
                                    </button>
                                  </li>
                                </ul>
                              </form>
                            </div>

                            <hr />

                            {/* Social Media */}
                            <div className="ltn__social-media">
                              <ul>
                                <li>Share:</li>

                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.facebook.com/"
                                  >
                                    <i className="fab fa-facebook-f"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.twitter.com/"
                                  >
                                    <i className="fab fa-twitter"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.instagram.com/"
                                  >
                                    <i className="fab fa-instagram"></i>
                                  </a>
                                </li>
                                <li>
                                  <a
                                    target="_blank"
                                    href="https://www.dribbble.com/"
                                  >
                                    <i className="fab fa-dribbble"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>{" "}
                          {/* /.modal-product-info */}
                        </div>{" "}
                        {/* /.col-lg-6 */}
                      </div>{" "}
                      {/* /.row */}
                    </div>{" "}
                    {/* /.modal-product-item */}
                  </div>{" "}
                  {/* /.ltn__quick-view-modal-inner */}
                </div>{" "}
                {/* /.modal-body */}
              </div>
            </div>
          </div>
        </div>
        {/* MODAL AREA END */}
      </div>
    </>
  );
}
