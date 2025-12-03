import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const productData = {
  id: 1,
  title: "Premium Hand Sanitizer (500ml)",
  price: 49.0,
  originalPrice: 65.0,
  rating: 4.5,
  reviewCount: 95,
  sku: "12345",
  categories: ["Health", "Sanitizer", "Safety"],
  description:
    "Keep yourself and your family safe with our premium hand sanitizer. Formulated with 70% alcohol to effectively kill 99.9% of germs and bacteria. Enriched with Aloe Vera and Vitamin E to keep your hands soft and moisturized even after frequent use.",
  images: [
    "/img/product/1.png",
    "/img/product/2.png",
    "/img/product/3.png",
    "/img/product/4.png",
    "/img/product/5.png",
  ],
  reviews: [
    {
      id: 1,
      user: "Adam Smit",
      rating: 5,
      date: "September 3, 2020",
      comment:
        "Excellent product! Doesn't dry out my hands like other sanitizers.",
      img: "/img/testimonial/1.jpg",
    },
    {
      id: 2,
      user: "Sarah Jones",
      rating: 4,
      date: "September 5, 2020",
      comment: "Good value for money. Fast delivery.",
      img: "/img/testimonial/2.jpg",
    },
  ],
};

const relatedProducts = [
  {
    id: 101,
    title: "Digital Stethoscope",
    price: 149.0,
    oldPrice: 162.0,
    img: "/img/product/7.png",
    badge: "New",
  },
  {
    id: 102,
    title: "Thermometer Gun",
    price: 62.0,
    oldPrice: 85.0,
    img: "/img/product/8.png",
    badge: "Sale",
  },
  {
    id: 103,
    title: "Cosmetic Containers",
    price: 75.0,
    oldPrice: 92.0,
    img: "/img/product/9.png",
    badge: "Hot",
  },
  {
    id: 104,
    title: "Blue Hand Gloves",
    price: 15.0,
    oldPrice: 20.0,
    img: "/img/product/5.png",
    badge: "",
  },
];

