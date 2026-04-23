import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import agentAPI from '../../api/agentAPI';

// Async thunks for LangGraph agent tools
export const scheduleMeeting = createAsyncThunk(
  'agent/scheduleMeeting',
  async (meetingData, { rejectWithValue }) => {
    try {
      const response = await agentAPI.scheduleMeeting(meetingData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const generateReport = createAsyncThunk(
  'agent/generateReport',
  async (reportData, { rejectWithValue }) => {
    try {
      const response = await agentAPI.generateReport(reportData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const analyzeSentiment = createAsyncThunk(
  'agent/analyzeSentiment',
  async (sentimentData, { rejectWithValue }) => {
    try {
      const response = await agentAPI.analyzeSentiment(sentimentData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const recommendAction = createAsyncThunk(
  'agent/recommendAction',
  async (actionData, { rejectWithValue }) => {
    try {
      const response = await agentAPI.recommendAction(actionData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  loading: false,
  error: null,
  success: null,
  currentTask: null,
  results: {
    meeting: null,
    report: null,
    sentiment: null,
    recommendation: null,
  },
};

const agentSlice = createSlice({
  name: 'agent',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = null;
    },
    setCurrentTask: (state, action) => {
      state.currentTask = action.payload;
    },
    clearResults: (state) => {
      state.results = {
        meeting: null,
        report: null,
        sentiment: null,
        recommendation: null,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // Schedule Meeting
      .addCase(scheduleMeeting.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.currentTask = 'schedule_meeting';
      })
      .addCase(scheduleMeeting.fulfilled, (state, action) => {
        state.loading = false;
        state.success = 'Meeting scheduled successfully';
        state.results.meeting = action.payload;
        state.currentTask = null;
      })
      .addCase(scheduleMeeting.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to schedule meeting';
        state.currentTask = null;
      })
      // Generate Report
      .addCase(generateReport.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.currentTask = 'generate_report';
      })
      .addCase(generateReport.fulfilled, (state, action) => {
        state.loading = false;
        state.success = 'Report generated successfully';
        state.results.report = action.payload;
        state.currentTask = null;
      })
      .addCase(generateReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to generate report';
        state.currentTask = null;
      })
      // Analyze Sentiment
      .addCase(analyzeSentiment.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.currentTask = 'analyze_sentiment';
      })
      .addCase(analyzeSentiment.fulfilled, (state, action) => {
        state.loading = false;
        state.success = 'Sentiment analysis completed';
        state.results.sentiment = action.payload;
        state.currentTask = null;
      })
      .addCase(analyzeSentiment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to analyze sentiment';
        state.currentTask = null;
      })
      // Recommend Action
      .addCase(recommendAction.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.currentTask = 'recommend_action';
      })
      .addCase(recommendAction.fulfilled, (state, action) => {
        state.loading = false;
        state.success = 'Action recommendations generated';
        state.results.recommendation = action.payload;
        state.currentTask = null;
      })
      .addCase(recommendAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.detail || 'Failed to generate recommendations';
        state.currentTask = null;
      });
  },
});

export const {
  clearError,
  clearSuccess,
  setCurrentTask,
  clearResults,
} = agentSlice.actions;

export default agentSlice.reducer;
