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

      // Save access token
      const accessToken = result?.data?.tokens?.accessToken;
      if (accessToken) localStorage.setItem("token", accessToken);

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
// SLICE
// =======================
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: localStorage.getItem("token") || null,
    loading: false,
    otpSent: false,
    error: null,
    errorType: null, // 'requestOtp' | 'verifyOtp' | 'resendOtp'
    successMessage: null,
    receivedOtp: null,
  },

  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.otpSent = false;
      localStorage.removeItem("token");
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

        // 🔥 Correct token path based on your backend
        state.token = action.payload?.data?.tokens?.accessToken || null;

        // 🔥 Save user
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
      });
  },
});

export const { logout, resetAuth } = authSlice.actions;
export default authSlice.reducer;
