import React, { useState } from 'react';

const Reservation = () => {
  const [reservation, setReservation] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Reservation confirmed! We look forward to serving you.');
    setReservation({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2',
      specialRequests: ''
    });
  };

  const handleChange = (e) => {
    setReservation({ ...reservation, [e.target.name]: e.target.value });
  };

  return (
    <div style={{
      background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: '100vh',
      padding: '5rem 0'
    }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 scale-in">
            <div style={{ 
              backgroundColor: 'rgba(255,255,255,0.98)', 
              padding: '3.5rem', 
              borderRadius: '25px', 
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
              backdropFilter: 'blur(10px)'
            }}>
              <div className="text-center mb-5">
                <i className="bi bi-calendar-heart" style={{ fontSize: '4rem', color: '#6B4423', marginBottom: '1rem' }}></i>
                <h2 className="section-title" style={{ 
                  color: '#3E2723', 
                  fontWeight: 'bold',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '2.5rem',
                  marginBottom: '1rem'
                }}>
                  Reserve Your Table
                </h2>
                <p style={{ color: '#666', fontSize: '1.1rem' }}>
                  Book your spot and enjoy an unforgettable coffee experience
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>
                      <i className="bi bi-person me-2"></i>Full Name
                    </label>
                    <input 
                      type="text" 
                      className="form-control" 
                      name="name"
                      value={reservation.name}
                      onChange={handleChange}
                      required
                      style={{ 
                        border: '2px solid #D4A574', 
                        padding: '12px',
                        borderRadius: '10px',
                        fontSize: '1rem'
                      }}
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>
                      <i className="bi bi-envelope me-2"></i>Email
                    </label>
                    <input 
                      type="email" 
                      className="form-control" 
                      name="email"
                      value={reservation.email}
                      onChange={handleChange}
                      required
                      style={{ 
                        border: '2px solid #D4A574', 
                        padding: '12px',
                        borderRadius: '10px',
                        fontSize: '1rem'
                      }}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>
                      <i className="bi bi-telephone me-2"></i>Phone
                    </label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      name="phone"
                      value={reservation.phone}
                      onChange={handleChange}
                      required
                      style={{ 
                        border: '2px solid #D4A574', 
                        padding: '12px',
                        borderRadius: '10px',
                        fontSize: '1rem'
                      }}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>
                      <i className="bi bi-people me-2"></i>Number of Guests
                    </label>
                    <select 
                      className="form-control"
                      name="guests"
                      value={reservation.guests}
                      onChange={handleChange}
                      style={{ 
                        border: '2px solid #D4A574', 
                        padding: '12px',
                        borderRadius: '10px',
                        fontSize: '1rem'
                      }}
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6+ Guests</option>
                    </select>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>
                      <i className="bi bi-calendar-date me-2"></i>Date
                    </label>
                    <input 
                      type="date" 
                      className="form-control" 
                      name="date"
                      value={reservation.date}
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

                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>
                      <i className="bi bi-clock me-2"></i>Time
                    </label>
                    <input 
                      type="time" 
                      className="form-control" 
                      name="time"
                      value={reservation.time}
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
                </div>

                <div className="mb-4">
                  <label className="form-label" style={{ color: '#3E2723', fontWeight: 'bold', fontSize: '1.05rem' }}>
                    <i className="bi bi-chat-dots me-2"></i>Special Requests (Optional)
                  </label>
                  <textarea 
                    className="form-control" 
                    rows="4"
                    name="specialRequests"
                    value={reservation.specialRequests}
                    onChange={handleChange}
                    placeholder="Any dietary restrictions, seating preferences, or special occasions?"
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
                    padding: '18px',
                    fontSize: '1.2rem',
                    borderRadius: '10px'
                  }}
                >
                  <i className="bi bi-calendar-check me-2"></i>Confirm Reservation
                </button>
              </form>

              <div className="mt-4 text-center" style={{
                backgroundColor: '#FFF8F0',
                padding: '1.5rem',
                borderRadius: '15px',
                border: '2px dashed #D4A574'
              }}>
                <p style={{ color: '#666', fontSize: '0.95rem', marginBottom: 0 }}>
                  <i className="bi bi-info-circle me-2" style={{ color: '#6B4423' }}></i>
                  For groups of 7 or more, please call us at <strong>+1 (555) 123-4567</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservation;