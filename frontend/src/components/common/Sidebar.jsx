import { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  FiHome, 
  FiFileText, 
  FiUsers, 
  FiBarChart2, 
  FiBell, 
  FiSettings,
  FiLogOut,
  FiShield,
  FiPlusCircle,
  FiX
} from 'react-icons/fi';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Close sidebar on route change (mobile)
  useEffect(() => {
    if (onClose) onClose();
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const studentLinks = [
    { to: '/app/dashboard', icon: FiHome, label: 'Dashboard' },
    { to: '/app/incidents/new', icon: FiPlusCircle, label: 'Report Incident' },
    { to: '/app/incidents', icon: FiFileText, label: 'My Incidents' },
    { to: '/app/notifications', icon: FiBell, label: 'Notifications' }
  ];

  const authorityLinks = [
    { to: '/app/dashboard', icon: FiHome, label: 'Dashboard' },
    { to: '/app/incidents', icon: FiFileText, label: 'Assigned Cases' },
    { to: '/app/notifications', icon: FiBell, label: 'Notifications' }
  ];

  const adminLinks = [
    { to: '/app/dashboard', icon: FiHome, label: 'Dashboard' },
    { to: '/app/incidents', icon: FiFileText, label: 'All Incidents' },
    { to: '/app/users', icon: FiUsers, label: 'Users' },
    { to: '/app/analytics', icon: FiBarChart2, label: 'Analytics' },
    { to: '/app/notifications', icon: FiBell, label: 'Notifications' }
  ];

  const getLinks = () => {
    switch (user?.role) {
      case 'admin': return adminLinks;
      case 'authority': return authorityLinks;
      default: return studentLinks;
    }
  };

  const getRoleIcon = () => {
    switch (user?.role) {
      case 'admin': return <FiShield className="text-purple-400" style={{ color: '#a78bfa' }} />;
      case 'authority': return <FiShield style={{ color: '#60a5fa' }} />;
      default: return <FiUsers style={{ color: '#4ade80' }} />;
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      <div 
        className={`sidebar-overlay ${isOpen ? 'show' : ''}`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} style={{
        position: 'fixed',
        left: 0,
        top: 0,
        height: '100vh',
        width: '16rem',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 50
      }}>
        {/* Close button (mobile only) */}
        <button
          onClick={onClose}
          className="sidebar-close-btn"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            padding: '0.5rem',
            borderRadius: '0.5rem',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-main)',
            display: 'block'
          }}
        >
          <FiX style={{ fontSize: '1.25rem' }} />
        </button>

        {/* Logo */}
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--sidebar-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '0.75rem',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <FiShield style={{ color: 'white', fontSize: '1.25rem' }} />
            </div>
            <div>
              <h1 style={{ fontWeight: 'bold', color: 'var(--text-main)', fontSize: '1rem' }}>CrimeWatch</h1>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Campus Safety Portal</p>
            </div>
          </div>
        </div>

        {/* User info */}
        <div style={{
          padding: '1rem',
          margin: '1rem 0.75rem 0',
          borderRadius: '0.75rem',
          background: 'var(--glass-light-bg)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: '600'
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontWeight: '500', color: 'var(--text-main)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.name}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {getRoleIcon()}
                <span style={{ textTransform: 'capitalize' }}>{user?.role}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {getLinks().map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <link.icon style={{ fontSize: '1.125rem' }} />
                <span>{link.label}</span>
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Bottom section */}
        <div style={{ padding: '1rem', borderTop: '1px solid var(--sidebar-border)' }}>
          <NavLink to="/app/settings" className="sidebar-link">
            <FiSettings style={{ fontSize: '1.125rem' }} />
            <span>Settings</span>
          </NavLink>
          <button 
            onClick={handleLogout}
            className="sidebar-link"
            style={{ 
              width: '100%', 
              color: '#f87171',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <FiLogOut style={{ fontSize: '1.125rem' }} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
