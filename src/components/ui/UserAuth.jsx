import React from "react";
import { Link } from "react-router-dom";

function UserAuth({ handleLogout, profile, token }) {
  return (
    <>
      <div className="ltn__drop-menu user-menu">
        <ul>
          <li>
            <Link to="#">
              <i className="icon-user"></i>
            </Link>
            <ul>
              {token ? (
                <>
                  <li>
                    <Link to="/account">
                      Hi, {profile?.full_name || "User"}
                    </Link>
                  </li>
                  <hr className="my-2" />
                  <li>
                    <Link to="/account">My Account</Link>
                  </li>
                  <li>
                    <Link to="/wishlist">My Orders</Link>
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      style={{
                        background: "none",
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                        color: "inherit",
                        font: "inherit",
                        textAlign: "left",
                        width: "100%",
                      }}
                    >
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/login">Hi there, Login</Link>
                  </li>
                  <hr className="my-2" />
                  <li>
                    <Link to="/login">Login</Link>
                  </li>
                  <li>
                    <Link to="/register">Register</Link>
                  </li>
                </>
              )}
            </ul>
          </li>
        </ul>
      </div>
    </>
  );
}

export default UserAuth;
