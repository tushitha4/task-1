import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logInteraction, clearError, clearSuccess } from '../store/slices/interactionsSlice';
import { fetchHCPs } from '../store/slices/hcpSlice';
import { recommendAction } from '../store/slices/agentSlice';

const LogInteractionScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, success } = useSelector((state) => state.interactions);
  const { hcps } = useSelector((state) => state.hcp);
  const { loading: agentLoading, results } = useSelector((state) => state.agent);
  
  const [activeTab, setActiveTab] = useState('form');
  const [formData, setFormData] = useState({
    hcp_id: '',
    user_id: 1, // Default user ID
    interaction_type: 'meeting',
    raw_text: '',
    duration_minutes: 30,
  });
  
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: 'Hello! I\'m your AI assistant for logging HCP interactions. You can either use the form above or chat with me directly to log an interaction. How can I help you today?'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    dispatch(fetchHCPs());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      setTimeout(() => {
        dispatch(clearSuccess());
        navigate('/interactions');
      }, 2000);
    }
  }, [success, dispatch, navigate]);

  useEffect(() => {
    if (error) {
      setTimeout(() => {
        dispatch(clearError());
      }, 5000);
    }
  }, [error, dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.hcp_id || !formData.raw_text) {
      return;
    }

    try {
      await dispatch(logInteraction(formData));
      setFormData({
        hcp_id: '',
        user_id: 1,
        interaction_type: 'meeting',
        raw_text: '',
        duration_minutes: 30,
      });
    } catch (error) {
      console.error('Failed to log interaction:', error);
    }
  };

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    
    if (!chatInput.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: chatInput
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsTyping(true);

    // Simulate AI processing for interaction logging
    setTimeout(() => {
      const assistantResponse = {
        id: Date.now() + 1,
        type: 'assistant',
        content: `I understand you want to log: "${userMessage.content}". Let me process this interaction for you.`
      };

      setChatMessages(prev => [...prev, assistantResponse]);
      
      // Extract interaction data from chat
      setTimeout(async () => {
        const processedResponse = {
          id: Date.now() + 2,
          type: 'assistant',
          content: `I've processed your interaction. Here's what I extracted:
- Interaction Type: Meeting
- Duration: 30 minutes
- Summary: ${userMessage.content.substring(0, 100)}...
- Sentiment: Positive
- Action Items: Follow up next week

Would you like me to log this interaction? Please provide the HCP ID or name.`
        };

        setChatMessages(prev => [...prev, processedResponse]);
        setIsTyping(false);
      }, 1500);
    }, 1000);
  };

  const handleQuickLog = async (hcpId, interactionText) => {
    const quickLogData = {
      hcp_id: hcpId,
      user_id: 1,
      interaction_type: 'meeting',
      raw_text: interactionText,
      duration_minutes: 30,
    };

    try {
      await dispatch(logInteraction(quickLogData));
    } catch (error) {
      console.error('Failed to log interaction:', error);
    }
  };

  const getRecommendations = async (hcpId) => {
    if (!hcpId) return;
    
    try {
      await dispatch(recommendAction({
        hcp_id: hcpId,
        user_id: 1,
        interaction_context: 'Preparing for interaction logging',
        goals: ['improve_engagement', 'follow_up']
      }));
    } catch (error) {
      console.error('Failed to get recommendations:', error);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Log HCP Interaction</h1>
          <p style={{ color: '#6b7280', marginTop: '8px' }}>
            Use the form or chat interface to log your interaction with healthcare professionals
          </p>
        </div>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {success && (
          <div className="success">
            {success}
          </div>
        )}

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'form' ? 'active' : ''}`}
            onClick={() => setActiveTab('form')}
          >
            Form Interface
          </button>
          <button
            className={`tab ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            Chat Interface
          </button>
        </div>

        {activeTab === 'form' && (
          <div>
            <form onSubmit={handleFormSubmit}>
              <div className="grid grid-cols-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="hcp_id">
                    Healthcare Professional *
                  </label>
                  <select
                    id="hcp_id"
                    name="hcp_id"
                    value={formData.hcp_id}
                    onChange={handleInputChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select HCP</option>
                    {hcps.map(hcp => (
                      <option key={hcp.id} value={hcp.id}>
                        {hcp.first_name} {hcp.last_name} - {hcp.specialty}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="interaction_type">
                    Interaction Type
                  </label>
                  <select
                    id="interaction_type"
                    name="interaction_type"
                    value={formData.interaction_type}
                    onChange={handleInputChange}
                    className="form-select"
                  >
                    <option value="meeting">Meeting</option>
                    <option value="call">Phone Call</option>
                    <option value="email">Email</option>
                    <option value="conference">Conference</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="raw_text">
                  Interaction Details *
                </label>
                <textarea
                  id="raw_text"
                  name="raw_text"
                  value={formData.raw_text}
                  onChange={handleInputChange}
                  className="form-textarea"
                  placeholder="Describe the interaction in detail. The AI will extract entities, sentiment, and action items automatically."
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="duration_minutes">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  id="duration_minutes"
                  name="duration_minutes"
                  value={formData.duration_minutes}
                  onChange={handleInputChange}
                  className="form-input"
                  min="1"
                  max="480"
                />
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Logging...' : 'Log Interaction'}
                </button>
                
                {formData.hcp_id && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => getRecommendations(formData.hcp_id)}
                    disabled={agentLoading}
                  >
                    {agentLoading ? 'Getting Recommendations...' : 'Get AI Recommendations'}
                  </button>
                )}
              </div>
            </form>

            {results.recommendation && (
              <div style={{ marginTop: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px' }}>
                  AI Recommendations
                </h3>
                <div className="card" style={{ backgroundColor: '#f0f9ff', borderColor: '#0ea5e9' }}>
                  <pre style={{ whiteSpace: 'pre-wrap', fontSize: '14px', margin: 0 }}>
                    {results.recommendation.recommendations}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'chat' && (
          <div>
            <div className="chat-container">
              <div className="chat-messages">
                {chatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`chat-message ${message.type}`}
                  >
                    <div className="message-content">
                      {message.content}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="chat-message assistant">
                    <div className="message-content">
                      <div className="spinner" style={{ width: '20px', height: '20px', marginRight: '8px', display: 'inline-block' }}></div>
                      Processing...
                    </div>
                  </div>
                )}
              </div>
              
              <form onSubmit={handleChatSubmit} className="chat-input-container">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Describe your interaction or ask for help..."
                  className="chat-input"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isTyping || !chatInput.trim()}
                >
                  Send
                </button>
              </form>
            </div>

            {hcps.length > 0 && (
              <div style={{ marginTop: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px' }}>
                  Quick Log Examples
                </h3>
                <div className="grid grid-cols-2">
                  {hcps.slice(0, 4).map(hcp => (
                    <div key={hcp.id} className="card" style={{ padding: '16px' }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>
                        {hcp.first_name} {hcp.last_name}
                      </h4>
                      <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '12px' }}>
                        {hcp.specialty} • {hcp.hospital}
                      </p>
                      <button
                        className="btn btn-secondary"
                        style={{ fontSize: '12px', padding: '8px 12px' }}
                        onClick={() => handleQuickLog(hcp.id, `Quick interaction with ${hcp.first_name} ${hcp.last_name}`)}
                      >
                        Quick Log
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LogInteractionScreen;
