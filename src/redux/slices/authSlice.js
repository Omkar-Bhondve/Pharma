import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL = import.meta.env.VITE_BASE_URL;

// =======================
// REQUEST OTP
// =======================
export const requestOtp = createAsyncThunk(
  "auth/requestOtp",
  async (phone, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/customer/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        return rejectWithValue(result.message || "Failed to send OTP");
      }

      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// =======================
// VERIFY OTP
// =======================
export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async ({ phone, otp }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/customer/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp }),
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        return rejectWithValue(result.message || "Invalid OTP");
      }

      // Save both access and refresh tokens
      const accessToken = result?.data?.tokens?.accessToken;
      const refreshToken = result?.data?.tokens?.refreshToken;

      if (accessToken) localStorage.setItem("token", accessToken);
      if (refreshToken) localStorage.setItem("refreshToken", refreshToken);

      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// =======================
// RESEND OTP
// =======================
export const resendOtp = createAsyncThunk(
  "auth/resendOtp",
  async (phone, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/customer/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        return rejectWithValue(result.message || "Failed to resend OTP");
      }

      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// =======================
// REFRESH TOKEN
// =======================
export const refreshToken = createAsyncThunk(
  "auth/refreshToken",
  async (_, { rejectWithValue }) => {
    try {
      const refreshTokenValue = localStorage.getItem("refreshToken");

      if (!refreshTokenValue) {
        return rejectWithValue(
          "No refresh token available. Please login again."
        );
      }

      const response = await fetch(`${BASE_URL}/auth/refresh-token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${refreshTokenValue}`,
        },
        body: JSON.stringify({ refreshToken: refreshTokenValue }),
      });

      let result;
      try {
        result = await response.json();
      } catch (parseError) {
        return rejectWithValue("Invalid response from server");
      }

      if (!response.ok || result.success === false) {
        // Only clear tokens if refresh token is actually invalid (401/403)
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          localStorage.removeItem("refreshToken");
        }

        return rejectWithValue(
          result.message || "Failed to refresh token. Please login again."
        );
      }

      // Save new tokens
      const newAccessToken = result?.data?.tokens?.accessToken;
      const newRefreshToken = result?.data?.tokens?.refreshToken;

      if (newAccessToken) {
        localStorage.setItem("token", newAccessToken);
      }

      if (newRefreshToken) {
        localStorage.setItem("refreshToken", newRefreshToken);
      }

      return result;
    } catch (error) {
      // Only clear tokens on network errors that indicate the refresh token is invalid
      // Don't clear on temporary network issues
      if (!error.message.includes("Failed to fetch")) {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
      }

      return rejectWithValue(error.message || "Token refresh failed");
    }
  }
);

// =======================
// SLICE
// =======================
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: localStorage.getItem("token") || null,
    refreshToken: localStorage.getItem("refreshToken") || null,
    loading: false,
    otpSent: false,
    error: null,
    errorType: null, // 'requestOtp' | 'verifyOtp' | 'resendOtp' | 'refreshToken'
    successMessage: null,
    receivedOtp: null,
  },

  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.otpSent = false;
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
    },
    resetAuth: (state) => {
      state.loading = false;
      state.otpSent = false;
      state.error = null;
      state.errorType = null;
      state.successMessage = null;
      state.receivedOtp = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // REQUEST OTP
      .addCase(requestOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(requestOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.otpSent = true;
        state.successMessage = action.payload.message;

        // Save OTP for testing/dev
        state.receivedOtp = action.payload?.data?.otp || null;
      })
      .addCase(requestOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.errorType = "requestOtp";
      })

      // VERIFY OTP
      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;

        // Save both access and refresh tokens
        state.token = action.payload?.data?.tokens?.accessToken || null;
        state.refreshToken = action.payload?.data?.tokens?.refreshToken || null;

        // Save user
        state.user = action.payload?.data?.user || null;

        state.otpSent = false;
        state.receivedOtp = null;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.errorType = "verifyOtp";
      })

      // RESEND OTP
      .addCase(resendOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resendOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;

        // Save OTP for testing/dev
        state.receivedOtp = action.payload?.data?.otp || null;
      })
      .addCase(resendOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.errorType = "resendOtp";
      })

      // REFRESH TOKEN
      .addCase(refreshToken.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.loading = false;

        // Update tokens in state
        state.token = action.payload?.data?.tokens?.accessToken || state.token;
        state.refreshToken =
          action.payload?.data?.tokens?.refreshToken || state.refreshToken;

        state.successMessage = "Session refreshed successfully";
        state.error = null;
      })
      .addCase(refreshToken.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.errorType = "refreshToken";

        // Clear tokens and user on refresh failure
        state.token = null;
        state.refreshToken = null;
        state.user = null;
      });
  },
});

export const { logout, resetAuth } = authSlice.actions;
export default authSlice.reducer;
