import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { isDarkMode, colors: t } = useTheme();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/app/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  // SVG Icons
  const ShieldIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  );

  const MailIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
  );

  const LockIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
  );

  const AlertIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="8" x2="12" y2="12"></line>
      <line x1="12" y1="16" x2="12.01" y2="16"></line>
    </svg>
  );

  const ArrowRightIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );

  const roles = [
    {
      title: 'Student',
      icon: '🎓',
      color: '#10b981',
      desc: 'Report & track incidents'
    },
    {
      title: 'Authority',
      icon: '🛡️',
      color: '#3b82f6',
      desc: 'Investigate & resolve cases'
    },
    {
      title: 'Admin',
      icon: '⚙️',
      color: '#8b5cf6',
      desc: 'Full system management'
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: t.bg,
      transition: 'all 0.3s ease'
    }}>
      {/* Background effects */}
      <div style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none'
      }}>
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '-5%',
          width: '30rem',
          height: '30rem',
          background: t.glow1,
          borderRadius: '50%',
          filter: 'blur(80px)'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '20%',
          right: '-5%',
          width: '30rem',
          height: '30rem',
          background: t.glow2,
          borderRadius: '50%',
          filter: 'blur(80px)'
        }}></div>
      </div>

      {/* Left side - Info Panel */}
      <div className="info-panel" style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '3rem',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ maxWidth: '400px' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', marginBottom: '2rem' }}>
            <div style={{
              width: '3rem',
              height: '3rem',
              borderRadius: '0.875rem',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 25px rgba(99, 102, 241, 0.3)',
              color: 'white'
            }}>
              <ShieldIcon />
            </div>
            <span style={{ fontSize: '1.5rem', fontWeight: '700', color: t.text }}>{`CrimeWatch`}</span>
          </Link>

          <h1 style={{ fontSize: '2rem', fontWeight: '700', color: t.text, marginBottom: '0.75rem', lineHeight: '1.2' }}>
            Welcome Back to
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #6366f1, #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Campus Safety Portal</span>
          </h1>
          <p style={{ color: t.textSecondary, marginBottom: '2rem', lineHeight: '1.6' }}>
            Sign in to access your dashboard and manage campus incident reports securely.
          </p>

          {/* Role Cards */}
          <div style={{ marginBottom: '2rem' }}>
            <p style={{ color: t.textMuted, fontSize: '0.75rem', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              User Roles
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {roles.map((role, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.875rem 1rem',
                  background: t.cardBg,
                  border: `1px solid ${t.cardBorder}`,
                  borderRadius: '0.75rem'
                }}>
                  <span style={{ fontSize: '1.5rem' }}>{role.icon}</span>
                  <div>
                    <p style={{ color: role.color, fontWeight: '600', fontSize: '0.9rem' }}>{role.title}</p>
                    <p style={{ color: t.textMuted, fontSize: '0.75rem' }}>{role.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            padding: '1rem',
            background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.15)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '0.75rem'
          }}>
            <p style={{ color: '#34d399', fontSize: '0.8rem', fontWeight: '500' }}>
              🔒 Your data is encrypted and secure
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div style={{
            background: t.cardBg,
            backdropFilter: 'blur(10px)',
            border: `1px solid ${t.cardBorder}`,
            borderRadius: '1.25rem',
            padding: '2rem'
          }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: t.text, marginBottom: '0.5rem', textAlign: 'center' }}>
              Sign In
            </h2>
            <p style={{ color: t.textSecondary, marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
              Enter your credentials to continue
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {error && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  borderRadius: '0.75rem',
                  color: '#f87171'
                }}>
                  <AlertIcon />
                  <span style={{ fontSize: '0.875rem' }}>{error}</span>
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: t.textSecondary, marginBottom: '0.5rem' }}>
                  Email Address
                </label>
                <div style={{ position: 'relative' }}>
                  <div style={{
                    position: 'absolute',
                    left: '0.875rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: t.textMuted
                  }}>
                    <MailIcon />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem 0.75rem 2.75rem',
                      background: t.inputBg,
                      border: `1px solid ${t.inputBorder}`,
                      borderRadius: '0.5rem',
                      color: t.text,
                      fontSize: '1rem'
                    }}
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: t.textSecondary, marginBottom: '0.5rem' }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <div style={{
                    position: 'absolute',
                    left: '0.875rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: t.textMuted
                  }}>
                    <LockIcon />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem 0.75rem 2.75rem',
                      background: t.inputBg,
                      border: `1px solid ${t.inputBorder}`,
                      borderRadius: '0.5rem',
                      color: t.text,
                      fontSize: '1rem'
                    }}
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '0.875rem',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.75rem',
                  fontWeight: '600',
                  fontSize: '1rem',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 8px 25px rgba(99, 102, 241, 0.35)',
                  transition: 'all 0.3s ease',
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? (
                  <div style={{
                    width: '1.25rem',
                    height: '1.25rem',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                ) : (
                  <>
                    Sign In
                    <ArrowRightIcon />
                  </>
                )}
              </button>
            </form>

            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <p style={{ color: t.textSecondary, fontSize: '0.875rem' }}>
                Don't have an account?{' '}
                <Link to="/register" style={{ color: '#818cf8', fontWeight: '600', textDecoration: 'none' }}>
                  Create Account
                </Link>
              </p>
            </div>
          </div>

          <p style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <Link to="/" style={{ color: t.textMuted, fontSize: '0.875rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              ← Back to Home
            </Link>
          </p>
        </div>
      </div>

      {/* CSS for responsive */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        @media (max-width: 900px) {
          .info-panel {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
