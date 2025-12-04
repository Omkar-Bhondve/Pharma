import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { toast } from "react-toastify";
import { products } from "../data/products";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    // Find the product by ID
    const foundProduct = products.find((p) => p.id === parseInt(id));
    setProduct(foundProduct);

    // Get related products (same category, different product)
    if (foundProduct) {
      const related = products
        .filter(
          (p) =>
            p.id !== foundProduct.id &&
            p.categories.some((cat) => foundProduct.categories.includes(cat))
        )
        .slice(0, 4);
      setRelatedProducts(related);
    }

    // Scroll to top
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="product-loading">
        <div className="loading-spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleQuantityChange = (type) => {
    if (type === "increment") {
      setQuantity((prev) => prev + 1);
    } else if (type === "decrement" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        images: product.images,
        quantity: quantity,
      })
    );
    toast.success(`${quantity} x ${product.title} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={`full-${i}`} className="fas fa-star"></i>);
    }
    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt"></i>);
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star"></i>);
    }
    return stars;
  };

  return (
    <div className="product-details-page">
      {/* Breadcrumb */}
      <div className="breadcrumb-section">
        <div className="container">
          <nav className="breadcrumb-nav">
            <Link to="/">Home</Link>
            <span className="separator">/</span>
            <Link to="/shop">Shop</Link>
            <span className="separator">/</span>
            <span className="current">{product.title}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="product-main-section">
        <div className="container">
          <div className="product-grid">
            {/* Image Gallery */}
            <div className="product-gallery">
              <div className="main-image-container">
                {product.badge && (
                  <span
                    className={`product-badge ${product.badge.toLowerCase()}`}
                  >
                    {product.badge}
                  </span>
                )}
                <img
                  src={product.images[selectedImage]}
                  alt={product.title}
                  className="main-product-image"
                />
              </div>

              {product.images.length > 1 && (
                <div className="thumbnail-gallery">
                  {product.images.map((img, index) => (
                    <div
                      key={index}
                      className={`thumbnail ${selectedImage === index ? "active" : ""}`}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img src={img} alt={`${product.title} ${index + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="product-info">
              <h1 className="product-title">{product.title}</h1>

              <div className="product-meta">
                <div className="rating-section">
                  <div className="stars">{renderStars(product.rating)}</div>
                  <span className="rating-text">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
                <div className="sku">
                  SKU: <span>{product.sku}</span>
                </div>
              </div>

              <div className="price-section">
                <div className="current-price">${product.price.toFixed(2)}</div>
                {product.originalPrice > product.price && (
                  <>
                    <div className="original-price">
                      ${product.originalPrice.toFixed(2)}
                    </div>
                    <div className="discount-badge">Save {discount}%</div>
                  </>
                )}
              </div>

              <div className="product-description-short">
                <p>{product.description}</p>
              </div>

              <div className="categories-section">
                <span className="label">Categories:</span>
                <div className="category-tags">
                  {product.categories.map((cat, index) => (
                    <span key={index} className="category-tag">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="quantity-cart-section">
                <div className="quantity-selector">
                  <button
                    className="qty-btn"
                    onClick={() => handleQuantityChange("decrement")}
                  >
                    <i className="fas fa-minus"></i>
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    readOnly
                    className="qty-input"
                  />
                  <button
                    className="qty-btn"
                    onClick={() => handleQuantityChange("increment")}
                  >
                    <i className="fas fa-plus"></i>
                  </button>
                </div>

                <button className="add-to-cart-btn" onClick={handleAddToCart}>
                  <i className="fas fa-shopping-cart"></i>
                  Add to Cart
                </button>

                <button className="wishlist-btn">
                  <i className="far fa-heart"></i>
                </button>
              </div>

              <div className="product-features">
                <div className="feature-item">
                  <i className="fas fa-shipping-fast"></i>
                  <div>
                    <strong>Free Shipping</strong>
                    <span>On orders over $50</span>
                  </div>
                </div>
                <div className="feature-item">
                  <i className="fas fa-undo"></i>
                  <div>
                    <strong>Easy Returns</strong>
                    <span>30-day return policy</span>
                  </div>
                </div>
                <div className="feature-item">
                  <i className="fas fa-shield-alt"></i>
                  <div>
                    <strong>Secure Payment</strong>
                    <span>100% secure checkout</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="product-tabs-section">
        <div className="container">
          <div className="tabs-header">
            <button
              className={`tab-btn ${activeTab === "description" ? "active" : ""}`}
              onClick={() => setActiveTab("description")}
            >
              Description
            </button>
            <button
              className={`tab-btn ${activeTab === "reviews" ? "active" : ""}`}
              onClick={() => setActiveTab("reviews")}
            >
              Reviews ({product.reviewCount})
            </button>
            <button
              className={`tab-btn ${activeTab === "info" ? "active" : ""}`}
              onClick={() => setActiveTab("info")}
            >
              Additional Info
            </button>
          </div>

          <div className="tabs-content">
            {activeTab === "description" && (
              <div className="tab-panel description-panel">
                <h3>Product Description</h3>
                <p>{product.description}</p>
                <div className="description-features">
                  <h4>Key Features:</h4>
                  <ul>
                    <li>Premium quality materials</li>
                    <li>Tested and certified</li>
                    <li>Long-lasting durability</li>
                    <li>Easy to use</li>
                    <li>Suitable for daily use</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="tab-panel reviews-panel">
                <div className="reviews-summary">
                  <div className="rating-overview">
                    <div className="rating-score">{product.rating}</div>
                    <div className="rating-stars">
                      {renderStars(product.rating)}
                    </div>
                    <div className="rating-count">
                      Based on {product.reviewCount} reviews
                    </div>
                  </div>
                </div>

                {product.reviews && product.reviews.length > 0 ? (
                  <div className="reviews-list">
                    {product.reviews.map((review) => (
                      <div key={review.id} className="review-item">
                        <div className="review-header">
                          <img
                            src={review.img}
                            alt={review.user}
                            className="reviewer-img"
                          />
                          <div className="reviewer-info">
                            <h4>{review.user}</h4>
                            <div className="review-meta">
                              <div className="review-stars">
                                {renderStars(review.rating)}
                              </div>
                              <span className="review-date">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <p className="review-comment">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-reviews">
                    <i className="far fa-comment-dots"></i>
                    <p>No reviews yet. Be the first to review this product!</p>
                  </div>
                )}

                <div className="write-review-section">
                  <h3>Write a Review</h3>
                  <button className="write-review-btn">
                    <i className="fas fa-pen"></i>
                    Write Your Review
                  </button>
                </div>
              </div>
            )}

            {activeTab === "info" && (
              <div className="tab-panel info-panel">
                <h3>Additional Information</h3>
                <table className="info-table">
                  <tbody>
                    <tr>
                      <td className="info-label">SKU</td>
                      <td>{product.sku}</td>
                    </tr>
                    <tr>
                      <td className="info-label">Categories</td>
                      <td>{product.categories.join(", ")}</td>
                    </tr>
                    <tr>
                      <td className="info-label">Availability</td>
                      <td>
                        <span className="in-stock">In Stock</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="info-label">Shipping</td>
                      <td>Free shipping on orders over $50</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="related-products-section">
          <div className="container">
            <h2 className="section-title">Related Products</h2>
            <div className="related-products-grid">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  to={`/product-details/${relatedProduct.id}`}
                  key={relatedProduct.id}
                  className="related-product-card"
                >
                  {relatedProduct.badge && (
                    <span
                      className={`product-badge ${relatedProduct.badge.toLowerCase()}`}
                    >
                      {relatedProduct.badge}
                    </span>
                  )}
                  <div className="related-product-image">
                    <img
                      src={relatedProduct.images[0]}
                      alt={relatedProduct.title}
                    />
                  </div>
                  <div className="related-product-info">
                    <h3>{relatedProduct.title}</h3>
                    <div className="related-product-rating">
                      {renderStars(relatedProduct.rating)}
                      <span>({relatedProduct.reviewCount})</span>
                    </div>
                    <div className="related-product-price">
                      <span className="price">
                        ${relatedProduct.price.toFixed(2)}
                      </span>
                      {relatedProduct.originalPrice > relatedProduct.price && (
                        <span className="original">
                          ${relatedProduct.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetails;
