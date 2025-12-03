import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL = import.meta.env.VITE_BASE_URL;

// Async Thunk for Requesting OTP
export const requestOtp = createAsyncThunk(
  "auth/requestOtp",
  async (phone, { rejectWithValue }) => {
    try {
      console.log("Requesting OTP for:", phone);
      console.log("URL:", `${BASE_URL}/auth/customer/request-otp`);

      const response = await fetch(`${BASE_URL}/auth/customer/request-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone }),
      });

      console.log("Response status:", response.status);
      const result = await response.json();
      console.log("Response data:", result);

      // Check for success flag in the response body or HTTP status
      if (!response.ok || result.success === false) {
        return rejectWithValue(result.message || "Failed to send OTP");
      }

      return result;
    } catch (error) {
      console.error("Request OTP Error:", error);
      return rejectWithValue(error.message);
    }
  }
);

// Async Thunk for Verifying OTP
export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async ({ phone, otp }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/customer/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone, otp }),
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        return rejectWithValue(result.message || "Failed to verify OTP");
      }

      // Save token to localStorage if present
      if (result.data && result.data.token) {
        localStorage.setItem("token", result.data.token);
      }

      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: localStorage.getItem("token") || null,
    loading: false,
    otpSent: false,
    error: null,
    successMessage: null,
    receivedOtp: null, // Store received OTP for debugging/auto-fill
    otpResponseData: null, // Store full OTP response data
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.otpSent = false;
      state.receivedOtp = null;
      localStorage.removeItem("token");
    },
    clearError: (state) => {
      state.error = null;
    },
    resetAuth: (state) => {
      state.loading = false;
      state.otpSent = false;
      state.error = null;
      state.successMessage = null;
      state.receivedOtp = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Request OTP
      .addCase(requestOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
        state.receivedOtp = null;
        state.otpResponseData = null;
      })
      .addCase(requestOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.otpSent = true;
        state.successMessage =
          action.payload.message || "OTP sent successfully";

        // Store full OTP response data
        if (action.payload.data) {
          state.otpResponseData = action.payload.data;
          // Also store just the OTP for easier access if needed
          if (action.payload.data.otp) {
            state.receivedOtp = action.payload.data.otp;
          }
        }
      })
      .addCase(requestOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Verify OTP
      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message || "Login successful";
        // Adjust based on actual API response structure
        state.user = action.payload.data ? action.payload.data.user : null;
        state.token = action.payload.data ? action.payload.data.token : null;
        state.otpSent = false;
        state.receivedOtp = null;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, clearError, resetAuth } = authSlice.actions;
export default authSlice.reducer;
