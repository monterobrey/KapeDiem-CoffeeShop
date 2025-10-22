import React, { useState } from 'react';

const Menu = () => {
  const menuItems = {
    coffee: [
      { name: 'Espresso', price: '₱300.00', desc: 'Rich and bold Italian-style espresso', img: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1315' },
      { name: 'Cappuccino', price: '₱350.00', desc: 'Espresso with steamed milk and foam', img: 'https://images.unsplash.com/photo-1557006021-b85faa2bc5e2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687' },
      { name: 'Latte', price: '₱380.00', desc: 'Smooth espresso with steamed milk', img: 'https://images.unsplash.com/photo-1621135177072-57c9b6242e7a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687' },
      { name: 'Americano', price: '₱300.00', desc: 'Espresso diluted with hot water', img: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687' },
      { name: 'Mocha', price: '₱280', desc: 'Espresso with chocolate and steamed milk', img: 'https://images.unsplash.com/photo-1649023384041-555d35454897?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1071' },
      { name: 'Caramel Macchiato', price: '₱280', desc: 'Vanilla, espresso, and caramel drizzle', img: 'https://images.unsplash.com/photo-1579888071069-c107a6f79d82?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170' }
    ],
    pastries: [
      { name: 'Croissant', price: '$3.25', desc: 'Buttery, flaky French pastry', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300' },
      { name: 'Blueberry Muffin', price: '$3.50', desc: 'Fresh baked with real blueberries', img: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=300' },
      { name: 'Chocolate Chip Cookie', price: '$2.75', desc: 'Classic homemade cookie', img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300' },
      { name: 'Banana Bread', price: '$3.75', desc: 'Moist and delicious', img: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=300' }
    ]
  };

  const [activeTab, setActiveTab] = useState('coffee');

  return (
    <div className="container py-5">
      <div className="text-center title-top">
        <h2 className="text-center mb-3 section-title" style={{ 
          color: '#3E2723', 
          fontWeight: 'bold',
          fontFamily: "'Playfair Display', serif",
          fontSize: '3rem'
        }}>
          Our Menu
        </h2>
      </div>

      <p className="text-center mb-5" style={{ color: '#666', fontSize: '1.1rem' }}>
        Discover our carefully crafted selection of beverages and treats
      </p>
      
      <ul className="nav nav-pills justify-content-center mb-5">
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'coffee' ? 'active' : ''}`}
            style={{ 
              backgroundColor: activeTab === 'coffee' ? '#6B4423' : 'transparent',
              color: activeTab === 'coffee' ? 'white' : '#6B4423',
              border: '2px solid #6B4423',
              marginRight: '15px',
              padding: '12px 30px',
              borderRadius: '50px',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
            onClick={() => setActiveTab('coffee')}
          >
            <i className="bi bi-cup-hot me-2"></i>Coffee Drinks
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'pastries' ? 'active' : ''}`}
            style={{ 
              backgroundColor: activeTab === 'pastries' ? '#6B4423' : 'transparent',
              color: activeTab === 'pastries' ? 'white' : '#6B4423',
              border: '2px solid #6B4423',
              padding: '12px 30px',
              borderRadius: '50px',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
            onClick={() => setActiveTab('pastries')}
          >
            <i className="bi bi-cake2 me-2"></i>Pastries & Treats
          </button>
        </li>
      </ul>

      <div className="row">
        {menuItems[activeTab].map((item, index) => (
          <div key={index} className="col-md-4 mb-4 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="card h-100" style={{ 
              border: 'none', 
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)', 
              borderRadius: '20px',
              overflow: 'hidden'
            }}>
              <div style={{ overflow: 'hidden', height: '220px' }}>
                <img 
                  src={item.img} 
                  className="card-img-top" 
                  alt={item.name}
                  style={{ 
                    height: '100%', 
                    width: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              <div className="card-body" style={{ padding: '1.5rem' }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="card-title mb-0" style={{ 
                    color: '#3E2723',
                    fontWeight: 'bold',
                    fontSize: '1.3rem'
                  }}>
                    {item.name}
                  </h5>
                  <span style={{ 
                    color: '#6B4423', 
                    fontWeight: 'bold',
                    fontSize: '1.3rem'
                  }}>
                    {item.price}
                  </span>
                </div>
                <p className="card-text" style={{ color: '#666', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  {item.desc}
                </p>
                <button 
                  className="btn w-100"
                  style={{ 
                    backgroundColor: '#D4A574',
                    border: 'none',
                    color: '#3E2723',
                    fontWeight: 'bold',
                    padding: '12px',
                    borderRadius: '10px',
                    fontSize: '1.05rem'
                  }}
                >
                  <i className="bi bi-cart-plus me-2"></i>Order Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;