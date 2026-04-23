import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav style={{
      backgroundColor: '#1e293b',
      padding: '1rem 0',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Link 
            to="/" 
            style={{
              color: 'white',
              textDecoration: 'none',
              fontSize: '1.25rem',
              fontWeight: '600'
            }}
          >
            AI-First CRM HCP
          </Link>
          
          <div style={{
            display: 'flex',
            gap: '2rem',
            alignItems: 'center'
          }}>
            <Link
              to="/"
              style={{
                color: location.pathname === '/' ? '#3b82f6' : 'white',
                textDecoration: 'none',
                fontWeight: '500',
                transition: 'color 0.2s ease'
              }}
            >
              Dashboard
            </Link>
            
            <Link
              to="/log-interaction"
              style={{
                color: location.pathname === '/log-interaction' ? '#3b82f6' : 'white',
                textDecoration: 'none',
                fontWeight: '500',
                transition: 'color 0.2s ease'
              }}
            >
              Log Interaction
            </Link>
            
            <Link
              to="/interactions"
              style={{
                color: location.pathname === '/interactions' ? '#3b82f6' : 'white',
                textDecoration: 'none',
                fontWeight: '500',
                transition: 'color 0.2s ease'
              }}
            >
              Interactions
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
