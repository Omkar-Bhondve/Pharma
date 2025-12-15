import { store } from "../redux/store";
import { refreshToken, logout } from "../redux/slices/authSlice";

const BASE_URL = import.meta.env.VITE_BASE_URL;

/**
 * Enhanced fetch wrapper with automatic token refresh
 * @param {string} url - API endpoint (relative to BASE_URL)
 * @param {object} options - Fetch options
 * @param {boolean} retry - Internal flag to prevent infinite retry loops
 * @returns {Promise<Response>}
 */
export const fetchWithAuth = async (url, options = {}, retry = true) => {
  // Get current token from store
  const state = store.getState();
  let token = state.auth?.token || localStorage.getItem("token");

  // Prepare headers
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Add authorization header if token exists
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Make the API call
  const fullUrl = url.startsWith("http") ? url : `${BASE_URL}${url}`;

  let response = await fetch(fullUrl, {
    ...options,
    headers,
  });

  // If we get a 401 (Unauthorized) and we haven't retried yet, try to refresh the token
  if (response.status === 401 && retry) {
    try {
      // Attempt to refresh the token
      const refreshResult = await store.dispatch(refreshToken()).unwrap();

      if (refreshResult?.data?.tokens?.accessToken) {
        // Get the new token
        const newToken = refreshResult.data.tokens.accessToken;

        // Retry the original request with the new token
        headers.Authorization = `Bearer ${newToken}`;

        response = await fetch(fullUrl, {
          ...options,
          headers,
        });
      }
    } catch (refreshError) {
      // If refresh fails, logout the user
      store.dispatch(logout());

      // Redirect to login page
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }

      throw new Error("Session expired. Please login again.");
    }
  }

  return response;
};

/**
 * Wrapper for GET requests with automatic token refresh
 */
export const apiGet = async (url, options = {}) => {
  const response = await fetchWithAuth(url, { ...options, method: "GET" });
  return response.json();
};

/**
 * Wrapper for POST requests with automatic token refresh
 */
export const apiPost = async (url, data, options = {}) => {
  const response = await fetchWithAuth(url, {
    ...options,
    method: "POST",
    body: JSON.stringify(data),
  });
  return response.json();
};

/**
 * Wrapper for PUT requests with automatic token refresh
 */
export const apiPut = async (url, data, options = {}) => {
  const response = await fetchWithAuth(url, {
    ...options,
    method: "PUT",
    body: JSON.stringify(data),
  });
  return response.json();
};

/**
 * Wrapper for DELETE requests with automatic token refresh
 */
export const apiDelete = async (url, options = {}) => {
  const response = await fetchWithAuth(url, { ...options, method: "DELETE" });
  return response.json();
};

/**
 * Wrapper for PATCH requests with automatic token refresh
 */
export const apiPatch = async (url, data, options = {}) => {
  const response = await fetchWithAuth(url, {
    ...options,
    method: "PATCH",
    body: JSON.stringify(data),
  });
  return response.json();
};
