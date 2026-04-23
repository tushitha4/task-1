import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const agentAPI = {
  // Schedule meeting using LangGraph agent
  scheduleMeeting: async (meetingData) => {
    return await axios.post(`${API_BASE_URL}/api/agents/schedule-meeting`, meetingData);
  },

  // Generate report using LangGraph agent
  generateReport: async (reportData) => {
    return await axios.post(`${API_BASE_URL}/api/agents/generate-report`, reportData);
  },

  // Analyze sentiment using LangGraph agent
  analyzeSentiment: async (sentimentData) => {
    return await axios.post(`${API_BASE_URL}/api/agents/analyze-sentiment`, sentimentData);
  },

  // Get action recommendations using LangGraph agent
  recommendAction: async (actionData) => {
    return await axios.post(`${API_BASE_URL}/api/agents/recommend-action`, actionData);
  },
};

export default agentAPI;
