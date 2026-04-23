import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchInteractions } from '../store/slices/interactionsSlice';
import { fetchHCPs } from '../store/slices/hcpSlice';
import { generateReport, analyzeSentiment } from '../store/slices/agentSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { interactions, loading: interactionsLoading } = useSelector((state) => state.interactions);
  const { hcps, loading: hcpLoading } = useSelector((state) => state.hcp);
  const { loading: agentLoading, results } = useSelector((state) => state.agent);

  useEffect(() => {
    dispatch(fetchInteractions({ skip: 0, limit: 10 }));
    dispatch(fetchHCPs());
  }, [dispatch]);

  const handleGenerateReport = async () => {
    try {
      await dispatch(generateReport({
        user_id: 1,
        report_type: 'weekly',
        date_range: {
          start: '2024-01-01',
          end: '2024-01-07'
        },
        include_metrics: ['interactions', 'sentiment', 'conversion']
      }));
    } catch (error) {
      console.error('Failed to generate report:', error);
    }
  };

  const handleAnalyzeSentiment = async () => {
    try {
      const interactionIds = interactions.slice(0, 5).map(i => i.id);
      await dispatch(analyzeSentiment({
        interaction_ids: interactionIds,
        analysis_type: 'batch'
      }));
    } catch (error) {
      console.error('Failed to analyze sentiment:', error);
    }
  };

  const stats = {
    totalInteractions: interactions.length,
    totalHCPs: hcps.length,
    avgSentiment: 0.75,
    weeklyGrowth: '+12%'
  };

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.5rem' }}>
          Dashboard
        </h1>
        <p style={{ color: '#6b7280' }}>
          AI-powered CRM for Healthcare Professional engagement
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <h3 style={{ fontSize: '0.875rem', fontWeight: '500', color: '#6b7280', marginBottom: '0.5rem' }}>
            Total Interactions
          </h3>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: '#1e293b', margin: 0 }}>
            {stats.totalInteractions}
          </p>
          <p style={{ fontSize: '0.875rem', color: '#10b981', margin: '4px 0 0 0' }}>
            {stats.weeklyGrowth} this week
          </p>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '0.875rem', fontWeight: '500', color: '#6b7280', marginBottom: '0.5rem' }}>
            Healthcare Professionals
          </h3>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: '#1e293b', margin: 0 }}>
            {stats.totalHCPs}
          </p>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: '4px 0 0 0' }}>
            Active contacts
          </p>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '0.875rem', fontWeight: '500', color: '#6b7280', marginBottom: '0.5rem' }}>
            Avg Sentiment Score
          </h3>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: '#1e293b', margin: 0 }}>
            {stats.avgSentiment}
          </p>
          <p style={{ fontSize: '0.875rem', color: '#10b981', margin: '4px 0 0 0' }}>
            Positive trend
          </p>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '0.875rem', fontWeight: '500', color: '#6b7280', marginBottom: '0.5rem' }}>
            AI Tools Used
          </h3>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: '#1e293b', margin: 0 }}>
            5
          </p>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: '4px 0 0 0' }}>
            LangGraph agents
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <h2 className="card-title">Quick Actions</h2>
        </div>
        
        <div className="grid grid-cols-2">
          <button
            className="btn btn-primary"
            onClick={() => navigate('/log-interaction')}
            style={{ marginBottom: '1rem' }}
          >
            Log New Interaction
          </button>
          
          <button
            className="btn btn-secondary"
            onClick={handleGenerateReport}
            disabled={agentLoading}
            style={{ marginBottom: '1rem' }}
          >
            {agentLoading ? 'Generating...' : 'Generate AI Report'}
          </button>
          
          <button
            className="btn btn-secondary"
            onClick={handleAnalyzeSentiment}
            disabled={agentLoading}
            style={{ marginBottom: '1rem' }}
          >
            {agentLoading ? 'Analyzing...' : 'Analyze Sentiment'}
          </button>
          
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/interactions')}
            style={{ marginBottom: '1rem' }}
          >
            View All Interactions
          </button>
        </div>
      </div>

      {/* AI Results */}
      {(results.report || results.sentiment) && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            <h2 className="card-title">AI Analysis Results</h2>
          </div>
          
          {results.report && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                Generated Report
              </h3>
              <div className="card" style={{ backgroundColor: '#f0f9ff', borderColor: '#0ea5e9' }}>
                <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.875rem', margin: 0 }}>
                  {results.report.content?.substring(0, 500)}...
                </pre>
              </div>
            </div>
          )}
          
          {results.sentiment && (
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                Sentiment Analysis
              </h3>
              <div className="card" style={{ backgroundColor: '#f0fdf4', borderColor: '#22c55e' }}>
                <p style={{ margin: 0, fontSize: '0.875rem' }}>
                  <strong>Overall Sentiment:</strong> {results.sentiment.overall_sentiment}<br/>
                  <strong>Sentiment Score:</strong> {results.sentiment.sentiment_score}<br/>
                  <strong>Analysis:</strong> {results.sentiment.analysis_details?.substring(0, 200)}...
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Recent Interactions */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Interactions</h2>
        </div>
        
        {interactionsLoading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : interactions.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    HCP
                  </th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    Type
                  </th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    Summary
                  </th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    Sentiment
                  </th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {interactions.slice(0, 5).map((interaction) => (
                  <tr key={interaction.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '12px', fontSize: '0.875rem' }}>
                      HCP #{interaction.hcp_id}
                    </td>
                    <td style={{ padding: '12px', fontSize: '0.875rem' }}>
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
                    </td>
                    <td style={{ padding: '12px', fontSize: '0.875rem' }}>
                      {interaction.summary?.substring(0, 100)}...
                    </td>
                    <td style={{ padding: '12px', fontSize: '0.875rem' }}>
                      <span style={{
                        backgroundColor: interaction.sentiment === 'positive' ? '#dcfce7' : '#fef3c7',
                        color: interaction.sentiment === 'positive' ? '#166534' : '#92400e',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: '500'
                      }}>
                        {interaction.sentiment || 'neutral'}
                      </span>
                    </td>
                    <td style={{ padding: '12px', fontSize: '0.875rem' }}>
                      {new Date(interaction.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>
            No interactions logged yet. Start by logging your first interaction.
          </p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
