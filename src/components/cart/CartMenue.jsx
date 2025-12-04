import React from "react";
import { Link } from "react-router-dom";

function CartMenue({
  cartMenuOpen,
  closeMenus,
  handleRemoveFromCart,
  cartItems,
  cartTotal,
}) {
  return (
    <>
      <div
        id="ltn__utilize-cart-menu"
        className={`ltn__utilize ltn__utilize-cart-menu ${
          cartMenuOpen ? "ltn__utilize-open" : ""
        }`}
      >
        <div className="ltn__utilize-menu-inner ltn__scrollbar">
          <div className="ltn__utilize-menu-head">
            <span className="ltn__utilize-menu-title">Cart</span>
            <button className="ltn__utilize-close" onClick={closeMenus}>
              ×
            </button>
          </div>
          <div className="mini-cart-product-area ltn__scrollbar">
            {cartItems && cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div key={item.id} className="mini-cart-item clearfix">
                  <div className="mini-cart-img">
                    <Link to={`/product-details/${item.id}`}>
                      <img src={item.image} alt={item.title} />
                    </Link>
                    <span
                      className="mini-cart-item-delete"
                      onClick={() => handleRemoveFromCart(item.id)}
                      style={{ cursor: "pointer" }}
                      title="Remove from cart"
                    >
                      <i className="icon-cancel"></i>
                    </span>
                  </div>
                  <div className="mini-cart-info">
                    <h6>
                      <Link to={`/product-details/${item.id}`}>
                        {item.title}
                      </Link>
                    </h6>
                    <span className="mini-cart-quantity">
                      {item.quantity} x ${item.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div
                style={{
                  padding: "40px 20px",
                  textAlign: "center",
                  color: "#999",
                }}
              >
                <i
                  className="icon-shopping-cart"
                  style={{
                    fontSize: "48px",
                    marginBottom: "15px",
                    opacity: 0.3,
                  }}
                ></i>
                <p style={{ margin: 0, fontSize: "16px" }}>
                  Your cart is empty
                </p>
                <Link
                  to="/shop"
                  style={{
                    display: "inline-block",
                    marginTop: "15px",
                    color: "#4f46e5",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                  onClick={closeMenus}
                >
                  Continue Shopping
                </Link>
              </div>
            )}
          </div>
          {cartItems && cartItems.length > 0 && (
            <div className="mini-cart-footer">
              <div className="mini-cart-sub-total">
                <h5>
                  Subtotal: <span>${cartTotal.toFixed(2)}</span>
                </h5>
              </div>
              <div className="btn-wrapper">
                <Link
                  to="/cart"
                  className="theme-btn-1 btn btn-effect-1"
                  onClick={closeMenus}
                >
                  View Cart
                </Link>
                <Link
                  to="/checkout"
                  className="theme-btn-2 btn btn-effect-2"
                  onClick={closeMenus}
                >
                  Checkout
                </Link>
              </div>
              <p>Free Shipping on All Orders Over $100!</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default CartMenue;
