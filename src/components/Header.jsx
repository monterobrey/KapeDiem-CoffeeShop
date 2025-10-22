import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{
      background: scrolled 
        ? 'rgba(62, 39, 35, 0.98)' 
        : 'linear-gradient(135deg, #6B4423 0%, #3E2723 100%)',
      boxShadow: scrolled ? '0 5px 20px rgba(0,0,0,0.3)' : '0 2px 10px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      transition: 'all 0.4s ease',
      backdropFilter: scrolled ? 'blur(10px)' : 'none'
    }}>
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <Link 
            className="navbar-brand d-flex align-items-center" 
            to="/" 
            style={{ 
              fontSize: '1.5rem', 
              fontWeight: 'bold',
              fontFamily: "'Playfair Display', serif"
            }}
          >
            <i 
              className="bi bi-cup-hot-fill me-2 floating" 
              style={{ 
                fontSize: '2rem', 
                color: '#D4A574',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
              }}
            ></i>
            Kape Diem
          </Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto">
              {[
                { path: '/', icon: 'house-door', label: 'Home' },
                { path: '/about', icon: 'info-circle', label: 'About' },
                { path: '/menu', icon: 'menu-button', label: 'Menu' },
                { path: '/contact', icon: 'envelope', label: 'Contact' },
                { path: '/reservation', icon: 'calendar-check', label: 'Reservation' }
              ].map((item, index) => (
                <li key={index} className="nav-item">
                  <Link 
                    className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                    to={item.path} 
                    onClick={() => setIsMenuOpen(false)}
                    style={{
                      color: location.pathname === item.path ? '#D4A574' : 'white'
                    }}
                  >
                    <i className={`bi bi-${item.icon} me-1`}></i> {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;