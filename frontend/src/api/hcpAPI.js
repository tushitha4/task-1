import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const hcpAPI = {
  // Get all HCPs
  getHCPs: async () => {
    return await axios.get(`${API_BASE_URL}/api/hcps`);
  },

  // Get a specific HCP by ID
  getHCPById: async (hcpId) => {
    return await axios.get(`${API_BASE_URL}/api/hcps/${hcpId}`);
  },

  // Create a new HCP
  createHCP: async (hcpData) => {
    return await axios.post(`${API_BASE_URL}/api/hcps`, hcpData);
  },

  // Update an existing HCP
  updateHCP: async (hcpId, updateData) => {
    return await axios.put(`${API_BASE_URL}/api/hcps/${hcpId}`, updateData);
  },

  // Delete an HCP
  deleteHCP: async (hcpId) => {
    return await axios.delete(`${API_BASE_URL}/api/hcps/${hcpId}`);
  },
};

export default hcpAPI;
