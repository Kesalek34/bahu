import React, { useState, useEffect } from 'react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentProjectSlide, setCurrentProjectSlide] = useState(0);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const heroImages = [
    '/assets/hero1.jpg',
    '/assets/hero2.jpg',
    '/assets/hero3.jpg'
  ];

  const projectImages = [
    '/assets/project1.jpg',
    '/assets/project2.jpg',
    '/assets/project3.jpg',
    '/assets/project4.jpg'
  ];

  const nextProjectSlide = () => {
    setCurrentProjectSlide((prev) => (prev + 1) % projectImages.length);
  };

  const prevProjectSlide = () => {
    setCurrentProjectSlide((prev) => (prev - 1 + projectImages.length) % projectImages.length);
  };

  const nextHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const isMobile = windowWidth <= 768;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Navigation */}
      <nav style={{ backgroundColor: 'white', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', position: 'fixed', width: '100%', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {/* Logo Image */}
              <img 
                src="/assets/logo.jpg" 
                alt="Bahurutshi Logo" 
                style={{ 
                  width: isMobile ? '120px' : '150px', 
                  height: isMobile ? '120px' : '150px', 
                  objectFit: 'contain' 
                }} 
              />
            </div>
            
            <div style={{ display: !isMobile ? 'flex' : 'none', gap: '2.5rem', alignItems: 'center' }}>
              <a href="#home" style={{ color: '#111', textDecoration: 'none', fontSize: '0.9rem' }}>Home</a>
              <a href="#about" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem' }}>About</a>
              <a href="#affiliations" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem' }}>Certifications</a>
              <a href="#services" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem' }}>Services</a>
              <a href="#projects" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem' }}>Projects</a>
              <a href="#testimonials" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem' }}>Testimonials</a>
              <a href="#contact" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem' }}>Contact</a>
            </div>

            <button style={{ display: !isMobile ? 'block' : 'none', backgroundColor: '#000', color: 'white', padding: '0.6rem 1.8rem', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: '500' }}>
              Let's Talk
            </button>

            <button 
              style={{ display: isMobile ? 'block' : 'none', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem' }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && isMobile && (
            <div style={{ 
              position: 'absolute', 
              top: '70px', 
              left: 0, 
              right: 0, 
              backgroundColor: 'white', 
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              padding: '2rem 1rem'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <a href="#home" style={{ color: '#111', textDecoration: 'none', fontSize: '1rem' }} onClick={() => setMobileMenuOpen(false)}>Home</a>
                <a href="#about" style={{ color: '#666', textDecoration: 'none', fontSize: '1rem' }} onClick={() => setMobileMenuOpen(false)}>About</a>
                <a href="#affiliations" style={{ color: '#666', textDecoration: 'none', fontSize: '1rem' }} onClick={() => setMobileMenuOpen(false)}>Certifications</a>
                <a href="#services" style={{ color: '#666', textDecoration: 'none', fontSize: '1rem' }} onClick={() => setMobileMenuOpen(false)}>Services</a>
                <a href="#projects" style={{ color: '#666', textDecoration: 'none', fontSize: '1rem' }} onClick={() => setMobileMenuOpen(false)}>Projects</a>
                <a href="#testimonials" style={{ color: '#666', textDecoration: 'none', fontSize: '1rem' }} onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
                <a href="#contact" style={{ color: '#666', textDecoration: 'none', fontSize: '1rem' }} onClick={() => setMobileMenuOpen(false)}>Contact</a>
                <button style={{ backgroundColor: '#000', color: 'white', padding: '1rem', border: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: '500', marginTop: '1rem' }}>
                  Let's Talk
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={{ paddingTop: '70px', backgroundColor: '#f5f5f5' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '4rem 2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: !isMobile ? '1fr 1fr' : '1fr', gap: isMobile ? '2rem' : '4rem', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: '600', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>PROFESSIONAL CONSTRUCTION COMPANY</p>
              <h1 style={{ fontSize: !isMobile ? '3.5rem' : '2rem', fontWeight: 'bold', marginBottom: '1.5rem', lineHeight: '1.1', margin: '0 0 1.5rem 0' }}>
                Bahurutshi<br />Building Projects
              </h1>
              <p style={{ color: '#666', marginBottom: '2.5rem', fontSize: isMobile ? '0.9rem' : '1rem', lineHeight: '1.6' }}>
                Professional construction company specializing in Building Construction, Electrification, and Roads with extensive experience in Project Management. Serving Municipalities, Government Parastatals, and Private Companies since 2011.
              </p>
              
              <div style={{ display: 'flex', gap: isMobile ? '1.5rem' : '3rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.2rem' }}>💼</span>
                  <span style={{ fontWeight: '600', fontSize: isMobile ? '0.85rem' : '0.95rem' }}>14+ Projects Completed</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.2rem' }}>⭐</span>
                  <span style={{ fontWeight: '600', fontSize: isMobile ? '0.85rem' : '0.95rem' }}>100% BEE Company</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.2rem' }}>🏗️</span>
                  <span style={{ fontWeight: '600', fontSize: isMobile ? '0.85rem' : '0.95rem' }}>CIDB Grade 3 Certified</span>
                </div>
              </div>

              <button style={{ display: 'inline-flex', alignItems: 'center', fontSize: '0.85rem', fontWeight: '600', background: 'none', border: 'none', borderBottom: '2px solid #000', paddingBottom: '0.25rem', cursor: 'pointer' }}>
                → Read More
              </button>
            </div>
            <div style={{ position: 'relative', height: isMobile ? '400px' : '600px', backgroundColor: '#1a1a1a' }}>
              <img 
                src="/assets/main3.jpg"
                alt="Construction Project"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>

        {/* Hero Carousel */}
        <div style={{ position: 'relative', height: isMobile ? '150px' : '250px', overflow: 'hidden' }}>
          {heroImages.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Slide ${idx + 1}`}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'opacity 500ms',
                opacity: idx === currentHeroSlide ? 1 : 0
              }}
            />
          ))}
          <div style={{ position: 'absolute', bottom: '1rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '0.5rem' }}>
            {heroImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentHeroSlide(idx)}
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: idx === currentHeroSlide ? '#000' : '#999',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ padding: isMobile ? '3rem 0' : '5rem 0', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 1rem' : '0 2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: isMobile ? '2rem' : '4rem', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '1rem' : '0' }}>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: '600', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>WHAT WE DO</p>
              <h2 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 'bold', margin: 0 }}>Services</h2>
            </div>
            <button style={{ fontSize: '0.85rem', fontWeight: '600', background: 'none', border: 'none', borderBottom: '2px solid #000', paddingBottom: '0.25rem', cursor: 'pointer' }}>
              → View All Services
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: !isMobile ? 'repeat(3, 1fr)' : '1fr', gap: isMobile ? '2rem' : '4rem' }}>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '1rem', color: '#999' }}>01.</p>
              <h3 style={{ fontSize: isMobile ? '1.5rem' : '1.75rem', fontWeight: 'bold', marginBottom: '1rem' }}>Building Construction</h3>
              <p style={{ color: '#666', lineHeight: '1.6', fontSize: isMobile ? '0.9rem' : '1rem' }}>Construction of schools, sanitation facilities, offices, houses, and residential developments. Complete building packages including property development and renovations.</p>
            </div>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '1rem', color: '#999' }}>02.</p>
              <h3 style={{ fontSize: isMobile ? '1.5rem' : '1.75rem', fontWeight: 'bold', marginBottom: '1rem' }}>Electrical Works</h3>
              <p style={{ color: '#666', lineHeight: '1.6', fontSize: isMobile ? '0.9rem' : '1rem' }}>Lighting systems, bulk electricity supply for townships, internal electrical reticulation, lightning protection, fire detection, and security systems installation.</p>
            </div>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '1rem', color: '#999' }}>03.</p>
              <h3 style={{ fontSize: isMobile ? '1.5rem' : '1.75rem', fontWeight: 'bold', marginBottom: '1rem' }}>Mechanical & Civil Works</h3>
              <p style={{ color: '#666', lineHeight: '1.6', fontSize: isMobile ? '0.9rem' : '1rem' }}>Air conditioning installations, elevator maintenance, ventilation systems, plumbing, carpentry, and comprehensive civil engineering services.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{ padding: isMobile ? '3rem 0' : '5rem 0', backgroundColor: '#f5f5f5' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 1rem' : '0 2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: !isMobile ? '1fr 1.2fr' : '1fr', gap: isMobile ? '2rem' : '4rem', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: '600', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>MOST RECENT</p>
              <h2 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Projects</h2>
              <p style={{ color: '#666', marginBottom: '2rem', lineHeight: '1.6', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                From residential estates in Polokwane to government housing projects in Limpopo, we deliver quality construction with values ranging from R890,000 to R6.5 million. Our portfolio includes premium developments in Woodlands, Waterberry, and Woodhill Estates.
              </p>
              <button style={{ fontSize: '0.85rem', fontWeight: '600', background: 'none', border: 'none', borderBottom: '2px solid #000', paddingBottom: '0.25rem', cursor: 'pointer' }}>
                → View All Projects
              </button>
            </div>

            <div style={{ position: 'relative' }}>
              <div style={{ position: 'relative', height: isMobile ? '300px' : '450px', overflow: 'hidden' }}>
                {projectImages.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Project ${idx + 1}`}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'opacity 500ms',
                      opacity: idx === currentProjectSlide ? 1 : 0
                    }}
                  />
                ))}
              </div>
              <button
                onClick={prevProjectSlide}
                style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', backgroundColor: 'rgba(255,255,255,0.9)', width: '40px', height: '40px', border: 'none', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                ‹
              </button>
              <button
                onClick={nextProjectSlide}
                style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', backgroundColor: 'rgba(255,255,255,0.9)', width: '40px', height: '40px', border: 'none', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                ›
              </button>
              <div style={{ position: 'absolute', bottom: '1rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '0.5rem' }}>
                {projectImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentProjectSlide(idx)}
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: idx === currentProjectSlide ? '#000' : '#999',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" style={{ padding: isMobile ? '3rem 0' : '5rem 0', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 1rem' : '0 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '4rem' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: '600', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>CLIENT FEEDBACK</p>
            <h2 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 'bold', margin: 0 }}>What Our Clients Say</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: !isMobile ? 'repeat(3, 1fr)' : '1fr', gap: isMobile ? '1.5rem' : '2.5rem' }}>
            <div style={{ padding: isMobile ? '1.5rem' : '2rem', border: '1px solid #e5e5e5', backgroundColor: '#fafafa' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', color: '#000' }}>"</div>
              <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '1.5rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                Outstanding workmanship and professional service. Bahurutshi completed our residential development on time and within budget. Highly recommended for any construction project.
              </p>
              <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: '1rem' }}>
                <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Thabo Mokwena</p>
                <p style={{ fontSize: '0.85rem', color: '#999' }}>Property Developer, Polokwane</p>
              </div>
            </div>

            <div style={{ padding: isMobile ? '1.5rem' : '2rem', border: '1px solid #e5e5e5', backgroundColor: '#fafafa' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', color: '#000' }}>"</div>
              <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '1.5rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                Excellent electrical installation work for our township electrification project. The team was knowledgeable, efficient, and maintained high safety standards throughout.
              </p>
              <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: '1rem' }}>
                <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Mpho Radebe</p>
                <p style={{ fontSize: '0.85rem', color: '#999' }}>Municipal Project Manager</p>
              </div>
            </div>

            <div style={{ padding: isMobile ? '1.5rem' : '2rem', border: '1px solid #e5e5e5', backgroundColor: '#fafafa' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', color: '#000' }}>"</div>
              <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '1.5rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                Reliable and trustworthy contractors. Bahurutshi has been our go-to partner for multiple government housing projects. Their commitment to quality is unmatched.
              </p>
              <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: '1rem' }}>
                <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Sarah Mahlangu</p>
                <p style={{ fontSize: '0.85rem', color: '#999' }}>Department of Human Settlements</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ position: 'relative', height: isMobile ? '70vh' : '100vh', minHeight: isMobile ? '400px' : '600px' }}>
        <img
          src="/assets/about2.jpg"
          alt="About"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center' }}>
          <div style={{ maxWidth: '1400px', width: '100%', margin: '0 auto', padding: isMobile ? '0 1rem' : '0 2rem', display: 'flex', justifyContent: isMobile ? 'center' : 'flex-end' }}>
            <div style={{ maxWidth: isMobile ? '100%' : '500px', backgroundColor: 'rgba(0,0,0,0.85)', padding: isMobile ? '2rem' : '3rem', color: 'white' }}>
              <h2 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>About Bahurutshi</h2>
              <p style={{ color: '#ccc', marginBottom: '1.5rem', lineHeight: '1.6', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                Established in 2011, Bahurutshi Trading & Projects Pty (Ltd) is a 100% South African, PDI-owned construction company. We are a fully fledged BEE company committed to excellence in Building Construction, Electrification, and Project Management.
              </p>
              <p style={{ color: '#ccc', marginBottom: '2rem', lineHeight: '1.6', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                Our mission is to provide ethical service while promoting social upliftment through job creation. We are CIDB Grade 3 certified and registered with NHBRC, SAICE, SAIEE, and SABTACO.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a 
                  href="#" 
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    backgroundColor: '#1877F2', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(24,119,242,0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    backgroundColor: '#1DA1F2', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(29,161,242,0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.016 10.016 0 01-3.127 1.195 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 002.46-2.548l-.047-.02z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    backgroundColor: '#0077B5', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,119,181,0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Affiliations & Certifications Section */}
      <section id="affiliations" style={{ padding: isMobile ? '3rem 0' : '5rem 0', backgroundColor: '#f5f5f5' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 1rem' : '0 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '2rem' : '4rem' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: '600', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>OUR CREDENTIALS</p>
            <h2 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 'bold', margin: 0 }}>Affiliations & Certifications</h2>
          </div>

          {/* First Row - 3 certifications */}
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? '1.5rem' : '3rem', alignItems: 'center', justifyItems: 'center', marginBottom: isMobile ? '1.5rem' : '3rem' }}>
            
            {/* CIDB */}
            <div style={{ textAlign: 'center', padding: isMobile ? '1.5rem' : '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: isMobile ? '100%' : '250px' }}>
              <div style={{ width: isMobile ? '80px' : '100px', height: isMobile ? '80px' : '100px', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: 'white' }}>
                <img 
                  src="/assets/cibd.png" 
                  alt="CIDB Logo" 
                  style={{ 
                    width: isMobile ? '100px' : '120px', 
                    height: isMobile ? '100px' : '120px', 
                    objectFit: 'contain',
                    padding: '8px'
                  }} 
                />
              </div>
              <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>CIDB Grade 3</h3>
              <p style={{ color: '#666', fontSize: isMobile ? '0.8rem' : '0.9rem' }}>Construction Industry Development Board</p>
            </div>

            {/* NHBRC */}
            <div style={{ textAlign: 'center', padding: isMobile ? '1.5rem' : '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: isMobile ? '100%' : '250px' }}>
              <div style={{ width: isMobile ? '80px' : '100px', height: isMobile ? '80px' : '100px', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: 'white' }}>
                <img 
                  src="/assets/nh.png" 
                  alt="NHBRC Logo" 
                  style={{ 
                    width: isMobile ? '100px' : '120px', 
                    height: isMobile ? '100px' : '120px',
                    objectFit: 'contain',
                    padding: '8px'
                  }} 
                />
              </div>
              <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>NHBRC Registered</h3>
              <p style={{ color: '#666', fontSize: isMobile ? '0.8rem' : '0.9rem' }}>National Home Builders Registration Council</p>
            </div>

            {/* SAICE */}
            <div style={{ textAlign: 'center', padding: isMobile ? '1.5rem' : '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: isMobile ? '100%' : '250px' }}>
              <div style={{ width: isMobile ? '80px' : '100px', height: isMobile ? '80px' : '100px', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: 'white' }}>
                <img 
                  src="/assets/saice.png" 
                  alt="SAICE Logo" 
                  style={{ 
                    width: isMobile ? '100px' : '120px', 
                    height: isMobile ? '100px' : '120px',
                    objectFit: 'contain',
                    padding: '8px'
                  }} 
                />
              </div>
              <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>SAICE Member</h3>
              <p style={{ color: '#666', fontSize: isMobile ? '0.8rem' : '0.9rem' }}>South African Institution of Civil Engineering</p>
            </div>
          </div>

          {/* Second Row - 3 certifications */}
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? '1.5rem' : '3rem', alignItems: 'center', justifyItems: 'center' }}>
            
            {/* SAIEE */}
            <div style={{ textAlign: 'center', padding: isMobile ? '1.5rem' : '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: isMobile ? '100%' : '250px' }}>
              <div style={{ width: isMobile ? '80px' : '100px', height: isMobile ? '80px' : '100px', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: 'white' }}>
                <img 
                  src="/assets/sa.png" 
                  alt="SAIEE Logo" 
                  style={{ 
                    width: isMobile ? '100px' : '120px', 
                    height: isMobile ? '100px' : '120px',
                    objectFit: 'contain',
                    padding: '8px'
                  }} 
                />
              </div>
              <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>SAIEE Member</h3>
              <p style={{ color: '#666', fontSize: isMobile ? '0.8rem' : '0.9rem' }}>South African Institute of Electrical Engineers</p>
            </div>

            {/* SABTACO */}
            <div style={{ textAlign: 'center', padding: isMobile ? '1.5rem' : '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: isMobile ? '100%' : '250px' }}>
              <div style={{ width: isMobile ? '80px' : '100px', height: isMobile ? '80px' : '100px', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: 'white' }}>
                <img 
                  src="/assets/sabtaco.png" 
                  alt="SABTACO Logo" 
                  style={{ 
                    width: isMobile ? '100px' : '120px', 
                    height: isMobile ? '100px' : '120px',
                    objectFit: 'contain',
                    padding: '8px'
                  }} 
                />
              </div>
              <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>SABTACO Member</h3>
              <p style={{ color: '#666', fontSize: isMobile ? '0.8rem' : '0.9rem' }}>South African Black Technical & Allied Careers Organisation</p>
            </div>

            {/* COID */}
            <div style={{ textAlign: 'center', padding: isMobile ? '1.5rem' : '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: isMobile ? '100%' : '250px' }}>
              <div style={{ width: isMobile ? '80px' : '100px', height: isMobile ? '80px' : '100px', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: 'white' }}>
                <img 
                  src="/assets/coid.jpg" 
                  alt="COID Logo" 
                  style={{ 
                    width: isMobile ? '100px' : '120px', 
                    height: isMobile ? '100px' : '120px',
                    objectFit: 'contain',
                    padding: '8px'
                  }} 
                />
              </div>
              <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>COID Member</h3>
              <p style={{ color: '#666', fontSize: isMobile ? '0.8rem' : '0.9rem' }}>Compensation for Occupational Injuries and Diseases</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: isMobile ? '2rem' : '4rem' }}>
            <p style={{ color: '#666', fontSize: isMobile ? '0.9rem' : '1rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
              Our comprehensive certifications and affiliations demonstrate our commitment to quality, safety, and regulatory compliance in all our construction projects.
            </p>
          </div>
        </div>
      </section>

      {/* Find Us Section - Combined Contact and Map */}
      <section id="contact" style={{ padding: '0', backgroundColor: '#1a2332' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', padding: isMobile ? '2rem 1rem' : '3rem 2rem', color: 'white' }}>
          <h2 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#F58220' }}>FIND US</h2>
        </div>

        {/* Contact Information and Map - Stacked Layout */}
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 1rem 3rem 1rem' : '0 2rem 5rem 2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '2rem' : '4rem' }}>
            
            {/* Contact Information - Get In Touch and Contact Details Side by Side */}
            <div style={{ display: 'grid', gridTemplateColumns: !isMobile ? '1fr 1fr' : '1fr', gap: isMobile ? '2rem' : '4rem', color: 'white' }}>
              
              {/* Get In Touch Text */}
              <div>
                <h2 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: 'white' }}>Get In Touch</h2>
                <p style={{ color: '#ccc', lineHeight: '1.6', marginBottom: '1rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                  Ready to start your construction project? Contact us today for professional service in building construction, electrical installations, and project management.
                </p>
                <p style={{ color: '#ccc', lineHeight: '1.6', marginBottom: '2rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                  We serve Municipalities, Government Parastatals, and Private Companies throughout South Africa.
                </p>

                {/* Social Media */}
                <div>
                  <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#F58220' }}>Follow Us</h3>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <a 
                      href="#" 
                      style={{ 
                        width: '40px', 
                        height: '40px', 
                        backgroundColor: '#1877F2', 
                        borderRadius: '50%', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        textDecoration: 'none',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(24,119,242,0.4)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                    <a 
                      href="#" 
                      style={{ 
                        width: '40px', 
                        height: '40px', 
                        backgroundColor: '#1DA1F2', 
                        borderRadius: '50%', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        textDecoration: 'none',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(29,161,242,0.4)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.016 10.016 0 01-3.127 1.195 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 002.46-2.548l-.047-.02z"/>
                      </svg>
                    </a>
                    <a 
                      href="#" 
                      style={{ 
                        width: '40px', 
                        height: '40px', 
                        backgroundColor: '#0077B5', 
                        borderRadius: '50%', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        textDecoration: 'none',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,119,181,0.4)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Details and Locations Side by Side */}
              <div style={{ display: 'grid', gridTemplateColumns: !isMobile ? '1fr 1fr' : '1fr', gap: isMobile ? '1.5rem' : '2rem' }}>
                
                {/* Contact Details */}
                <div>
                  <h3 style={{ fontSize: isMobile ? '1.3rem' : '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#F58220' }}>Contact Details</h3>
                  <p style={{ fontWeight: '600', marginBottom: '1rem', color: 'white', fontSize: isMobile ? '0.9rem' : '1rem' }}>Bahurutshi Building Projects</p>
                  <div style={{ marginBottom: '1rem' }}>
                    <p style={{ fontSize: '0.85rem', color: '#999', marginBottom: '0.25rem' }}>Phone:</p>
                    <p style={{ color: 'white', fontSize: isMobile ? '0.9rem' : '1rem' }}>+27 (0) 72 853 4542</p>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <p style={{ fontSize: '0.85rem', color: '#999', marginBottom: '0.25rem' }}>Fax:</p>
                    <p style={{ color: 'white', fontSize: isMobile ? '0.9rem' : '1rem' }}>+27 (0) 15 291 3648</p>
                  </div>
                  <div style={{ marginBottom: '2rem' }}>
                    <p style={{ fontSize: '0.85rem', color: '#999', marginBottom: '0.25rem' }}>Email:</p>
                    <p style={{ color: 'white', fontSize: isMobile ? '0.9rem' : '1rem' }}>projects@bahurutshi.co.za</p>
                  </div>
                </div>

                {/* Our Locations */}
                <div>
                  <h3 style={{ fontSize: isMobile ? '1.3rem' : '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#F58220' }}>Our Locations</h3> 
                  <div style={{ marginBottom: '2rem' }}>
                    <p style={{ fontWeight: '600', marginBottom: '0.5rem', color: 'white', fontSize: isMobile ? '0.9rem' : '1rem' }}>Head Office:</p>
                    <p style={{ color: 'white', marginBottom: '0.25rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>Box 3231</p>
                    <p style={{ color: 'white', marginBottom: '1.5rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>Polokwane 0700</p>
                    <p style={{ fontWeight: '600', marginBottom: '0.5rem', color: 'white', fontSize: isMobile ? '0.9rem' : '1rem' }}>Branch Office:</p>
                    <p style={{ color: 'white', marginBottom: '0.25rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>60 Electron Ave, Isando</p>
                    <p style={{ color: 'white', fontSize: isMobile ? '0.9rem' : '1rem' }}>Johannesburg 1619</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map at the Bottom */}
            <div>
              <div style={{ height: isMobile ? '300px' : '500px', width: '100%', borderRadius: '8px', overflow: 'hidden' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3583.4872847271184!2d28.090866315022866!3d-26.086166983473784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e956f5c5b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2s60%20Electron%20Ave%2C%20Isando%2C%20Kempton%20Park%2C%201619!5e0!3m2!1sen!2sza!4v1234567890123!5m2!1sen!2sza"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#f5f5f5', padding: '1.5rem 0', borderTop: '1px solid #e5e5e5' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 1rem' : '0 2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: isMobile ? '0.75rem' : '0.85rem', color: '#666', flexWrap: 'wrap', gap: '1rem', flexDirection: isMobile ? 'column' : 'row', textAlign: isMobile ? 'center' : 'left' }}>
            <p>Copyright © 2025 Bahurutshi Building Projects | Reg: 2011/132713/07</p>
            <p>Polokwane & Johannesburg, South Africa</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div style={{ position: 'fixed', right: isMobile ? '1rem' : '2rem', bottom: isMobile ? '1rem' : '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', zIndex: 1000 }}>
        <a
          href="https://wa.me/27728534542"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            width: isMobile ? '50px' : '60px',
            height: isMobile ? '50px' : '60px',
            borderRadius: '50%',
            backgroundColor: '#A6CE39',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textDecoration: 'none',
            fontSize: isMobile ? '1.5rem' : '2rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(166,206,57,0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
          }}
          title="WhatsApp Us"
        >
          <svg width={isMobile ? "24" : "32"} height={isMobile ? "24" : "32"} viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </a>

        <a
          href="mailto:projects@bahurutshi.co.za"
          style={{
            width: isMobile ? '50px' : '60px',
            height: isMobile ? '50px' : '60px',
            borderRadius: '50%',
            backgroundColor: '#00A7A0',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textDecoration: 'none',
            fontSize: isMobile ? '1.2rem' : '1.5rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,167,160,0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
          }}
          title="Email Us"
        >
          <svg width={isMobile ? "20" : "28"} height={isMobile ? "20" : "28"} viewBox="0 0 24 24" fill="white">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
        </a>

        <a
          href="tel:+27728534542"
          style={{
            width: isMobile ? '50px' : '60px',
            height: isMobile ? '50px' : '60px',
            borderRadius: '50%',
            backgroundColor: '#F58220',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textDecoration: 'none',
            fontSize: isMobile ? '1.2rem' : '1.5rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(245,130,32,0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
          }}
          title="Call Us"
        >
          <svg width={isMobile ? "20" : "28"} height={isMobile ? "20" : "28"} viewBox="0 0 24 24" fill="white">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
        </a>

        {showScrollTop && (
          <button
            onClick={scrollToTop}
            style={{
              width: isMobile ? '50px' : '60px',
              height: isMobile ? '50px' : '60px',
              borderRadius: '50%',
              backgroundColor: '#333333',
              color: 'white',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: isMobile ? '1.2rem' : '1.5rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(51,51,51,0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
            }}
            title="Back to Top"
          >
            <svg width={isMobile ? "20" : "28"} height={isMobile ? "20" : "28"} viewBox="0 0 24 24" fill="white">
              <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

export default App;