import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchInteractions, editInteraction, fetchInteractionById } from '../store/slices/interactionsSlice';
import { fetchHCPs } from '../store/slices/hcpSlice';

const InteractionsList = () => {
  const dispatch = useDispatch();
  const { interactions, loading, currentInteraction } = useSelector((state) => state.interactions);
  const { hcps } = useSelector((state) => state.hcp);
  
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [selectedInteraction, setSelectedInteraction] = useState(null);

  useEffect(() => {
    dispatch(fetchInteractions());
    dispatch(fetchHCPs());
  }, [dispatch]);

  const handleEdit = (interaction) => {
    setEditingId(interaction.id);
    setEditForm({
      interaction_type: interaction.interaction_type,
      summary: interaction.summary,
      duration_minutes: interaction.duration_minutes,
    });
  };

  const handleSaveEdit = async (interactionId) => {
    try {
      await dispatch(editInteraction({ interactionId, updateData: editForm }));
      setEditingId(null);
      setEditForm({});
    } catch (error) {
      console.error('Failed to update interaction:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleViewDetails = async (interactionId) => {
    try {
      await dispatch(fetchInteractionById(interactionId));
      setSelectedInteraction(currentInteraction);
    } catch (error) {
      console.error('Failed to fetch interaction details:', error);
    }
  };

  const getHCPName = (hcpId) => {
    const hcp = hcps.find(h => h.id === hcpId);
    return hcp ? `${hcp.first_name} ${hcp.last_name}` : `HCP #${hcpId}`;
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return { bg: '#dcfce7', color: '#166534' };
      case 'negative':
        return { bg: '#fef2f2', color: '#991b1b' };
      default:
        return { bg: '#fef3c7', color: '#92400e' };
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">All Interactions</h1>
          <p style={{ color: '#6b7280', marginTop: '8px' }}>
            View and manage all your HCP interactions
          </p>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : interactions.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    HCP
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    Type
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    Summary
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    Sentiment
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    Duration
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    Date
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {interactions.map((interaction) => (
                  <React.Fragment key={interaction.id}>
                    <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                      <td style={{ padding: '16px', fontSize: '0.875rem' }}>
                        <div>
                          <div style={{ fontWeight: '500' }}>
                            {getHCPName(interaction.hcp_id)}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                            ID: {interaction.hcp_id}
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '16px', fontSize: '0.875rem' }}>
                        {editingId === interaction.id ? (
                          <select
                            value={editForm.interaction_type}
                            onChange={(e) => setEditForm(prev => ({ ...prev, interaction_type: e.target.value }))}
                            className="form-select"
                            style={{ padding: '4px 8px', fontSize: '0.875rem' }}
                          >
                            <option value="meeting">Meeting</option>
                            <option value="call">Phone Call</option>
                            <option value="email">Email</option>
                            <option value="conference">Conference</option>
                            <option value="other">Other</option>
                          </select>
                        ) : (
                          <span style={{
                            backgroundColor: '#dbeafe',
                            color: '#1e40af',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: '500'
                          }}>
                            {interaction.interaction_type}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: '16px', fontSize: '0.875rem' }}>
                        {editingId === interaction.id ? (
                          <textarea
                            value={editForm.summary}
                            onChange={(e) => setEditForm(prev => ({ ...prev, summary: e.target.value }))}
                            className="form-textarea"
                            style={{ padding: '8px', fontSize: '0.875rem', minHeight: '60px', width: '100%' }}
                          />
                        ) : (
                          <div>
                            <div>{interaction.summary?.substring(0, 150)}...</div>
                            {interaction.entities && Object.keys(interaction.entities).length > 0 && (
                              <div style={{ marginTop: '4px' }}>
                                {Object.entries(interaction.entities).slice(0, 2).map(([key, value]) => (
                                  <span
                                    key={key}
                                    style={{
                                      backgroundColor: '#f3f4f6',
                                      color: '#374151',
                                      padding: '2px 6px',
                                      borderRadius: '3px',
                                      fontSize: '0.75rem',
                                      marginRight: '4px',
                                      display: 'inline-block',
                                      marginBottom: '2px'
                                    }}
                                  >
                                    {key}: {Array.isArray(value) ? value[0] : value}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '16px', fontSize: '0.875rem' }}>
                        <span style={{
                          backgroundColor: getSentimentColor(interaction.sentiment).bg,
                          color: getSentimentColor(interaction.sentiment).color,
                          padding: '4px 8px',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: '500'
                        }}>
                          {interaction.sentiment || 'neutral'}
                        </span>
                      </td>
                      <td style={{ padding: '16px', fontSize: '0.875rem' }}>
                        {editingId === interaction.id ? (
                          <input
                            type="number"
                            value={editForm.duration_minutes}
                            onChange={(e) => setEditForm(prev => ({ ...prev, duration_minutes: parseInt(e.target.value) }))}
                            className="form-input"
                            style={{ padding: '4px 8px', fontSize: '0.875rem', width: '80px' }}
                            min="1"
                          />
                        ) : (
                          `${interaction.duration_minutes} min`
                        )}
                      </td>
                      <td style={{ padding: '16px', fontSize: '0.875rem' }}>
                        {new Date(interaction.created_at).toLocaleDateString()}
                      </td>
                      <td style={{ padding: '16px', fontSize: '0.875rem' }}>
                        {editingId === interaction.id ? (
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button
                              className="btn btn-success"
                              onClick={() => handleSaveEdit(interaction.id)}
                              style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                            >
                              Save
                            </button>
                            <button
                              className="btn btn-secondary"
                              onClick={handleCancelEdit}
                              style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button
                              className="btn btn-secondary"
                              onClick={() => handleViewDetails(interaction.id)}
                              style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                            >
                              View
                            </button>
                            <button
                              className="btn btn-primary"
                              onClick={() => handleEdit(interaction)}
                              style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                            >
                              Edit
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: '#6b7280', fontSize: '1.125rem', marginBottom: '1rem' }}>
              No interactions logged yet
            </p>
            <button
              className="btn btn-primary"
              onClick={() => window.location.href = '/log-interaction'}
            >
              Log Your First Interaction
            </button>
          </div>
        )}
      </div>

      {/* Interaction Details Modal */}
      {selectedInteraction && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ maxWidth: '600px', width: '90%', maxHeight: '80vh', overflowY: 'auto' }}>
            <div className="card-header">
              <h2 className="card-title">Interaction Details</h2>
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong>HCP:</strong> {getHCPName(selectedInteraction.hcp_id)}
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong>Type:</strong> {selectedInteraction.interaction_type}
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong>Summary:</strong> {selectedInteraction.summary}
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong>Sentiment:</strong> {selectedInteraction.sentiment}
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong>Duration:</strong> {selectedInteraction.duration_minutes} minutes
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong>Raw Text:</strong>
              <div style={{ 
                backgroundColor: '#f9fafb', 
                padding: '12px', 
                borderRadius: '6px', 
                marginTop: '8px',
                fontSize: '0.875rem',
                lineHeight: '1.5'
              }}>
                {selectedInteraction.raw_text}
              </div>
            </div>
            
            {selectedInteraction.entities && (
              <div style={{ marginBottom: '1rem' }}>
                <strong>Extracted Entities:</strong>
                <div style={{ marginTop: '8px' }}>
                  {Object.entries(selectedInteraction.entities).map(([key, value]) => (
                    <div key={key} style={{ marginBottom: '4px' }}>
                      <span style={{ fontWeight: '500' }}>{key}:</span>{' '}
                      <span>{Array.isArray(value) ? value.join(', ') : value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {selectedInteraction.action_items && selectedInteraction.action_items.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <strong>Action Items:</strong>
                <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
                  {selectedInteraction.action_items.map((item, index) => (
                    <li key={index} style={{ fontSize: '0.875rem' }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <div style={{ marginBottom: '1rem' }}>
              <strong>Date:</strong> {new Date(selectedInteraction.created_at).toLocaleString()}
            </div>
            
            <button
              className="btn btn-primary"
              onClick={() => setSelectedInteraction(null)}
              style={{ width: '100%' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractionsList;
