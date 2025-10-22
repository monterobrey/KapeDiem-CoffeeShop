import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #F5F5F5 0%, #FFF 100%)'
    }}>
      <div className="text-center scale-in">
        <div className="floating">
          <i className="bi bi-cup-hot" style={{ 
            fontSize: '10rem', 
            color: '#6B4423',
            filter: 'drop-shadow(0 10px 20px rgba(107, 68, 35, 0.3))'
          }}></i>
        </div>
        <h1 style={{ 
          fontSize: '6rem', 
          color: '#3E2723', 
          fontWeight: 'bold', 
          marginTop: '2rem',
          fontFamily: "'Playfair Display', serif"
        }}>
          404
        </h1>
        <h3 style={{ 
          color: '#6B4423', 
          marginBottom: '1.5rem',
          fontWeight: '600'
        }}>
          Oops! Page Not Found
        </h3>
        <p style={{ 
          color: '#666', 
          marginBottom: '3rem',
          fontSize: '1.2rem',
          maxWidth: '500px',
          margin: '0 auto 3rem'
        }}>
          Looks like this page has gone cold. Let's get you back to something fresh and warm!
        </p>
        <Link 
          to="/" 
          className="btn btn-lg"
          style={{ 
            backgroundColor: '#6B4423',
            border: 'none',
            color: 'white',
            fontWeight: 'bold',
            padding: '15px 40px',
            textDecoration: 'none',
            borderRadius: '50px',
            fontSize: '1.1rem'
          }}
        >
          <i className="bi bi-house-door me-2"></i>Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;