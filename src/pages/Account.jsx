import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserProfile } from "../redux/slices/accountSlice";
import { logout } from "../redux/slices/authSlice";
import { toast } from "react-toastify";
import {
  MdDashboard,
  MdPerson,
  MdShoppingBag,
  MdLocationOn,
  MdLock,
  MdLogout,
  MdPhone,
  MdEmail,
  MdFavorite,
  MdCheckCircle,
  MdShoppingCart,
  MdHome,
  MdEdit,
  MdDelete,
  MdAdd,
  MdSave,
  MdSecurity,
  MdCheck,
  MdClose,
  MdWavingHand,
} from "react-icons/md";
import "./Account.css";

export default function Account() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  // Get auth token from auth slice
  const { token, refreshToken } = useSelector((state) => state.auth);

  // Get user profile from account slice
  const { profile, loading, error } = useSelector((state) => state.account);

  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);

    // Check if user has any valid token (access or refresh) in Redux OR localStorage
    const hasAccessToken = token || localStorage.getItem("token");
    const hasRefreshToken =
      refreshToken || localStorage.getItem("refreshToken");

    if (!hasAccessToken && !hasRefreshToken) {
      // No tokens at all - redirect to login
      toast.error("Please login to access your account");
      navigate("/login");
      return;
    }

    // Fetch user profile - will auto-refresh if access token expired
    if (!profile && !loading) {
      dispatch(fetchUserProfile());
    }
  }, [dispatch, navigate, profile, loading]);

  // Show error toast if there's an error
  useEffect(() => {
    if (error) {
      toast.error(error);

      // If session expired, redirect to login
      if (
        error.includes("Session expired") ||
        error.includes("Authentication required")
      ) {
        dispatch(logout());
        navigate("/login");
      }
    }
  }, [error, dispatch, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/login");
  };

  // Show loading state
  if (loading && !profile) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="loader-wrapper">
            <div className="spinner-ring"></div>
            <div className="spinner-ring spinner-ring-2"></div>
            <div className="spinner-core"></div>
          </div>
          <h3 className="loading-text">Loading your account</h3>
          <div className="loading-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
          <p className="loading-subtext">
            Please wait while we fetch your details
          </p>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: "dashboard", icon: MdDashboard, label: "Dashboard" },
    { id: "profile", icon: MdPerson, label: "My Profile" },
    { id: "orders", icon: MdShoppingBag, label: "My Orders" },
    { id: "addresses", icon: MdLocationOn, label: "Addresses" },
    { id: "security", icon: MdLock, label: "Security" },
  ];

  return (
    <div className="page-container">
      <div className="container">
        {/* Header Section */}
        <div className="header">
          <div className="header-content">
            <div className="user-welcome">
              <div className="avatar">
                <span className="avatar-text">
                  {profile?.full_name?.charAt(0) || "U"}
                </span>
              </div>
              <div>
                <h1 className="welcome-title">
                  Welcome back, {profile?.full_name || "User"}!{" "}
                  <MdWavingHand style={{ color: "#10b981" }} />
                </h1>
                <div className="user-meta">
                  <span className="meta-item">
                    <MdPhone /> {profile?.phone}
                  </span>
                  {profile?.email && (
                    <span className="meta-item">
                      <MdEmail /> {profile?.email}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              <MdLogout /> Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Sidebar */}
          <div className="sidebar">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? "active" : ""}`}
                onClick={() => setActiveTab(item.id)}
              >
                <span className="nav-icon">
                  <item.icon />
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="content-area">
            {/* Dashboard Tab */}
            {activeTab === "dashboard" && (
              <div className="tab-content">
                <h2 className="tab-title">
                  <MdDashboard /> Dashboard Overview
                </h2>

                <div className="stats-grid">
                  <div className="stat-card stat-card1">
                    <div className="stat-icon">
                      <MdShoppingBag />
                    </div>
                    <div>
                      <h3 className="stat-number">0</h3>
                      <p className="stat-label">Total Orders</p>
                    </div>
                  </div>

                  <div className="stat-card stat-card2">
                    <div className="stat-icon">
                      <MdFavorite />
                    </div>
                    <div>
                      <h3 className="stat-number">0</h3>
                      <p className="stat-label">Wishlist</p>
                    </div>
                  </div>

                  <div className="stat-card stat-card3">
                    <div className="stat-icon">
                      <MdLocationOn />
                    </div>
                    <div>
                      <h3 className="stat-number">1</h3>
                      <p className="stat-label">Addresses</p>
                    </div>
                  </div>

                  <div className="stat-card stat-card4">
                    <div className="stat-icon">
                      <MdCheckCircle />
                    </div>
                    <div>
                      <h3 className="stat-number">
                        {profile?.is_active ? "Active" : "Inactive"}
                      </h3>
                      <p className="stat-label">Status</p>
                    </div>
                  </div>
                </div>

                <div className="info-card">
                  <h3 className="info-card-title">
                    <MdPerson /> Account Information
                  </h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <label className="info-label">Full Name</label>
                      <p className="info-value">
                        {profile?.full_name || "N/A"}
                      </p>
                    </div>
                    <div className="info-item">
                      <label className="info-label">Phone Number</label>
                      <p className="info-value">{profile?.phone || "N/A"}</p>
                    </div>
                    <div className="info-item">
                      <label className="info-label">Email Address</label>
                      <p className="info-value">
                        {profile?.email || "Not provided"}
                      </p>
                    </div>
                    <div className="info-item">
                      <label className="info-label">User Type</label>
                      <p className="info-badge">
                        {profile?.user_type || "N/A"}
                      </p>
                    </div>
                    <div className="info-item">
                      <label className="info-label">Phone Verified</label>
                      <p
                        className={
                          profile?.phone_verified ? "verified" : "not-verified"
                        }
                      >
                        {profile?.phone_verified ? (
                          <>
                            <MdCheck /> Verified
                          </>
                        ) : (
                          <>
                            <MdClose /> Not Verified
                          </>
                        )}
                      </p>
                    </div>
                    <div className="info-item">
                      <label className="info-label">Email Verified</label>
                      <p
                        className={
                          profile?.email_verified ? "verified" : "not-verified"
                        }
                      >
                        {profile?.email_verified ? (
                          <>
                            <MdCheck /> Verified
                          </>
                        ) : (
                          <>
                            <MdClose /> Not Verified
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="tab-content">
                <h2 className="tab-title">
                  <MdPerson /> My Profile
                </h2>

                <div className="form-card">
                  <form className="form">
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input
                          type="text"
                          defaultValue={profile?.full_name || ""}
                          placeholder="Enter your full name"
                          className="input"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input
                          type="text"
                          defaultValue={profile?.phone || ""}
                          disabled
                          className="input input-disabled"
                        />
                        <small className="form-hint">
                          Phone number cannot be changed
                        </small>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                          type="email"
                          defaultValue={profile?.email || ""}
                          placeholder="Enter your email"
                          className="input"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">User Type</label>
                        <input
                          type="text"
                          defaultValue={profile?.user_type || ""}
                          disabled
                          className="input input-disabled"
                        />
                      </div>
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="btn-primary">
                        <MdSave /> Save Changes
                      </button>
                      <button type="button" className="btn-secondary">
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div className="tab-content">
                <h2 className="tab-title">
                  <MdShoppingBag /> My Orders
                </h2>

                <div className="empty-state">
                  <div className="empty-icon">
                    <MdShoppingCart />
                  </div>
                  <h3 className="empty-title">No Orders Yet</h3>
                  <p className="empty-text">
                    You haven't placed any orders yet. Start shopping to see
                    your orders here!
                  </p>
                  <Link to="/shop" className="btn-primary">
                    <MdShoppingBag /> Start Shopping
                  </Link>
                </div>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <div className="tab-content">
                <h2 className="tab-title">
                  <MdLocationOn /> Saved Addresses
                </h2>

                <div className="addresses-grid">
                  <div className="address-card">
                    <div className="address-header">
                      <h3 className="address-title">
                        <MdHome /> Home
                      </h3>
                      <div className="address-actions">
                        <button className="icon-btn">
                          <MdEdit />
                        </button>
                        <button className="icon-btn">
                          <MdDelete />
                        </button>
                      </div>
                    </div>
                    <div className="address-body">
                      <p className="address-name">
                        {profile?.full_name || "User Name"}
                      </p>
                      <p className="address-text">
                        1355 Market St, Suite 900
                        <br />
                        San Francisco, CA 94103
                      </p>
                      <p className="address-phone">
                        <MdPhone /> {profile?.phone || "N/A"}
                      </p>
                    </div>
                    <div className="address-footer">
                      <span className="default-badge">
                        <MdCheck /> Default Address
                      </span>
                    </div>
                  </div>

                  <div className="add-address-card">
                    <button className="add-address-btn">
                      <div className="add-icon">
                        <MdAdd />
                      </div>
                      <span>Add New Address</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="tab-content">
                <h2 className="tab-title">
                  <MdLock /> Security Settings
                </h2>

                <div className="security-card">
                  <h3 className="security-title">
                    <MdLock /> Change Password
                  </h3>
                  <form className="security-form">
                    <div className="form-group">
                      <label className="form-label">Current Password</label>
                      <input
                        type="password"
                        placeholder="Enter current password"
                        className="input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">New Password</label>
                      <input
                        type="password"
                        placeholder="Enter new password"
                        className="input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="Confirm new password"
                        className="input"
                      />
                    </div>
                    <button type="submit" className="btn-primary">
                      <MdLock /> Update Password
                    </button>
                  </form>
                </div>

                <div className="security-card">
                  <h3 className="security-title">
                    <MdSecurity /> Two-Factor Authentication
                  </h3>
                  <p className="security-text">
                    Add an extra layer of security to your account
                  </p>
                  <button className="btn-secondary">
                    <MdPhone /> Enable 2FA
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Styles moved to Account.css
