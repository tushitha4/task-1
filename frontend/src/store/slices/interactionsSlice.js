import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import interactionsAPI from '../../api/interactionsAPI';

// Async thunks
export const logInteraction = createAsyncThunk(
  'interactions/logInteraction',
  async (interactionData, { rejectWithValue }) => {
    try {
      const response = await interactionsAPI.logInteraction(interactionData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const editInteraction = createAsyncThunk(
  'interactions/editInteraction',
  async ({ interactionId, updateData }, { rejectWithValue }) => {
    try {
      const response = await interactionsAPI.editInteraction(interactionId, updateData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchInteractions = createAsyncThunk(
  'interactions/fetchInteractions',
  async ({ skip = 0, limit = 100 }, { rejectWithValue }) => {
    try {
      const response = await interactionsAPI.getInteractions(skip, limit);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchInteractionById = createAsyncThunk(
  'interactions/fetchInteractionById',
  async (interactionId, { rejectWithValue }) => {
    try {
      const response = await interactionsAPI.getInteractionById(interactionId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  interactions: [],
  currentInteraction: null,
  loading: false,
  error: null,
  success: null,
  pagination: {
    skip: 0,
    limit: 100,
    total: 0,
  },
};

const interactionsSlice = createSlice({
  name: 'interactions',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = null;
    },
    setCurrentInteraction: (state, action) => {
      state.currentInteraction = action.payload;
    },
    updateInteractionInList: (state, action) => {
      const index = state.interactions.findIndex(
        (interaction) => interaction.id === action.payload.id
      );
      if (index !== -1) {
        state.interactions[index] = action.payload;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Log Interaction
      .addCase(logInteraction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logInteraction.fulfilled, (state, action) => {
        state.loading = false;
        state.success = 'Interaction logged successfully';
        state.interactions.unshift(action.payload);
      })
      .addCase(logInteraction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to log interaction';
      })
      // Edit Interaction
      .addCase(editInteraction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editInteraction.fulfilled, (state, action) => {
        state.loading = false;
        state.success = 'Interaction updated successfully';
        state.currentInteraction = action.payload;
        const index = state.interactions.findIndex(
          (interaction) => interaction.id === action.payload.id
        );
        if (index !== -1) {
          state.interactions[index] = action.payload;
        }
      })
      .addCase(editInteraction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to update interaction';
      })
      // Fetch Interactions
      .addCase(fetchInteractions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.loading = false;
        state.interactions = action.payload;
      })
      .addCase(fetchInteractions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to fetch interactions';
      })
      // Fetch Interaction by ID
      .addCase(fetchInteractionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInteractionById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentInteraction = action.payload;
      })
      .addCase(fetchInteractionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to fetch interaction';
      });
  },
});

export const {
  clearError,
  clearSuccess,
  setCurrentInteraction,
  updateInteractionInList,
} = interactionsSlice.actions;

export default interactionsSlice.reducer;
