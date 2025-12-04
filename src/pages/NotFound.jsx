import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);
  }, []);

  const handleGoHome = () => {
    navigate("/");
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="not-found-wrapper">
      <div className="not-found-container">
        {/* Animated Background Elements */}
        <div className="background-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>

        {/* Main Content */}
        <div className="not-found-content">
          {/* 404 Number with Animation */}
          <div className="error-number">
            <span className="digit digit-4-1">4</span>
            <span className="digit digit-0">
              <div className="zero-circle">
                <div className="magnifying-glass">
                  <div className="glass-handle"></div>
                </div>
              </div>
            </span>
            <span className="digit digit-4-2">4</span>
          </div>

          {/* Error Message */}
          <div className="error-message">
            <h1 className="error-title">Oops! Page Not Found</h1>
            <p className="error-description">
              The page you're looking for seems to have wandered off into the
              digital void. Don't worry, even the best explorers get lost
              sometimes!
            </p>
          </div>

          {/* Action Buttons */}
          <div className="error-actions">
            <button onClick={handleGoHome} className="btn-primary-404">
              <i className="fas fa-home"></i>
              <span>Back to Home</span>
            </button>
            <button onClick={handleGoBack} className="btn-secondary-404">
              <i className="fas fa-arrow-left"></i>
              <span>Go Back</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="quick-links">
            <p className="quick-links-title">Or try these popular pages:</p>
            <div className="links-grid">
              <Link to="/shop" className="quick-link">
                <i className="fas fa-shopping-bag"></i>
                <span>Shop</span>
              </Link>
              <Link to="/cart" className="quick-link">
                <i className="fas fa-shopping-cart"></i>
                <span>Cart</span>
              </Link>
              <Link to="/account" className="quick-link">
                <i className="fas fa-user"></i>
                <span>Account</span>
              </Link>
              <Link to="/contact" className="quick-link">
                <i className="fas fa-envelope"></i>
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="floating-elements">
          <div className="float-item float-1">🔍</div>
          <div className="float-item float-2">📦</div>
          <div className="float-item float-3">🏠</div>
          <div className="float-item float-4">❓</div>
          <div className="float-item float-5">💊</div>
          <div className="float-item float-6">🛒</div>
        </div>
      </div>
    </div>
  );
}
