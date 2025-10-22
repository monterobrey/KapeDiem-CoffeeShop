import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ 
      background: 'linear-gradient(135deg, #2C1810 0%, #3E2723 100%)',
      color: 'white',
      padding: '4rem 0 1rem 0',
      marginTop: '5rem',
      boxShadow: '0 -5px 20px rgba(0,0,0,0.2)'
    }}>
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4 fade-in">
            <h5 style={{ 
              color: '#D4A574', 
              marginBottom: '1.5rem',
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.8rem'
            }}>
              <i className="bi bi-cup-hot-fill me-2"></i>Kape Diem
            </h5>
            <p style={{ color: '#ccc', lineHeight: '1.8' }}>
              Your daily dose of happiness in every cup. Experience the finest coffee crafted with passion and dedication.
            </p>
            <div className="mt-3">
              <span style={{ color: '#D4A574', fontWeight: 'bold' }}>
                <i className="bi bi-award me-2"></i>Award-Winning Coffee Shop
              </span>
            </div>
          </div>
          <div className="col-md-4 mb-4 fade-in" style={{ animationDelay: '0.2s' }}>
            <h5 style={{ color: '#D4A574', marginBottom: '1.5rem' }}>Quick Links</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[
                { path: '/', label: 'Home' },
                { path: '/about', label: 'About Us' },
                { path: '/menu', label: 'Menu' },
                { path: '/contact', label: 'Contact' },
                { path: '/reservation', label: 'Reservations' }
              ].map((item, index) => (
                <li key={index} style={{ marginBottom: '0.5rem' }}>
                  <Link 
                    to={item.path} 
                    style={{ 
                      color: '#ccc', 
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#D4A574';
                      e.target.style.transform = 'translateX(5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#ccc';
                      e.target.style.transform = 'translateX(0)';
                    }}
                  >
                    <i className="bi bi-chevron-right me-2"></i>{item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-4 mb-4 fade-in" style={{ animationDelay: '0.4s' }}>
            <h5 style={{ color: '#D4A574', marginBottom: '1.5rem' }}>Connect With Us</h5>
            <div className="mb-3">
              {[
                { icon: 'facebook', color: '#1877f2' },
                { icon: 'instagram', color: '#e4405f' },
                { icon: 'twitter', color: '#1da1f2' },
                { icon: 'youtube', color: '#ff0000' }
              ].map((social, index) => (
                <i 
                  key={index}
                  className={`bi bi-${social.icon} me-3`}
                  style={{ 
                    fontSize: '1.8rem', 
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    color: '#ccc'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = social.color;
                    e.target.style.transform = 'translateY(-5px) scale(1.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#ccc';
                    e.target.style.transform = 'translateY(0) scale(1)';
                  }}
                ></i>
              ))}
            </div>
            <div style={{ color: '#ccc' }}>
              <p><i className="bi bi-geo-alt-fill me-2" style={{ color: '#D4A574' }}></i>123 Coffee Street, Brew City</p>
              <p><i className="bi bi-telephone-fill me-2" style={{ color: '#D4A574' }}></i>+1 (555) 123-4567</p>
              <p><i className="bi bi-envelope-fill me-2" style={{ color: '#D4A574' }}></i>hello@kapediem.com</p>
            </div>
          </div>
        </div>
        <hr style={{ borderColor: '#6B4423', margin: '2rem 0' }} />
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0" style={{ color: '#ccc' }}>
              © 2025 Kape Diem. All Rights Reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <span style={{ color: '#ccc' }}>
              Made with <i className="bi bi-heart-fill" style={{ color: '#D4A574' }}></i> and Coffee
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;