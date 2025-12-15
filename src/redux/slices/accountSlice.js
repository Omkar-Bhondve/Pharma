import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWithAuth } from "../../utils/api";

const BASE_URL = import.meta.env.VITE_BASE_URL;

// =======================
// FETCH USER PROFILE
// =======================
export const fetchUserProfile = createAsyncThunk(
  "account/fetchUserProfile",
  async (_, { rejectWithValue }) => {
    try {
      const apiUrl = "/auth/me";

      // Use fetchWithAuth for automatic token refresh
      const response = await fetchWithAuth(apiUrl, {
        method: "GET",
      });

      // Parse response
      let result;
      try {
        result = await response.json();
      } catch (parseError) {
        return rejectWithValue(
          "Server returned invalid response. Please try again."
        );
      }

      // Check for API errors
      if (!response.ok || result.success === false) {
        const errorMsg = result.message || `Server error (${response.status})`;
        return rejectWithValue(errorMsg);
      }

      // Validate required data
      if (!result.data) {
        return rejectWithValue("Invalid response from server.");
      }

      return result;
    } catch (error) {
      // Provide specific error messages
      if (error.message === "Failed to fetch") {
        return rejectWithValue(
          "Cannot connect to server. Please check your internet connection."
        );
      }

      if (error.message === "Session expired. Please login again.") {
        return rejectWithValue(error.message);
      }

      return rejectWithValue(error.message || "An unexpected error occurred");
    }
  }
);

// =======================
// UPDATE USER PROFILE
// =======================
export const updateUserProfile = createAsyncThunk(
  "account/updateUserProfile",
  async (userData, { rejectWithValue }) => {
    try {
      const apiUrl = "/auth/me";

      // Use fetchWithAuth for automatic token refresh
      const response = await fetchWithAuth(apiUrl, {
        method: "PUT",
        body: JSON.stringify(userData),
      });

      // Parse response
      let result;
      try {
        result = await response.json();
      } catch (parseError) {
        return rejectWithValue(
          "Server returned invalid response. Please try again."
        );
      }

      // Check for API errors
      if (!response.ok || result.success === false) {
        const errorMsg = result.message || `Server error (${response.status})`;
        return rejectWithValue(errorMsg);
      }

      return result;
    } catch (error) {
      if (error.message === "Failed to fetch") {
        return rejectWithValue(
          "Cannot connect to server. Please check your internet connection."
        );
      }

      if (error.message === "Session expired. Please login again.") {
        return rejectWithValue(error.message);
      }

      return rejectWithValue(error.message || "An unexpected error occurred");
    }
  }
);

// =======================
// SLICE
// =======================
const accountSlice = createSlice({
  name: "account",
  initialState: {
    profile: null,
    loading: false,
    error: null,
    successMessage: null,
    lastFetched: null,
  },

  reducers: {
    clearAccountError: (state) => {
      state.error = null;
    },
    clearAccountSuccess: (state) => {
      state.successMessage = null;
    },
    clearAccountData: (state) => {
      state.profile = null;
      state.error = null;
      state.successMessage = null;
      state.lastFetched = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // FETCH USER PROFILE
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload?.data || null;
        state.lastFetched = new Date().toISOString();
        state.error = null;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.profile = null;
      })

      // UPDATE USER PROFILE
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload?.data || state.profile;
        state.successMessage =
          action.payload?.message || "Profile updated successfully";
        state.lastFetched = new Date().toISOString();
        state.error = null;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.successMessage = null;
      });
  },
});

export const { clearAccountError, clearAccountSuccess, clearAccountData } =
  accountSlice.actions;
export default accountSlice.reducer;
