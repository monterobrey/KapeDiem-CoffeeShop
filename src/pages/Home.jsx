import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';


const Home = () => {
  const navigate = useNavigate();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    { name: "Sarah Johnson", role: "Coffee Enthusiast", text: "The best coffee I've ever had! The atmosphere is perfect for working and the baristas are incredibly skilled.", rating: 5 },
    { name: "Michael Chen", role: "Regular Customer", text: "Kape Diem has become my second home. Amazing quality, friendly staff, and the pastries are to die for!", rating: 5 },
    { name: "Emily Rodriguez", role: "Food Blogger", text: "A hidden gem! Their signature blends are unique and the presentation is always Instagram-worthy.", rating: 5 }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        height: '95vh',
        display: 'flex',
        alignItems: 'center',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container text-center fade-in">
          <h1 style={{ 
            fontSize: '4.5rem', 
            fontWeight: '800', 
            marginBottom: '1.5rem', 
            textShadow: '3px 3px 6px rgba(0,0,0,0.8)',
            fontFamily: "'Playfair Display', serif",
            letterSpacing: '2px'
          }}>
            Welcome to Kape Diem
          </h1>
          <p className="hero-text" style={{ 
            fontSize: '1.8rem', 
            marginBottom: '3rem', 
            textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
            fontWeight: '300'
          }}>
            Where Every Cup Tells a Story
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <button 
              className="btn btn-lg scale-in"
              style={{ 
                backgroundColor: '#D4A574',
                border: 'none',
                color: '#3E2723',
                fontWeight: 'bold',
                padding: '15px 40px',
                fontSize: '1.1rem',
                borderRadius: '50px',
                boxShadow: '0 8px 20px rgba(212, 165, 116, 0.4)'
              }}
              onClick={() => navigate('/menu')}
            >
              <i className="bi bi-cup-straw me-2"></i>View Menu
            </button>
            <button 
              className="btn btn-lg scale-in"
              style={{ 
                backgroundColor: 'transparent',
                border: '2px solid white',
                color: 'white',
                fontWeight: 'bold',
                padding: '15px 40px',
                fontSize: '1.1rem',
                borderRadius: '50px',
                animationDelay: '0.2s'
              }}
              onClick={() => navigate('/reservation')}
            >
              <i className="bi bi-calendar-check me-2"></i>Reserve Table
            </button>
          </div>
          
          <div className="mt-5 pt-4">
            <i 
              className="bi bi-chevron-down pulse" 
              style={{ 
                fontSize: '3rem',
                cursor: 'pointer',
                display: 'inline-block'
              }}
              onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            ></i>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5" style={{ backgroundColor: '#FFF' }}>
        <div className=" text-center container py-4">
          <h2 className="text-center mb-2 section-title" style={{ 
            color: '#3E2723', 
            fontWeight: 'bold',
            fontFamily: "'Playfair Display', serif",
            fontSize: '3rem',
          }}>
            Why Choose Us
          </h2>
          <p className="text-center mb-5" style={{ color: '#666', fontSize: '1.1rem' }}>
            Experience excellence in every aspect
          </p>
          <div className="row">
            {[
              { icon: 'cup-straw', title: 'Premium Coffee', desc: 'Sourced from the finest coffee regions worldwide, ensuring exceptional quality in every cup' },
              { icon: 'people', title: 'Expert Baristas', desc: 'Our passionate team brings years of experience and dedication to craft perfection' },
              { icon: 'heart', title: 'Cozy Atmosphere', desc: 'Modern yet comfortable space perfect for work, meetings, or relaxation' },
              { icon: 'award', title: 'Award Winning', desc: 'Recognized for excellence and innovation in the coffee industry' },
              { icon: 'clock', title: 'Open Daily', desc: 'Convenient hours to serve you fresh coffee whenever you need it' },
              { icon: 'wifi', title: 'Free WiFi', desc: 'High-speed internet connection for all our valued customers' }
            ].map((feature, index) => (
              <div key={index} className="col-md-4 text-center mb-4 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div style={{
                  padding: '2rem',
                  borderRadius: '15px',
                  transition: 'all 0.4s ease',
                  height: '100%'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#F5F5F5';
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  <i className={`bi bi-${feature.icon} feature-icon`} style={{ 
                    fontSize: '4.5rem', 
                    color: '#6B4423',
                    marginBottom: '1rem'
                  }}></i>
                  <h4 className="mt-3 mb-3" style={{ 
                    color: '#3E2723',
                    fontWeight: '600',
                    fontSize: '1.5rem'
                  }}>{feature.title}</h4>
                  <p style={{ color: '#666', lineHeight: '1.8' }}>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Coffee Section */}
      <section className="py-5" style={{ 
        background: 'linear-gradient(135deg, #6B4423 0%, #3E2723 100%)',
        color: 'white'
      }}>
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 slide-in-left">
              <h2 className="mb-4" style={{ 
                fontFamily: "'Playfair Display', serif",
                fontSize: '3rem',
                fontWeight: 'bold'
              }}>
                Our Specialty Coffees
              </h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
                We take pride in sourcing the finest beans from sustainable farms across the globe. Each blend is carefully crafted to deliver a unique and memorable experience.
              </p>
              <div className="mb-3">
                <i className="bi bi-check-circle-fill me-2" style={{ color: '#D4A574' }}></i>
                <span>100% Arabica Beans</span>
              </div>
              <div className="mb-3">
                <i className="bi bi-check-circle-fill me-2" style={{ color: '#D4A574' }}></i>
                <span>Ethically Sourced & Fair Trade</span>
              </div>
              <div className="mb-3">
                <i className="bi bi-check-circle-fill me-2" style={{ color: '#D4A574' }}></i>
                <span>Freshly Roasted Daily</span>
              </div>
              <div className="mb-4">
                <i className="bi bi-check-circle-fill me-2" style={{ color: '#D4A574' }}></i>
                <span>Expert Brewing Methods</span>
              </div>
              <button 
                className="btn btn-lg"
                style={{ 
                  backgroundColor: '#D4A574',
                  border: 'none',
                  color: '#3E2723',
                  fontWeight: 'bold',
                  padding: '12px 35px',
                  borderRadius: '50px'
                }}
                onClick={() => navigate('/menu')}
              >
                Explore Our Menu
              </button>
            </div>
            <div className="col-md-6 slide-in-right">
              <div className="row g-3">
                <div className="col-6">
                  <img 
                    src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400" 
                    alt="Coffee" 
                    style={{ 
                      width: '100%', 
                      borderRadius: '15px',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                      transition: 'transform 0.4s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </div>
                <div className="col-6">
                  <img 
                    src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400" 
                    alt="Coffee Beans" 
                    style={{ 
                      width: '100%', 
                      borderRadius: '15px',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                      marginTop: '2rem',
                      transition: 'transform 0.4s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-5" style={{ backgroundColor: '#F5F5F5' }}>
        <div className="container py-4">
          <div className="row text-center">
            {[
              { number: '10+', label: 'Years of Excellence', icon: 'calendar-check' },
              { number: '50K+', label: 'Happy Customers', icon: 'people' },
              { number: '100+', label: 'Coffee Varieties', icon: 'cup-hot' },
              { number: '15+', label: 'Expert Baristas', icon: 'person-badge' }
            ].map((stat, index) => (
              <div key={index} className="col-md-3 col-6 mb-4 scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div style={{
                  padding: '2rem 1rem',
                  borderRadius: '15px',
                  backgroundColor: 'white',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                  transition: 'all 0.4s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(107, 68, 35, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
                }}>
                  <i className={`bi bi-${stat.icon}`} style={{ fontSize: '3rem', color: '#6B4423', marginBottom: '1rem' }}></i>
                  <h3 className="stat-number" style={{ color: '#6B4423', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                    {stat.number}
                  </h3>
                  <p style={{ color: '#666', marginBottom: 0 }}>{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-5" style={{ backgroundColor: '#FFF' }}>
        <div className=" text-center container py-4">
          <h2 className="text-center mb-2 section-title" style={{ 
            color: '#3E2723', 
            fontWeight: 'bold',
            fontFamily: "'Playfair Display', serif",
            fontSize: '3rem'
          }}>
            What Our Customers Say
          </h2>
          <p className="text-center mb-5" style={{ color: '#666', fontSize: '1.1rem' }}>
            Real stories from our coffee lovers
          </p>
          
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="testimonial-card" style={{
                backgroundColor: '#F5F5F5',
                padding: '3rem',
                borderRadius: '15px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                position: 'relative',
                minHeight: '250px'
              }}>
                <i className="bi bi-quote" style={{ 
                  fontSize: '4rem', 
                  color: '#D4A574',
                  position: 'absolute',
                  top: '20px',
                  left: '30px',
                  opacity: '0.3'
                }}></i>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div className="mb-3">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill" style={{ color: '#D4A574', fontSize: '1.2rem', marginRight: '0.25rem' }}></i>
                    ))}
                  </div>
                  <p style={{ 
                    fontSize: '1.2rem', 
                    color: '#3E2723',
                    fontStyle: 'italic',
                    lineHeight: '1.8',
                    marginBottom: '2rem'
                  }}>
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <div className="d-flex align-items-center">
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      backgroundColor: '#6B4423',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: '1rem',
                      fontSize: '1.5rem',
                      color: 'white',
                      fontWeight: 'bold'
                    }}>
                      {testimonials[currentTestimonial].name.charAt(0)}
                    </div>
                    <div>
                      <h5 style={{ color: '#3E2723', marginBottom: '0.25rem' }}>
                        {testimonials[currentTestimonial].name}
                      </h5>
                      <p style={{ color: '#666', marginBottom: 0 }}>
                        {testimonials[currentTestimonial].role}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="text-center mt-4">
                  {testimonials.map((_, index) => (
                    <span
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      style={{
                        display: 'inline-block',
                        width: currentTestimonial === index ? '30px' : '10px',
                        height: '10px',
                        borderRadius: '5px',
                        backgroundColor: currentTestimonial === index ? '#6B4423' : '#D4A574',
                        margin: '0 5px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    ></span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-5" style={{
        background: 'linear-gradient(135deg, rgba(107, 68, 35, 0.95), rgba(62, 39, 35, 0.95)), url(https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: 'white',
        position: 'relative'
      }}>
        <div className="container py-5 text-center">
          <h2 className="mb-4" style={{ 
            fontFamily: "'Playfair Display', serif",
            fontSize: '3rem',
            fontWeight: 'bold'
          }}>
            Ready for an Amazing Coffee Experience?
          </h2>
          <p style={{ fontSize: '1.3rem', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
            Join thousands of satisfied customers and discover why Kape Diem is the talk of the town
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <button 
              className="btn btn-lg"
              style={{ 
                backgroundColor: '#D4A574',
                border: 'none',
                color: '#3E2723',
                fontWeight: 'bold',
                padding: '15px 40px',
                fontSize: '1.1rem',
                borderRadius: '50px'
              }}
              onClick={() => navigate('/reservation')}
            >
              <i className="bi bi-calendar-check me-2"></i>Book a Table Now
            </button>
            <button 
              className="btn btn-lg"
              style={{ 
                backgroundColor: 'transparent',
                border: '2px solid white',
                color: 'white',
                fontWeight: 'bold',
                padding: '15px 40px',
                fontSize: '1.1rem',
                borderRadius: '50px'
              }}
              onClick={() => navigate('/contact')}
            >
              <i className="bi bi-envelope me-2"></i>Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="py-5" style={{ backgroundColor: '#F5F5F5' }}>
        <div className=" text-center container py-4">
          <h2 className="text-center mb-2 section-title" style={{ 
            color: '#3E2723', 
            fontWeight: 'bold',
            fontFamily: "'Playfair Display', serif",
            fontSize: '3rem'
          }}>
            Follow Us on Instagram
          </h2>
          <p className="text-center mb-5" style={{ color: '#666', fontSize: '1.1rem' }}>
            <i className="bi bi-instagram me-2"></i>@kapediem_coffee
          </p>
          <div className="row g-3">
            {[
              'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1169',
              'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400',
              'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400',
              'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400',
              'https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=400',
              'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400'
            ].map((img, index) => (
              <div key={index} className="col-md-2 col-4">
                <div style={{ 
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  paddingBottom: '100%'
                }}>
                  <img 
                    src={img}
                    alt={`Instagram ${index + 1}`}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(107, 68, 35, 0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.4s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = 0}>
                    <i className="bi bi-instagram" style={{ fontSize: '2rem', color: 'white' }}></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;