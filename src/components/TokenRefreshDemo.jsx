/**
 * Example Component: Token Refresh Demo
 *
 * This component demonstrates how the automatic token refresh works.
 * You can use this as a reference for implementing similar functionality.
 */

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { refreshToken } from "../redux/slices/authSlice";
import { apiGet, apiPost, apiPut } from "../utils/api";
import { toast } from "react-toastify";

export default function TokenRefreshDemo() {
  const dispatch = useDispatch();
  const {
    token,
    refreshToken: refreshTokenValue,
    loading,
  } = useSelector((state) => state.auth);
  const [apiResponse, setApiResponse] = useState(null);

  // Manual token refresh
  const handleManualRefresh = async () => {
    try {
      const result = await dispatch(refreshToken()).unwrap();
      toast.success("Token refreshed successfully!");
      console.log("New tokens:", result);
    } catch (error) {
      toast.error(`Refresh failed: ${error}`);
      console.error("Refresh error:", error);
    }
  };

  // Test API call with automatic refresh
  const handleTestApiCall = async () => {
    try {
      // This will automatically refresh the token if it's expired
      const data = await apiGet("/auth/me");
      setApiResponse(data);
      toast.success("API call successful!");
      console.log("API Response:", data);
    } catch (error) {
      toast.error(`API call failed: ${error.message}`);
      console.error("API error:", error);
    }
  };

  // Test POST request
  const handleTestPost = async () => {
    try {
      const data = await apiPost("/auth/update", {
        name: "Test User",
        email: "test@example.com",
      });
      toast.success("POST request successful!");
      console.log("POST Response:", data);
    } catch (error) {
      toast.error(`POST failed: ${error.message}`);
    }
  };

  // Test PUT request
  const handleTestPut = async () => {
    try {
      const data = await apiPut("/auth/me", {
        full_name: "Updated Name",
      });
      toast.success("PUT request successful!");
      console.log("PUT Response:", data);
    } catch (error) {
      toast.error(`PUT failed: ${error.message}`);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🔐 Token Refresh Demo</h2>

      {/* Token Status */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Token Status</h3>
        <div style={styles.tokenInfo}>
          <div style={styles.tokenItem}>
            <strong>Access Token:</strong>
            <code style={styles.token}>
              {token ? `${token.substring(0, 20)}...` : "Not available"}
            </code>
          </div>
          <div style={styles.tokenItem}>
            <strong>Refresh Token:</strong>
            <code style={styles.token}>
              {refreshTokenValue
                ? `${refreshTokenValue.substring(0, 20)}...`
                : "Not available"}
            </code>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Actions</h3>
        <div style={styles.buttonGroup}>
          <button
            onClick={handleManualRefresh}
            disabled={loading || !refreshTokenValue}
            style={styles.button}
          >
            🔄 Manual Token Refresh
          </button>

          <button
            onClick={handleTestApiCall}
            disabled={loading}
            style={styles.button}
          >
            📡 Test API Call (GET)
          </button>

          <button
            onClick={handleTestPost}
            disabled={loading}
            style={styles.button}
          >
            📤 Test POST Request
          </button>

          <button
            onClick={handleTestPut}
            disabled={loading}
            style={styles.button}
          >
            ✏️ Test PUT Request
          </button>
        </div>
      </div>

      {/* API Response */}
      {apiResponse && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>API Response</h3>
          <pre style={styles.response}>
            {JSON.stringify(apiResponse, null, 2)}
          </pre>
        </div>
      )}

      {/* Instructions */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>📖 How It Works</h3>
        <ol style={styles.instructions}>
          <li>
            <strong>Automatic Refresh:</strong> When you make an API call and
            the access token is expired (401 error), the system automatically
            refreshes the token and retries the request.
          </li>
          <li>
            <strong>Manual Refresh:</strong> You can manually refresh the token
            by clicking the "Manual Token Refresh" button.
          </li>
          <li>
            <strong>Seamless Experience:</strong> Users don't need to login
            again as long as the refresh token is valid.
          </li>
          <li>
            <strong>Security:</strong> If the refresh token is expired or
            invalid, the user is automatically logged out.
          </li>
        </ol>
      </div>

      {/* Code Examples */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>💻 Code Examples</h3>
        <div style={styles.codeExample}>
          <h4>Using API Utilities:</h4>
          <pre style={styles.code}>
            {`// GET request
const data = await apiGet('/auth/me');

// POST request
const result = await apiPost('/auth/update', {
  name: 'John Doe'
});

// PUT request
const updated = await apiPut('/auth/me', {
  email: 'john@example.com'
});

// DELETE request
const deleted = await apiDelete('/auth/account');`}
          </pre>
        </div>

        <div style={styles.codeExample}>
          <h4>Manual Token Refresh:</h4>
          <pre style={styles.code}>
            {`import { refreshToken } from '../redux/slices/authSlice';

// Dispatch refresh action
dispatch(refreshToken())
  .unwrap()
  .then((result) => {
    console.log('Refreshed:', result);
  })
  .catch((error) => {
    console.error('Failed:', error);
  });`}
          </pre>
        </div>
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "30px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "30px",
    color: "#1a1a1a",
    textAlign: "center",
  },
  section: {
    marginBottom: "30px",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
  },
  sectionTitle: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "15px",
    color: "#333",
  },
  tokenInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  tokenItem: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  token: {
    padding: "8px 12px",
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "13px",
    fontFamily: "monospace",
    color: "#10b981",
    wordBreak: "break-all",
  },
  buttonGroup: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "12px",
  },
  button: {
    padding: "12px 20px",
    backgroundColor: "#10b981",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  response: {
    padding: "15px",
    backgroundColor: "#1a1a1a",
    color: "#10b981",
    borderRadius: "6px",
    fontSize: "13px",
    fontFamily: "monospace",
    overflow: "auto",
    maxHeight: "300px",
  },
  instructions: {
    paddingLeft: "20px",
    lineHeight: "1.8",
    color: "#555",
  },
  codeExample: {
    marginBottom: "20px",
  },
  code: {
    padding: "15px",
    backgroundColor: "#1a1a1a",
    color: "#10b981",
    borderRadius: "6px",
    fontSize: "13px",
    fontFamily: "monospace",
    overflow: "auto",
  },
};
