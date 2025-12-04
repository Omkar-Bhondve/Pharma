import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../redux/slices/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartTotal = useSelector((state) => state.cart.totalAmount);

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div className="liton__shoping-cart-area mt-30 mb-120">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="shoping-cart-inner">
              <div className="shoping-cart-table table-responsive">
                <table className="table">
                 
                  <tbody>
                    {cartItems && cartItems.length > 0 ? (
                      cartItems.map((item) => (
                        <tr key={item.id}>
                          <td className="cart-product-remove">
                            <button
                              onClick={() => handleRemove(item.id)}
                              style={{
                                border: "none",
                                background: "none",
                                cursor: "pointer",
                                fontSize: "20px",
                                color: "#999",
                              }}
                            >
                              ×
                            </button>
                          </td>
                          <td className="cart-product-image">
                            <Link to={`/product-details/${item.id}`}>
                              <img src={item.image} alt={item.title} />
                            </Link>
                          </td>
                          <td className="cart-product-info">
                            <h4>
                              <Link to={`/product-details/${item.id}`}>
                                {item.title}
                              </Link>
                            </h4>
                          </td>
                          <td className="cart-product-price">
                            ${item.price.toFixed(2)}
                          </td>
                          <td className="cart-product-quantity">
                            <div className="cart-plus-minus">
                              <button
                                className="dec qtybutton"
                                onClick={() =>
                                  handleQuantityChange(
                                    item.id,
                                    item.quantity - 1
                                  )
                                }
                              >
                                -
                              </button>
                              <input
                                type="text"
                                value={item.quantity}
                                readOnly
                                name="qtybutton"
                                className="cart-plus-minus-box"
                              />
                              <button
                                className="inc qtybutton"
                                onClick={() =>
                                  handleQuantityChange(
                                    item.id,
                                    item.quantity + 1
                                  )
                                }
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="cart-product-subtotal">
                            ${item.totalPrice.toFixed(2)}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="6"
                          style={{ textAlign: "center", padding: "40px" }}
                        >
                          <i
                            className="icon-shopping-cart"
                            style={{
                              fontSize: "64px",
                              color: "#ddd",
                              marginBottom: "20px",
                            }}
                          ></i>
                          <h3>Your cart is empty</h3>
                          <Link
                            to="/shop"
                            className="theme-btn-1 btn btn-effect-1"
                          >
                            Continue Shopping
                          </Link>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              {cartItems && cartItems.length > 0 && (
                <div className="shoping-cart-total mt-50">
                  <h4>Cart Totals</h4>
                  <table className="table">
                    <tbody>
                      <tr>
                        <td>Subtotal</td>
                        <td>${cartTotal.toFixed(2)}</td>
                      </tr>
                      <tr>
                        <td>Shipping</td>
                        <td>
                          {cartTotal > 100 ? (
                            <span style={{ color: "#10b981", fontWeight: 600 }}>
                              Free Shipping
                            </span>
                          ) : (
                            "$10.00"
                          )}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Order Total</strong>
                        </td>
                        <td>
                          <strong>
                            $
                            {(cartTotal + (cartTotal > 100 ? 0 : 10)).toFixed(
                              2
                            )}
                          </strong>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="btn-wrapper text-right text-end">
                    <Link
                      to="/checkout"
                      className="theme-btn-1 btn btn-effect-1"
                    >
                      Proceed to checkout
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
