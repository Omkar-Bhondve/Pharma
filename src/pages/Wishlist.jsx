import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromWishlist,
  clearWishlist,
} from "../redux/slices/wishlistSlice";
import { addToCart } from "../redux/slices/cartSlice";
import { toast } from "react-toastify";

export default function Wishlist() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);
  }, []);

  const handleRemoveFromWishlist = (id) => {
    dispatch(removeFromWishlist(id));
    toast.success("Removed from wishlist");
  };

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success("Added to cart");
  };

  const handleClearWishlist = () => {
    dispatch(clearWishlist());
    toast.info("Wishlist cleared");
  };

  return (
    <>
      <div className="body-wrapper">
        {/* WISHLIST AREA START */}
        <div className="liton__wishlist-area mt-40 mb-120">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="shoping-cart-inner">
                  <div className="shoping-cart-table table-responsive">
                    {wishlistItems.length === 0 ? (
                      <div className="text-center py-5">
                        <h3>Your wishlist is empty</h3>
                        <p className="mb-4">
                          Add items you love to your wishlist
                        </p>
                        <Link
                          to="/shop"
                          className="theme-btn-1 btn btn-effect-1"
                        >
                          Continue Shopping
                        </Link>
                      </div>
                    ) : (
                      <>
                        <table className="table">
                          <tbody>
                            {wishlistItems.map((item) => (
                              <tr key={item.id}>
                                <td className="cart-product-remove">
                                  <button
                                    onClick={() =>
                                      handleRemoveFromWishlist(item.id)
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
                                <td className="cart-product-stock">In Stock</td>
                                <td className="cart-product-add-cart">
                                  <button
                                    className="theme-btn-1 btn btn-effect-1"
                                    onClick={() => handleAddToCart(item)}
                                  >
                                    Add to Cart
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div className="shoping-cart-total mt-50">
                          <h4>Cart Totals</h4>
                          <table className="table">
                            <tbody>
                              <tr>
                                <td>Total Products</td>
                                <td>{wishlistItems.length}</td>
                              </tr>
                            </tbody>
                          </table>
                          <div className="btn-wrapper text-right">
                            <button
                              className="theme-btn-2 btn btn-effect-2"
                              onClick={handleClearWishlist}
                            >
                              Clear Wishlist
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* WISHLIST AREA END */}
      </div>
    </>
  );
}
