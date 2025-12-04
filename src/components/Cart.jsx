import React from "react";
import { Link } from "react-router-dom";

function CartIcon({ cartItemsCount, toggleCartMenu }) {
  return (
    <>
      <div className="mini-cart-icon mini-cart-icon-2">
        <Link
          to="#ltn__utilize-cart-menu"
          onClick={(e) => {
            e.preventDefault();
            toggleCartMenu();
          }}
          className=""
        >
          <span className="mini-cart-icon">
            <i className="icon-shopping-cart"></i>
            <sup>{cartItemsCount}</sup>
          </span>
        </Link>
      </div>
    </>
  );
}

export default CartIcon;
