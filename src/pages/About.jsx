import React from 'react';

const About = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center mb-5 fade-in">
        <div className="col-md-6 mb-4 mb-md-0">
          <img 
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600" 
            alt="Coffee Shop Interior" 
            style={{ 
              width: '100%', 
              borderRadius: '20px', 
              boxShadow: '0 15px 40px rgba(0,0,0,0.2)',
              transition: 'transform 0.4s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          />
        </div>
        <div className="text-center col-md-6">
          <h2 className="section-title" style={{ 
            color: '#3E2723', 
            fontWeight: 'bold', 
            marginBottom: '2rem',
            fontFamily: "'Playfair Display', serif",
            fontSize: '2.5rem'
          }}>
            Our Story
          </h2>
          <p style={{ color: '#666', lineHeight: '2', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
            Founded in 2015, Kape Diem began as a small neighborhood coffee shop with a big dream: to create a community space where people could enjoy exceptional coffee and meaningful connections.
          </p>
          <p style={{ color: '#666', lineHeight: '2', fontSize: '1.1rem' }}>
            Today, we're proud to serve ethically sourced, expertly roasted coffee beans from around the world. Our passionate team of baristas brings years of experience and a commitment to excellence in every cup we serve.
          </p>
          <div className="mt-4">
            <button 
              className="btn"
              style={{
                backgroundColor: '#6B4423',
                color: 'white',
                border: 'none',
                padding: '12px 30px',
                borderRadius: '50px',
                fontWeight: 'bold'
              }}
            >
              Learn More About Us
            </button>
          </div>
        </div>
      </div>

      <div className="row text-center py-5 mb-5 scale-in" style={{ 
        backgroundColor: '#F5F5F5', 
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
      }}>
        {[
          { number: '10+', label: 'Years Experience' },
          { number: '50+', label: 'Coffee Varieties' },
          { number: '100K+', label: 'Happy Customers' },
          { number: '15+', label: 'Expert Baristas' }
        ].map((stat, index) => (
          <div key={index} className="col-md-3 col-6 mb-4">
            <h3 className="stat-number" style={{ 
              color: '#6B4423', 
              fontWeight: 'bold',
              fontSize: '3rem',
              marginBottom: '0.5rem'
            }}>
              {stat.number}
            </h3>
            <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: 0 }}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="row mt-5 fade-in">
        <div className="text-center col-md-12">
          <h3 className="section-title text-center mb-5" style={{ 
            color: '#3E2723', 
            fontWeight: 'bold',
            fontFamily: "'Playfair Display', serif",
            fontSize: '2.5rem'
          }}>
            Our Core Values
          </h3>
          <div className="row">
            {[
              { icon: 'check-circle', title: 'Quality First', desc: 'We never compromise on the quality of our beans and ingredients. Every cup is crafted with precision and care.' },
              { icon: 'globe', title: 'Sustainability', desc: 'Committed to ethical sourcing and environmental responsibility. We work directly with sustainable farms.' },
              { icon: 'people', title: 'Community', desc: 'Building connections one cup at a time. We believe in creating a welcoming space for everyone.' },
              { icon: 'lightbulb', title: 'Innovation', desc: 'Constantly exploring new flavors and brewing techniques to bring you unique coffee experiences.' }
            ].map((value, index) => (
              <div key={index} className="col-md-6 mb-4">
                <div style={{
                  padding: '2rem',
                  borderRadius: '15px',
                  border: '2px solid #F5F5F5',
                  transition: 'all 0.4s ease',
                  height: '100%'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#D4A574';
                  e.currentTarget.style.transform = 'translateX(10px)';
                  e.currentTarget.style.backgroundColor = '#FAFAFA';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#F5F5F5';
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}>
                  <i className={`bi bi-${value.icon} me-3`} style={{ 
                    color: '#6B4423',
                    fontSize: '2.5rem',
                    verticalAlign: 'middle'
                  }}></i>
                  <h5 style={{ 
                    color: '#6B4423',
                    display: 'inline-block',
                    verticalAlign: 'middle',
                    fontSize: '1.5rem',
                    marginBottom: '1rem'
                  }}>
                    {value.title}
                  </h5>
                  <p style={{ color: '#666', lineHeight: '1.8', marginTop: '1rem', marginBottom: 0 }}>
                    {value.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;