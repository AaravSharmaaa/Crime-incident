import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const LandingPage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isDarkMode, toggleTheme, colors: t } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Icons
  const ShieldIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  );

  const SunIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  );

  const MoonIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  );

  const AlertTriangleIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
      <line x1="12" y1="9" x2="12" y2="13"></line>
      <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
  );

  const ClockIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );

  const LockIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
  );

  const BarChartIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"></line>
      <line x1="12" y1="20" x2="12" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
  );

  const MapPinIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  );

  const UsersIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  );

  const CheckCircleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  );

  const ArrowRightIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );

  const features = [
    {
      icon: <AlertTriangleIcon />,
      title: 'Instant Reporting',
      description: 'Report campus incidents in seconds with our streamlined digital form. Upload evidence and provide detailed descriptions.',
      color: '#f59e0b'
    },
    {
      icon: <ClockIcon />,
      title: 'Real-time Tracking',
      description: 'Monitor your reported incidents in real-time. Get instant updates when the status changes or authorities respond.',
      color: '#3b82f6'
    },
    {
      icon: <LockIcon />,
      title: 'Secure & Anonymous',
      description: 'Your data is encrypted and secure. Choose to report anonymously while still receiving status updates.',
      color: '#10b981'
    },
    {
      icon: <BarChartIcon />,
      title: 'Analytics Dashboard',
      description: 'Administrators get comprehensive analytics with incident trends, hotspot mapping, and resolution metrics.',
      color: '#8b5cf6'
    },
    {
      icon: <MapPinIcon />,
      title: 'Location Tracking',
      description: 'Pinpoint incident locations on campus map. Help authorities respond faster with accurate location data.',
      color: '#ec4899'
    },
    {
      icon: <UsersIcon />,
      title: 'Role-Based Access',
      description: 'Tailored dashboards for students, campus security, and administrators. Everyone sees what they need.',
      color: '#06b6d4'
    }
  ];

  const stats = [
    { value: '100%', label: 'Secure & Encrypted' },
    { value: '24/7', label: 'Available' },
    { value: '<2min', label: 'Avg. Response Time' },
    { value: '99.9%', label: 'Uptime' }
  ];

  const roles = [
    {
      title: 'Student',
      icon: '🎓',
      color: 'from-green-500 to-emerald-600',
      features: [
        'Report incidents easily',
        'Upload photos & evidence',
        'Track case status',
        'Anonymous reporting option',
        'Receive notifications'
      ]
    },
    {
      title: 'Authority',
      icon: '🛡️',
      color: 'from-blue-500 to-cyan-600',
      features: [
        'View assigned cases',
        'Update investigation status',
        'Add remarks & notes',
        'Mark cases resolved',
        'Priority case handling'
      ]
    },
    {
      title: 'Admin',
      icon: '⚙️',
      color: 'from-purple-500 to-pink-600',
      features: [
        'Full system access',
        'Assign cases to authorities',
        'Manage all users',
        'View analytics & reports',
        'System configuration'
      ]
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: t.bg, transition: 'all 0.3s ease' }}>
      {/* Animated background */}
      <div style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        <div style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '40%',
          height: '40%',
          background: `radial-gradient(circle, ${t.glow1} 0%, transparent 70%)`,
          animation: 'pulse 8s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          top: '40%',
          right: '-10%',
          width: '50%',
          height: '50%',
          background: `radial-gradient(circle, ${t.glow2} 0%, transparent 70%)`,
          animation: 'pulse 10s ease-in-out infinite reverse'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-10%',
          left: '30%',
          width: '35%',
          height: '35%',
          background: `radial-gradient(circle, ${t.glow3} 0%, transparent 70%)`,
          animation: 'pulse 12s ease-in-out infinite'
        }}></div>
      </div>

      {/* Navbar */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0.75rem 1.5rem',
        background: isScrolled ? t.navBg : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        borderBottom: isScrolled ? `1px solid ${t.cardBorder}` : 'none',
        transition: 'all 0.3s ease'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          {/* Logo */}
          <Link to="/" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            textDecoration: 'none' 
          }}>
            <div style={{
              width: '2.75rem',
              height: '2.75rem',
              borderRadius: '0.875rem',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)'
            }}>
              <ShieldIcon />
            </div>
            <div>
              <span style={{ 
                fontSize: '1.375rem', 
                fontWeight: '700', 
                color: t.text,
                letterSpacing: '-0.02em'
              }}>CrimeWatch</span>
              <span style={{
                display: 'block',
                fontSize: '0.65rem',
                color: t.textMuted,
                letterSpacing: '0.1em',
                textTransform: 'uppercase'
              }}>Campus Safety</span>
            </div>
          </Link>

          {/* Nav Links - Desktop */}
          <div className="desktop-nav" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '2rem' 
          }}>
            <a href="#features" style={{ color: t.textSecondary, textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.2s' }}>Features</a>
            <a href="#how-it-works" style={{ color: t.textSecondary, textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.2s' }}>How it Works</a>
            <a href="#roles" style={{ color: t.textSecondary, textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.2s' }}>User Roles</a>
          </div>

          {/* Right side: Theme toggle + Auth buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              style={{
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: '0.75rem',
                background: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                border: `1px solid ${t.cardBorder}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: t.textSecondary,
                transition: 'all 0.3s ease'
              }}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <SunIcon /> : <MoonIcon />}
            </button>

            <Link 
              to="/login" 
              style={{
                padding: '0.625rem 1.25rem',
                color: t.text,
                textDecoration: 'none',
                fontWeight: '500',
                fontSize: '0.9rem',
                borderRadius: '0.625rem',
                transition: 'all 0.2s'
              }}
            >
              Sign In
            </Link>
            <Link 
              to="/register" 
              style={{
                padding: '0.625rem 1.5rem',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: 'white',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.9rem',
                borderRadius: '0.625rem',
                boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              Get Started
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8rem 1.5rem 4rem',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ maxWidth: '1100px', textAlign: 'center' }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.625rem',
            padding: '0.5rem 1.25rem',
            background: isDarkMode ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))' : 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.15))',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            borderRadius: '9999px',
            marginBottom: '2rem',
            animation: 'fadeInUp 0.6s ease-out'
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              background: '#10b981',
              borderRadius: '50%',
              animation: 'pulse 2s infinite'
            }}></span>
            <span style={{ color: isDarkMode ? '#a5b4fc' : '#6366f1', fontSize: '0.875rem', fontWeight: '500' }}>
              Trusted by 50+ Colleges
            </span>
          </div>

          {/* Main Heading */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: '800',
            color: t.text,
            lineHeight: '1.1',
            marginBottom: '1.5rem',
            letterSpacing: '-0.03em',
            animation: 'fadeInUp 0.6s ease-out 0.1s both'
          }}>
            Campus Incident
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Reporting System
            </span>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: t.textSecondary,
            maxWidth: '700px',
            margin: '0 auto 2.5rem',
            lineHeight: '1.7',
            animation: 'fadeInUp 0.6s ease-out 0.2s both'
          }}>
            A comprehensive digital platform enabling students to report campus incidents 
            securely, track case status in real-time, and help authorities maintain 
            a safer campus environment.
          </p>

          {/* CTA Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            animation: 'fadeInUp 0.6s ease-out 0.3s both'
          }}>
            <Link 
              to="/register" 
              style={{
                padding: '1rem 2rem',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: 'white',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '1rem',
                borderRadius: '0.75rem',
                boxShadow: '0 8px 30px rgba(99, 102, 241, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s ease'
              }}
            >
              Start Reporting Free
              <ArrowRightIcon />
            </Link>
            <Link 
              to="/login" 
              style={{
                padding: '1rem 2rem',
                background: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
                border: `1px solid ${t.cardBorder}`,
                color: t.text,
                textDecoration: 'none',
                fontWeight: '500',
                fontSize: '1rem',
                borderRadius: '0.75rem',
                transition: 'all 0.3s ease'
              }}
            >
              Login to Dashboard
            </Link>
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1px',
            marginTop: '5rem',
            background: t.cardBorder,
            borderRadius: '1rem',
            overflow: 'hidden',
            animation: 'fadeInUp 0.6s ease-out 0.4s both'
          }}>
            {stats.map((stat, index) => (
              <div key={index} style={{
                padding: '1.5rem 1rem',
                background: t.bg,
                textAlign: 'center'
              }}>
                <p style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  fontWeight: '700',
                  background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  {stat.value}
                </p>
                <p style={{ color: t.textMuted, fontSize: '0.8rem', marginTop: '0.25rem' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{
        padding: '6rem 1.5rem',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{
              display: 'inline-block',
              padding: '0.375rem 1rem',
              background: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.15)',
              borderRadius: '9999px',
              color: '#818cf8',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}>
              Features
            </span>
            <h2 style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: '700',
              color: t.text,
              marginBottom: '1rem'
            }}>
              Everything You Need for
              <br />
              <span style={{ color: isDarkMode ? '#a5b4fc' : '#6366f1' }}>Campus Safety</span>
            </h2>
            <p style={{ color: t.textMuted, maxWidth: '600px', margin: '0 auto' }}>
              Our platform provides comprehensive tools for incident reporting, tracking, and campus safety management.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.5rem'
          }}>
            {features.map((feature, index) => (
              <div key={index} style={{
                padding: '2rem',
                background: t.cardBg,
                border: `1px solid ${t.cardBorder}`,
                borderRadius: '1.25rem',
                transition: 'all 0.3s ease',
                cursor: 'default'
              }}>
                <div style={{
                  width: '3.5rem',
                  height: '3.5rem',
                  borderRadius: '1rem',
                  background: `${feature.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: feature.color,
                  marginBottom: '1.25rem'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{ color: t.text, fontWeight: '600', fontSize: '1.125rem', marginBottom: '0.75rem' }}>
                  {feature.title}
                </h3>
                <p style={{ color: t.textSecondary, fontSize: '0.9rem', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" style={{
        padding: '6rem 1.5rem',
        background: t.bgSecondary,
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{
              display: 'inline-block',
              padding: '0.375rem 1rem',
              background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.15)',
              borderRadius: '9999px',
              color: '#34d399',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}>
              How It Works
            </span>
            <h2 style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: '700',
              color: t.text
            }}>
              Simple 3-Step Process
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {[
              { step: '01', title: 'Report Incident', desc: 'Fill out a simple form describing the incident. Add location, upload photos, and provide details.' },
              { step: '02', title: 'Track Progress', desc: 'Monitor your report in real-time. Receive notifications when authorities review or update your case.' },
              { step: '03', title: 'Get Resolution', desc: 'Authorities investigate and resolve the incident. Get notified when your case is closed.' }
            ].map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                gap: '2rem',
                alignItems: 'flex-start',
                padding: '2rem',
                background: t.cardBg,
                border: `1px solid ${t.cardBorder}`,
                borderRadius: '1rem'
              }}>
                <div style={{
                  width: '4rem',
                  height: '4rem',
                  borderRadius: '1rem',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: '700',
                  fontSize: '1.25rem',
                  flexShrink: 0
                }}>
                  {item.step}
                </div>
                <div>
                  <h3 style={{ color: t.text, fontWeight: '600', fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: t.textSecondary, lineHeight: '1.6' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="roles" style={{
        padding: '6rem 1.5rem',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{
              display: 'inline-block',
              padding: '0.375rem 1rem',
              background: isDarkMode ? 'rgba(139, 92, 246, 0.1)' : 'rgba(139, 92, 246, 0.15)',
              borderRadius: '9999px',
              color: '#a78bfa',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}>
              User Roles
            </span>
            <h2 style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: '700',
              color: t.text,
              marginBottom: '1rem'
            }}>
              Role-Based Access Control
            </h2>
            <p style={{ color: t.textMuted, maxWidth: '600px', margin: '0 auto' }}>
              Each user type has a tailored experience with specific permissions and capabilities.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {roles.map((role, index) => (
              <div key={index} style={{
                padding: '2rem',
                background: t.cardBg,
                border: `1px solid ${t.cardBorder}`,
                borderRadius: '1.25rem',
                transition: 'all 0.3s ease'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  marginBottom: '1rem'
                }}>
                  {role.icon}
                </div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: t.text,
                  marginBottom: '1.5rem'
                }}>
                  {role.title}
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {role.features.map((feature, i) => (
                    <li key={i} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      color: t.textSecondary,
                      marginBottom: '0.75rem',
                      fontSize: '0.9rem'
                    }}>
                      <span style={{ color: '#10b981', flexShrink: 0 }}>
                        <CheckCircleIcon />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '6rem 1.5rem',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '4rem 2rem',
          background: isDarkMode ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.15))' : 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))',
          border: '1px solid rgba(99, 102, 241, 0.2)',
          borderRadius: '2rem',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            fontWeight: '700',
            color: t.text,
            marginBottom: '1rem'
          }}>
            Ready to Make Your Campus Safer?
          </h2>
          <p style={{ color: t.textSecondary, marginBottom: '2rem', maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto' }}>
            Join thousands of students and campus authorities using CrimeWatch to create safer educational environments.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link 
              to="/register" 
              style={{
                padding: '1rem 2rem',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: 'white',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '1rem',
                borderRadius: '0.75rem',
                boxShadow: '0 8px 30px rgba(99, 102, 241, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              Get Started Now
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '3rem 1.5rem',
        borderTop: `1px solid ${t.cardBorder}`,
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '0.5rem',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white'
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <span style={{ color: t.textMuted, fontSize: '0.875rem' }}>
              © 2026 CrimeWatch. All rights reserved.
            </span>
          </div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" style={{ color: t.textMuted, fontSize: '0.875rem', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: t.textMuted, fontSize: '0.875rem', textDecoration: 'none' }}>Terms of Service</a>
            <a href="#" style={{ color: t.textMuted, fontSize: '0.875rem', textDecoration: 'none' }}>Contact</a>
          </div>
        </div>
      </footer>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.05);
          }
        }
        
        .desktop-nav {
          display: flex;
        }
        
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