export default function ProductDetails() {
  const [selectedImage, setSelectedImage] = useState(productData.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);
    window.scrollTo(0, 0);
  }, []);

  const handleQuantityChange = (amount) => {
    const newQty = quantity + amount;
    if (newQty >= 1) {
      setQuantity(newQty);
    }
  };

  const handleAddToCart = () => {
    alert(`Added ${quantity} x ${productData.title} to cart!`);
  };

  const handleBuyNow = () => {
    alert(`Proceeding to checkout with ${quantity} x ${productData.title}`);
  };

  return (
    <div className="body-wrapper">
      <div className="ltn__shop-details-area mt-50 pb-85">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-md-12">
              <div className="ltn__shop-details-inner mb-60">
                <div className="row">
                  {/* Image Gallery */}
                  <div className="col-md-6">
                    <div className="ltn__shop-details-img-gallery">
                      <div className="ltn__shop-details-large-img mb-20">
                        <div className="single-large-img">
                          <img
                            src={selectedImage}
                            alt="Product"
                            style={{
                              borderRadius: "10px",
                              border: "1px solid #eee",
                            }}
                          />
                        </div>
                      </div>
                      <div
                        className="ltn__shop-details-small-img d-flex"
                        style={{
                          gap: "10px",
                          overflowX: "auto",
                          paddingBottom: "10px",
                        }}
                      >
                        {productData.images.map((img, index) => (
                          <div
                            key={index}
                            className="single-small-img"
                            onClick={() => setSelectedImage(img)}
                            style={{
                              cursor: "pointer",
                              border:
                                selectedImage === img
                                  ? "2px solid #ff5a3c"
                                  : "1px solid #eee",
                              borderRadius: "5px",
                              minWidth: "80px",
                            }}
                          >
                            <img
                              src={img}
                              alt={`Thumbnail ${index + 1}`}
                              style={{ width: "100%", borderRadius: "3px" }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="col-md-6">
                    <div className="modal-product-info shop-details-info pl-0">
                      <div className="product-ratting">
                        <ul>
                          {[...Array(5)].map((_, i) => (
                            <li key={i}>
                              <i
                                className={
                                  i < Math.floor(productData.rating)
                                    ? "fas fa-star"
                                    : i < productData.rating
                                      ? "fas fa-star-half-alt"
                                      : "far fa-star"
                                }
                              ></i>
                            </li>
                          ))}
                          <li className="review-total">
                            {" "}
                            ({productData.reviewCount} Reviews)
                          </li>
                        </ul>
                      </div>
                      <h3>{productData.title}</h3>
                      <div className="product-price">
                        <span>${productData.price.toFixed(2)}</span>
                        <del>${productData.originalPrice.toFixed(2)}</del>
                      </div>
                      <div className="modal-product-meta ltn__product-details-menu-1">
                        <ul>
                          <li>
                            <strong>Categories:</strong>
                            <span>
                              {productData.categories.map((cat, i) => (
                                <Link key={i} to="#">
                                  {cat}
                                  {i < productData.categories.length - 1
                                    ? ", "
                                    : ""}
                                </Link>
                              ))}
                            </span>
                          </li>
                        </ul>
                      </div>

                      <div className="ltn__product-details-menu-2">
                        <ul>
                          <li>
                            <div className="cart-plus-minus">
                              <div
                                className="dec qtybutton"
                                onClick={() => handleQuantityChange(-1)}
                              >
                                -
                              </div>
                              <input
                                type="text"
                                value={quantity}
                                name="qtybutton"
                                className="cart-plus-minus-box"
                                readOnly
                              />
                              <div
                                className="inc qtybutton "
                                onClick={() => handleQuantityChange(1)}
                              >
                                +
                              </div>
                            </div>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="theme-btn-1 btn btn-effect-1"
                              title="Add to Cart"
                              onClick={handleAddToCart}
                            >
                              <i className="fas fa-shopping-cart"></i>
                              <span>ADD TO CART</span>
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="theme-btn-2 btn btn-effect-2"
                              title="Buy Now"
                              onClick={handleBuyNow}
                            >
                              <i className="fas fa-money-bill"></i>
                              <span>BUY NOW</span>
                            </Link>
                          </li>
                        </ul>
                      </div>

                      <div className="ltn__product-details-menu-3"></div>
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
                        </ul>
                      </div>
                      <hr />
                      <div className="ltn__safe-checkout">
                        <h5>Guaranteed Safe Checkout</h5>
                        <img
                          src="/img/icons/payment-2.png"
                          alt="Payment Image"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabs: Description & Reviews */}
              <div className="ltn__shop-details-tab-inner ltn__shop-details-tab-inner-2">
                <div className="ltn__shop-details-tab-menu">
                  <div className="nav">
                    <button
                      className={`nav-link ${activeTab === "description" ? "active show" : ""}`}
                      onClick={() => setActiveTab("description")}
                      style={{
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        fontSize: "18px",
                        fontWeight: "600",
                        marginRight: "20px",
                        color:
                          activeTab === "description" ? "#ff5a3c" : "#071c1f",
                      }}
                    >
                      Description
                    </button>
                    <button
                      className={`nav-link ${activeTab === "reviews" ? "active show" : ""}`}
                      onClick={() => setActiveTab("reviews")}
                      style={{
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        fontSize: "18px",
                        fontWeight: "600",
                        color: activeTab === "reviews" ? "#ff5a3c" : "#071c1f",
                      }}
                    >
                      Reviews
                    </button>
                  </div>
                </div>
                <div className="tab-content">
                  {activeTab === "description" && (
                    <div className="tab-pane fade active show">
                      <div className="ltn__shop-details-tab-content-inner">
                        <h4 className="title-2">Product Description</h4>
                        <p>{productData.description}</p>
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipisicing
                          elit, sed do eiusmod tempor incididunt ut labore et
                          dolore magna aliqua. Ut enim ad minim veniam, quis
                          nostrud exercitation ullamco laboris nisi ut aliquip
                          ex ea commodo consequat.
                        </p>
                      </div>
                    </div>
                  )}
                  {activeTab === "reviews" && (
                    <div className="tab-pane fade active show">
                      <div className="ltn__shop-details-tab-content-inner">
                        <h4 className="title-2">Customer Reviews</h4>
                        <div className="product-ratting">
                          <ul>
                            <li>
                              <i className="fas fa-star"></i>
                            </li>
                            <li>
                              <i className="fas fa-star"></i>
                            </li>
                            <li>
                              <i className="fas fa-star"></i>
                            </li>
                            <li>
                              <i className="fas fa-star"></i>
                            </li>
                            <li>
                              <i className="fas fa-star-half-alt"></i>
                            </li>
                            <li className="review-total">
                              {" "}
                              ( {productData.reviewCount} Reviews )
                            </li>
                          </ul>
                        </div>
                        <hr />
                        <div className="ltn__comment-area mb-30">
                          <div className="ltn__comment-inner">
                            <ul>
                              {productData.reviews.map((review) => (
                                <li key={review.id}>
                                  <div className="ltn__comment-item clearfix">
                                    <div className="ltn__commenter-img">
                                      <img src={review.img} alt="Image" />
                                    </div>
                                    <div className="ltn__commenter-comment">
                                      <h6>
                                        <Link to="#">{review.user}</Link>
                                      </h6>
                                      <div className="product-ratting">
                                        <ul>
                                          {[...Array(5)].map((_, i) => (
                                            <li key={i}>
                                              <i
                                                className={
                                                  i < review.rating
                                                    ? "fas fa-star"
                                                    : "far fa-star"
                                                }
                                              ></i>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                      <p>{review.comment}</p>
                                      <span className="ltn__comment-reply-btn">
                                        {review.date}
                                      </span>
                                    </div>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <aside className="sidebar ltn__shop-sidebar ltn__right-sidebar">
                <div className="widget ltn__top-rated-product-widget">
                  <h4 className="ltn__widget-title ltn__widget-title-border">
                    Top Rated Product
                  </h4>
                  <ul>
                    {relatedProducts.slice(0, 3).map((prod) => (
                      <li key={prod.id}>
                        <div className="top-rated-product-item clearfix">
                          <div className="top-rated-product-img">
                            <Link to="/product-details">
                              <img src={prod.img} alt="#" />
                            </Link>
                          </div>
                          <div className="top-rated-product-info">
                            <div className="product-ratting">
                              <ul>
                                <li>
                                  <i className="fas fa-star"></i>
                                </li>
                                <li>
                                  <i className="fas fa-star"></i>
                                </li>
                                <li>
                                  <i className="fas fa-star"></i>
                                </li>
                                <li>
                                  <i className="fas fa-star"></i>
                                </li>
                                <li>
                                  <i className="fas fa-star"></i>
                                </li>
                              </ul>
                            </div>
                            <h6>
                              <Link to="/product-details">{prod.title}</Link>
                            </h6>
                            <div className="product-price">
                              <span>${prod.price.toFixed(2)}</span>
                              <del>${prod.oldPrice.toFixed(2)}</del>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="widget ltn__banner-widget">
                  <Link to="/shop">
                    <img src="/img/banner/2.jpg" alt="#" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="ltn__product-slider-area ltn__product-gutter pb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-area ltn__section-title-2">
                <h4 className="title-2">
                  Related Products<span>.</span>
                </h4>
              </div>
            </div>
          </div>
          <div className="row">
            {relatedProducts.map((prod) => (
              <div className="col-lg-3 col-md-4 col-sm-6 col-12" key={prod.id}>
                <div className="ltn__product-item ltn__product-item-3 text-center">
                  <div className="product-img">
                    <Link to="/product-details">
                      <img src={prod.img} alt="#" />
                    </Link>
                    {prod.badge && (
                      <div className="product-badge">
                        <ul>
                          <li className="sale-badge">{prod.badge}</li>
                        </ul>
                      </div>
                    )}
                    <div className="product-hover-action">
                      <ul>
                        <li>
                          <Link to="#" title="Quick View">
                            <i className="far fa-eye"></i>
                          </Link>
                        </li>
                        <li>
                          <Link to="#" title="Add to Cart">
                            <i className="fas fa-shopping-cart"></i>
                          </Link>
                        </li>
                        <li>
                          <Link to="#" title="Wishlist">
                            <i className="far fa-heart"></i>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="product-info">
                    <h2 className="product-title">
                      <Link to="/product-details">{prod.title}</Link>
                    </h2>
                    <div className="product-price">
                      <span>${prod.price.toFixed(2)}</span>
                      <del>${prod.oldPrice.toFixed(2)}</del>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
