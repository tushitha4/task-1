import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import hcpAPI from '../../api/hcpAPI';

// Async thunks
export const fetchHCPs = createAsyncThunk(
  'hcp/fetchHCPs',
  async (_, { rejectWithValue }) => {
    try {
      const response = await hcpAPI.getHCPs();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchHCPById = createAsyncThunk(
  'hcp/fetchHCPById',
  async (hcpId, { rejectWithValue }) => {
    try {
      const response = await hcpAPI.getHCPById(hcpId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const createHCP = createAsyncThunk(
  'hcp/createHCP',
  async (hcpData, { rejectWithValue }) => {
    try {
      const response = await hcpAPI.createHCP(hcpData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  hcps: [],
  currentHCP: null,
  loading: false,
  error: null,
  success: null,
};

const hcpSlice = createSlice({
  name: 'hcp',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = null;
    },
    setCurrentHCP: (state, action) => {
      state.currentHCP = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch HCPs
      .addCase(fetchHCPs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHCPs.fulfilled, (state, action) => {
        state.loading = false;
        state.hcps = action.payload;
      })
      .addCase(fetchHCPs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to fetch HCPs';
      })
      // Fetch HCP by ID
      .addCase(fetchHCPById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHCPById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentHCP = action.payload;
      })
      .addCase(fetchHCPById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to fetch HCP';
      })
      // Create HCP
      .addCase(createHCP.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createHCP.fulfilled, (state, action) => {
        state.loading = false;
        state.success = 'HCP created successfully';
        state.hcps.unshift(action.payload);
      })
      .addCase(createHCP.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to create HCP';
      });
  },
});

export const { clearError, clearSuccess, setCurrentHCP } = hcpSlice.actions;

export default hcpSlice.reducer;
