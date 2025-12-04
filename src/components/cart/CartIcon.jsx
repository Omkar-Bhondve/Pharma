import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../../redux/slices/cartSlice";
import { toast } from "react-toastify";

export default function Cart() {
  const dispatch = useDispatch();
  const {
    items: cartItems,
    totalAmount,
    totalQuantity,
  } = useSelector((state) => state.cart);

  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);
  }, []);

  const handleRemoveFromCart = (id) => {
    dispatch(removeFromCart(id));
    toast.success("Removed from cart");
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.info("Cart cleared");
  };

  return (
    <>
      <div className="body-wrapper">
        {/* SHOPPING CART AREA START */}
        <div className="liton__shoping-cart-area mt-40 mb-120">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="shoping-cart-inner">
                  {cartItems.length === 0 ? (
                    <div className="text-center py-5">
                      <h3>Your cart is empty</h3>
                      <p className="mb-4">Add items to get started</p>
                      <Link to="/shop" className="theme-btn-1 btn btn-effect-1">
                        Continue Shopping
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="shoping-cart-table table-responsive">
                        <table className="table">
                          <tbody>
                            {cartItems.map((item) => (
                              <tr key={item.id}>
                                <td className="cart-product-remove">
                                  <button
                                    onClick={() =>
                                      handleRemoveFromCart(item.id)
                                    }
                                    style={{
                                      border: "none",
                                      background: "none",
                                      cursor: "pointer",
                                      fontSize: "20px",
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
                                  ${item.price}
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
                                      name="qtybutton"
                                      className="cart-plus-minus-box"
                                      readOnly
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
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="shoping-cart-total mt-50">
                        <h4>Cart Totals</h4>
                        <table className="table">
                          <tbody>
                            <tr>
                              <td>Total Items</td>
                              <td>{totalQuantity}</td>
                            </tr>
                            <tr>
                              <td>
                                <strong>Order Total</strong>
                              </td>
                              <td>
                                <strong>${totalAmount.toFixed(2)}</strong>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                        <div className="btn-wrapper text-right">
                          <button
                            className="theme-btn-2 btn btn-effect-2 me-3"
                            onClick={handleClearCart}
                          >
                            Clear Cart
                          </button>
                          <Link
                            to="/checkout"
                            className="theme-btn-1 btn btn-effect-1"
                          >
                            Proceed to Checkout
                          </Link>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* SHOPPING CART AREA END */}
      </div>
    </>
  );
}
