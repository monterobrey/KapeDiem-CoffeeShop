import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container py-5">
      <div className="text-center title-top">
        <h2 className="mb-3 section-title" style={{ 
          color: '#3E2723', 
          fontWeight: 'bold',
          fontFamily: "'Playfair Display', serif",
          fontSize: '3rem',
          textAlign: 'center'
        }}>
          Contact Us
        </h2>
      </div>
      
      <p className="text-center mb-5" style={{ color: '#666', fontSize: '1.1rem' }}>
        We'd love to hear from you. Send us a message!
      </p>

      <div className="row">
        <div className="col-md-6 mb-4 slide-in-left">
          <div style={{ 
            backgroundColor: '#F5F5F5', 
            padding: '2.5rem', 
            borderRadius: '20px', 
            height: '100%',
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
          }}>
            <h4 style={{ 
              color: '#3E2723', 
              marginBottom: '2rem',
              fontWeight: 'bold',
              fontSize: '1.8rem'
            }}>
              Get In Touch
            </h4>
            
            {[
              { icon: 'geo-alt-fill', title: 'Address', content: '123 Coffee Street, Brew City, BC 12345' },
              { icon: 'telephone-fill', title: 'Phone', content: '+1 (555) 123-4567' },
              { icon: 'envelope-fill', title: 'Email', content: 'hello@kapediem.com' },
              { icon: 'clock-fill', title: 'Hours', content: 'Mon - Fri: 7:00 AM - 9:00 PM\nSat - Sun: 8:00 AM - 10:00 PM' }
            ].map((info, index) => (
              <div key={index} className="mb-4" style={{
                padding: '1.5rem',
                backgroundColor: 'white',
                borderRadius: '15px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(10px)';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(107, 68, 35, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                <h6 style={{ color: '#6B4423', marginBottom: '0.75rem', fontSize: '1.1rem' }}>
                  <i className={`bi bi-${info.icon} me-2`}></i>{info.title}
                </h6>
                <p style={{ color: '#666', marginBottom: 0, lineHeight: '1.8', whiteSpace: 'pre-line' }}>
                  {info.content}
                </p>
              </div>
            ))}

            <div className="mt-4">
              <h6 style={{ color: '#6B4423', marginBottom: '1.5rem', fontSize: '1.1rem' }}>Follow Us</h6>
              <div>
                {['facebook', 'instagram', 'twitter', 'linkedin'].map((social, index) => (
                  <i 
                    key={index}
                    className={`bi bi-${social} me-3`}
                    style={{ 
                      fontSize: '1.8rem', 
                      color: '#6B4423', 
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#D4A574';
                      e.target.style.transform = 'translateY(-5px) scale(1.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#6B4423';
                      e.target.style.transform = 'translateY(0) scale(1)';
                    }}
                  ></i>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6 slide-in-right">
          <form onSubmit={handleSubmit} style={{ 
            backgroundColor: '#F5F5F5', 
            padding: '2.5rem', 
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
          }}>
            <div className="mb-4">
              <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>Name</label>
              <input 
                type="text" 
                className="form-control" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{ 
                  border: '2px solid #D4A574',
                  padding: '12px',
                  borderRadius: '10px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div className="mb-4">
              <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>Email</label>
              <input 
                type="email" 
                className="form-control" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{ 
                  border: '2px solid #D4A574',
                  padding: '12px',
                  borderRadius: '10px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div className="mb-4">
              <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>Subject</label>
              <input 
                type="text" 
                className="form-control" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                style={{ 
                  border: '2px solid #D4A574',
                  padding: '12px',
                  borderRadius: '10px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div className="mb-4">
              <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>Message</label>
              <textarea 
                className="form-control" 
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                style={{ 
                  border: '2px solid #D4A574',
                  padding: '12px',
                  borderRadius: '10px',
                  fontSize: '1rem'
                }}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn w-100"
              style={{ 
                backgroundColor: '#6B4423',
                border: 'none',
                color: 'white',
                fontWeight: 'bold',
                padding: '15px',
                borderRadius: '10px',
                fontSize: '1.1rem'
              }}
            >
              <i className="bi bi-send me-2"></i>Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
