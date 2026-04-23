import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const interactionsAPI = {
  // Log a new interaction
  logInteraction: async (interactionData) => {
    return await axios.post(`${API_BASE_URL}/api/interactions`, interactionData);
  },

  // Edit an existing interaction
  editInteraction: async (interactionId, updateData) => {
    return await axios.put(`${API_BASE_URL}/api/interactions/${interactionId}`, updateData);
  },

  // Get all interactions with pagination
  getInteractions: async (skip = 0, limit = 100) => {
    return await axios.get(`${API_BASE_URL}/api/interactions?skip=${skip}&limit=${limit}`);
  },

  // Get a specific interaction by ID
  getInteractionById: async (interactionId) => {
    return await axios.get(`${API_BASE_URL}/api/interactions/${interactionId}`);
  },
};

export default interactionsAPI;
