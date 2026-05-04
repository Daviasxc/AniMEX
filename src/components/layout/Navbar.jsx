import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, BookMarked, LogOut, ChevronDown, Menu, X, Play, TrendingUp, Calendar } from 'lucide-react';
import { useAuthStore, useUIStore } from '../../store/useStore';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const { setSearchOpen, setAuthModalOpen, showNotification } = useUIStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    showNotification('Logged out successfully');
    setUserMenuOpen(false);
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Home', icon: Play },
    { to: '/trending', label: 'Trending', icon: TrendingUp },
    { to: '/seasonal', label: 'Seasonal', icon: Calendar },
    { to: '/my-list', label: 'My List', icon: BookMarked },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
        transition: 'all 0.4s ease',
        background: scrolled
          ? 'rgba(3, 2, 10, 0.95)'
          : 'linear-gradient(to bottom, rgba(3,2,10,0.9) 0%, transparent 100%)',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-subtle)' : 'none',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem', height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'linear-gradient(135deg, var(--accent-sakura), var(--accent-purple))',
            borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--glow-sakura)',
          }}>
            <Play size={18} fill="white" color="white" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.3rem', letterSpacing: '2px' }}>
            <span className="gradient-text-sakura">ANI</span>
            <span style={{ color: 'var(--accent-cyber)' }}>MEX</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="hidden-mobile">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to} to={to}
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: 'none',
                color: location.pathname === to ? 'var(--accent-cyber)' : 'var(--text-secondary)',
                fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.3px',
                transition: 'color 0.2s ease',
                position: 'relative',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.target.style.color = location.pathname === to ? 'var(--accent-cyber)' : 'var(--text-secondary)'}
            >
              {label}
              {location.pathname === to && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: 'absolute', bottom: '-4px', left: 0, right: 0,
                    height: '2px', background: 'var(--accent-cyber)',
                    borderRadius: '2px',
                  }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => setSearchOpen(true)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', padding: '8px', borderRadius: '8px', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'rgba(155,151,196,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'none'; }}
          >
            <Search size={20} />
          </button>

          {isAuthenticated ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: '24px', padding: '6px 14px 6px 6px', cursor: 'pointer', color: 'var(--text-primary)', transition: 'all 0.2s' }}
              >
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-sakura), var(--accent-purple))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>
                  {user?.username?.[0]?.toUpperCase() || 'U'}
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user?.username}</span>
                <ChevronDown size={14} style={{ color: 'var(--text-muted)', transform: userMenuOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                      borderRadius: '12px', padding: '8px', minWidth: '180px',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                    }}
                  >
                    {[
                      { icon: User, label: 'Profile', action: () => { navigate('/profile'); setUserMenuOpen(false); } },
                      { icon: BookMarked, label: 'My List', action: () => { navigate('/my-list'); setUserMenuOpen(false); } },
                      { icon: LogOut, label: 'Logout', action: handleLogout, danger: true },
                    ].map(({ icon: Icon, label, action, danger }) => (
                      <button
                        key={label}
                        onClick={action}
                        style={{
                          width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                          padding: '10px 12px', borderRadius: '8px', background: 'none', border: 'none',
                          color: danger ? 'var(--accent-sakura)' : 'var(--text-secondary)',
                          cursor: 'pointer', fontSize: '0.9rem', fontFamily: 'var(--font-body)', fontWeight: 600,
                          textAlign: 'left', transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-elevated)'; e.currentTarget.style.color = danger ? 'var(--accent-sakura)' : 'var(--text-primary)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = danger ? 'var(--accent-sakura)' : 'var(--text-secondary)'; }}
                      >
                        <Icon size={16} />{label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn-ghost" style={{ padding: '8px 18px', fontSize: '0.85rem' }} onClick={() => setAuthModalOpen(true, 'login')}>
                Login
              </button>
              <button className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }} onClick={() => setAuthModalOpen(true, 'register')}>
                Sign Up
              </button>
            </div>
          )}

          {/* Mobile menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="show-mobile"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', display: 'none' }}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ background: 'var(--bg-deep)', borderTop: '1px solid var(--border-subtle)', overflow: 'hidden' }}
          >
            <div style={{ padding: '1rem 2rem' }}>
              {navLinks.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to} onClick={() => setMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', color: 'var(--text-primary)', textDecoration: 'none', borderBottom: '1px solid var(--border-subtle)', fontWeight: 600 }}>
                  <Icon size={18} style={{ color: 'var(--accent-cyber)' }} />
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
}
